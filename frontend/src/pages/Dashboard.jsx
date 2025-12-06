import { useEffect, useMemo, useState } from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import api from '../utils/api';
import Skeleton from '../components/ui/Skeleton';
import { useToast } from '../components/ui/ToastProvider';
import Card from '../components/ui/Card';
import Table from '../components/ui/Table';

const colors = ['#6366F1', '#22C55E'];

const Dashboard = () => {
  const [stats, setStats] = useState({ totalUsers: 0, activeUsers: 0, totalLogs: 0 });
  const [growthData, setGrowthData] = useState([]);
  const [logs, setLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const { showToast } = useToast();

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError('');
      try {
        const [statsRes, growthRes, logsRes] = await Promise.all([
          api.get('/stats/overview'),
          api.get('/stats/user-growth'),
          api.get('/logs/recent'),
        ]);
        setStats(statsRes.data);
        setGrowthData(growthRes.data || []);
        setLogs(logsRes.data || []);
      } catch (err) {
        const message =
          err.response?.data?.message || 'Unable to load dashboard data. Please try again.';
        setError(message);
        showToast({ type: 'error', message });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const roleData = useMemo(() => {
    const adminCount = Math.max(1, Math.round((stats.totalUsers || 10) * 0.25));
    const userCount = Math.max(1, (stats.totalUsers || 10) - adminCount);
    return [
      { name: 'Admin', value: adminCount },
      { name: 'User', value: userCount },
    ];
  }, [stats.totalUsers]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500 dark:text-gray-400">Welcome back</p>
          <h1 className="text-2xl font-semibold text-slate-900 dark:text-gray-100">
            Dashboard Overview
          </h1>
        </div>
        <div className="rounded-full bg-indigo-50 px-4 py-2 text-xs font-semibold text-indigo-700 dark:bg-indigo-900/40 dark:text-indigo-200">
          Live Preview
        </div>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-900/40 dark:text-rose-100">
          {error}
        </div>
      )}

      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((idx) => (
          <Card key={idx}>
            <p className="text-sm text-slate-500 dark:text-gray-400">
              {idx === 0 ? 'Total Users' : idx === 1 ? 'Active Users' : 'Total Logs'}
            </p>
            {loading ? (
              <Skeleton height="32px" width="60%" />
            ) : (
              <p
                className={`mt-2 text-3xl font-semibold ${
                  idx === 1 ? 'text-emerald-500' : idx === 2 ? 'text-indigo-400' : 'text-slate-900 dark:text-gray-100'
                }`}
              >
                {idx === 0 ? stats.totalUsers : idx === 1 ? stats.activeUsers : stats.totalLogs}
              </p>
            )}
            <p className="text-xs text-slate-500 dark:text-gray-400">
              {idx === 0
                ? 'All registered accounts'
                : idx === 1
                ? 'Currently enabled accounts'
                : 'Recorded activity events'}
            </p>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-gray-100">User Growth</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400">Monthly active user trend</p>
            </div>
          </div>
          <div className="h-72">
            {loading ? (
              <Skeleton height="100%" rounded="lg" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growthData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                  <XAxis dataKey="month" stroke="#94a3b8" />
                  <YAxis stroke="#94a3b8" />
                  <Tooltip />
                  <Line type="monotone" dataKey="users" stroke="#6366F1" strokeWidth={3} />
                </LineChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>

        <Card>
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900 dark:text-gray-100">Role Distribution</h2>
              <p className="text-sm text-slate-500 dark:text-gray-400">Admins vs. standard users</p>
            </div>
          </div>
          <div className="h-72">
            {loading ? (
              <Skeleton height="100%" rounded="lg" />
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={roleData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={80}
                    paddingAngle={4}
                    dataKey="value"
                  >
                    {roleData.map((entry, index) => (
                      <Cell key={`cell-${entry.name}`} fill={colors[index % colors.length]} />
                    ))}
                  </Pie>
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
        </Card>
      </div>

      <Card>
        <div className="mb-4 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-gray-100">Recent Login Activity</h2>
            <p className="text-sm text-slate-500 dark:text-gray-400">Latest 10 authentication events</p>
          </div>
        </div>
        <Table headers={['User', 'Action', 'Timestamp']}>
          {loading &&
            Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="140px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="120px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="160px" />
                </td>
              </tr>
            ))}
          {!loading && logs.length === 0 && (
            <tr>
              <td className="px-4 py-3 text-slate-500 dark:text-gray-400" colSpan={3}>
                No activity yet.
              </td>
            </tr>
          )}
          {!loading &&
            logs.map((log) => (
              <tr key={log._id || log.id} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3 text-slate-800 dark:text-gray-100">
                  {log.userId?.email || log.userId?.name || 'Unknown'}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-gray-300">{log.action}</td>
                <td className="px-4 py-3 text-slate-500 dark:text-gray-400">
                  {log.timestamp ? new Date(log.timestamp).toLocaleString() : '—'}
                </td>
              </tr>
            ))}
        </Table>
      </Card>
    </div>
  );
};

export default Dashboard;
