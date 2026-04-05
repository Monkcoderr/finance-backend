# Finance Dashboard Backend

A Node.js backend system for a finance data processing dashboard with role-based access control.

## Overview
This system provides API endpoints to manage financial transactions. It implements a role-based access control system with three distinct roles: Admin, Analyst, and Viewer. Admins have full access, Analysts can view data and aggregate reports, and Viewers can only consume general transaction data.

## Project Structure
```text
finance-backend/
├── src/
│   ├── config/      # Environment and DB config
│   ├── controllers/ # Request handlers
│   ├── middlewares/ # Auth, roles, validation
│   ├── models/      # Mongoose schemas
│   ├── routes/      # Express routers
│   ├── seeds/       # DB population scripts
│   ├── services/    # Business logic layer
│   ├── utils/       # Helpers and constants
│   ├── validators/  # Joi schemas
│   └── app.js       # Express configuration
├── tests/           # Jest test suites
├── .env             # Environment variables
├── server.js        # Entry point
└── package.json
```

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```
2. Make sure MongoDB is running locally on the default port (27017) or update your `.env` connection string.
3. Seed the database with sample users and transactions:
   ```bash
   npm run seed
   ```
4. Start the development server:
   ```bash
   npm run dev
   ```

## Testing
Run the test suite:
```bash
npm test
```

## Tech Stack
Node.js, Express, MongoDB (Mongoose), JWT for auth, Joi for request validation, Jest & Supertest for testing.

## Default Credentials
The seed script generates three accounts for you to test the different roles:

| Role | Email | Password |
|---|---|---|
| Admin | admin@finance.app | password123 |
| Analyst | analyst@finance.app | password123 |
| Viewer | viewer@finance.app | password123 |

## Available Endpoints

### Auth
- `POST /api/v1/auth/register` (Public)
- `POST /api/v1/auth/login` (Public)
- `GET /api/v1/auth/me` (Auth Required)

### Users
Requires Admin Role.
- `GET /api/v1/users`
- `GET /api/v1/users/:id`
- `PUT /api/v1/users/:id`
- `PATCH /api/v1/users/:id/status`
- `DELETE /api/v1/users/:id`

### Transactions
- `GET /api/v1/transactions` (Admin, Analyst, Viewer)
- `GET /api/v1/transactions/:id` (Admin, Analyst, Viewer)
- `POST /api/v1/transactions` (Admin)
- `PUT /api/v1/transactions/:id` (Admin)
- `DELETE /api/v1/transactions/:id` (Admin)

### Dashboard
- `GET /api/v1/dashboard/summary` (Admin, Analyst, Viewer)
- `GET /api/v1/dashboard/category-summary` (Admin, Analyst)
- `GET /api/v1/dashboard/trends` (Admin, Analyst)
- `GET /api/v1/dashboard/recent` (Admin, Analyst, Viewer)

## Assumptions
- "Deleted" accounts and transactions are soft-deleted for data integrity.
- Dashboard queries utilize MongoDB aggregations for optimal performance instead of application-level loops.
- Passwords are never sent back in standard query responses.
