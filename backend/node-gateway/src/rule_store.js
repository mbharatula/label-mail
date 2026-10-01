import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";


const __filename =
    fileURLToPath(import.meta.url);

const __dirname =
    path.dirname(__filename);


const rulesPath =
    path.resolve(
        __dirname,
        "..",
        "rules",
        "rules.json"
    );


// --------------------------------------------------
// Load rules
// --------------------------------------------------

export async function loadRules() {

    console.log(
        "Loading rules from:",
        rulesPath
    );

    const data =
        await fs.readFile(
            rulesPath,
            "utf-8"
        );

    return JSON.parse(data);
}


// --------------------------------------------------
// Get rules
// --------------------------------------------------

export async function getRules() {

    return loadRules();
}


// --------------------------------------------------
// Add rule
// --------------------------------------------------

export async function addRule(rule) {

    const rules =
        await loadRules();

    rules.push(rule);

    await fs.writeFile(
        rulesPath,
        JSON.stringify(
            rules,
            null,
            4
        ),
        "utf-8"
    );

    return rule;
}