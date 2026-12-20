// scripts/build-graph.ts
// Reads /content, validates it, and writes public/data/graph.json + search-index.json.
// Run with: tsx scripts/build-graph.ts   (wired into npm run build as a prebuild step)

import fs from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';

// ---------------------------------------------------------------------------
// Canonical sections (id, title, order, colour). Colour is defined here so the
// graph, legend and term chips all share one source of truth.
// ---------------------------------------------------------------------------
export interface Section {
  id: string;
  title: string;
  order: number;
  color: string;
}

export const SECTIONS: Section[] = [
  { id: 'ai-foundations', title: 'AI & LLM Foundations', order: 0, color: '#22d3ee' },
  { id: 'ai-attacks', title: 'AI Attack Surface', order: 1, color: '#f87171' },
  { id: 'ai-redteam', title: 'AI Red Teaming & Defence', order: 2, color: '#fbbf24' },
  { id: 'pentest-method', title: 'Penetration Testing Methodology', order: 3, color: '#60a5fa' },
  { id: 'attack-techniques', title: 'Web, Network & AD Techniques', order: 4, color: '#a78bfa' },
  { id: 'red-teaming', title: 'Red Teaming & Adversary Emulation', order: 5, color: '#f472b6' },
  { id: 'compliance', title: 'Compliance & Governance', order: 6, color: '#4ade80' },
];

const sectionById = new Map(SECTIONS.map((s) => [s.id, s]));

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------
export interface LabRef {
  name: string;
  url: string;
}
export interface Reference {
  name: string;
  url: string;
}
export interface TermFrontmatter {
  description?: string;
  section?: string;
  title?: string;
  aliases?: string[];
  tools?: string[];
  labs?: LabRef[];
  references?: Reference[];
}
export interface Node {
  id: string;
  name: string;
  section: string;
  description: string;
  degree: number;
  aliases: string[];
  tools: string[];
  labs: LabRef[];
  references: Reference[];
  html: string;
  notesHtml: string | null;
}
export interface Link {
  source: string;
  target: string;
}
export interface PathItem {
  id: string;
  title: string;
  description: string;
  steps: string[];
}
export interface Graph {
  sections: Section[];
  nodes: Node[];
  links: Link[];
  paths: PathItem[];
}
export interface ValidationError {
  file: string;
  line: number;
  message: string;
}
export interface Summary {
  termCount: number;
  edgeCount: number;
  crossSectionEdgeCount: number;
  topHubs: { name: string; degree: number }[];
  lowDegree: { name: string; degree: number }[];
}

// ---------------------------------------------------------------------------
// Small helpers
// ---------------------------------------------------------------------------
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/&/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function safeDecode(s: string): string {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function wordCount(s: string): number {
  return s.trim().split(/\s+/).filter(Boolean).length;
}

function countNewlines(s: string): number {
  return (s.match(/\n/g) || []).length;
}

function asStringArray(v: unknown): string[] {
  if (!Array.isArray(v)) return [];
  return v.map((x) => String(x));
}

function asNameUrlArray(v: unknown): { name: string; url: string }[] {
  if (!Array.isArray(v)) return [];
  return v
    .filter((x) => x && typeof x === 'object' && typeof (x as any).name === 'string')
    .map((x) => ({ name: String((x as any).name), url: String((x as any).url ?? '') }));
}

// ---------------------------------------------------------------------------
// Frontmatter / body split (grey-matter for data; line scanner for line numbers)
// ---------------------------------------------------------------------------
function bodyStartLine(raw: string): number {
  const lines = raw.split('\n');
  if (lines[0]?.trim() === '---') {
    for (let i = 1; i < lines.length; i++) {
      if (lines[i].trim() === '---') return i + 2; // 1-based line of the first body line
    }
  }
  return 1;
}

function frontmatterKeyLine(raw: string, key: string): number {
  const lines = raw.split('\n');
  for (let i = 0; i < lines.length; i++) {
    if (new RegExp(`^${key}\\s*:`).test(lines[i])) return i + 1;
  }
  return 1;
}

// ---------------------------------------------------------------------------
// Markdown rendering: renders the body to sanitised HTML and rewrites internal
// term links (./Term%20name.md) into <a class="term-link" data-slug="...">.
// ---------------------------------------------------------------------------
const LINK_RE = /\[([^\]]*)\]\(([^)\s]+)\)/g;
const INTERNAL_LINK_RE = /^\.\/(.+)\.md$/;

