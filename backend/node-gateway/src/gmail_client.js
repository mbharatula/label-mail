import { google } from "googleapis";


function createGmailClient(auth) {

    return google.gmail({
        version: "v1",
        auth
    });
}


// --------------------------------------------------
// List messages
// --------------------------------------------------

export async function listMessages(
    auth,
    maxResults = 50
) {

    const gmail =
        createGmailClient(auth);

    const messages = [];

    let pageToken = undefined;

    while (
        messages.length < maxResults
    ) {

        const remaining =
            maxResults - messages.length;

        const pageSize =
            Math.min(100, remaining);

        const response =
            await gmail.users.messages.list({
                userId: "me",
                maxResults: pageSize,
                pageToken
            });

        const pageMessages =
            response.data.messages ?? [];

        messages.push(
            ...pageMessages
        );

        pageToken =
            response.data.nextPageToken;

        if (
            !pageToken ||
            pageMessages.length === 0
        ) {
            break;
        }
    }

    return messages.slice(
        0,
        maxResults
    );
}


// --------------------------------------------------
// Get message metadata only
// --------------------------------------------------

export async function getMessageMetadata(
    auth,
    messageId
) {

    const gmail =
        createGmailClient(auth);

    const response =
        await gmail.users.messages.get({
            userId: "me",
            id: messageId,
            format: "metadata",
            metadataHeaders: [
                "From",
                "Subject",
                "Date"
            ]
        });

    return response.data;
}


// --------------------------------------------------
// Extract a specific header
// --------------------------------------------------

function extractHeader(
    headers,
    name
) {

    const header =
        headers.find(
            (header) =>
                header.name.toLowerCase() ===
                name.toLowerCase()
        );

    return header?.value ?? "";
}


// --------------------------------------------------
// Recursively check for attachments
// --------------------------------------------------

function containsAttachment(part) {

    if (!part) {
        return false;
    }

    if (
        part.filename &&
        part.filename.length > 0
    ) {
        return true;
    }

    if (!part.parts) {
        return false;
    }

    return part.parts.some(
        containsAttachment
    );
}


// --------------------------------------------------
// Convert Gmail response → our email format
// --------------------------------------------------

export function extractEmailMetadata(
    message
) {

    const headers =
        message.payload?.headers ?? [];

    const sender =
        extractHeader(
            headers,
            "From"
        );

    const subject =
        extractHeader(
            headers,
            "Subject"
        );

    const hasAttachment =
        containsAttachment(
            message.payload
        );

    return {
        sender,
        subject,
        has_attachment: hasAttachment
    };
}