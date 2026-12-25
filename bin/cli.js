#!/usr/bin/env node
import { placeAppTemplates } from "../src/index.js";

const rawArgs = process.argv.slice(2);
const force = rawArgs.includes("--force");
const asJson = rawArgs.includes("--json");
const args = rawArgs.filter((arg) => arg !== "--force" && arg !== "--json");

if (args.includes("--help") || args.includes("-h")) {
    console.log("Usage:");
    console.log("  json-api-builder-templates-app                 # place all templates");
    console.log("  json-api-builder-templates-app <group>         # e.g. crud, dataStore, handlers, routes");
    console.log("  json-api-builder-templates-app <item>          # e.g. read, create, update, delete");
    console.log("  json-api-builder-templates-app <group> <item>  # e.g. crud read, dataStore readAll");
    console.log("  Flags: --force  --json");
    process.exit(0);
}

const target = args.length >= 2 ? `${args[0]}/${args[1]}` : (args[0] || "all");
const result = placeAppTemplates({ cwd: process.cwd(), target, force });

if (asJson) {
    console.log(JSON.stringify(result, null, 2));
} else if (!result.ok) {
    console.error(result.error);
    console.error("Available:", result.available.join(", "));
} else {
    for (const f of result.created) console.log(`created  ${f}`);
    for (const f of result.skipped) console.log(`skipped  ${f}`);
    console.log(`Done! Created ${result.created.length}, skipped ${result.skipped.length}.`);
    console.log("Next: npx json-api-builder-hook-app");
}

process.exit(result.ok ? 0 : 1);
