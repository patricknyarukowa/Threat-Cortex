import { test } from 'node:test';
import assert from 'node:assert/strict';
import { slugify, renderBodyHtml, parseCurriculum, buildGraph } from './build-graph';

const SECTION_TITLES: Record<string, string> = {
  'ai-foundations': 'AI & LLM Foundations',
  'ai-attacks': 'AI Attack Surface',
  'ai-redteam': 'AI Red Teaming & Defence',
  'pentest-method': 'Penetration Testing Methodology',
  'attack-techniques': 'Web, Network & AD Techniques',
  'red-teaming': 'Red Teaming & Adversary Emulation',
  'compliance': 'Compliance & Governance',
};

function filler(words: number): string {
  return Array.from({ length: words }, (_, i) => `word${i}`).join(' ');
}

function curriculum(entries: { section: string; terms: string[] }[]): string {
  return (
    entries
      .map((e) => `## ${e.section} — ${SECTION_TITLES[e.section]}\n${e.terms.map((t) => `- ${t}`).join('\n')}`)
      .join('\n\n') + '\n'
  );
}

function termFile(
  name: string,
  opts: { description?: string; section?: string; body?: string } = {},
): { filename: string; raw: string } {
  const fm: string[] = [];
  if (opts.description !== undefined) fm.push(`description: ${opts.description}`);
  if (opts.section !== undefined) fm.push(`section: ${opts.section}`);
  const raw = `---\n${fm.join('\n')}\n---\n\n${opts.body ?? filler(200)}\n`;
  return { filename: `content/terms/${name}.md`, raw };
}

function build(
  terms: { filename: string; raw: string }[],
  curriculumRaw: string,
  extra: { notes?: Record<string, string>; paths?: Record<string, string> } = {},
) {
  const t: Record<string, string> = {};
  for (const x of terms) t[x.filename] = x.raw;
  return buildGraph(
    { curriculum: curriculumRaw, terms: t, notes: extra.notes ?? {}, paths: extra.paths ?? {} },
    { includeNotes: false },
  );
}

// --- slugify ---
test('slugify lowercases, kebab-cases and strips punctuation', () => {
  assert.equal(slugify('Prompt injection'), 'prompt-injection');
  assert.equal(slugify('OWASP Top 10 (web)'), 'owasp-top-10-web');
  assert.equal(slugify('MITRE ATT&CK'), 'mitre-attck');
});

// --- rendering ---
test('renderBodyHtml rewrites internal links and extracts them', () => {
  const { html, links } = renderBodyHtml('See [Prompt injection](./Prompt%20injection.md).', 1);
  assert.match(html, /class="term-link"/);
  assert.match(html, /data-slug="prompt-injection"/);
  assert.equal(links.length, 1);
  assert.equal(links[0].termName, 'Prompt injection');
});

// --- curriculum parsing ---
test('parseCurriculum parses sections and terms', () => {
  const c = parseCurriculum(curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.equal(c.sections.length, 1);
  assert.equal(c.sections[0].id, 'ai-attacks');
  assert.equal(c.terms.length, 1);
  assert.equal(c.terms[0].name, 'Prompt injection');
});

// --- validation rules (one test each) ---
test('fails when description is missing', () => {
  const t = termFile('Prompt injection', { section: 'ai-attacks' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /missing "description"/.test(e.message)));
});

test('fails when description is 140 characters or longer', () => {
  const t = termFile('Prompt injection', { description: 'a'.repeat(140), section: 'ai-attacks' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /140/.test(e.message)));
});

test('fails when section is missing', () => {
  const t = termFile('Prompt injection', { description: 'A short description.' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /missing "section"/.test(e.message)));
});

test('fails on an unknown section id', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'bogus' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /unknown section id "bogus"/.test(e.message)));
});

test('fails when body is under 200 words', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'ai-attacks', body: 'Too short.' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /at least 200/.test(e.message)));
});

test('fails when a link points to a term that does not exist', () => {
  const t = termFile('Prompt injection', {
    description: 'A short description.',
    section: 'ai-attacks',
    body: `[Ghost](./Ghost.md) ` + filler(200),
  });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /links to unknown term "Ghost"/.test(e.message)));
});

test('fails when a term file is missing from the curriculum', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'ai-attacks' });
  const r = build([t], curriculum([]));
  assert.ok(r.errors.some((e) => /missing from the curriculum/.test(e.message)));
});

test('fails when the curriculum lists a term with no file', () => {
  const r = build([], curriculum([{ section: 'ai-attacks', terms: ['Ghost'] }]));
  assert.ok(r.errors.some((e) => /curriculum lists "Ghost"/.test(e.message)));
});

test('fails when frontmatter section disagrees with the curriculum', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'ai-redteam' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]));
  assert.ok(r.errors.some((e) => /but the curriculum lists/.test(e.message)));
});

test('fails when a path refers to an unknown term', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'ai-attacks' });
  const pathRaw = `---\ntitle: Test path\ndescription: A test.\n---\n1. Ghost\n`;
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]), {
    paths: { 'content/paths/test.md': pathRaw },
  });
  assert.ok(r.errors.some((e) => /refers to unknown term "Ghost"/.test(e.message)));
});

test('fails when a note refers to an unknown term', () => {
  const t = termFile('Prompt injection', { description: 'A short description.', section: 'ai-attacks' });
  const r = build([t], curriculum([{ section: 'ai-attacks', terms: ['Prompt injection'] }]), {
    notes: { 'content/notes/Ghost.md': '# nope\n' },
  });
  assert.ok(r.errors.some((e) => /note refers to unknown term "Ghost"/.test(e.message)));
});

test('builds a valid graph with links and no errors', () => {
  const a = termFile('Prompt injection', {
    description: 'A short description.',
    section: 'ai-attacks',
    body: `See [AI red teaming](./AI%20red%20teaming.md). ` + filler(200),
  });
  const b = termFile('AI red teaming', { description: 'Another short description.', section: 'ai-redteam' });
  const r = build([a, b], curriculum([
    { section: 'ai-attacks', terms: ['Prompt injection'] },
    { section: 'ai-redteam', terms: ['AI red teaming'] },
  ]));
  assert.equal(r.errors.length, 0);
  assert.equal(r.graph.nodes.length, 2);
  assert.equal(r.graph.links.length, 1);
  assert.equal(r.summary.termCount, 2);
  assert.equal(r.summary.edgeCount, 1);
});
