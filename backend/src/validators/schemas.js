const Joi = require("joi");

const registerSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
});

const loginSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().required(),
});

const companySchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  industry: Joi.string().trim().max(100).allow("", null),
});

const customerSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().email().required(),
  phone: Joi.string().trim().max(30).allow("", null),
  company_id: Joi.number().integer().positive().required(),
});

const interactionSchema = Joi.object({
  customer_id: Joi.number().integer().positive().required(),
  type: Joi.string().valid("call", "email", "meeting").required(),
  note: Joi.string().trim().max(1000).required(),
});

module.exports = {
  registerSchema,
  loginSchema,
  companySchema,
  customerSchema,
  interactionSchema,
};
