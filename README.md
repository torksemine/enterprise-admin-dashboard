# Enterprise Admin Dashboard (Production-Ready SaaS)

Modern admin control center showcasing full-stack delivery: secure authentication, RBAC, user management, activity logs, analytics, and polished UX. Built as a real-world portfolio piece, deployed to production, and ready for recruiters to try live.

## Overview
- Full-stack admin system with JWT auth, protected routes, and role-based access.
- User CRUD with search, pagination, and status controls.
- Activity logging, audit-style views, and dashboard analytics with charts.
- Responsive UI with dark mode, reusable components, and error handling.
- Deployed to Vercel (frontend) and Render (backend) with environment-based configuration.

## Live Demo Links
- Frontend (Vercel): https://enterprise-admin-dashboard-xi.vercel.app
- Backend API (Render): https://enterprise-admin-dashboard.onrender.com

## Features
- Authentication: JWT login, persisted session, and admin-only routes.
- Authorization: Role-based access control for dashboard and management pages.
- User Management: Create/update/delete, search, pagination, active status.
- Activity Logs: Centralized log stream with filters for audits.
- Analytics: Recharts-powered dashboards for growth and usage insights.
- UI/UX: Dark mode toggle, reusable cards/tables/modals, toast feedback.
- Reliability: Request interceptor for auth headers, centralized error handler.

## Tech Stack
- **Frontend:** React, Vite, Tailwind CSS, React Router, Recharts, Axios, Zustand.
- **Backend:** Node.js, Express, MongoDB (Mongoose), JWT, CORS.
- **Infrastructure:** Vercel (static build), Render (Node service), environment-based config.

## Architecture Diagram
```mermaid
flowchart LR
  Browser[React + Vite + Tailwind + Recharts + Zustand] -->|JWT + HTTPS| API[Express API]
  API --> Auth[Auth Controller]
  API --> Users[User Controller]
  API --> Logs[Log Controller]
  API --> Stats[Stats Controller]
  Auth --> Mongo[(MongoDB)]
  Users --> Mongo
  Logs --> Mongo
  Stats --> Mongo
```

## Project Structure
```
project-root/
  frontend/
    src/
      components/         # Reusable UI (cards, tables, modals, buttons)
      pages/              # Auth, dashboard, users, logs
      hooks/              # Theme, data hooks
      store/              # Zustand store
      utils/api.js        # Axios instance (VITE_API_BASE_URL + /api)
    package.json
  backend/
    src/
      controllers/        # Auth, user, log, stats controllers
      middleware/         # Auth guard, error handler
      models/             # User, Log schemas
      routes/             # /auth, /users, /logs, /stats
      services/           # Business logic helpers
      app.js              # Express app, CORS, JSON, routes
      server.js           # Server bootstrap
    package.json
  vercel.json             # Vercel static build config (frontend)
```

## API Overview
- `POST /api/auth/login` — Authenticate user, returns JWT + profile.
- `GET /api/auth/me` — Current user (JWT required).
- `GET /api/users` — Paginated users with search (admin).
- `POST /api/users` — Create user (admin).
- `PUT /api/users/:id` — Update user fields (admin).
- `DELETE /api/users/:id` — Remove user (admin).
- `GET /api/logs` — Paginated activity logs with filters (admin).
- `GET /api/logs/recent` — Latest activity feed.
- `GET /api/stats/overview` — Totals for users/logs/activity.
- `GET /api/stats/user-growth` — Time-series growth data.

## Environment Variables
**Frontend (`frontend/.env.production` or `.env`):**
```
VITE_API_BASE_URL=https://enterprise-admin-dashboard.onrender.com
```
Local override example:
```
VITE_API_BASE_URL=http://localhost:5050
```

**Backend (`backend/.env` based on `.env.example`):**
```
PORT=5050
MONGODB_URI=mongodb+srv://<user>:<pass>@<cluster>/<db>
JWT_SECRET=your_jwt_secret
```

## Local Development
```bash
# 1) Install dependencies
cd backend && npm install
cd ../frontend && npm install

# 2) Backend: start API
cd backend
cp .env.example .env   # fill in Mongo URI + JWT secret
npm run dev            # nodemon server on http://localhost:5050

# 3) Frontend: start Vite dev server
cd ../frontend
echo "VITE_API_BASE_URL=http://localhost:5050" > .env
npm run dev            # Vite on http://localhost:5173
```

## Deployment Instructions
- **Backend (Render):**
  - Create a Web Service pointing to `backend/`.
  - Build/Start: `npm install` then `npm start`.
  - Environment: `PORT`, `MONGODB_URI`, `JWT_SECRET`.
- **Frontend (Vercel):**
  - Import repo, set Root Directory to `frontend`.
  - Framework: Vite. Build: `npm run build`. Output: `dist`.
  - Env: `VITE_API_BASE_URL=https://enterprise-admin-dashboard.onrender.com`.
- **CORS:** Allowed origins include `https://enterprise-admin-dashboard-xi.vercel.app` and `http://localhost:5173`.

## Why This Project Stands Out (Resume Value)
- Production-grade deployment with separate FE/BE services (Vercel + Render) and environment-driven configuration.
- Demonstrates full-stack ownership: auth, RBAC, CRUD flows, logging, analytics, and UI polish.
- Strong engineering hygiene: reusable components, API abstraction, error handling, and CORS/security considerations.
- Real-world admin workflows: user lifecycle management, audit logs, dashboards, and dark-mode UX.
- Scalable architecture: decoupled services, Mongo-backed models, and ready-to-extend controllers/routes.
