import { Router } from "express";
import requireAuth from "../middleware/requireAuth.js";
import uploadResume from "../middleware/uploadResume.js";
import { uploadResumeFile } from "../controllers/resumeController.js";

const router = Router();

router.post("/", requireAuth, uploadResume, uploadResumeFile);

export default router;