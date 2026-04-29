const { Pool } = require("pg");
const env = require("./env");

const pool = new Pool({
  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database,
  ssl: env.db.ssl ? { rejectUnauthorized: false } : false,
});

pool.on("error", (error) => {
  // eslint-disable-next-line no-console
  console.error("Unexpected PostgreSQL pool error:", error);
});

module.exports = pool;
