import { getTemplates } from "../readInput/index.js";
import { writeAstGroup } from "../shared/index.js";

export function placeDataStore(cwd = process.cwd(), options = {}) {
    return writeAstGroup(cwd, "dataStore", getTemplates().dataStore, {
        ...options,
        prefix: "dataStore"
    });
}
