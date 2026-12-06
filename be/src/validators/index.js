import {
  body,
  param,
  query,
  validationResult,
} from "express-validator";

import { AppError } from "../utils/errors.js";

export const validate = (rules) => [
  ...rules,
  (req, res, next) => {
    if (!validationResult(req).isEmpty()) {
      throw new AppError(
        422,
        "Invalid input; check required fields and limits",
      );
    }

    next();
  },
];

export const id = (name = "id") => param(name).isMongoId();

export const credentials = [
  body("email").isEmail().normalizeEmail(),
  body("password")
    .isString()
    .isLength({ min: 12, max: 72 })
    .custom((v) => Buffer.byteLength(v) <= 72),
];

export const signupRules = [
  ...credentials,
  body("name")
    .isString()
    .trim()
    .isLength({ min: 2, max: 80 }),
];

export const verifyRules = [
  body("email").isEmail().normalizeEmail(),
  body("code").matches(/^\d{6}$/),
];

export const resendRules = [
  body("email").isEmail().normalizeEmail(),
];

export const forgotPasswordRules = [
  body("email").isEmail().normalizeEmail(),
];

export const resetPasswordRules = [
  body("email").isEmail().normalizeEmail(),
  body("code").matches(/^\d{6}$/),
  body("newPassword")
    .isString()
    .isLength({ min: 12, max: 72 })
    .custom((v) => Buffer.byteLength(v) <= 72),
];

export const todoCreateRules = [
  body("title").isString().trim().isLength({ min: 1, max: 100 }),
  body("description").isString().trim().isLength({ min: 1, max: 1000 }),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"]),
];

export const todoUpdateRules = [
  body("title")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 100 }),
  body("description")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 1, max: 1000 }),
  body("status")
    .optional()
    .isIn(["pending", "in-progress", "completed"]),
];

export const profileUpdateRules = [
  body("name")
    .optional()
    .isString()
    .trim()
    .isLength({ min: 2, max: 80 }),
  body("city")
    .optional()
    .isString()
    .trim()
    .isLength({ max: 80 }),
  body("phone")
    .optional()
    .isString()
    .trim()
    .isLength({ max: 20 }),
];

export const changePasswordRules = [
  body("currentPassword").isString().notEmpty(),
  body("newPassword")
    .isString()
    .isLength({ min: 12, max: 72 })
    .custom((v) => Buffer.byteLength(v) <= 72),
];

export const pageRules = [
  query("page").optional().isInt({ min: 1, max: 1000 }).toInt(),
  query("limit").optional().isInt({ min: 1, max: 50 }).toInt(),
];

export { body };
