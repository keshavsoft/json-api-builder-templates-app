# json-api-builder-templates-app

[![npm version](https://img.shields.io/npm/v/json-api-builder-templates-app)](https://www.npmjs.com/package/json-api-builder-templates-app) [![docs](https://img.shields.io/badge/docs-GitHub%20Pages-0f766e)](https://keshavsoft.github.io/json-api-builder-templates-app/)

Place app-layer template files (`routes.js`, CRUD handlers, `handlers/`, `dataStore/`, `end-points.js`) directly inside `process.cwd()`, powered by ESTree AST templates from [`json-api-builder-input`](https://github.com/keshavsoft/json-api-builder-input) and [`estree-printer`](https://www.npmjs.com/package/estree-printer). Zero hardcoded templates.

## Quick Start (`npx`)

```bash
cd my-hono-api
npx json-api-builder-templates-app status
npx json-api-builder-templates-app crud
```

Or place all available app-layer template groups at once:

```bash
npx json-api-builder-templates-app
```

Individual groups:

```bash
npx json-api-builder-templates-app routes
npx json-api-builder-templates-app crud
npx json-api-builder-templates-app handlers
npx json-api-builder-templates-app dataStore
npx json-api-builder-templates-app endpoints
```

Flags: `--force` (overwrite existing files), `--json` (print raw JSON).

## Ecosystem

- [`json-api-builder-input`](https://github.com/keshavsoft/json-api-builder-input) — Versioned JSON configs, starter files, and ESTree templates
- [`json-api-builder-init`](https://github.com/keshavsoft/json-api-builder-init) — Initialize starter files & folders in `process.cwd()`
- [`json-api-builder-templates-app`](https://github.com/keshavsoft/json-api-builder-templates-app) — Place app-layer templates beside `app.js`
- [`json-api-builder-hook-app`](https://github.com/keshavsoft/json-api-builder-hook-app) — Discover and wire hookable files into `app.js`
- [`json-api-builder-http`](https://github.com/keshavsoft/json-api-builder-http) — HTTP server & studio UI
# json-api-builder-templates-app
