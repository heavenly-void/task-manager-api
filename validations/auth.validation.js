import { body } from "express-validator";

export const registerValidation = [
  body("name")
    .notEmpty().withMessage("Nama wajib diisi")
    .isString().withMessage("Nama harus berupa string")
    .trim(),

  body("email")
    .notEmpty().withMessage("Email wajib diisi")
    .isEmail().withMessage("Format email tidak valid")
    .normalizeEmail(),

  body("password")
    .notEmpty().withMessage("Password wajib diisi")
    .isLength({ min: 6 }).withMessage("Password minimal 6 karakter")
]

export const loginValidation = [
  body("email")
    .notEmpty().withMessage("Email wajib diisi")
    .isEmail().withMessage("Format email tidak valid"),

  body("password")
    .notEmpty().withMessage("Password wajib diisi")
]
