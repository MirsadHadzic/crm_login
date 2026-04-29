const dotenv = require("dotenv");

dotenv.config();

const config = {
  port: Number(process.env.PORT) || 4000,
  nodeEnv: process.env.NODE_ENV || "development",
  db: {
    host: process.env.DB_HOST || "localhost",
    port: Number(process.env.DB_PORT) || 5432,
    user: process.env.DB_USER || "postgres",
    password: process.env.DB_PASSWORD || "postgres",
    database: process.env.DB_NAME || "crm_db",
    ssl: process.env.DB_SSL === "true",
  },
  jwtSecret: process.env.JWT_SECRET || "change-me-in-production",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "1d",
  jwtIssuer: process.env.JWT_ISSUER || "crm-mvp",
  jwtAudience: process.env.JWT_AUDIENCE || "crm-users",
  allowedOrigins: (process.env.CORS_ORIGIN || "http://localhost:5173")
    .split(",")
    .map((origin) => origin.trim()),
};

if (
  config.nodeEnv === "production" &&
  (!process.env.JWT_SECRET || config.jwtSecret === "change-me-in-production")
) {
  throw new Error("JWT_SECRET must be set to a strong value in production.");
}

module.exports = config;
