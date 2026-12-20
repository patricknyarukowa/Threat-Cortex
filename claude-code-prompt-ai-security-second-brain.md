# Build: AI Security Second Brain

You are building a personal "second brain" for AI security, AI red teaming, penetration testing and red teaming, with a smaller layer of compliance and AI coding. It is an interactive 3D knowledge graph: every term is a node, every link between terms is an edge, and each section is a coloured cluster. Think of it as a mind map that I can explore, study from, and keep growing.

The inspiration is Matt Pocock's AI Coding Dictionary (aicodingdictionary.com, source at github.com/mattpocock/dictionary-of-ai-coding). Copy its architecture only. Do NOT copy any of its definitions, wording, section names, styling or branding: that repo has no licence, so its content is not ours to reuse. Every definition here must be original.

Work in the phases below. Stop at each **CHECKPOINT**, show me what you have, and wait for my go-ahead before continuing.

---

## About me (use this to pitch the content)

- Recent Information Systems honours graduate (University of Pretoria), based in South Africa.
- Programming background: C#, ASP.NET, Angular, JavaScript/TypeScript, SQL.
- Pursuing offensive security: penetration testing and red teaming. I practise on TryHackMe and in a Kali lab.
- Audience: me first, then other junior security people. Write for someone who codes but is new to security jargon.

---

## Architecture (what to build)

```
/content
  /terms          one Markdown file per term (the single source of truth)
  /notes          my personal notes, one optional file per term (same slug)
  /paths          learning paths, one Markdown file per path
  curriculum.md   sections and the reading order of terms
/scripts
  build-graph.ts  reads /content, validates it, writes the generated data
/src              Angular app
/public/data      generated: graph.json, search-index.json (never edited by hand)
```

The app is fully static: no backend and no database. Publishing a new term is just adding a Markdown file and pushing.

### Tech stack

- Angular (latest stable), standalone components, signals, strict TypeScript.
- 3D graph: `3d-force-graph` (three.js underneath), wrapped in one Angular component.
- Markdown: `gray-matter` for frontmatter and `marked` for rendering, with HTML sanitised.
- Build script in TypeScript, run with `tsx`, wired into `npm run build` as a prebuild step.
- Deploy: GitHub Pages via a GitHub Actions workflow on every push to `main`.

---

## Content model

### Term file: `/content/terms/<Term name>.md`

```markdown
---
description: One plain-English sentence, under 140 characters.
section: ai-attacks            # must match a section id in curriculum.md
aliases: [PI]                  # optional
tools: [garak, PyRIT]          # optional: tools tied to this term
labs:                          # optional: practice resources
  - name: TryHackMe – <room name>
    url: https://tryhackme.com/room/<room>
references:                    # optional: authoritative sources
  - name: OWASP Top 10 for LLM Applications
    url: https://genai.owasp.org/
---

Body: 200–400 words.
```

Body rules:

- Open with a clear one-sentence definition. No hype, no clever opening lines.
- Explain the mechanism (how it works), then what it looks like in practice (the symptom a tester or defender would recognise), then what to do about it.
- Link related terms inline as `[Prompt injection](./Prompt%20injection.md)`. Link only the first mention of each term in an entry.
- Use a table when the content is naturally stepped or comparative (phases, severity levels, framework comparisons).
- End with a short `_Usage:_` example: two lines of realistic dialogue between colleagues, e.g. a pentester and a client.
- Describe attacks conceptually, in the language of authorised testing and defence. No working exploit code, no payloads, no step-by-step instructions for attacking systems you don't own. Point to legitimate labs (TryHackMe, PortSwigger Web Security Academy, Hack The Box) for hands-on practice.
- Accuracy matters more than coverage. Prefer stable, well-established facts. Where something is version-specific or changes over time (a framework's version, a law's enforcement dates), name the version and date it in the text, and link the primary source in `references`. If you are not sure of a fact, leave it out and list it for me to check.

### Curriculum: `/content/curriculum.md`

