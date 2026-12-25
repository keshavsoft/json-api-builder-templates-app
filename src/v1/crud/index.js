import { getTemplates } from "../readInput/index.js";
import { writeAstGroup } from "../shared/index.js";

export function placeCrud(cwd = process.cwd(), options = {}) {
    return writeAstGroup(cwd, "crud", getTemplates().crud?.hono, options);
}
