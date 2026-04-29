const bcrypt = require("bcryptjs");
const pool = require("../src/config/db");

function getArg(name, fallback) {
  const found = process.argv.find((arg) => arg.startsWith(`--${name}=`));
  if (!found) return fallback;
  return found.split("=")[1];
}

async function bootstrapAdmin() {
  const email = getArg("email", process.env.BOOTSTRAP_ADMIN_EMAIL || "admin@example.com");
  const password = getArg("password", process.env.BOOTSTRAP_ADMIN_PASSWORD);

  if (!email || !password) {
    throw new Error(
      "Admin email and password are required. Pass --password=... or set BOOTSTRAP_ADMIN_PASSWORD."
    );
  }

  const existing = await pool.query("SELECT id FROM users WHERE email = $1", [email]);
  if (existing.rows[0]) {
    await pool.query("UPDATE users SET role = 'admin' WHERE id = $1", [existing.rows[0].id]);
    console.log(`Updated existing user ${email} to admin role.`);
    return;
  }

  const passwordHash = await bcrypt.hash(password, 10);
  await pool.query(
    "INSERT INTO users (email, password_hash, role) VALUES ($1, $2, 'admin')",
    [email, passwordHash]
  );
  console.log(`Created admin user ${email}.`);
}

bootstrapAdmin()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await pool.end();
  });
