import { listMessages } from "./gmail_client.js";
import { processEmail } from "./process_email.js";


export async function processMessages(
    auth,
    limit = 50,
    onProgress = null
) {

    const messages =
        await listMessages(
            auth,
            limit
        );

    const results = [];

    let processed = 0;
    let matched = 0;
    let failed = 0;

    const total = messages.length;

    for (const message of messages) {

        try {

            const result =
                await processEmail(
                    auth,
                    message.id
                );

            results.push(result);

            processed++;

            if (result.matched) {
                matched++;
            }

        } catch (error) {

            failed++;
            processed++;

            results.push({
                messageId: message.id,
                success: false,
                error: error.message
            });
        }

        if (onProgress) {

            onProgress({
                processed,
                total,
                matched,
                failed
            });
        }
    }

    return {
        total,
        processed,
        matched,
        failed,
        results
    };
}