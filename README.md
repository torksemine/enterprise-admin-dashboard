# Enterprise Admin Dashboard System

A modern full-stack admin dashboard with authentication, RBAC, analytics, user management, and activity logging. Built with React + Vite + Tailwind on the front end and Node.js + Express + MongoDB on the back end.

## Features
- Authentication (JWT) and session-aware API requests
- Role-based access (admin) for protected routes and user management
- Dashboard with charts (Recharts) for growth and distribution insights
- User management (CRUD, search, pagination) with admin-only controls
- Activity log system with automatic logging of key events
- Dark mode with persisted theme toggle
- Skeleton loading states for charts, tables, and cards
- Reusable UI components (Card, Table, Modal, Button, EmptyState)
- Toast notifications for success and error feedback

## Live Demo
- Frontend: https://your-frontend-demo.example.com
- Backend: https://your-backend-api.example.com

## Technology Stack
- **Frontend:** React, Vite, Tailwind CSS (dark mode), React Router, Recharts, Axios, Zustand/Context, Heroicons
- **Backend:** Node.js, Express, JWT, Mongoose (MongoDB), Cors, dotenv
- **Tooling:** npm, Vite, Nodemon

## Architecture
```mermaid
flowchart LR
  Browser[React + Vite + Tailwind\n(Recharts, Zustand/Context)] -->|JWT| API[Express API]
  API --> Auth[Auth Service]
  API --> Users[User Service]
  API --> Stats[Stats Service]
  API --> Logs[Activity Log Service]
  Logs --> Mongo[(MongoDB)]
  Users --> Mongo
  Auth --> Mongo
  Stats --> Mongo
```

## Project Structure
```
project-root/
  frontend/
    src/
      components/
        ui/               # Card, Table, Modal, Button, Skeleton, Toast, Theme toggle, etc.
      pages/
      hooks/
      context/
      utils/
    vite.config.js
  backend/
    src/
      config/
      controllers/
      services/
      middleware/
      models/
      routes/
      utils/
      app.js
      server.js
    .env.example
  README.md
```

## API Documentation

### Auth
- `POST /api/auth/login` — Sign in with email/password; returns JWT and user info.
- `POST /api/auth/logout` — Placeholder logout endpoint (JWT remains stateless).
- `GET /api/auth/me` — Returns current user (requires JWT).

### Users (admin only)
- `GET /api/users?page=&limit=&search=` — List users with pagination and search.
- `POST /api/users` — Create user (name, email, password, role, isActive).
- `PUT /api/users/:id` — Update user fields (password re-hashed via model hook).
- `DELETE /api/users/:id` — Delete user.

### Stats
- `GET /api/stats/overview` — Returns `{ totalUsers, activeUsers, totalLogs }`.
- `GET /api/stats/user-growth` — Returns monthly growth data (sample/fake).

### Logs
- `GET /api/logs/recent` — Latest 20 activity logs (auth required).
- `GET /api/logs?page=&limit=&user=&action=` — Paginated activity logs (admin).

## Environment Variables
Create `backend/.env` based on `.env.example`:
```
PORT=5050
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```
Optional frontend environment:
```
VITE_API_URL=http://localhost:5050/api
```

## Installation
1) Clone the repository
```
git clone <repo-url> && cd project-root
```

2) Install backend dependencies
```
cd backend
npm install
```

3) Install frontend dependencies
```
cd ../frontend
npm install
```

4) Set up environment variables
- Copy `backend/.env.example` to `backend/.env` and fill in values.

5) Run development servers
- Backend: `cd backend && npm run dev`
- Frontend: `cd frontend && npm run dev`

## Deployment
- **Backend (Render example):**
  - Create a new Web Service pointing to `backend/` with `npm install` and `npm run start`.
  - Add environment variables (`PORT`, `MONGODB_URI`, `JWT_SECRET`).
- **Frontend (Vercel example):**
  - Import the repo, set the project root to `frontend/`.
  - Build command: `npm run build`; Output: `dist`.
  - Add `VITE_API_URL` pointing to your deployed backend.

## Screenshots
- Dashboard: _placeholder_
- User Management: _placeholder_
- Activity Logs: _placeholder_

## Future Roadmap
- Add multi-tenant support and organization scoping.
- Integrate real analytics for growth and role distribution.
- Add audit exports and webhook notifications.
- Improve chart drilldowns and custom date ranges.
- Add invite/signup flows with email verification.

---
# enterprise-admin-dashboard
