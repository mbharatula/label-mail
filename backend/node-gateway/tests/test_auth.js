import { authorize } from "../src/auth.js";

async function main() {

    try {

        const auth = await authorize();

        console.log("Gmail authorization successful.");

        console.log(
            "Authenticated client:",
            auth.constructor.name
        );

    } catch (error) {

        console.error("Authentication failed:");
        console.error(error.message);
    }
}

main();