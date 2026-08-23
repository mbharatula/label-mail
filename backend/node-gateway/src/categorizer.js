import {
    getMessageMetadata,
    extractEmailMetadata
} from "./gmail_client.js";

import { loadRules } from "./rule_store.js";
import { evaluateEmail } from "./engine_bridge.js";


export async function categorizeEmail(
    auth,
    messageId
) {

    // Get Gmail metadata only
    const message =
        await getMessageMetadata(
            auth,
            messageId
        );

    // Convert Gmail response
    // into our internal email format
    const email =
        extractEmailMetadata(message);

    // Load the user's rules
    const rules =
        await loadRules();

    // Ask the C++ engine to evaluate
    // the email against those rules
    const result =
        await evaluateEmail(
            email,
            rules
        );

    return {
        messageId,
        email,
        categories: result.categories,
        matched: result.matched
    };
}