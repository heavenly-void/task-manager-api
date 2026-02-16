import express from "express";
import { authenticateToken } from "../middleware/auth.middleware.js"
import { getUserProfile } from "../controllers/user.controller.js"

const router = express.Router()

router.get("/profile", authenticateToken, getUserProfile)

export default router
