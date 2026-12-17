# Orbit – Scalable Full-Stack Application

A full-stack web application built using **React, FastAPI, and SQLAlchemy**. It provides secure user authentication, JWT-based authorization, role-based access control, database management, and automated API testing.

## Features

- User Registration and Login
- Secure Password Hashing using bcrypt
- JWT Authentication
- Role-Based Access Control (User and Admin)
- Protected API Endpoints
- Admin Dashboard
- User Management
- RESTful API Architecture
- Database Integration
- Centralized Error Handling
- Automated API Testing

## Tech Stack

**Frontend:**
- React.js
- Vite
- Tailwind CSS

**Backend:**
- Python
- FastAPI

**Database:**
- SQLite
- PostgreSQL support

**Other Technologies:**
- SQLAlchemy
- Alembic
- JWT
- bcrypt
- Pytest

## Project Structure

```text
scalable-fullstack-app/
│
├── backend/
│   ├── app/
│   │   ├── api/
│   │   ├── core/
│   │   ├── db/
│   │   ├── models/
│   │   └── schemas/
│   │
│   ├── tests/
│   ├── alembic/
│   ├── requirements.txt
│   └── .env.example
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── .env.example
│
└── README.md
```

## Installation and Setup

### Prerequisites

Install the following:

- Python 3.10 or later
- Node.js and npm
- Git (optional)

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd scalable-fullstack-app
```

### 2. Backend Setup

Navigate to the backend folder:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Configure the database and administrator credentials in the `.env` file.

Run database migrations:

```bash
alembic upgrade head
```

Create the administrator account:

```bash
python -m app.seed
```

Start the backend server:

```bash
uvicorn app.main:app --reload
```

Backend URL: http://127.0.0.1:8000

API Documentation: http://127.0.0.1:8000/docs

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Create the environment file:

```powershell
Copy-Item .env.example .env
```

Set the backend API URL in the frontend `.env` file:

```env
VITE_API_URL=http://127.0.0.1:8000/api/v1
```

Start the frontend:

```bash
npm run dev
```

Frontend URL: http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/v1/auth/signup | Register a new user |
| POST | /api/v1/auth/login | User login |
| GET | /api/v1/auth/me | Get current user details |
| GET | /api/v1/admin/users | Get all users (Admin only) |

## Authentication and Security

- Passwords are encrypted using bcrypt hashing.
- JWT tokens are generated after successful login.
- Protected endpoints require valid authentication.
- Role-based authorization restricts admin functionality.
- Input validation and error handling improve API reliability.

## Running Automated Tests

Navigate to the backend folder and activate the virtual environment.

Run the following commands in Windows PowerShell:

```powershell
$env:PYTHONPATH = "."
python -m pytest -q
```

The automated test suite validates:

1. User Registration
2. User Login and JWT Generation
3. Current User Authentication
4. Role-Based Access Control
5. Input Validation

**Test Result:** 5 Tests Passed Successfully.

## Database Management

The application uses SQLite for local development and supports PostgreSQL configuration.

Alembic is used for database migrations.

Create a migration:

```bash
alembic revision --autogenerate -m "describe your changes"
```

Apply migrations:

```bash
alembic upgrade head
```

## Future Enhancements

- Email Verification
- Password Reset Functionality
- Refresh Token Management
- Advanced Admin Dashboard
- User Activity Tracking
- Improved API Monitoring
- Production Deployment

## Security Notes

Before deploying the application:

- Replace default passwords and secret keys.
- Configure production environment variables.
- Enable HTTPS.
- Configure allowed CORS origins.
- Never upload `.env` files or credentials to GitHub.
- Use a secure production database.

## Author

**Dharani J**

Project: Scalable Full-Stack Application with Authentication & RESTful Architecture
