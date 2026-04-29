const authService = require("../services/authService");
const { registerSchema, loginSchema } = require("../validators/schemas");

async function register(req, res, next) {
  try {
    const value = await registerSchema.validateAsync(req.body);
    const user = await authService.register(value);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

async function login(req, res, next) {
  try {
    const value = await loginSchema.validateAsync(req.body);
    const result = await authService.login(value);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  register,
  login,
};
