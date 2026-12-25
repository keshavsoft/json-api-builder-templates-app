import inputPackage from "json-api-builder-input";

export function getInputVersion() {
    return inputPackage?.version || null;
}

export function getCanHook() {
    return inputPackage?.rules?.app?.canHook || [];
}

export function getTemplates() {
    return inputPackage?.templates || {};
}
