# Bakery Inventory Management System

A full-stack inventory management system built for a bakery business administrator.
Only authenticated administrators can access the system — there is no public/customer
storefront. The admin manages suppliers and bakery products through a secure dashboard.

## Tech Stack

- **Frontend:** React + Vite, React Router, Axios, plain CSS
- **Backend:** Node.js + Express (REST API)
- **Database:** SQLite via Sequelize ORM
- **Auth:** JWT + bcrypt password hashing
- **Image Upload:** Multer

## Project Structure

```
bakery-inventory-management/
├── client/     React frontend (Vite)
└── server/     Express REST API + SQLite database
```

## Getting Started

### 1. Backend

```bash
cd server
cp .env.example .env      # then edit values if needed
npm install
npm run dev                # starts on http://localhost:5000
```

The SQLite database file is created automatically on first run at
`server/src/database/bakery.sqlite`. **No seed data is created** — the database
starts completely empty. You must register the first administrator account
through the app itself.

### 2. Frontend

```bash
cd client
npm install
npm run dev                # starts on http://localhost:5173
```

Open http://localhost:5173 in your browser.

### 3. First run

- On first load, no administrator exists yet, so the app shows a **Welcome** screen
  with a "Create Admin Account" button.
- Register the admin account (username, email, password).
- Log in.
- The dashboard starts empty — add suppliers first, then products (products
  reference a supplier).

## Environment Variables (server/.env)

```
PORT=5000
JWT_SECRET=replace-this-with-a-long-random-string
DATABASE_PATH=./src/database/bakery.sqlite
CLIENT_ORIGIN=http://localhost:5173
```

## Deployment Notes

- Deploy `server/` to a Node host (Render, Railway, etc). Make sure the `uploads/`
  directory is writable and persists (or swap for cloud storage in production).
- Deploy `client/` to a static host (Vercel, Netlify) with `VITE_API_URL` pointing
  at the deployed backend URL.
- Never commit `.env` — it is already excluded via `.gitignore`.
