const pool = require("../config/db");

async function listCompanies() {
  const { rows } = await pool.query(
    "SELECT * FROM companies ORDER BY created_at DESC"
  );
  return rows;
}

async function getCompanyById(id) {
  const { rows } = await pool.query("SELECT * FROM companies WHERE id = $1", [
    id,
  ]);
  return rows[0];
}

async function createCompany({ name, industry }) {
  const query = `
    INSERT INTO companies (name, industry)
    VALUES ($1, $2)
    RETURNING *
  `;
  const { rows } = await pool.query(query, [name, industry || null]);
  return rows[0];
}

async function updateCompany(id, { name, industry }) {
  const query = `
    UPDATE companies
    SET name = $1, industry = $2
    WHERE id = $3
    RETURNING *
  `;
  const { rows } = await pool.query(query, [name, industry || null, id]);
  return rows[0];
}

async function deleteCompany(id) {
  const { rowCount } = await pool.query("DELETE FROM companies WHERE id = $1", [
    id,
  ]);
  return rowCount > 0;
}

module.exports = {
  listCompanies,
  getCompanyById,
  createCompany,
  updateCompany,
  deleteCompany,
};
