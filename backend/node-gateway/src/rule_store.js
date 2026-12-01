import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { randomUUID } from "node:crypto";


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
// Save rules
// --------------------------------------------------

async function saveRules(rules) {

    await fs.writeFile(
        rulesPath,
        JSON.stringify(
            rules,
            null,
            4
        ),
        "utf-8"
    );
}


// --------------------------------------------------
// Load rules
// --------------------------------------------------

export async function loadRules() {

    const data =
        await fs.readFile(
            rulesPath,
            "utf-8"
        );

    const rules = JSON.parse(data);

    let modified = false;


    // Assign IDs to existing rules

    for (const rule of rules) {

        if (!rule.id) {

            rule.id = randomUUID();

            modified = true;
        }
    }


    // Save migrated rules

    if (modified) {

        await saveRules(rules);
    }

    return rules;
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

    const newRule = {
        ...rule,
        id: randomUUID()
    };

    rules.push(newRule);

    await saveRules(rules);

    return newRule;
}


// --------------------------------------------------
// Delete rule
// --------------------------------------------------

export async function deleteRule(id) {

    const rules =
        await loadRules();

    const index =
        rules.findIndex(
            rule => rule.id === id
        );

    if (index === -1) {

        return false;
    }

    rules.splice(index, 1);

    await saveRules(rules);

    return true;
}
// --------------------------------------------------
// Update rule
// --------------------------------------------------

export async function updateRule(id, updatedRule) {

    const rules =
        await loadRules();

    const index =
        rules.findIndex(
            rule => rule.id === id
        );

    if (index === -1) {
        return null;
    }

    rules[index] = {
        ...updatedRule,
        id: id
    };

    await saveRules(rules);

    return rules[index];
}