const pool = require("../config/db");

async function createUser({ email, passwordHash, role }) {
  const query = `
    INSERT INTO users (email, password_hash, role)
    VALUES ($1, $2, $3)
    RETURNING id, email, role, created_at
  `;
  const { rows } = await pool.query(query, [email, passwordHash, role]);
  return rows[0];
}

async function findByEmail(email) {
  const query = "SELECT * FROM users WHERE email = $1";
  const { rows } = await pool.query(query, [email]);
  return rows[0];
}

module.exports = {
  createUser,
  findByEmail,
};
