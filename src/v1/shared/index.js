import fs from "node:fs";
import path from "node:path";
import printEstree from "estree-printer";

export const isProgramAst = (v) =>
    Boolean(v && typeof v === "object" && v.type === "Program" && Array.isArray(v.body));

export function pickFirstAst(node) {
    if (!node || typeof node !== "object") return null;
    if (isProgramAst(node)) return node;
    for (const val of Object.values(node)) {
        const found = pickFirstAst(val);
        if (found) return found;
    }
    return null;
}

export function resolveInsideRoot(cwd, relPath = "") {
    const root = path.resolve(cwd);
    const resolved = path.resolve(root, relPath);
    const relative = path.relative(root, resolved);
    if (relative.startsWith("..") || path.isAbsolute(relative)) {
        throw new Error(`Path escapes target rootDir: ${relPath}`);
    }
    return resolved;
}

export function writeAstFile(cwd, relPath, ast, { force = false } = {}) {
    const normalized = relPath.replace(/\\/g, "/");
    const absPath = resolveInsideRoot(cwd, normalized);
    if (!force && fs.existsSync(absPath)) {
        return { path: normalized, status: "exists" };
    }
    fs.mkdirSync(path.dirname(absPath), { recursive: true });
    fs.writeFileSync(absPath, printEstree(ast), "utf8");
    return { path: normalized, status: "created" };
}

export function writeAstGroup(cwd, group, map, { prefix = "", force = false } = {}) {
    if (!map || typeof map !== "object") {
        return {
            ok: false,
            group,
            status: "missing-in-input",
            files: [],
            error: `${group} templates not found in json-api-builder-input`
        };
    }

    const entries = Object.entries(map).filter(([, ast]) => isProgramAst(ast));
    if (entries.length === 0) {
        return {
            ok: false,
            group,
            status: "missing-in-input",
            files: [],
            error: `No Program AST templates found for ${group} in json-api-builder-input`
        };
    }

    const files = entries.map(([name, ast]) => {
        const fileName = name.endsWith(".js") ? name : `${name}.js`;
        const relPath = prefix ? path.posix.join(prefix, fileName) : fileName;
        return writeAstFile(cwd, relPath, ast, { force });
    });

    return { ok: true, group, status: "done", files };
}
