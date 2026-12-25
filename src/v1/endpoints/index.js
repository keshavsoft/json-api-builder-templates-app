import { getTemplates } from "../readInput/index.js";
import { pickFirstAst, writeAstFile } from "../shared/index.js";

export function placeEndpoints(cwd = process.cwd(), options = {}) {
    const templates = getTemplates();
    const ast = pickFirstAst(templates.endPoints || templates.endpoints);
    if (!ast) {
        return {
            ok: false,
            group: "endpoints",
            status: "missing-in-input",
            files: [],
            error: "endPoints template is not defined in json-api-builder-input yet"
        };
    }
    return {
        ok: true,
        group: "endpoints",
        status: "done",
        files: [writeAstFile(cwd, "end-points.js", ast, options)]
    };
}
