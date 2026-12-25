import input from "json-api-builder-input";

const isProgramAst = (node) =>
    Boolean(node && typeof node === "object" && node.type === "Program" && Array.isArray(node.body));

function collectTemplates(node, prefix = [], out = []) {
    if (!node || typeof node !== "object") return out;

    if (isProgramAst(node)) {
        const group = prefix[0] || "root";
        const name = prefix[prefix.length - 1] || "index";
        const fileName = name.endsWith(".js") ? name : `${name}.js`;
        // crud/hono/<name> -> <name>.js in root; routes -> routes.js in root; others -> <group>/<name>.js
        const targetPath = group === "routes" || group === "crud" ? fileName : `${group}/${fileName}`;
        out.push({ key: prefix.join("/"), group, name, targetPath, ast: node });
        return out;
    }

    for (const [key, value] of Object.entries(node)) {
        if (key === "app") continue; // app.js is placed by Boilerplate/Init, not templates-app
        collectTemplates(value, [...prefix, key], out);
    }

    return out;
}

/**
 * Stage 1: Discover templates directly from json-api-builder-input.
 * Supports: "all" | "<group>" | "<item>" | "<group>/<item>".
 */
export function discoverTemplates(target = "all") {
    const all = collectTemplates(input?.templates || {});
    const normalized = String(target || "all").trim();

    if (!normalized || normalized === "all") {
        return { target: "all", inputVersion: input?.version || "unknown", items: all, available: all.map((i) => i.key) };
    }

    const matched = all.filter(
        (item) =>
            item.group === normalized ||
            item.name === normalized ||
            item.key === normalized ||
            `${item.group}/${item.name}` === normalized
    );

    return {
        target: normalized,
        inputVersion: input?.version || "unknown",
        items: matched,
        available: all.map((i) => i.key)
    };
}
