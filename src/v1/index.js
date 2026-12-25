import { getInputVersion, getTemplates } from "./readInput/index.js";
import { isProgramAst } from "./shared/index.js";
import { placeRoutes } from "./routes/index.js";
import { placeEndpoints } from "./endpoints/index.js";
import { placeCrud } from "./crud/index.js";
import { placeHandlers } from "./handlers/index.js";
import { placeDataStore } from "./dataStore/index.js";
import { getStatus } from "./getStatus/index.js";
import { formatCli } from "./formatCli/index.js";

export const APP_GROUPS = Object.freeze([
    {
        key: "routes",
        label: "Routes",
        target: "routes.js",
        slug: "routes",
        handler: placeRoutes,
        getFiles: () => (isProgramAst(getTemplates().routes) ? ["routes.js"] : [])
    },
    {
        key: "endpoints",
        label: "EndPoints",
        target: "end-points.js",
        slug: "endpoints",
        handler: placeEndpoints,
        getFiles: () => {
            const t = getTemplates();
            return t.endPoints || t.endpoints ? ["end-points.js"] : [];
        }
    },
    {
        key: "crud",
        label: "CRUD (hono)",
        target: "create.js, read.js, update.js, delete.js",
        slug: "crud",
        handler: placeCrud,
        getFiles: () =>
            Object.entries(getTemplates().crud?.hono || {})
                .filter(([, ast]) => isProgramAst(ast))
                .map(([name]) => (name.endsWith(".js") ? name : `${name}.js`))
    },
    {
        key: "handlers",
        label: "Handlers",
        target: "handlers/",
        slug: "handlers",
        handler: placeHandlers,
        getFiles: () =>
            Object.entries(getTemplates().handlers || {})
                .filter(([, ast]) => isProgramAst(ast))
                .map(([name]) => `handlers/${name.endsWith(".js") ? name : `${name}.js`}`)
    },
    {
        key: "dataStore",
        label: "DataStore",
        target: "dataStore/",
        slug: "dataStore",
        handler: placeDataStore,
        getFiles: () =>
            Object.entries(getTemplates().dataStore || {})
                .filter(([, ast]) => isProgramAst(ast))
                .map(([name]) => `dataStore/${name.endsWith(".js") ? name : `${name}.js`}`)
    }
]);

export function placeAppTemplates({ cwd = process.cwd(), group = "all", force = false } = {}) {
    const inputVersion = getInputVersion();

    if (group === "status") {
        return {
            ok: true,
            cwd,
            inputVersion,
            action: "status",
            groups: getStatus(cwd, APP_GROUPS)
        };
    }

    if (!group || group === "all") {
        const available = APP_GROUPS.filter((g) => g.getFiles().length > 0);
        const results = available.map((g) => g.handler(cwd, { force }));
        return {
            ok: results.every((r) => r.ok !== false),
            cwd,
            inputVersion,
            action: "all",
            results
        };
    }

    const found = APP_GROUPS.find((g) => g.key === group || g.slug === group);
    if (!found) {
        const valid = APP_GROUPS.map((g) => g.slug).join(", ");
        return {
            ok: false,
            cwd,
            inputVersion,
            action: "place",
            error: `Unknown template group: "${group}". Valid groups: ${valid}`
        };
    }

    const result = found.handler(cwd, { force });
    return {
        ok: result.ok !== false,
        cwd,
        inputVersion,
        action: "place",
        result
    };
}

export {
    placeRoutes,
    placeEndpoints,
    placeCrud,
    placeHandlers,
    placeDataStore,
    getStatus,
    formatCli
};
