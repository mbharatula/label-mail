import { google } from "googleapis";

function createGmailClient(auth) {

    return google.gmail({
        version: "v1",
        auth
    });
}

export async function listMessages(auth) {

    const gmail = createGmailClient(auth);

    const response = await gmail.users.messages.list({
        userId: "me",
        maxResults: 5
    });

    return response.data.messages ?? [];
}
function extractHeader(headers, name) {

    const header = headers.find(
        (header) =>
            header.name.toLowerCase() === name.toLowerCase()
    );

    return header?.value ?? "";
}
function containsAttachment(part) {

    if (!part) {
        return false;
    }

    if (part.filename && part.filename.length > 0) {
        return true;
    }

    if (!part.parts) {
        return false;
    }

    return part.parts.some(containsAttachment);
}
export async function getMessageMetadata(auth, messageId) {

    const gmail = createGmailClient(auth);

    const response = await gmail.users.messages.get({
        userId: "me",
        id: messageId,
        format: "metadata",
        metadataHeaders: [
            "From",
            "To",
            "Subject",
            "Date"
        ]
    });

    return response.data;
}
export function extractEmailMetadata(message) {

    const headers = message.payload?.headers ?? [];

    const sender = extractHeader(
        headers,
        "From"
    );

    const subject = extractHeader(
        headers,
        "Subject"
    );

    const hasAttachment =
        containsAttachment(message.payload);

        return {
            sender,
            subject,
            has_attachment: hasAttachment
        };
    }