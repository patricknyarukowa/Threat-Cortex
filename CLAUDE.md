# CLAUDE.md

AI Security Second Brain — an interactive 3D knowledge graph for AI security, AI red teaming, penetration testing, red teaming, compliance and AI coding.

## Commands

- `npm run build` — validates content and builds the Angular app (runs `tsx scripts/build-graph.ts` first via `prebuild`).
- `npm start` — regenerates graph data (`prestart`) and serves locally.
- `npm test` — runs the build-script unit tests (`tsx --test scripts/build-graph.test.ts`).
- `npm run format` — Prettier.

## Architecture

- `/content/terms/*.md` — one file per term (the source of truth). Filename = term name.
- `/content/notes/*.md` — optional private note per term; filename = term name. Gated by `INCLUDE_NOTES`.
- `/content/paths/*.md` — learning paths (frontmatter `title`/`description` + a numbered list of term names).
- `/content/curriculum.md` — sections and the reading order of terms.
- `/scripts/build-graph.ts` — parses, validates and writes `public/data/graph.json` + `search-index.json`.
- `/src` — Angular app (standalone, signals, zoneless). `3d-force-graph` + three.js.
- `/public/data/*` — generated; gitignored; never edit by hand.

## Content rules (apply to every term)

- Open with a clear one-sentence definition. No hype, no clever openings.
- Explain the mechanism → what it looks like in practice → what to do about it.
- Body 200–400 words; `description` under 140 characters.
- Link related terms inline as `[Term](./Term%20name.md)`, first mention only, and only to terms that exist (the build fails otherwise).
- Use a table when the content is naturally stepped or comparative. End with a two-line `_Usage:_` dialogue.
- Conceptual language only: no working exploit code, no payloads, no step-by-step instructions for attacking systems you don't own. Point to TryHackMe / PortSwigger / Hack The Box.
- Accuracy over coverage; date version-specific facts and link the primary source in `references`.

## Audience (for pitching the content)

Written for someone who codes (C#, ASP.NET, Angular, JavaScript/TypeScript, SQL) but is new to security jargon — a recent Information Systems graduate in South Africa pursuing offensive security. Write for the author first, then other junior security people.

## Decisions (agreed with the user)

- Name: **AI Security Second Brain** ("spacecraft" is a code name only).
- Visual: **living brain** — neural-network aesthetic (curved glowing edges, travelling pulses, breathing node glow, slow auto-rotation, section clusters shaped like lobes). Dark and technical, NOT neon-green-on-black.
- Checkpoints: stop only at the term-list plan and the 5-sample writing review; otherwise build end-to-end.
- Slugs are kebab-case (`prompt-injection`); deep links are `/term/<slug>`.
- Section colours are defined once in `scripts/build-graph.ts` (`SECTIONS`), not in content.

## Build log / lessons learned

- `@types/gray-matter` does not exist on npm; gray-matter ships its own `gray-matter.d.ts`. Install `gray-matter` alone.
- Angular 22 scaffold uses `app.ts`/`app.html`/`app.scss` (no `.component` suffix), and is zoneless + standalone by default.
- `npm install A && npm install B | tail` reports exit 0 even when B fails, because the pipeline returns `tail`'s status. Check package.json to confirm what actually installed.
- YAML frontmatter values containing `: ` (colon-space) must be quoted (e.g. `- name: "OWASP LLM01: Prompt Injection"`), or gray-matter/js-yaml fails with "bad indentation of a sequence entry".
- `3d-force-graph` ships its own types; `linkOpacity()` is a global number, not per-link — dim/highlight links via `linkColor()`/`linkWidth()`/`linkDirectionalParticles()` accessors, and re-apply them (e.g. `g.linkColor(g.linkColor())`) to refresh on state change.
- three.js makes the initial bundle ~1.8 MB raw (416 kB gzip); the Angular budget in `angular.json` is raised to 2 MB warn / 3 MB error, and the per-component style budget to 8 kB / 16 kB (the term panel's markdown typography exceeds the default 4 kB).
- A component class named `Graph` clashes with the `Graph` data type — import it as `Graph as GraphData`.
- Angular's `[innerHTML]` sanitizer strips `data-*` attributes; use `DomSanitizer.bypassSecurityTrustHtml` (safe — content is already sanitized at build time) so `data-slug` term-link anchors survive.
- Angular 22 outputs to `dist/<project>/browser/`; `public/` assets land under `browser/`.
- Headless Chrome needs `--enable-unsafe-swiftshader --use-angle=swiftshader` to run WebGL without a GPU (for screenshots).
- Markdown link targets for term names with parentheses/`&` must encode them: `(`→`%28`, `)`→`%29`, `&`→`%26` (e.g. `[RAG](./Retrieval-augmented%20generation%20%28RAG%29.md)`). Raw `()` in a link target breaks markdown parsing, and `encodeURIComponent` leaves `()` unencoded.
