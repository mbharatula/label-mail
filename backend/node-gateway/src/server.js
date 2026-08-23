import express from "express";
import cors from "cors";

import { authorize } from "./auth.js";
import { processMessages } from "./process_messages.js";

const app = express();

const PORT = 3000;

// --------------------------------------------------
// Middleware
// --------------------------------------------------

app.use(
  cors({
    origin: "http://127.0.0.1:5500",
  }),
);

app.use(express.json());

// --------------------------------------------------
// Health check
// --------------------------------------------------

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
  });
});

// --------------------------------------------------
// Process emails
// --------------------------------------------------

app.post("/api/process", async (req, res) => {
  try {
    const limit = Number(req.body.limit ?? 50);

    // ------------------------------------------
    // Validate limit
    // ------------------------------------------

    if (!Number.isInteger(limit) || limit <= 0) {
      return res.status(400).json({
        error: "limit must be a positive integer",
      });
    }

    // ------------------------------------------
    // Gmail authentication
    // ------------------------------------------

    const auth = await authorize();

    // ------------------------------------------
    // Process messages
    // ------------------------------------------

    const result = await processMessages(auth, limit);

    // ------------------------------------------
    // Return result
    // ------------------------------------------

    res.json(result);
  } catch (error) {
    console.error("Processing error:", error);

    res.status(500).json({
      error: error.message,
    });
  }
});

// --------------------------------------------------
// Start server
// --------------------------------------------------

app.listen(PORT, () => {
  console.log(`Backend running on http://localhost:${PORT}`);
});
