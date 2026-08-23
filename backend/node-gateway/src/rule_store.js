import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const rulesPath = path.resolve(
    __dirname,
    "..",
    "config",
    "rules.json"
);

export async function loadRules() {

    const data = await fs.readFile(
        rulesPath,
        "utf-8"
    );

    return JSON.parse(data);
}