```markdown
## ai-foundations — AI & LLM Foundations
- Large language model
- Token
...
```

The section id comes before the em-dash and the display title after it. The order of sections and terms is the suggested reading order.

### Personal notes: `/content/notes/<Term name>.md`

Free-form Markdown: my own notes, commands I've practised in my lab, links and lessons learned. Shown in its own tab in the term panel. Add an environment flag `INCLUDE_NOTES` (default `true` locally, `false` in the public GitHub Pages build) so my private notes are never published unless I choose to.

### Learning paths: `/content/paths/<path-id>.md`

```markdown
---
title: Zero to AI red teamer
description: One-line summary.
---
1. Large language model
2. System prompt
3. Prompt injection
...
```

An ordered list of term names. The build fails if a listed term doesn't exist.

---

## Sections and scope (about 60 terms)

The weighting is deliberate: security first, with AI coding as a light foundation only.

| # | Section id | Title | Approx. terms | Covers |
|---|---|---|---|---|
| 1 | ai-foundations | AI & LLM Foundations | 7 | Just enough AI/AI-coding background: LLM, token, context window, system prompt, agent, tool call, MCP, RAG |
| 2 | ai-attacks | AI Attack Surface | 12 | Prompt injection (direct and indirect), jailbreak, data poisoning, model extraction, training-data extraction, excessive agency, insecure output handling, AI supply chain, OWASP Top 10 for LLM Applications, MITRE ATLAS |
| 3 | ai-redteam | AI Red Teaming & Defence | 8 | AI red teaming, LLM guardrails, evals, AI threat modelling, garak, PyRIT, human-in-the-loop, model cards |
| 4 | pentest-method | Penetration Testing Methodology | 10 | Scope, rules of engagement, reconnaissance, enumeration, vulnerability assessment vs penetration test, exploitation, privilege escalation, post-exploitation, reporting, CVSS |
| 5 | attack-techniques | Web, Network & AD Techniques | 8 | OWASP Top 10 (web), injection, broken access control, password attacks, Active Directory, Kerberoasting, lateral movement, persistence |
| 6 | red-teaming | Red Teaming & Adversary Emulation | 7 | Red team vs pentest, adversary emulation, MITRE ATT&CK, TTPs, C2, OPSEC, purple teaming, assumed breach |
| 7 | compliance | Compliance & Governance | 9 | POPIA (South Africa), ISO/IEC 27001, NIST CSF 2.0, PCI DSS, SOC 2, EU AI Act, NIST AI RMF, ISO/IEC 42001, authorisation and legal limits of testing |

These are starting points. Propose the final list yourself, checking for gaps and overlaps. Every term should link to at least two others, and sections should cross-link heavily: for example, Prompt injection ↔ Rules of engagement ↔ POPIA ↔ Reporting. Those cross-links are what make it a second brain and not just a glossary.

Starter learning paths (propose others if useful):

1. **Zero to AI red teamer**
2. **Junior pentester fundamentals**
3. **Compliance for security testers**: what a South African pentester must know about POPIA, scope and authorisation

---

## Build script: `scripts/build-graph.ts`

It must:

1. Parse every term file, `curriculum.md`, every path and (when `INCLUDE_NOTES` is true) every note.
2. Validate, and fail the build with a clear file:line message, when:
   - a link points to a term that doesn't exist
   - a term is missing from the curriculum, or the curriculum lists a missing term
   - a section id is unknown
   - `description` is missing or 140 characters or longer
   - a body is under 200 words
   - a path or note refers to an unknown term
3. Write `public/data/graph.json`:
   ```json
   {
     "sections": [{ "id": "", "title": "", "order": 0, "color": "" }],
     "nodes": [{ "id": "slug", "name": "", "section": "", "description": "",
                 "degree": 0, "aliases": [], "tools": [], "labs": [], "references": [],
                 "html": "", "notesHtml": null }],
     "links": [{ "source": "slug", "target": "slug" }],
     "paths": [{ "id": "", "title": "", "description": "", "steps": ["slug"] }]
   }
   ```
   Links are undirected and de-duplicated. `degree` is each node's connection count.
