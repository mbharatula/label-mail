import express from "express";
import cors from "cors";

import { authorize } from "./auth.js";
import { processMessages } from "./process_messages.js";
import {
    getRules,
    addRule,
    deleteRule,
    updateRule
} from "./rule_store.js";


const app = express();

const PORT = 3000;


// --------------------------------------------------
// Middleware
// --------------------------------------------------

app.use(
    cors({
        origin: "http://127.0.0.1:5500"
    })
);

app.use(express.json());


// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get("/api/health", (req, res) => {

    res.json({
        status: "ok"
    });
});


// --------------------------------------------------
// Get rules
// --------------------------------------------------

app.get("/api/rules", async (req, res) => {

    try {

        const rules =
            await getRules();

        res.json(rules);

    } catch (error) {

        console.error(
            "Failed to load rules:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
});
// --------------------------------------------------
// Add rule
// --------------------------------------------------

app.post("/api/rules", async (req, res) => {

    try {

        const rule = req.body;

        if (!rule) {
            return res.status(400).json({
                error: "Rule is required"
            });
        }

        const newRule =
            await addRule(rule);

        res.status(201).json(newRule);

    } catch (error) {

        console.error(
            "Failed to add rule:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
});
// --------------------------------------------------
// Delete rule
// --------------------------------------------------

app.delete("/api/rules/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const deleted =
            await deleteRule(id);

        if (!deleted) {

            return res.status(404).json({
                error: "Rule not found"
            });
        }

        res.json({
            success: true,
            message: "Rule deleted successfully"
        });

    } catch (error) {

        console.error(
            "Failed to delete rule:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
});

// --------------------------------------------------
// Update rule
// --------------------------------------------------

app.put("/api/rules/:id", async (req, res) => {

    try {

        const id = req.params.id;

        const updatedRule = req.body;

        const rule =
            await updateRule(
                id,
                updatedRule
            );

        if (!rule) {

            return res.status(404).json({
                error: "Rule not found"
            });
        }

        res.json(rule);

    } catch (error) {

        console.error(
            "Failed to update rule:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
});
// --------------------------------------------------
// Process emails
// --------------------------------------------------

app.post("/api/process", async (req, res) => {

    try {

        const limit =
            Number(req.body.limit ?? 50);


        // ------------------------------------------
        // Validate limit
        // ------------------------------------------

        if (
            !Number.isInteger(limit) ||
            limit <= 0
        ) {

            return res.status(400).json({
                error:
                    "limit must be a positive integer"
            });
        }


        // ------------------------------------------
        // Gmail authentication
        // ------------------------------------------

        const auth =
            await authorize();


        // ------------------------------------------
        // Process messages
        // ------------------------------------------

        const result =
            await processMessages(
                auth,
                limit
            );


        // ------------------------------------------
        // Return result
        // ------------------------------------------

        res.json(result);

    } catch (error) {

        console.error(
            "Processing error:",
            error
        );

        res.status(500).json({
            error: error.message
        });
    }
});


// --------------------------------------------------
// Start server
// --------------------------------------------------

app.listen(
    PORT,
    () => {

        console.log(
            `Backend running on http://localhost:${PORT}`
        );
    }
);