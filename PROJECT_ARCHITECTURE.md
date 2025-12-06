# Project Architecture & Technical Highlights

## System Architecture (High-Level)
```mermaid
flowchart LR
  UI[Frontend\nReact + Vite + Tailwind] -->|JWT| API[Express API]
  API --> AuthSvc[Auth Service]
  API --> UserSvc[User Service]
  API --> StatsSvc[Stats Service]
  API --> LogSvc[Activity Log Service]
  AuthSvc --> Mongo[(MongoDB Atlas)]
  UserSvc --> Mongo
  StatsSvc --> Mongo
  LogSvc --> Mongo
```

## Frontend Flow
```mermaid
flowchart TD
  App[App.jsx] --> Router[React Router]
  Router --> LoginPage[Login]
  Router --> DashboardPage[Dashboard]
  Router --> UsersPage[User Management]
  Router --> LogsPage[Activity Log]
  DashboardPage --> Charts[Recharts]
  AllPages --> UI[Card/Table/Modal/Button/Skeleton/Toast]
  APIClient[Axios api.js] --> BackendAPI[/HTTP calls/]
```

## Backend Flow
```mermaid
flowchart TD
  Route[/Express Routes/] --> Controller[Controllers]
  Controller --> Service[Services]
  Service --> Model[Models]
  Controller --> Middleware[Auth + Role + Activity Logger + Error Handler]
  Model --> Mongo[(MongoDB Atlas)]
```

## Auth Flow
- User submits email/password to `POST /api/auth/login`.
- Auth service validates user, compares bcrypt hash, issues JWT with id/role.
- Frontend stores token, attaches via Axios interceptor.
- Protected routes require `authenticate` middleware (skips OPTIONS) and `authorizeRoles` for admin-only areas.
- Logout endpoint is stateless; clients discard the token.

## Activity Log Flow
- `activityLogger` middleware logs access for protected routes.
- Services/controllers explicitly log key actions (login, create/update/delete user, log access).
- Logs stored in `ActivityLog` collection; `/api/logs/recent` and paginated `/api/logs` expose data.

## Data Storage Schema
- **User**: `{ name, email (unique), password (hashed), role, isActive, timestamps }`
- **ActivityLog**: `{ userId (ref User), action, details, timestamp, ip }`

## Deployment Architecture
```mermaid
flowchart LR
  Client[Browser] --> Vercel[Frontend on Vercel]
  Vercel --> RenderAPI[Backend on Render]
  RenderAPI --> Atlas[MongoDB Atlas]
```

## Technical Highlights
- **Backend engineering:** Service layer separation (auth, users, stats, logs), centralized error handler, middleware chain (CORS, auth, role guard, activity logger), mongoose models with pre-save hashing, JWT verification helper.
- **Frontend engineering:** Dark mode with persisted theme, skeleton loading, reusable UI system (Card, Table, Modal, Button, EmptyState), toast notifications, protected routes with role-aware gating, charting via Recharts.
- **Security:** JWT auth with protected routes, admin RBAC for user/log endpoints, password hashing via bcrypt model hook, CORS locked to frontend origin.
- **Performance considerations:** Pagination on user and log queries, lean mongoose reads, limited result sizes, client-side skeletons to mask latency, cached theme/token in localStorage.

## Interview Explanation Script
### 60-Second Pitch
“Built a full-stack enterprise admin dashboard with JWT auth and admin RBAC. The frontend uses React/Vite with a reusable UI system (cards, tables, modals), dark mode, skeletons, charts via Recharts, and toast feedback. The backend is Express with a service layer, centralized error handling, and activity logging middleware writing to MongoDB. Users can manage accounts with pagination and search, view stats and charts, and audit activity logs. Deployable to Vercel (frontend) and Render (backend) with MongoDB Atlas.”

### Deep-Dive Technical Explanation
- **Architecture:** Split app/server for Express; routes -> controllers -> services -> models; shared logging and role middleware. Frontend uses context for auth, theme, and toasts; shared UI primitives keep the surface consistent.
- **Auth/RBAC:** JWT issued on login; middleware verifies tokens and enforces admin-only routes for user/log management. Axios attaches tokens automatically.
- **Logging:** Activity logger middleware and explicit service calls capture access and CRUD events into Mongo; recent and paginated endpoints feed dashboard/log views.
- **UI/UX:** Skeletons for perceived performance, dark mode persisted, toasts for feedback, reusable components for a cohesive SaaS feel. Recharts provides growth and distribution visuals.
- **Data layer:** Mongoose models with pre-save hashing and lean queries; pagination on heavy endpoints.

### Common Interview Q&A
- **Q:** How do you enforce RBAC? **A:** JWT stores role; `authenticate` verifies token, `authorizeRoles(admin)` guards admin routes; frontend also gates via PrivateRoute roles.
- **Q:** How is activity logged? **A:** Middleware logs every protected access; services log key actions (login, CRUD). Stored in `ActivityLog` with user, action, details, timestamp, IP; exposed via recent/paginated endpoints.
- **Q:** How do you handle errors consistently? **A:** Centralized `errorHandler` middleware; controllers throw or `next` errors with status/message; JSON responses are uniform.
- **Q:** How do you manage performance on list endpoints? **A:** Pagination and query filters; `lean()` reads; limits on results; client uses skeletons to smooth perceived latency.
- **Q:** How is theme persisted? **A:** ThemeProvider syncs with `localStorage` and toggles the `dark` class on `html`, enabling Tailwind dark styles across components.

