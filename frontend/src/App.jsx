import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import PrivateRoute from './components/PrivateRoute';
import Login from './pages/Login';
import useAuth from './hooks/useAuth';
import Dashboard from './pages/Dashboard';
import UserManagement from './pages/UserManagement';
import ActivityLog from './pages/ActivityLog';
import ThemeToggle from './components/ui/ThemeToggle';

const Placeholder = ({ title, description }) => (
  <div className="space-y-3 rounded-lg border border-slate-200 bg-white p-6 shadow-sm">
    <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
    <p className="text-sm text-slate-600">{description}</p>
    <div className="rounded-md bg-slate-50 p-4 text-xs text-slate-500">
      Further implementation will be added in subsequent tasks.
    </div>
  </div>
);

function App() {
  const location = useLocation();
  const { isAuthenticated, user, logout } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      {location.pathname !== '/login' && (
        <header className="border-b border-slate-200 bg-white/80 backdrop-blur dark:border-gray-800 dark:bg-gray-900/80">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-indigo-600 text-white shadow">
                EA
              </div>
              <div>
                <p className="text-sm font-medium text-slate-500 dark:text-gray-400">
                  Enterprise Admin
                </p>
                <h1 className="text-lg font-semibold text-slate-900 dark:text-gray-100">
                  Dashboard System
                </h1>
              </div>
            </div>
            <nav className="flex items-center gap-4 text-sm font-medium text-slate-600 dark:text-gray-200">
              <Link className="hover:text-indigo-600 dark:hover:text-indigo-400" to="/dashboard">
                Dashboard
              </Link>
              <Link className="hover:text-indigo-600 dark:hover:text-indigo-400" to="/users">
                Users
              </Link>
              <Link className="hover:text-indigo-600 dark:hover:text-indigo-400" to="/logs">
                Activity
              </Link>
              <ThemeToggle />
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700 dark:bg-gray-800 dark:text-gray-200">
                    {user?.name || user?.email}
                  </span>
                  <button
                    onClick={logout}
                    className="rounded-md border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 shadow-sm hover:border-slate-300 dark:border-gray-700 dark:text-gray-200 dark:hover:border-gray-600"
                    type="button"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <Link className="hover:text-indigo-600 dark:hover:text-indigo-400" to="/login">
                  Login
                </Link>
              )}
            </nav>
          </div>
        </header>
      )}

      <main className="mx-auto max-w-6xl px-6 py-10">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/users"
            element={
              <PrivateRoute roles={['admin']}>
                <UserManagement />
              </PrivateRoute>
            }
          />
          <Route
            path="/logs"
            element={
              <PrivateRoute roles={['admin']}>
                <ActivityLog />
              </PrivateRoute>
            }
          />
          <Route
            path="*"
            element={
              <Placeholder title="Not Found" description="The page you requested does not exist." />
            }
          />
        </Routes>
      </main>
    </div>
  );
}

export default App;
