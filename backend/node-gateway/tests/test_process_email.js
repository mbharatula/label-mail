import { authorize } from "../src/auth.js";

import {
    listMessages
} from "../src/gmail_client.js";

import {
    processEmail
} from "../src/process_email.js";


async function main() {

    try {

        const auth =
            await authorize();

        const messages =
            await listMessages(auth);

        if (messages.length === 0) {

            console.log(
                "No messages found."
            );

            return;
        }

        const messageId =
            messages[0].id;

        console.log(
            "Processing message:",
            messageId
        );

        const result =
            await processEmail(
                auth,
                messageId
            );

        console.log(
            "\nProcessing result:"
        );

        console.dir(
            result,
            { depth: null }
        );

    } catch (error) {

        console.error(
            "\nProcessing failed:"
        );

        console.error(
            error.message
        );
    }
}


main();