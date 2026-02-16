import express from "express"
import { authenticateToken } from "../middleware/auth.middleware.js"
import { getAllTasks, createTask, getTaskById, updateTask, deleteTask } from "../controllers/tasks.controller.js"
import { createTaskValidation, updateTaskValidation } from "../validations/task.validation.js"
import { handleValidation } from "../middleware/validation.middleware.js"

const router = express.Router()

router.get("/", authenticateToken, getAllTasks)
router.post("/", authenticateToken, createTaskValidation, handleValidation, createTask)
router.get("/:id", authenticateToken, getTaskById)
router.patch("/:id", authenticateToken, updateTaskValidation, handleValidation, updateTask)
router.delete("/:id", authenticateToken, deleteTask)

export default router
