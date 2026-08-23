import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import http from "node:http";

import { google } from "googleapis";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const configDirectory = path.resolve(
    __dirname,
    "..",
    "config"
);

const credentialsPath = path.join(
    configDirectory,
    "credentials.json"
);

const tokenPath = path.join(
    configDirectory,
    "token.json"
);

const SCOPES = [
    "https://www.googleapis.com/auth/gmail.metadata"
];

async function loadCredentials() {

    const data = await fs.readFile(
        credentialsPath,
        "utf-8"
    );

    const credentials = JSON.parse(data);

    return credentials.installed;
}

async function loadToken() {

    try {

        const data = await fs.readFile(
            tokenPath,
            "utf-8"
        );

        return JSON.parse(data);

    } catch {

        return null;
    }
}

async function saveToken(tokens) {

    await fs.writeFile(
        tokenPath,
        JSON.stringify(tokens, null, 2)
    );
}

async function authorizeWithBrowser(credentials) {

    const server = http.createServer();

    await new Promise((resolve) => {
        server.listen(0, "127.0.0.1", resolve);
    });

    const port = server.address().port;

    const redirectUri =
        `http://127.0.0.1:${port}`;

    const oauth2Client = new google.auth.OAuth2(
        credentials.client_id,
        credentials.client_secret,
        redirectUri
    );

    const authUrl = oauth2Client.generateAuthUrl({
        access_type: "offline",
        scope: SCOPES,
        prompt: "consent"
    });

    console.log("\nOpen this URL in your browser:\n");
    console.log(authUrl);
    console.log();

    return new Promise((resolve, reject) => {

        server.on("request", async (req, res) => {

            try {

                const url = new URL(
                    req.url,
                    redirectUri
                );

                const code =
                    url.searchParams.get("code");

                const error =
                    url.searchParams.get("error");

                if (error) {

                    res.end(
                        "Authorization failed."
                    );

                    server.close();

                    reject(
                        new Error(
                            `Google OAuth error: ${error}`
                        )
                    );

                    return;
                }

                if (!code) {

                    res.end(
                        "Waiting for authorization..."
                    );

                    return;
                }

                const { tokens } =
                    await oauth2Client.getToken(code);

                oauth2Client.setCredentials(tokens);

                await saveToken(tokens);

                res.end(
                    "Authorization successful. You can close this window."
                );

                server.close();

                resolve(oauth2Client);

            } catch (error) {

                res.end(
                    "Authorization failed."
                );

                server.close();

                reject(error);
            }
        });
    });
}

export async function authorize() {

    const credentials =
        await loadCredentials();

    const token = await loadToken();

    if (token) {

        const oauth2Client =
            new google.auth.OAuth2(
                credentials.client_id,
                credentials.client_secret,
                "http://localhost"
            );

        oauth2Client.setCredentials(token);

        return oauth2Client;
    }

    return authorizeWithBrowser(credentials);
}