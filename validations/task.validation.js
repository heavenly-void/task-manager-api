import { body } from "express-validator";

export const createTaskValidation = [
  body("title")
    .notEmpty().withMessage("Title wajib diisi")
    .isString().withMessage("Title harus berupa string")
    .trim(),

  body("description")
    .optional()
    .isString().withMessage("Description harus berupa string")
    .trim()
]

export const updateTaskValidation = [
  body("title")
    .optional()
    .isString().withMessage("Title harus berupa string")
    .trim(),

  body("description")
    .optional()
    .isString().withMessage("Description harus berupa string")
    .trim(),

  body("completed")
    .optional()
    .isBoolean().withMessage("Completed harus berupa boolean")
]
