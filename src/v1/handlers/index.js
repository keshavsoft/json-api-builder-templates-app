import { getTemplates } from "../readInput/index.js";
import { writeAstGroup } from "../shared/index.js";

export function placeHandlers(cwd = process.cwd(), options = {}) {
    return writeAstGroup(cwd, "handlers", getTemplates().handlers, {
        ...options,
        prefix: "handlers"
    });
}
