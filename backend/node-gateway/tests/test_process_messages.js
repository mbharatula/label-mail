import { authorize } from "../src/auth.js";
import { processMessages } from "../src/process_messages.js";


async function main() {

    try {

        const auth =
            await authorize();

        const result =
            await processMessages(
                auth,
                10,
                (progress) => {

                    console.log(
                        `Progress: ${progress.processed}/${progress.total} | ` +
                        `Matched: ${progress.matched} | ` +
                        `Failed: ${progress.failed}`
                    );
                }
            );

        console.log(
            "\nBatch processing complete."
        );

        console.dir(
            {
                total: result.total,
                processed: result.processed,
                matched: result.matched,
                failed: result.failed
            },
            { depth: null }
        );

    } catch (error) {

        console.error(
            "\nBatch processing failed:"
        );

        console.error(
            error.message
        );
    }
}


main();