import { discoverTemplates } from "./discoverTemplates/index.js";
import { renderTemplates } from "./renderTemplates/index.js";
import { writeTemplates } from "./writeTemplates/index.js";

/**
 * Clean 3-stage orchestrator:
 * 1. discoverTemplates → read & filter input.templates (all | group | item)
 * 2. renderTemplates   → print ESTree ASTs in memory via estree-printer
 * 3. writeTemplates    → write files once to cwd
 */
export function placeAppTemplates({ cwd = process.cwd(), target = "all", force = false } = {}) {
    const plan = discoverTemplates(target);
    if (plan.items.length === 0) {
        return {
            ok: false,
            cwd,
            target: plan.target,
            inputVersion: plan.inputVersion,
            error: `No template matched "${plan.target}".`,
            available: plan.available,
            created: [],
            skipped: []
        };
    }

    const rendered = renderTemplates(plan);
    const saved = writeTemplates(cwd, rendered, { force });

    return {
        ok: true,
        cwd,
        target: plan.target,
        inputVersion: plan.inputVersion,
        created: saved.created,
        skipped: saved.skipped
    };
}
