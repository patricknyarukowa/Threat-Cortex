# AI Security Second Brain

An interactive 3D knowledge graph for AI security and offensive security. Every term is a node in a living, animated brain — coloured by section, sized by how connected it is — and every cross-link is an edge you can explore, search and follow. Fully static: no backend, no database.

**This is a personal portfolio project.** The content is my own study notes, written for people who code but are new to security jargon.

![The brain — a rotating 3D graph of 63 security terms](docs/demo.gif)

## What it does

- **The 3D brain:** 63 terms across 7 sections, drawn with three.js. Nodes are coloured by section, sized by how connected they are, with glowing curved edges and pulses travelling along them. Click a node to fly to it and open its panel; press `Esc` or click empty space to return to the whole brain.
- **Term panel:** each term opens with its definition, connections grouped by section, tools and practice labs, references, and a private "My notes" tab.
- **Search:** a command-palette search (`Ctrl+K` or `/`) over names, aliases and descriptions, with fuzzy matching.
- **Learning paths:** five guided paths (e.g. "Zero to AI red teamer") that draw a route through the graph and step you through it.
- **Progress:** mark terms as learned — it's saved in your browser and shown as a ring around the node.
- **Private notes:** personal notes per term, gated behind `INCLUDE_NOTES` so they're never built into the public site.
- **WebGL fallback:** without WebGL it falls back to a plain list view.

| | |
|---|---|
| ![A selected term with its panel open](docs/screenshots/term.png) | ![The full brain](docs/screenshots/hero.png) |

<p>
  <img src="docs/screenshots/phone.png" alt="The brain on a phone" width="240">
</p>

## Tech stack

| Layer     | Technology                                 | Where                          |
|-----------|---------------------------------------------|--------------------------------|
| UI        | Angular 22 (standalone, signals, zoneless)  | `src/`                         |
| 3D graph  | three.js via `3d-force-graph`               | `src/app/graph/`               |
| Content   | Markdown + YAML frontmatter                 | `content/`                     |
| Build     | TypeScript, run with `tsx`                  | `scripts/build-graph.ts`       |
| Rendering | `marked` + `sanitize-html`                  | `scripts/build-graph.ts`       |
| Tests     | Node's built-in test runner (`tsx --test`)  | `scripts/build-graph.test.ts`  |
| Deploy    | GitHub Actions → GitHub Pages               | `.github/workflows/deploy.yml` |

## Technical highlights

- **Content is validated at build time.** The build script fails with a `file:line` message when a link points to a missing term, a term is missing from the curriculum, a description is 140+ characters, or a body is under 200 words.
- **One test per validation rule.** `scripts/build-graph.test.ts` covers every rule (15 tests).
- **Rendered content is sanitised.** Term bodies go through `marked` then `sanitize-html` with a strict tag/attribute whitelist, so nothing rendered from Markdown can execute.
- **The graph is a living brain.** Curved links, travelling pulses, breathing glow and slow auto-rotation — and it respects `prefers-reduced-motion`.
- **Deep links.** Every term has a shareable URL (`#/term/prompt-injection`) and so does every path (`#/path/zero-to-ai-red-teamer`).
- **Progress lives in the browser.** "Learned" markers persist in `localStorage`, wrapped in try/catch so they can't break the app.

## Run it

You need [Node.js](https://nodejs.org) — nothing else, there's no database or backend.

```bash
npm install      # first time only
npm start        # http://localhost:4200
```

## Tests and build

```bash
npm test         # build-script unit tests
npm run lint     # ESLint
npm run build    # validates content, then a production build
```

## Adding content

- **A term:** add `/content/terms/<Term name>.md` (YAML frontmatter + a 200–400 word body), then list it in `/content/curriculum.md`. The build validates every link.
- **A private note:** add `/content/notes/<Term name>.md`.
- **A learning path:** add `/content/paths/<path-id>.md` with a numbered list of existing terms.

See `CLAUDE.md` for the full content rules.

## Structure

```
content/     terms, notes, paths and curriculum (the knowledge base)
scripts/     the build script and its tests
src/         the Angular app
public/      favicon and generated data
docs/        screenshots and the demo gif
```

## Deployment

`.github/workflows/deploy.yml` builds the site with `INCLUDE_NOTES=false` and publishes it to GitHub Pages on every push to `main`. Enable it under **Settings → Pages → Source: GitHub Actions**.

## Not production ready, on purpose

- Notes and progress are stored in the browser, so they don't sync between devices.
- No accounts or auth — it's a personal knowledge base, not a multi-user product.
- Deployment is a static GitHub Pages site, so there's no server-side anything.

## Credits

The graph is drawn with [three.js](https://threejs.org/) and [3d-force-graph](https://github.com/vasturiano/3d-force-graph). The Markdown-and-graph architecture is inspired by [Matt Pocock's AI Coding Dictionary](https://github.com/mattpocock/dictionary-of-ai-coding), but every definition here is original. Fonts are system fonts.

## Licence

The code is under the [MIT Licence](LICENSE).
