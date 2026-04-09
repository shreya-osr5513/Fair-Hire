import express from "express";
import { upload } from "../middlewares/uploadMiddleware.js";
import { uploadResume } from "../controllers/uploadController.js";

const router = express.Router();

// POST → upload resume
router.post("/resume", upload.single("resume"), uploadResume);

export default router;