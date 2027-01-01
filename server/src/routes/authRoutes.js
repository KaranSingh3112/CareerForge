import { getMe, googleLogin, login, logout, register } from "../controllers/authController.js";
import {Router} from "express";
import requireAuth from "../middleware/requireAuth.js";

const router = Router();

router.post("/register", register)
router.post("/login", login);
router.get("/me", requireAuth, getMe)
router.post("/logout", logout);
router.post("/google", googleLogin);

export default router;