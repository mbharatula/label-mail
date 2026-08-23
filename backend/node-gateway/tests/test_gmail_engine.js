import { authorize } from "../src/auth.js";

import { listMessages } from "../src/gmail_client.js";

import { categorizeEmail } from "../src/categorizer.js";


async function main() {

    try {

        const auth =
            await authorize();

        const messages =
            await listMessages(auth);

        if (messages.length === 0) {

            console.log("No messages found.");

            return;
        }

        const messageId =
            messages[0].id;

        const result =
            await categorizeEmail(
                auth,
                messageId
            );

        console.log("\nCategorization result:");

        console.dir(
            result,
            { depth: null }
        );

    } catch (error) {

        console.error("\nError:");

        console.error(
            error.message
        );
    }
}


main();