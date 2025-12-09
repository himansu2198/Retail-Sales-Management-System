
import express from "express";
import { createGetTransactionsController } from "../controllers/transactionsController.js";


export function createTransactionsRouter(salesData) {
  const router = express.Router();

  
  router.get("/", createGetTransactionsController(salesData));

  return router;
}

