// backend/src/utils/csvLoader.js
import fs from "fs";
import csv from "csv-parser";

/**
 * Load a CSV file and return all rows as an array.
 */
export function loadCsvFile(csvFilePath) {
  return new Promise((resolve, reject) => {
    const data = [];

    fs.createReadStream(csvFilePath)
      .pipe(csv())
      .on("data", (row) => {
        data.push(row);
      })
      .on("end", () => {
        console.log("✅ CSV loaded. Total records:", data.length);
        resolve(data);
      })
      .on("error", (err) => {
        console.error("❌ Error reading CSV:", err);
        reject(err);
      });
  });
}
