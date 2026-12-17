# Scalable Full-Stack Application

A full-stack authentication and role-based access control starter built with React, FastAPI, SQLAlchemy, PostgreSQL, JWT, and bcrypt.

## Features
- Signup and login with bcrypt password hashing
- JWT access tokens with configurable expiry
- Role-based access control (`user`, `admin`)
- Protected `/api/v1/auth/me` and admin-only endpoint
- Pydantic input validation and centralized API error responses
- SQLAlchemy relational models and Alembic migrations
- Seed script for an initial admin account
- React SPA with login, signup, dashboard, and role-aware UI
- Pytest coverage for signup, login, current-user, and admin authorization

## Project structure
```text
backend/
  app/
    api/routes/
    core/
    db/
    models/
    schemas/
    services/
    main.py
  alembic/
  tests/
  scripts/
frontend/
```

## 1. Backend setup

Python 3.11+ is recommended.

```bash
cd backend
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
copy .env.example .env
```

Edit `.env`. For local development, SQLite is configured by default. For PostgreSQL, set `DATABASE_URL` to a PostgreSQL connection URL.

Run migrations:
```bash
alembic upgrade head
```

Create the initial admin account:
```bash
python -m app.scripts.seed_admin
```
Default seed credentials are read from `SEED_ADMIN_EMAIL` and `SEED_ADMIN_PASSWORD`. Change them before running outside local development.

Start the API:
```bash
uvicorn app.main:app --reload
```

API docs: http://127.0.0.1:8000/docs

## 2. Frontend setup

In a second terminal:
```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Open http://localhost:5173. Set `VITE_API_URL` if the backend is hosted elsewhere.

## 3. Run tests

From `backend/`:
```bash
pytest -q
```

The tests use an isolated in-memory SQLite database and do not require PostgreSQL.

## API endpoints

| Method | Endpoint | Access | Purpose |
|---|---|---|---|
| GET | `/api/v1/health` | Public | Health check |
| POST | `/api/v1/auth/signup` | Public | Create user account |
| POST | `/api/v1/auth/login` | Public | Authenticate and issue JWT |
| GET | `/api/v1/auth/me` | Authenticated | Get current user |
| GET | `/api/v1/admin/users` | Admin | List registered users |

### Example signup
```json
{
  "name": "Alex Student",
  "email": "alex@example.com",
  "password": "StrongPass123"
}
```

### Example login
```json
{
  "email": "alex@example.com",
  "password": "StrongPass123"
}
```

Use the returned `access_token` as:
`Authorization: Bearer <access_token>`

## Security notes before production
- Set a long, unique `SECRET_KEY` using a secret manager.
- Use HTTPS and configure exact trusted CORS origins.
- Use PostgreSQL in production and back up the database.
- Set strong admin seed credentials; disable or remove seed credentials after provisioning.
- Consider refresh-token rotation, token revocation, rate limiting, email verification, password reset, audit logging, and monitoring before public launch.
- The demo SPA stores the access token in sessionStorage. For higher-security production deployments, consider an HttpOnly, Secure, SameSite cookie strategy and a corresponding CSRF design.
- Run dependency and container vulnerability scans before deployment.
