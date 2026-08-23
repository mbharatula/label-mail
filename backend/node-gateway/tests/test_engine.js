import { evaluateEmail } from "../src/engine_bridge.js";
const email = {
    sender: "orders@amazon.in",
    subject: "Your order has shipped",
    has_attachment: true
};
const rules = {
    rules: [
        {
            category: "College",
            logic: "AND",
            conditions: [
                {
                    field: "sender",
                    operator: "contains",
                    value: "iitkgp"
                }
            ]
        }
    ]
};
async function main() {

    try {

        const result = await evaluateEmail(email, rules);

        console.log("C++ Engine Result:");
        console.log(result);

    } catch (error) {

        console.error("Engine Error:");
        console.error(error.message);
    }
}

main();