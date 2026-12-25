import printEstree from "estree-printer";

/**
 * Stage 2: Print every matched ESTree Program AST to JS in memory.
 */
export function renderTemplates(plan) {
    return plan.items.map((item) => ({
        key: item.key,
        group: item.group,
        name: item.name,
        targetPath: item.targetPath,
        content: printEstree(item.ast)
    }));
}
