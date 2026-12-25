#!/usr/bin/env node
import { placeAppTemplates, formatCli, APP_GROUPS } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes("--force");
const asJson = rawArgs.includes("--json");
const args = rawArgs.filter((arg) => arg !== "--force" && arg !== "--json");

if (args.includes("--help") || args.includes("-h")) {
    const slugs = APP_GROUPS.map((g) => g.slug).join(", ");
    console.log("Usage:");
    console.log("  json-api-builder-templates-app [--force] [--json]");
    console.log("  json-api-builder-templates-app status [--json]");
    console.log("  json-api-builder-templates-app <group> [place] [--force] [--json]");
    console.log("");
    console.log(`Groups: ${slugs}`);
    process.exit(0);
}

const [group = "all", action] = args;
if (action && action !== "place") {
    console.error(`Unknown action: "${action}". Expected "place".`);
    process.exit(1);
}

const result = placeAppTemplates({ cwd: process.cwd(), group, force });
console.log(asJson ? JSON.stringify(result, null, 2) : formatCli(result));
process.exit(result.ok ? 0 : 1);
