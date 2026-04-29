const test = require("node:test");
const assert = require("node:assert/strict");

const API_BASE = process.env.TEST_API_BASE || "http://localhost:4000/api";
const ADMIN_EMAIL = process.env.TEST_ADMIN_EMAIL || "admin@example.com";
const ADMIN_PASSWORD = process.env.TEST_ADMIN_PASSWORD || "Password123";

async function api(path, options = {}) {
  const response = await fetch(`${API_BASE}${path}`, options);
  const json = await response.json().catch(() => ({}));
  return { status: response.status, body: json };
}

test("auth login returns JWT token", async () => {
  const login = await api("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  assert.equal(login.status, 200);
  assert.ok(login.body.token);
});

test("dashboard endpoint returns metrics", async () => {
  const login = await api("/auth/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: ADMIN_EMAIL, password: ADMIN_PASSWORD }),
  });
  assert.equal(login.status, 200);

  const dashboard = await api("/dashboard", {
    headers: { Authorization: `Bearer ${login.body.token}` },
  });
  assert.equal(dashboard.status, 200);
  assert.equal(typeof dashboard.body.totalCustomers, "number");
  assert.equal(typeof dashboard.body.totalCompanies, "number");
  assert.ok(Array.isArray(dashboard.body.recentInteractions));
});
