# ASK

Separate frontend and backend project structure, ready for independent deployment:

- **`frontend/`** — Angular 19 → deploy on **Vercel**
- **`backend/`** — Fastify 5 + `pg` (node-postgres) → deploy on **Render**
- **`docker-compose.yml`** — Local **PostgreSQL 16** for development (**Neon DB** in production)

## Project Structure

```text
ASK/
├── docker-compose.yml     # Local PostgreSQL server
├── .gitignore
├── README.md
├── backend/               # Standalone Fastify + pg API (Render)
│   ├── package.json
│   ├── tsconfig.json
│   ├── .env.example
│   ├── render.yaml
│   └── src/
│       ├── config/env.ts
│       ├── db/
│       │   ├── pool.ts    # pg.Pool with auto SSL for Neon DB
│       │   └── init.sql   # Initial schema for local Postgres
│       ├── routes/
│       │   └── health.ts
│       └── server.ts
└── frontend/              # Standalone Angular 19 app (Vercel)
    ├── package.json
    ├── angular.json
    ├── proxy.conf.json    # Local dev proxy (/api -> localhost:3000)
    ├── vercel.json        # SPA routing rewrite for Vercel
    └── src/
        ├── environments/
        │   ├── environment.development.ts
        │   └── environment.ts
        └── app/
```

## Local Development

### 1. Start PostgreSQL (Docker)
```bash
docker compose up -d postgres
```

### 2. Run Backend (Fastify)
```bash
cd backend
cp .env.example .env
npm install
npm run dev
```
Backend runs at `http://localhost:3000` (health check: `http://localhost:3000/api/health`).

### 3. Run Frontend (Angular)
```bash
cd frontend
npm install
npm start
```
Frontend runs at `http://localhost:4200`.

## Deployment Guide

### Database (Neon DB)
1. Create a PostgreSQL project on [Neon](https://neon.tech).
2. Copy the connection string (`postgresql://...?sslmode=require`).
3. Run your schema SQL from `backend/src/db/init.sql` in the Neon SQL Editor.

### Backend (Render)
1. Create a **Web Service** on Render pointing to this repo.
2. Set **Root Directory** to `backend`.
3. **Build Command:** `npm install && npm run build`
4. **Start Command:** `npm start`
5. Add Environment Variables:
   - `NODE_ENV` = `production`
   - `HOST` = `0.0.0.0`
   - `DATABASE_URL` = your Neon DB connection string
   - `DATABASE_SSL` = `true`
   - `CORS_ORIGIN` = your Vercel frontend URL (e.g. `https://your-app.vercel.app`)

### Frontend (Vercel)
1. Import this repo in Vercel.
2. Set **Root Directory** to `frontend`.
3. Framework Preset: **Angular** (Build: `npm run build`, Output: `dist/browser`).
4. Update `frontend/src/environments/environment.ts` with your Render backend URL before deploying.
