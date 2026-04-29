const pool = require("../src/config/db");

async function seed() {
  const companyA = await pool.query(
    "INSERT INTO companies (name, industry) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING id",
    ["Northstar Logistics", "Transport"]
  );
  const companyB = await pool.query(
    "INSERT INTO companies (name, industry) VALUES ($1, $2) ON CONFLICT DO NOTHING RETURNING id",
    ["Limeworks Studio", "Design"]
  );

  const companies = await pool.query(
    "SELECT id, name FROM companies WHERE name IN ($1, $2) ORDER BY id",
    ["Northstar Logistics", "Limeworks Studio"]
  );

  const northstarId = companies.rows.find((row) => row.name === "Northstar Logistics")?.id;
  const limeworksId = companies.rows.find((row) => row.name === "Limeworks Studio")?.id;

  const customerA = await pool.query(
    "INSERT INTO customers (name, email, phone, company_id) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING RETURNING id",
    ["Ava Turner", "ava.turner@example.com", "+44 7700 900111", northstarId]
  );
  const customerB = await pool.query(
    "INSERT INTO customers (name, email, phone, company_id) VALUES ($1, $2, $3, $4) ON CONFLICT (email) DO NOTHING RETURNING id",
    ["Noah Lewis", "noah.lewis@example.com", "+44 7700 900222", limeworksId]
  );

  const customers = await pool.query(
    "SELECT id, email FROM customers WHERE email IN ($1, $2) ORDER BY id",
    ["ava.turner@example.com", "noah.lewis@example.com"]
  );
  const avaId = customers.rows.find((row) => row.email === "ava.turner@example.com")?.id;
  const noahId = customers.rows.find((row) => row.email === "noah.lewis@example.com")?.id;

  await pool.query(
    "INSERT INTO interactions (customer_id, type, note) VALUES ($1, 'call', $2)",
    [avaId, "Discussed quarterly expansion goals."]
  );
  await pool.query(
    "INSERT INTO interactions (customer_id, type, note) VALUES ($1, 'meeting', $2)",
    [noahId, "Reviewed design requirements for onboarding flow."]
  );

  console.log("Demo seed complete.");
}

seed()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
