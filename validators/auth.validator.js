const Joi = require("joi");

const signupSchema = Joi.object({
  firstName: Joi.string()
    .trim()
    .min(2)
    .max(30)
    .required()
    .messages({
      "string.base": "First name must be text",
      "string.empty": "First name is required",
      "string.min": "First name must have at least 2 characters"
    }),

  lastName: Joi.string()
    .trim()
    .min(1)
    .max(30)
    .required()
    .messages({
      "string.base": "Last name must be text",
      "string.empty": "Last name is required"
    }),

  age: Joi.number()
    .integer()
    .min(1)
    .max(120)
    .required()
    .messages({
      "number.base": "Age must be a number",
      "number.integer": "Age must be an integer",
      "number.min": "Age must be greater than 0",
      "number.max": "Age must be less than 120"
    }),

  mobile: Joi.string()
    .pattern(/^[6-9]\d{9}$/)
    .required()
    .messages({
      "string.pattern.base": "Mobile number must be a valid 10-digit Indian number",
      "string.empty": "Mobile number is required"
    }),

  address: Joi.string()
    .min(5)
    .max(200)
    .required()
    .messages({
      "string.empty": "Address is required"
    }),

  gender: Joi.string()
    .valid("male", "female", "other")
    .required()
    .messages({
      "any.only": "Gender must be male, female, or other",
      "string.empty": "Gender is required"
    }),

  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Invalid email format"
    }),

  password: Joi.string()
    .min(6)
    .required()
    .messages({
      "string.min": "Password must be at least 6 characters"
    })
});

const loginSchema = Joi.object({
  email: Joi.string()
    .email()
    .required()
    .messages({
      "string.email": "Invalid email format",
      "string.empty": "Email is required"
    }),

  password: Joi.string()
    .required()
    .messages({
      "string.empty": "Password is required"
    })
});

module.exports = { signupSchema, loginSchema };