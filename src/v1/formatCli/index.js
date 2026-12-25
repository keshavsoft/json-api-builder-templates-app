const useColor = process.stdout.isTTY !== false && !process.env.NO_COLOR;

const c = {
    reset: useColor ? "\x1b[0m" : "",
    bold: useColor ? "\x1b[1m" : "",
    dim: useColor ? "\x1b[2m" : "",
    green: useColor ? "\x1b[32m" : "",
    yellow: useColor ? "\x1b[33m" : "",
    red: useColor ? "\x1b[31m" : "",
    cyan: useColor ? "\x1b[36m" : ""
};

export function formatCli(report) {
    const lines = [];
    const versionTag = report.inputVersion ? ` ${c.dim}(input ${report.inputVersion})${c.reset}` : "";
    lines.push("");
    lines.push(`${c.bold}${c.cyan}json-api-builder-templates-app${c.reset}${versionTag}`);
    lines.push(`${c.dim}Target: ${report.cwd}${c.reset}`);
    lines.push("");

    if (!report.ok && report.error) {
        lines.push(`  ${c.red}✖ ${report.error}${c.reset}`);
        lines.push("");
        return lines.join("\n");
    }

    if (report.action === "status") {
        for (const g of report.groups) {
            const badge = !g.available
                ? `${c.dim}– unavail ${c.reset}`
                : g.exists
                    ? `${c.green}✔ placed  ${c.reset}`
                    : `${c.yellow}○ ready   ${c.reset}`;
            lines.push(`  ${badge}  ${g.label.padEnd(14)} ${c.dim}${g.target}${c.reset}`);
        }
        lines.push("");
        return lines.join("\n");
    }

    const groups = report.action === "all" ? report.results : [report.result];
    let createdCount = 0;
    let existsCount = 0;

    for (const g of groups) {
        if (!g.ok) {
            lines.push(`  ${c.dim}– skipped  ${g.group} (${g.error})${c.reset}`);
            continue;
        }
        for (const f of g.files) {
            if (f.status === "created") {
                createdCount++;
                lines.push(`  ${c.green}✔ created${c.reset}  ${f.path}`);
            } else {
                existsCount++;
                lines.push(`  ${c.dim}• exists   ${f.path}${c.reset}`);
            }
        }
    }

    lines.push("");
    if (createdCount > 0) {
        lines.push(`${c.green}Done!${c.reset} Created ${createdCount} file(s)${existsCount ? `, ${existsCount} already existed` : ""}.`);
        lines.push(`${c.dim}Next: npx json-api-builder-hook-app${c.reset}`);
    } else if (existsCount > 0) {
        lines.push(`${c.dim}Nothing to create — all ${existsCount} file(s) already exist. Use --force to overwrite.${c.reset}`);
    }
    lines.push("");

    return lines.join("\n");
}
