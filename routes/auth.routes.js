import express from "express";
import { login, register } from "../controllers/auth.controller.js";
import { loginValidation, registerValidation } from "../validations/auth.validation.js";
import { handleValidation } from "../middleware/validation.middleware.js";

const router = express.Router()

router.post("/register", registerValidation, handleValidation, register)
router.post("/login", loginValidation, handleValidation, login)

export default router
