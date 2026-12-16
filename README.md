# Tour Booking Application

A full-stack tour booking platform for **holidays across India**, with a customer website, an admin dashboard and a REST API. Prices are in Indian Rupees (₹, INR).

## Tech Stack

| App       | Stack                                                      |
|-----------|------------------------------------------------------------|
| website/  | React, TypeScript, Vite, Tailwind CSS, React Router, Axios |
| admin/    | React, TypeScript, Vite, Tailwind CSS, Recharts            |
| backend/  | Node.js, Express, TypeScript, Prisma, PostgreSQL, JWT      |

## Project Structure

- `website/` – customer-facing booking site
- `admin/` – admin dashboard
- `backend/` – REST API and database

All tours, destinations and bookings live in PostgreSQL. The website reads them
from the API, booking requests are saved to the database, and the admin
dashboard manages everything behind a JWT sign-in.

## Running locally

Needs Node.js 22+ and PostgreSQL.

### 1. Backend (API on http://localhost:5000)

```bash
cd backend
npm install
cp .env.example .env    # then fill in the values (see below)
npm run db:migrate      # creates the database tables
npm run db:seed         # adds the tours, destinations, demo bookings and the admin account
npm run dev
```

In `backend/.env` set:

- `DATABASE_URL`: your PostgreSQL user, password and database name
- `JWT_SECRET`: a long random string (the example file shows how to generate one)
- `ADMIN_EMAIL`, `ADMIN_NAME`, `ADMIN_PASSWORD`: the first admin account

Only a bcrypt hash of the admin password is stored in the database. After
seeding you can delete `ADMIN_PASSWORD` from `.env`. To change the password
later, put the new one in `.env` and run `npm run db:seed` again.

### 2. Website (http://localhost:5173) and admin (http://localhost:5174)

```bash
cd website && npm install && npm run dev
cd admin && npm install && npm run dev
```

Both read the API address from `VITE_API_BASE_URL` (default
`http://localhost:5000/api/v1`).

## Security notes

- Secrets live only in `backend/.env`, which git ignores. Never commit it.
- The admin session is a JWT in an httpOnly, SameSite=Strict cookie, so page
  scripts can't read it. Sign-in is rate-limited.
- The server recalculates every booking price from the database; prices sent
  by the browser are never trusted.

## Status

🚧 In development: Phase 3, backend API, database and admin sign-in
