const pool = require("../config/db");

async function listInteractions() {
  const query = `
    SELECT i.*, c.name AS customer_name
    FROM interactions i
    JOIN customers c ON c.id = i.customer_id
    ORDER BY i.created_at DESC
  `;
  const { rows } = await pool.query(query);
  return rows;
}

async function listInteractionsByCustomer(customerId) {
  const { rows } = await pool.query(
    "SELECT * FROM interactions WHERE customer_id = $1 ORDER BY created_at DESC",
    [customerId]
  );
  return rows;
}

async function createInteraction({ customer_id, type, note }) {
  const query = `
    INSERT INTO interactions (customer_id, type, note)
    VALUES ($1, $2, $3)
    RETURNING *
  `;
  const { rows } = await pool.query(query, [customer_id, type, note]);
  return rows[0];
}

async function updateInteraction(id, { customer_id, type, note }) {
  const query = `
    UPDATE interactions
    SET customer_id = $1, type = $2, note = $3
    WHERE id = $4
    RETURNING *
  `;
  const { rows } = await pool.query(query, [customer_id, type, note, id]);
  return rows[0];
}

async function deleteInteraction(id) {
  const { rowCount } = await pool.query(
    "DELETE FROM interactions WHERE id = $1",
    [id]
  );
  return rowCount > 0;
}

async function recentInteractions(limit = 5) {
  const query = `
    SELECT i.*, c.name AS customer_name
    FROM interactions i
    JOIN customers c ON c.id = i.customer_id
    ORDER BY i.created_at DESC
    LIMIT $1
  `;
  const { rows } = await pool.query(query, [limit]);
  return rows;
}

module.exports = {
  listInteractions,
  listInteractionsByCustomer,
  createInteraction,
  updateInteraction,
  deleteInteraction,
  recentInteractions,
};
