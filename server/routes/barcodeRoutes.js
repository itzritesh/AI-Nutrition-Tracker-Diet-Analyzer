import express from "express";
import authMiddleware from "../middleware/authMiddleware.js";
import { scanBarcode } from "../controllers/barcodeController.js";

const router = express.Router();

router.post(
  "/",
  authMiddleware,
  scanBarcode
);

export default router;