const SANITIZE_OPTIONS: sanitizeHtml.IOptions = {
  allowedTags: [
    'p', 'h1', 'h2', 'h3', 'h4', 'h5', 'h6', 'ul', 'ol', 'li', 'strong', 'em', 'b', 'i',
    'code', 'pre', 'blockquote', 'a', 'table', 'thead', 'tbody', 'tfoot', 'tr', 'th', 'td',
    'br', 'hr', 'del', 'sup', 'sub',
  ],
  allowedAttributes: {
    a: ['href'],
  },
  transformTags: {
    a: (tagName, attribs) => {
      const href = String(attribs.href ?? '');
      if (/^https?:\/\//.test(href)) {
        return { tagName, attribs: { href, target: '_blank', rel: 'noopener noreferrer' } };
      }
      return { tagName, attribs: { href } };
    },
  },
};

export interface RenderedBody {
  html: string;
  links: { termName: string; label: string; line: number }[];
}

export function renderBodyHtml(body: string, lineOffset = 1): RenderedBody {
  const anchors: string[] = [];
  const links: { termName: string; label: string; line: number }[] = [];

  const replaced = body.replace(LINK_RE, (match, label: string, target: string, offset: number) => {
    const t = target.trim();
    const m = INTERNAL_LINK_RE.exec(t);
    if (m) {
      const termName = safeDecode(m[1]);
      const slug = slugify(termName);
      const idx = anchors.length;
      const line = lineOffset + countNewlines(body.slice(0, offset));
      anchors[idx] = `<a href="#/term/${slug}" class="term-link" data-slug="${slug}">${escapeHtml(label)}</a>`;
      links.push({ termName, label, line });
      return `[[TERMLINK${idx}]]`;
    }
    return match;
  });

  const rawHtml = marked.parse(replaced) as string;
  const clean = sanitizeHtml(rawHtml, SANITIZE_OPTIONS);
  const html = clean.replace(/\[\[TERMLINK(\d+)\]\]/g, (_m, i: string) => anchors[Number(i)] ?? '');
  return { html, links };
}

// ---------------------------------------------------------------------------
// Curriculum parsing
// ---------------------------------------------------------------------------
export interface CurriculumSection {
  id: string;
  title: string;
  line: number;
}
export interface CurriculumTerm {
  name: string;
  sectionId: string;
  line: number;
}
export interface Curriculum {
  sections: CurriculumSection[];
  terms: CurriculumTerm[];
  errors: ValidationError[];
}

export function parseCurriculum(raw: string, file = 'content/curriculum.md'): Curriculum {
  const sections: CurriculumSection[] = [];
  const terms: CurriculumTerm[] = [];
  const errors: ValidationError[] = [];
  let currentSection: CurriculumSection | null = null;

  raw.split('\n').forEach((line, i) => {
    const n = i + 1;
    const heading = /^##\s+(.+?)\s+—\s+(.+)$/.exec(line.trim());
    if (heading) {
      const id = heading[1].trim();
      const title = heading[2].trim();
      if (!sectionById.has(id)) {
        errors.push({ file, line: n, message: `unknown section id "${id}"` });
      }
      currentSection = { id, title, line: n };
      sections.push(currentSection);
      return;
    }
    const item = /^[-*]\s+(.+)$/.exec(line.trim());
    if (item && currentSection) {
      terms.push({ name: item[1].trim(), sectionId: currentSection.id, line: n });
    }
  });

  return { sections, terms, errors };
}

// ---------------------------------------------------------------------------
// Term file parsing + validation
// ---------------------------------------------------------------------------
export interface ParsedTerm {
  name: string;
  frontmatter: TermFrontmatter;
  body: string;
  rendered: RenderedBody;
}

export function parseTermFile(raw: string, filename: string): ParsedTerm {
  const name = path.basename(filename, '.md');
  const parsed = matter(raw);
  const data = parsed.data as Record<string, unknown>;
  const body = String(parsed.content ?? '');
  const startLine = bodyStartLine(raw);
  const rendered = renderBodyHtml(body, startLine);

  const frontmatter: TermFrontmatter = {
    description: typeof data.description === 'string' ? data.description : undefined,
    section: typeof data.section === 'string' ? data.section : undefined,
    title: typeof data.title === 'string' ? data.title : undefined,
    aliases: asStringArray(data.aliases),
    tools: asStringArray(data.tools),
    labs: asNameUrlArray(data.labs),
    references: asNameUrlArray(data.references),
  };

  return { name, frontmatter, body, rendered };
}

