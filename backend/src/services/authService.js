const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const env = require("../config/env");
const userModel = require("../models/userModel");

async function register({ email, password }) {
  const existingUser = await userModel.findByEmail(email);
  if (existingUser) {
    const error = new Error("Email already in use");
    error.statusCode = 409;
    throw error;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  const user = await userModel.createUser({ email, passwordHash, role: "user" });
  return user;
}

async function login({ email, password }) {
  const user = await userModel.findByEmail(email);
  if (!user) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const isValid = await bcrypt.compare(password, user.password_hash);
  if (!isValid) {
    const error = new Error("Invalid credentials");
    error.statusCode = 401;
    throw error;
  }

  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    env.jwtSecret,
    {
      expiresIn: env.jwtExpiresIn,
      algorithm: "HS256",
      issuer: env.jwtIssuer,
      audience: env.jwtAudience,
    }
  );

  return {
    token,
    tokenType: "Bearer",
    expiresIn: env.jwtExpiresIn,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
}

module.exports = {
  register,
  login,
};
