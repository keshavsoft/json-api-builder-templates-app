import { getTemplates } from "../readInput/index.js";
import { pickFirstAst, writeAstFile } from "../shared/index.js";

export function placeRoutes(cwd = process.cwd(), options = {}) {
    const ast = pickFirstAst(getTemplates().routes);
    if (!ast) {
        return {
            ok: false,
            group: "routes",
            status: "missing-in-input",
            files: [],
            error: "routes template not found in json-api-builder-input"
        };
    }
    return {
        ok: true,
        group: "routes",
        status: "done",
        files: [writeAstFile(cwd, "routes.js", ast, options)]
    };
}
