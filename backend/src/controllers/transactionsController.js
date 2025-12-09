// backend/src/controllers/transactionsController.js
import { getTransactions } from "../services/transactionsService.js";

/**
 * Factory that returns the actual Express handler.
 * We inject salesData so the controller can use the loaded CSV.
 */
export function createGetTransactionsController(salesData) {
  return (req, res) => {
    try {
      const {
        page = "1",
        pageSize = "10",
        search,
        sortBy = "date",
        sortOrder = "desc",
        regions,
        genders,
        paymentMethods,
        categories,
        tags,
        minAge,
        maxAge,
        minDate,
        maxDate,
      } = req.query;

      const regionArray = regions ? String(regions).split(",") : [];
      const genderArray = genders ? String(genders).split(",") : [];
      const paymentArray = paymentMethods ? String(paymentMethods).split(",") : [];
      const categoryArray = categories ? String(categories).split(",") : [];
      const tagsArray = tags
        ? String(tags)
            .split(",")
            .map((t) => t.trim().toLowerCase())
        : [];

      const result = getTransactions(salesData, {
        page,
        pageSize,
        search,
        regions: regionArray,
        genders: genderArray,
        paymentMethods: paymentArray,
        categories: categoryArray,
        tags: tagsArray,
        minAge,
        maxAge,
        minDate,
        maxDate,
        sortBy,
        sortOrder,
      });

      res.json(result);
    } catch (err) {
      console.error("Error in getTransactionsController:", err);
      res.status(500).json({ error: "Internal server error" });
    }
  };
}

