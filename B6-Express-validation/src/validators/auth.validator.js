import { body, validationResult } from "express-validator";

const registerValidation = [
  body("email")
    .exists()
    .withMessage("Email is required")
    .isEmail()
    .withMessage("Invalid email address"),

  body("phone")
    .exists()
    .withMessage("phone number is required")
    .isMobilePhone("en-IN")
    .withMessage("Invalid Phone number"),

  body("password")
    .exists()
    .withMessage("password is required")
    .trim()
    .isLength({ min: 6 })
    .withMessage("Password at lest 6 charater long"),

  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        message: "Invalid request",
        errors: errors.array(),
      });
    }
    next();
  },
];

export default registerValidation;
