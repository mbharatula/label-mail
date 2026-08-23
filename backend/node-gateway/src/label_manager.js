import { google } from "googleapis";

function createGmailClient(auth) {

    return google.gmail({
        version: "v1",
        auth
    });
}


export async function listLabels(auth) {

    const gmail =
        createGmailClient(auth);

    const response =
        await gmail.users.labels.list({
            userId: "me"
        });

    return response.data.labels ?? [];
}

export async function getOrCreateLabel(auth, labelName) {

    const gmail =
        createGmailClient(auth);

    const labels =
        await listLabels(auth);

    const existingLabel =
        labels.find(
            (label) =>
                label.name === labelName
        );

    if (existingLabel) {
        return existingLabel;
    }

    const response =
        await gmail.users.labels.create({
            userId: "me",
            requestBody: {
                name: labelName,
                labelListVisibility: "labelShow",
                messageListVisibility: "show"
            }
        });

    return response.data;
}
export async function applyLabel(
    auth,
    messageId,
    labelId
) {

    const gmail =
        createGmailClient(auth);

    const response =
        await gmail.users.messages.modify({
            userId: "me",
            id: messageId,
            requestBody: {
                addLabelIds: [
                    labelId
                ]
            }
        });

    return response.data;
}