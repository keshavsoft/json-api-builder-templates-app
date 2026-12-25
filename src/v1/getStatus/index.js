import fs from "node:fs";
import { resolveInsideRoot } from "../shared/index.js";
import { getCanHook } from "../readInput/index.js";

export function getStatus(cwd = process.cwd(), appGroups = []) {
    const canHook = getCanHook();
    return appGroups.map((g) => {
        const files = g.getFiles();
        const exists = files.length > 0 && files.every((rel) => fs.existsSync(resolveInsideRoot(cwd, rel)));
        return {
            key: g.key,
            label: g.label,
            target: g.target,
            slug: g.slug,
            inRules: canHook.includes(g.key),
            available: files.length > 0,
            files,
            exists
        };
    });
}
