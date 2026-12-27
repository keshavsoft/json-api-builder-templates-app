# json-api-builder-templates-app

[![npm version](https://badge.fury.io/js/json-api-builder-templates-app.svg)](https://www.npmjs.com/package/json-api-builder-templates-app) [![docs](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/json-api-builder-templates-app/)

Place **`app`-layer template files** (`routes.js`, `create.js`, `read.js`, `update.js`, `delete.js`, `handlers/*`, `dataStore/*`) right into `process.cwd()` — all at once, by group, or **one single file at a time**.

## Quick Start (`npx`)

```bash
cd my-hono-api

npx json-api-builder-templates-app                 # place all templates (11 files)
npx json-api-builder-templates-app crud            # place create.js, read.js, update.js, delete.js
npx json-api-builder-templates-app read            # place ONLY read.js
npx json-api-builder-templates-app crud read       # place ONLY read.js
npx json-api-builder-templates-app dataStore readAll
```

Add `--force` to overwrite existing files or `--json` for machine-readable output.

## The Story (3 Clean Stages)

Every template is discovered dynamically from [`json-api-builder-input`](https://github.com/keshavsoft/json-api-builder-input) — **zero hardcoded lists** — and printed to crisp JavaScript with [`estree-printer`](https://github.com/keshavsoft/estree-printer):

1. **`discoverTemplates`** — walks `input.templates` and filters by `all`, `<group>`, `<item>`, or `<group>/<item>`.
2. **`renderTemplates`** — prints each matched ESTree `Program` AST to JavaScript in memory.
3. **`writeTemplates`** — writes the rendered files once to `cwd` (safely skipping existing files unless `--force` is passed).

## Programmatic Usage

```js
import { placeAppTemplates } from "json-api-builder-templates-app";

const result = placeAppTemplates({
    cwd: process.cwd(),
    target: "read", // "all" | "crud" | "read" | "crud/read" | "dataStore/readAll"
    force: false
});

console.log(result.created, result.skipped);
```

## Structure

```text
json-api-builder-templates-app/
├── bin/cli.js                  # npx CLI entry
├── src/
│   ├── index.js                # Root barrel exporting ./v2/
│   ├── v1/                     # Previous version preserved
│   └── v2/
│       ├── index.js            # Pure 3-stage orchestrator
│       ├── discoverTemplates/  # Stage 1: input.templates lookup & filter
│       ├── renderTemplates/    # Stage 2: AST -> JS via estree-printer
│       └── writeTemplates/     # Stage 3: Safe disk writer
└── docs/index.html             # GitHub Pages docs
```

---

Next step in the workflow: wire the placed files into `app.js` with [`json-api-builder-hook-app`](https://www.npmjs.com/package/json-api-builder-hook-app), or launch the full browser studio with [`json-api-builder-http`](https://www.npmjs.com/package/json-api-builder-http).
