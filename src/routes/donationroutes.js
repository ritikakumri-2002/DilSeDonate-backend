import express from "express";
import { createDonation, getAllDonations } from "../controllers/donationController.js";
import { protect } from "../middleware/authMiddleware.js"; // makes req.user available

const router = express.Router();

// POST /api/donations - create a donation (protected)
router.post("/", protect, createDonation);

// GET /api/donations - get all donations (protected, admin can be added later)
router.get("/", protect, getAllDonations);

export default router;