export interface TermContext {
  knownTerms: Set<string>; // term names (from term files)
  curriculumSectionFor: Map<string, string>; // term name -> section id
}

export function validateTerm(term: ParsedTerm, raw: string, filename: string, ctx: TermContext): ValidationError[] {
  const errors: ValidationError[] = [];
  const fm = term.frontmatter;

  if (!fm.description || fm.description.trim() === '') {
    errors.push({ file: filename, line: frontmatterKeyLine(raw, 'description'), message: `missing "description"` });
  } else if (fm.description.length >= 140) {
    errors.push({
      file: filename,
      line: frontmatterKeyLine(raw, 'description'),
      message: `"description" is ${fm.description.length} characters; it must be under 140`,
    });
  }

  if (!fm.section) {
    errors.push({ file: filename, line: frontmatterKeyLine(raw, 'section'), message: `missing "section"` });
  } else if (!sectionById.has(fm.section)) {
    errors.push({ file: filename, line: frontmatterKeyLine(raw, 'section'), message: `unknown section id "${fm.section}"` });
  }

  const words = wordCount(term.body);
  if (words < 200) {
    errors.push({
      file: filename,
      line: bodyStartLine(raw),
      message: `body is ${words} words; it must be at least 200`,
    });
  }

  // term must be listed in exactly one section in the curriculum, and agree with frontmatter
  const curriculumSection = ctx.curriculumSectionFor.get(term.name);
  if (!curriculumSection) {
    errors.push({ file: filename, line: 1, message: `term "${term.name}" is missing from the curriculum` });
  } else if (fm.section && curriculumSection !== fm.section) {
    errors.push({
      file: filename,
      line: frontmatterKeyLine(raw, 'section'),
      message: `frontmatter "section" is "${fm.section}" but the curriculum lists "${term.name}" under "${curriculumSection}"`,
    });
  }

  for (const link of term.rendered.links) {
    if (!ctx.knownTerms.has(link.termName)) {
      errors.push({
        file: filename,
        line: link.line,
        message: `links to unknown term "${link.termName}"`,
      });
    }
  }

  return errors;
}

// ---------------------------------------------------------------------------
// Orchestration over an in-memory set of sources (testable) or the real disk
// ---------------------------------------------------------------------------
export interface SourceFiles {
  curriculum: string | null;
  terms: Record<string, string>;
  notes: Record<string, string>;
  paths: Record<string, string>;
}

export interface BuildResult {
  graph: Graph;
  errors: ValidationError[];
  summary: Summary;
}

