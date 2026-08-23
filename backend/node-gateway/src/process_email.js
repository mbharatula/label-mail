import { categorizeEmail } from "./categorizer.js";

import {
    getOrCreateLabel,
    applyLabel
} from "./label_manager.js";


export async function processEmail(
    auth,
    messageId
) {

    // ----------------------------------------
    // 1. Categorize the email
    // ----------------------------------------

    const result =
        await categorizeEmail(
            auth,
            messageId
        );


    // ----------------------------------------
    // 2. Nothing matched
    // ----------------------------------------

    if (
        !result.matched ||
        result.categories.length === 0
    ) {

        return {
            ...result,
            labelsApplied: []
        };
    }


    // ----------------------------------------
    // 3. Apply every category as a Gmail label
    // ----------------------------------------

    const labelsApplied = [];

    for (
        const category
        of result.categories
    ) {

        const label =
            await getOrCreateLabel(
                auth,
                category
            );

        await applyLabel(
            auth,
            messageId,
            label.id
        );

        labelsApplied.push({
            name: label.name,
            id: label.id
        });
    }


    return {
        ...result,
        labelsApplied
    };
}