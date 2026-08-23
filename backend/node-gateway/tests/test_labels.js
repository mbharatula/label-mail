import { authorize } from "../src/auth.js";

import {
    listMessages
} from "../src/gmail_client.js";

import {
    getOrCreateLabel,
    applyLabel
} from "../src/label_manager.js";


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

        console.log(
            "Testing message:",
            messageId
        );


        // ----------------------------------------
        // Find or create category label
        // ----------------------------------------

        const label =
            await getOrCreateLabel(
                auth,
                "Job Alerts"
            );

        console.log(
            "Using label:",
            label.name,
            label.id
        );


        // ----------------------------------------
        // Apply label to message
        // ----------------------------------------

        await applyLabel(
            auth,
            messageId,
            label.id
        );

        console.log(
            "Label applied successfully."
        );

    } catch (error) {

        console.error(
            "Gmail label error:"
        );

        console.error(
            error.message
        );
    }
}


main();