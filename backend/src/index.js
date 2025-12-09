// backend/src/index.js
import express from "express";
import cors from "cors";
import path from "path";
import { fileURLToPath } from "url";

import { loadCsvFile } from "./utils/csvLoader.js";
import { createTransactionsRouter } from "./routes/transactionsRoutes.js";

const app = express();
app.use(cors());
app.use(express.json());

// __dirname setup (ESM)
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Path to CSV: backend/data/sales_data.csv
const csvFilePath = path.join(__dirname, "..", "data", "sales_data.csv");

app.get("/", (req, res) => {
  res.send("Backend is running successfully!");
});

async function startServer() {
  try {
    // Load CSV once into memory
    const salesData = await loadCsvFile(csvFilePath);

    // Mount /api/transactions routes, injecting loaded data
    app.use("/api/transactions", createTransactionsRouter(salesData));

    const PORT = 5000;
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  } catch (err) {
    console.error("❌ Failed to start server:", err);
    process.exit(1);
  }
}

startServer();


