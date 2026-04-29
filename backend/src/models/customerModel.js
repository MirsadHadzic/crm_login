const pool = require("../config/db");

async function listCustomers() {
  const query = `
    SELECT c.*, co.name AS company_name
    FROM customers c
    JOIN companies co ON co.id = c.company_id
    ORDER BY c.created_at DESC
  `;
  const { rows } = await pool.query(query);
  return rows;
}

async function getCustomerById(id) {
  const query = `
    SELECT c.*, co.name AS company_name
    FROM customers c
    JOIN companies co ON co.id = c.company_id
    WHERE c.id = $1
  `;
  const { rows } = await pool.query(query, [id]);
  return rows[0];
}

async function createCustomer({ name, email, phone, company_id }) {
  const query = `
    INSERT INTO customers (name, email, phone, company_id)
    VALUES ($1, $2, $3, $4)
    RETURNING *
  `;
  const { rows } = await pool.query(query, [name, email, phone || null, company_id]);
  return rows[0];
}

async function updateCustomer(id, { name, email, phone, company_id }) {
  const query = `
    UPDATE customers
    SET name = $1, email = $2, phone = $3, company_id = $4
    WHERE id = $5
    RETURNING *
  `;
  const { rows } = await pool.query(query, [
    name,
    email,
    phone || null,
    company_id,
    id,
  ]);
  return rows[0];
}

async function deleteCustomer(id) {
  const { rowCount } = await pool.query("DELETE FROM customers WHERE id = $1", [
    id,
  ]);
  return rowCount > 0;
}

module.exports = {
  listCustomers,
  getCustomerById,
  createCustomer,
  updateCustomer,
  deleteCustomer,
};