4. Write `public/data/search-index.json` with the name, aliases, description and section of every node.
5. Print a summary: term count, edge count, cross-section edge count, the top 5 hubs, and any terms with fewer than 2 links (as warnings).

---

## The app

### Main view: the 3D graph

- Full-screen dark canvas. Nodes are coloured by section (one accessible, distinct colour per section), sized by `degree`, and labelled with the term name on hover.
- Clicking a node flies the camera smoothly to it, highlights the node and its direct neighbours, dims everything else, and opens the term panel.
- Clicking empty space clears the selection.
- A section legend that toggles each section's visibility.
- A "focus mode" that shows only the selected node and its neighbours.

### Term panel (slides in from the right)

- Name, section chip, description, and the rendered body. Inline term links select that node in the graph.
- Tabs: **Definition** · **Connections** (neighbours, grouped by section) · **Tools & Labs** · **References** · **My Notes** (only when notes exist and are included).
- A "Previous / Next in reading order" control that follows the curriculum.

### Search

- A command-palette-style search (`/` or `Ctrl+K`) over names, aliases and descriptions, with fuzzy matching. Selecting a result flies to the node.

### Learning paths

- A paths menu. Picking a path highlights its terms in order, draws the route between them, and adds a step-by-step "Next term" control.
- Progress is saved per browser in `localStorage`, wrapped in try/catch: each term can be marked "learned", and the node shows a subtle ring when it is.

### Deep links

- `/term/<slug>` and `/path/<path-id>` routes, so I can share a link straight to a term.

### Fallback, accessibility and SEO

- Detect WebGL at startup. Without it, show a clean list view: sections, terms, search and the same term panel.
- Always render every term's name and description in the page HTML as a `<dl>` per section, inside an `<article>`, visually hidden behind the graph. Search engines and screen readers then get the full content.
- Keyboard navigable, visible focus states, `prefers-reduced-motion` respected (no camera fly animation).
- Title, meta description and Open Graph tags.

### Look and feel

- Dark, technical, readable: think a calm security operations console, not a hacker cliché. No neon green on black, no Matrix rain.
- Good typography for long reading in the panel. Mobile: graph on top, panel as a bottom sheet.

---

## Quality bar

- `npm run build` passes with zero validation errors.
- Lint and format are configured (ESLint, Prettier).
- Unit tests for the build script's parsing and validation, with at least one test per validation rule.
- A short `README.md`: what this is, how to add a term, how to add a note, how to add a path, how to run locally, how deployment works.
- A `CLAUDE.md` holding the content rules above, so future sessions keep the same style.
- Lighthouse accessibility score of 90 or above for the list view.

---

## Phases and checkpoints

1. **Plan.** Propose the final term list (about 60), grouped by section, plus the 3 learning paths. Flag anything you're unsure belongs in scope. **CHECKPOINT**: wait for my approval of the list.
2. **Scaffold.** Set up the repo, the Angular app, the build script with validation and tests, and 5 sample terms (one from each of 5 sections) plus one sample note. Show me the build summary. **CHECKPOINT**: I review the writing style on the 5 samples.
3. **Graph UI.** Build the 3D graph, the term panel, search and the WebGL fallback using the sample data. **CHECKPOINT**: I try it locally (`npm start`).
4. **Content.** Write the remaining terms one section at a time, running the build after each section so every link resolves. After each section, list any facts I should check against primary sources. **CHECKPOINT** after sections 2, 4 and 7.
5. **Paths, progress and polish.** Learning paths, progress tracking, deep links, mobile layout, accessibility pass.
6. **Deploy.** GitHub Actions workflow to GitHub Pages with `INCLUDE_NOTES=false`. Give me the steps for enabling Pages on the repo. **CHECKPOINT**: final review.

Throughout: commit after each phase with a clear message, and don't push or deploy anything without asking me first.
