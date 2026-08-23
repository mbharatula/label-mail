const processButton =
    document.getElementById("processButton");

const limitInput =
    document.getElementById("limit");

const statusSection =
    document.getElementById("status");

const totalElement =
    document.getElementById("total");

const processedElement =
    document.getElementById("processed");

const matchedElement =
    document.getElementById("matched");

const failedElement =
    document.getElementById("failed");

const messageElement =
    document.getElementById("message");


processButton.addEventListener(
    "click",
    async () => {

        const limit =
            Number(limitInput.value);


        if (
            !Number.isInteger(limit) ||
            limit <= 0
        ) {

            alert(
                "Enter a valid number of emails."
            );

            return;
        }


        processButton.disabled = true;

        processButton.textContent =
            "Processing...";

        statusSection.classList.remove(
            "hidden"
        );

        messageElement.textContent =
            "Processing your emails...";


        try {

            const response =
                await fetch(
                    "http://localhost:3000/api/process",
                    {
                        method: "POST",

                        headers: {
                            "Content-Type":
                                "application/json"
                        },

                        body: JSON.stringify({
                            limit
                        })
                    }
                );


            const data =
                await response.json();


            if (!response.ok) {

                throw new Error(
                    data.error ||
                    "Processing failed."
                );
            }


            totalElement.textContent =
                data.total;

            processedElement.textContent =
                data.processed;

            matchedElement.textContent =
                data.matched;

            failedElement.textContent =
                data.failed;

            messageElement.textContent =
                "Processing complete.";

        } catch (error) {

            messageElement.textContent =
                `Error: ${error.message}`;

        } finally {

            processButton.disabled = false;

            processButton.textContent =
                "Process Emails";
        }
    }
);