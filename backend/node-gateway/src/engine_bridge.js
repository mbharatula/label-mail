import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const enginePath = path.resolve(
  __dirname,
  "..",
  "..",
  "cpp-engine",
  "build",
  "email_engine.exe",
);

if (!fs.existsSync(enginePath)) {
  throw new Error(`C++ engine binary not found at ${enginePath}`);
}

export function evaluateEmail(email, rules) {

    return new Promise((resolve, reject) => {

        const engine = spawn(enginePath);

        const timeout = setTimeout(() => {

            engine.kill();

            reject(
                new Error("C++ engine timed out")
            );

        }, 5000);

        let output = "";
        let errorOutput = "";

        engine.stdout.on("data", (data) => {
            output += data.toString();
        });

        engine.stderr.on("data", (data) => {
            errorOutput += data.toString();
        });

        engine.on("error", (error) => {

            clearTimeout(timeout);

            reject(error);
        });

        engine.on("close", (code) => {

            clearTimeout(timeout);

            if (code !== 0) {

                reject(
                    new Error(
                        errorOutput ||
                        `C++ engine exited with code ${code}`
                    )
                );

                return;
            }

            try {

                const result = JSON.parse(output);

                resolve(result);

            } catch {

                reject(
                    new Error(
                        "Invalid JSON received from C++ engine"
                    )
                );
            }
        });

        const request = JSON.stringify({
            email,
            rules
        });

        engine.stdin.write(request);
        engine.stdin.end();
    });
}
