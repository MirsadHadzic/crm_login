# CRM MVP (Production-Ready Interview Demo)

A clean, full-stack CRM MVP with JWT authentication, role-based authorization, layered backend architecture, and a modern React frontend.

## Tech Stack

- Frontend: React + Vite + React Router (functional components and hooks)
- Backend: Node.js + Express (REST API)
- Database: PostgreSQL
- Security: JWT, bcrypt password hashing, Joi validation, Helmet, CORS, rate limiting

## Folder Structure

- `frontend/` React web application
- `backend/` Express API with layered architecture
- `database/` SQL schema

Backend architecture (`backend/src`):

- `routes/` endpoint definitions
- `controllers/` request/response handling
- `services/` business logic
- `models/` database access layer
- `middleware/` auth, error handling

## Core Features

- Auth: register, login, JWT auth, role checks (`admin` and `user`)
- Companies: CRUD
- Customers: CRUD
- Interactions: CRUD
- Dashboard:
  - total customers
  - total companies
  - recent interactions

## Database

Run `database/schema.sql` in your PostgreSQL instance.

Relationships:

- `customers.company_id -> companies.id`
- `interactions.customer_id -> customers.id`

## Local Setup

### Fastest start (Docker)

```bash
docker compose up --build -d
```

Then bootstrap admin and seed demo data:

```bash
docker compose exec backend npm run bootstrap:admin
docker compose exec backend npm run seed
```

Run smoke tests against running API:

```bash
docker compose exec -e TEST_API_BASE=http://localhost:4000/api backend npm run test:smoke
```

Apps:

- Frontend: `http://localhost:8080`
- Backend: `http://localhost:4000`

Stop stack:

```bash
docker compose down
```

## 1) Database

Create database:

```sql
CREATE DATABASE crm_db;
```

Then run:

```bash
psql -U postgres -d crm_db -f database/schema.sql
```

## 2) Backend

```bash
cd backend
cp .env.example .env
npm install
npm run dev
```

Default API URL: `http://localhost:4000/api`

### Create initial users

Register via API:

```bash
curl -X POST http://localhost:4000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"admin@example.com","password":"Password123"}'
```

Promote that account to admin in SQL:

```sql
UPDATE users SET role = 'admin' WHERE email = 'admin@example.com';
```

## 3) Frontend

```bash
cd frontend
cp .env.example .env
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

- Auth:
  - `POST /api/auth/register`
  - `POST /api/auth/login`
- Dashboard:
  - `GET /api/dashboard`
- Companies:
  - `GET /api/companies`
  - `GET /api/companies/:id`
  - `POST /api/companies` (admin)
  - `PUT /api/companies/:id` (admin)
  - `DELETE /api/companies/:id` (admin)
- Customers:
  - `GET /api/customers`
  - `GET /api/customers/:id` (includes interactions)
  - `POST /api/customers` (admin)
  - `PUT /api/customers/:id` (admin)
  - `DELETE /api/customers/:id` (admin)
- Interactions:
  - `GET /api/interactions`
  - `POST /api/interactions` (admin)
  - `PUT /api/interactions/:id` (admin)
  - `DELETE /api/interactions/:id` (admin)

## Security Decisions

- Passwords hashed with bcrypt (`bcryptjs`)
- JWT-based authentication
- JWT claims hardening (`HS256` + issuer + audience validation)
- Role-based access control (`admin` / `user`)
- Joi request validation on auth and CRUD payloads
- Parameterized SQL queries (mitigates SQL injection)
- Helmet for secure HTTP headers
- CORS allowlist via environment config
- Basic rate limiting (300 requests / 15 minutes / IP)
- Stricter auth rate limiting on register/login endpoints

## Deployment Notes

- Build frontend:
  - `cd frontend && npm run build`
- Run backend in production:
  - `cd backend && npm start`
- Deploy with environment variables set by platform (never hardcode secrets)
- Containerized deployment:
  - `docker compose up --build -d`
  - Use managed Postgres in production and set `DB_*` env vars accordingly

## Automation Scripts

In `backend/`:

- `npm run bootstrap:admin` creates or promotes an admin account
  - Optional args:
    - `--email=admin@example.com`
    - `--password=<strong-password>`
  - Security note:
    - The script does not ship with a default plaintext password.
    - Provide password via CLI arg or `BOOTSTRAP_ADMIN_PASSWORD` env var.
    - Passwords are stored only as bcrypt hashes in `users.password_hash`.
- `npm run seed` inserts demo companies, customers, and interactions
- `npm run test:smoke` runs API smoke tests against a running backend

## UK Data Residency (GDPR-Oriented)

To satisfy UK data residency requirements:

- Host PostgreSQL in UK regions:
  - AWS London (`eu-west-2`)
  - Azure UK South
  - Supabase UK region (when available for your project plan)
- Ensure backups, snapshots, object storage, and logs are also region-locked to UK
- Apply retention and deletion policies aligned with UK GDPR data minimization rules
- Keep a data processing record and access controls for customer personal data

## Optional Production Hardening

- Add refresh tokens and token revocation
- Add audit logging for sensitive actions
- Add automated tests (unit + integration)
- Add migration tooling (e.g., `node-pg-migrate` or `knex`)
