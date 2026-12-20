# AI Security Second Brain

An interactive 3D knowledge graph for **AI security, AI red teaming, penetration testing, red teaming and compliance**. Every term is a node in a living, animated "brain" — coloured by section, sized by how connected it is — and every cross-link is an edge between them. Explore the graph, search it, follow learning paths, and keep private notes on each term.

The app is fully static: content lives in Markdown files, a build script validates and renders them into `public/data/graph.json`, and an Angular app draws the graph. No backend, no database.

## Contents

- **63 terms** across 7 sections — AI foundations → AI attacks → AI red teaming → pentest methodology → web/network/AD techniques → red teaming → compliance.
- **5 learning paths** with step-by-step navigation and route highlighting.
- Per-term **private notes** (gated behind `INCLUDE_NOTES`).
- **Progress tracking** ("learned" markers, saved in your browser).

## Run locally

```bash
npm install
npm start        # regenerates data, then serves at http://localhost:4200
```

`npm start` runs the content build (`prestart`) and then `ng serve`.

## Build and test

```bash
npm run build    # validates content, then production build
npm test         # build-script unit tests
```

## Adding content

### Add a term

Create `/content/terms/<Term name>.md`:

```markdown
---
description: One plain-English sentence, under 140 characters.
section: ai-attacks            # one of the section ids in curriculum.md
aliases: [PI]                  # optional
tools: [garak]                 # optional
labs:                          # optional
  - name: TryHackMe – Room
    url: https://tryhackme.com/room/example
references:                    # optional
  - name: "OWASP LLM01: Prompt Injection"
    url: https://genai.owasp.org/
---

Body: 200–400 words. Open with a one-sentence definition, then mechanism,
what it looks like in practice, what to do about it, and a two-line _Usage:_
dialogue. Link related terms inline as [Prompt injection](./Prompt%20injection.md).
```

Then list the term under its section in `/content/curriculum.md`. The build fails if a term is missing from the curriculum, a link points to a missing term, or a body is under 200 words.

### Add a private note

Create `/content/notes/<Term name>.md` (same filename as the term). Notes are only built when `INCLUDE_NOTES` is not `false`.

### Add a learning path

Create `/content/paths/<path-id>.md`:

```markdown
---
title: Zero to AI red teamer
description: One-line summary.
---
1. Large language model
2. Prompt injection
3. AI red teaming
```

Each numbered step must be an existing term.

## Deployment

A GitHub Actions workflow (`.github/workflows/deploy.yml`) builds the site with `INCLUDE_NOTES=false` and publishes it to GitHub Pages on every push to `main`.

To enable it:

1. Push this repository to GitHub.
2. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
3. Push to `main` (or run the workflow from the **Actions** tab). The site appears at `https://<user>.github.io/<repo>/`.

Private notes are never published, because the deploy build sets `INCLUDE_NOTES=false`.

## Content rules

See [`CLAUDE.md`](./CLAUDE.md) for the full style guide (original wording, no exploit code, audience, and build-script lessons learned).
