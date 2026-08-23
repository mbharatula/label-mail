import { authorize } from "../src/auth.js";

import {
    listMessages,
    getMessageMetadata,
    extractEmailMetadata
} from "../src/gmail_client.js";

async function main() {

    try {

        const auth = await authorize();

        const messages = await listMessages(auth);

        if (messages.length === 0) {
            console.log("No messages found.");
            return;
        }

        const messageId = messages[0].id;

        const message =
            await getMessageMetadata(
                auth,
                messageId
            );

        const email =
            extractEmailMetadata(message);

        console.log("Email metadata:");
        console.dir(email, { depth: null });

    } catch (error) {

        console.error("Gmail API error:");
        console.error(error.message);
    }
}

main();