export function buildGraph(sources: SourceFiles, opts: { includeNotes: boolean }): BuildResult {
  const errors: ValidationError[] = [];
  const knownTerms = new Set<string>();
  const termFiles: Record<string, string> = {}; // term name -> raw
  const termOrder: string[] = []; // term name in curriculum order

  if (sources.curriculum == null) {
    errors.push({ file: 'content/curriculum.md', line: 1, message: 'curriculum.md is missing' });
  } else {
    const curriculum = parseCurriculum(sources.curriculum);
    errors.push(...curriculum.errors);
    for (const t of curriculum.terms) termOrder.push(t.name);
  }

  for (const [filename, raw] of Object.entries(sources.terms)) {
    const name = path.basename(filename, '.md');
    knownTerms.add(name);
    termFiles[name] = raw;
  }

  // curriculum lists a missing term?
  if (sources.curriculum != null) {
    const curriculum = parseCurriculum(sources.curriculum);
    for (const t of curriculum.terms) {
      if (!knownTerms.has(t.name)) {
        errors.push({
          file: 'content/curriculum.md',
          line: t.line,
          message: `curriculum lists "${t.name}" but no term file exists`,
        });
      }
    }
  }

  const curriculumSectionFor = new Map<string, string>();
  if (sources.curriculum != null) {
    for (const t of parseCurriculum(sources.curriculum).terms) {
      curriculumSectionFor.set(t.name, t.sectionId);
    }
  }

  const ctx: TermContext = { knownTerms, curriculumSectionFor };

  // Parse + validate every term.
  const parsedTerms: ParsedTerm[] = [];
  const parsedByName = new Map<string, ParsedTerm>();
  for (const [filename, raw] of Object.entries(sources.terms)) {
    const term = parseTermFile(raw, filename);
    parsedTerms.push(term);
    parsedByName.set(term.name, term);
    errors.push(...validateTerm(term, raw, filename, ctx));
  }

  // Notes (optional; only when includeNotes). Filename matches the term name.
  const notesByTerm = new Map<string, string>();
  for (const [filename, raw] of Object.entries(sources.notes)) {
    const name = path.basename(filename, '.md');
    if (!knownTerms.has(name)) {
      errors.push({ file: filename, line: 1, message: `note refers to unknown term "${name}"` });
      continue;
    }
    const rendered = renderBodyHtml(raw, 1);
    for (const link of rendered.links) {
      if (!knownTerms.has(link.termName)) {
        errors.push({ file: filename, line: link.line, message: `note links to unknown term "${link.termName}"` });
      }
    }
    notesByTerm.set(name, rendered.html);
  }

  // Paths.
  const paths: PathItem[] = [];
  for (const [filename, raw] of Object.entries(sources.paths)) {
    const id = path.basename(filename, '.md');
    const parsed = matter(raw);
    const data = parsed.data as Record<string, unknown>;
    const title = typeof data.title === 'string' ? data.title : id;
    const description = typeof data.description === 'string' ? data.description : '';
    const body = String(parsed.content ?? '');
    const steps: string[] = [];
    let line = bodyStartLine(raw);
    for (const stepLine of body.split('\n')) {
      const m = /^\d+\.\s+(.+)$/.exec(stepLine.trim());
      if (m) steps.push(m[1].trim());
      line++;
    }
    for (const step of steps) {
      if (!knownTerms.has(step)) {
        errors.push({ file: filename, line: 1, message: `path "${id}" refers to unknown term "${step}"` });
      }
    }
    paths.push({ id, title, description, steps });
  }

  // Assemble graph.
  const nodes: Node[] = [];
  const nodeIndex = new Map<string, Node>();
  // Map filename-derived name -> slug. A term may set a display `title` (e.g.
  // "ISO/IEC 27001" for the file "ISO-IEC 27001.md"), whose slug must still
  // match the filename's slug so links resolve.
  const nameToSlug = new Map<string, string>();
  for (const t of parsedTerms) {
    nameToSlug.set(t.name, slugify(t.frontmatter.title ?? t.name));
  }
  for (const t of parsedTerms) {
    const section = t.frontmatter.section ?? curriculumSectionFor.get(t.name) ?? '';
    const node: Node = {
      id: nameToSlug.get(t.name)!,
      name: t.frontmatter.title ?? t.name,
      section,
      description: t.frontmatter.description ?? '',
      degree: 0,
      aliases: t.frontmatter.aliases ?? [],
      tools: t.frontmatter.tools ?? [],
      labs: t.frontmatter.labs ?? [],
      references: t.frontmatter.references ?? [],
      html: t.rendered.html,
      notesHtml: opts.includeNotes ? (notesByTerm.get(t.name) ?? null) : null,
    };
    nodes.push(node);
    nodeIndex.set(node.id, node);
  }

  // Order nodes by section order, then curriculum order.
  const sectionOrder = new Map(SECTIONS.map((s, i) => [s.id, i]));
  const curriculumOrder = new Map(termOrder.map((name, i) => [name, i]));
  nodes.sort((a, b) => {
    const so = sectionOrder.get(a.section) ?? 99;
    const sb = sectionOrder.get(b.section) ?? 99;
    if (so !== sb) return so - sb;
    return (curriculumOrder.get(a.name) ?? 99) - (curriculumOrder.get(b.name) ?? 99);
  });

  // Undirected, de-duplicated links.
  const linkSet = new Set<string>();
  const links: Link[] = [];
  for (const t of parsedTerms) {
    const sourceId = nameToSlug.get(t.name)!;
    for (const l of t.rendered.links) {
      const targetId = nameToSlug.get(l.termName) ?? slugify(l.termName);
      const key = [sourceId, targetId].sort().join('|');
      if (sourceId === targetId) continue; // self-link, ignore
      if (linkSet.has(key)) continue;
      linkSet.add(key);
      links.push({ source: sourceId, target: targetId });
    }
  }

  // Degree.
  for (const l of links) {
    const s = nodeIndex.get(l.source);
    const t = nodeIndex.get(l.target);
    if (s) s.degree++;
    if (t) t.degree++;
  }

  const presentSections = SECTIONS.filter((s) => nodes.some((n) => n.section === s.id));

  const graph: Graph = {
    sections: presentSections,
    nodes,
    links,
    paths: paths.map((p) => ({ ...p, steps: p.steps.map((s) => nameToSlug.get(s) ?? slugify(s)) })),
  };

  // Summary.
  const crossSectionEdgeCount = links.filter((l) => {
    const s = nodeIndex.get(l.source);
    const t = nodeIndex.get(l.target);
    return s && t && s.section !== t.section;
  }).length;

  const sorted = [...nodes].sort((a, b) => b.degree - a.degree);
  const topHubs = sorted.slice(0, 5).map((n) => ({ name: n.name, degree: n.degree }));
  const lowDegree = sorted.filter((n) => n.degree < 2).map((n) => ({ name: n.name, degree: n.degree }));

  const summary: Summary = {
    termCount: nodes.length,
    edgeCount: links.length,
    crossSectionEdgeCount,
    topHubs,
    lowDegree,
  };

  return { graph, errors, summary };
}

