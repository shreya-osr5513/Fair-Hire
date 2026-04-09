import express from "express";
import {
  getDashboardStats,
  getAllCandidates,
  getCandidateById,
} from "../controllers/dashboardController.js";

const router = express.Router();

// 🔹 Dashboard Stats
router.get("/stats", getDashboardStats);

// 🔹 All Candidates (Ranked)
router.get("/candidates", getAllCandidates);

// 🔹 Single Candidate
router.get("/candidate/:id", getCandidateById);

export default router;