export function buildGraphFromDisk(opts: { includeNotes: boolean } = { includeNotes: true }): BuildResult {
  const root = process.cwd();
  const readDir = (dir: string): Record<string, string> => {
    const full = path.join(root, dir);
    const out: Record<string, string> = {};
    if (!fs.existsSync(full)) return out;
    for (const f of fs.readdirSync(full)) {
      if (f.endsWith('.md')) out[path.join(dir, f)] = fs.readFileSync(path.join(full, f), 'utf8');
    }
    return out;
  };

  const curriculumPath = path.join(root, 'content', 'curriculum.md');
  const curriculum = fs.existsSync(curriculumPath) ? fs.readFileSync(curriculumPath, 'utf8') : null;

  return buildGraph(
    {
      curriculum,
      terms: readDir('content/terms'),
      notes: readDir('content/notes'),
      paths: readDir('content/paths'),
    },
    opts,
  );
}

// ---------------------------------------------------------------------------
// CLI entry point
// ---------------------------------------------------------------------------
function printSummary(s: Summary): void {
  console.log('');
  console.log('=== Build summary ===');
  console.log(`Terms:             ${s.termCount}`);
  console.log(`Edges (links):     ${s.edgeCount}`);
  console.log(`Cross-section:     ${s.crossSectionEdgeCount}`);
  console.log(`Top hubs:          ${s.topHubs.map((h) => `${h.name} (${h.degree})`).join(', ') || '—'}`);
  if (s.lowDegree.length) {
    console.log(`Under 2 links:     ${s.lowDegree.map((n) => n.name).join(', ')}`);
  } else {
    console.log('Under 2 links:     none');
  }
}

export function main(): number {
  const includeNotes = process.env.INCLUDE_NOTES !== 'false';
  const { graph, errors, summary } = buildGraphFromDisk({ includeNotes });

  const outDir = path.join(process.cwd(), 'public', 'data');
  fs.mkdirSync(outDir, { recursive: true });
  fs.writeFileSync(path.join(outDir, 'graph.json'), JSON.stringify(graph, null, 2));
  fs.writeFileSync(
    path.join(outDir, 'search-index.json'),
    JSON.stringify(
      graph.nodes.map((n) => ({
        slug: n.id,
        name: n.name,
        aliases: n.aliases,
        description: n.description,
        section: n.section,
      })),
      null,
      2,
    ),
  );

  if (errors.length) {
    console.error('\n=== Validation errors ===');
    for (const e of errors) {
      console.error(`${e.file}:${e.line}: ${e.message}`);
    }
    console.error(`\nBuild failed with ${errors.length} error(s).`);
    return 1;
  }

  printSummary(summary);
  console.log(`\nWrote public/data/graph.json and public/data/search-index.json (INCLUDE_NOTES=${includeNotes}).`);
  return 0;
}

// Run directly only when invoked as a script (not when imported by tests).
if (typeof require !== 'undefined' && require.main === module) {
  process.exitCode = main();
}
