import { useEffect, useState } from "react";
import api from "../utils/api";
import Skeleton from "../components/ui/Skeleton";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import EmptyState from "../components/ui/EmptyState";

const ActivityLog = () => {
  const [logs, setLogs] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(20);
  const [totalPages, setTotalPages] = useState(1);
  const [userFilter, setUserFilter] = useState("");
  const [actionFilter, setActionFilter] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchLogs = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/logs", {
        params: {
          page,
          limit,
          user: userFilter || undefined,
          action: actionFilter || undefined,
        },
      });
      setLogs(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      const message = err.response?.data?.message || "Failed to load activity logs";
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLogs();
  }, [page, userFilter, actionFilter]);

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-gray-400">Admin only</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-gray-100">Activity Logs</h1>
          </div>
          <div className="flex flex-wrap gap-2">
            {loading ? (
              <>
                <Skeleton width="12rem" height="40px" />
                <Skeleton width="12rem" height="40px" />
              </>
            ) : (
              <>
                <input
                  className="w-48 rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  placeholder="Filter by user id"
                  value={userFilter}
                  onChange={(e) => {
                    setPage(1);
                    setUserFilter(e.target.value);
                  }}
                />
                <input
                  className="w-48 rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  placeholder="Filter by action"
                  value={actionFilter}
                  onChange={(e) => {
                    setPage(1);
                    setActionFilter(e.target.value);
                  }}
                />
              </>
            )}
          </div>
        </div>
      </Card>

      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-900/40 dark:text-rose-100">
          {error}
        </div>
      )}

      <Card className="p-0">
        <Table headers={["User", "Action", "Details", "IP", "Timestamp"]}>
          {loading &&
            Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="180px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="150px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="220px" />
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
              <td className="px-4 py-4" colSpan={5}>
                <EmptyState title="No logs found." description="Adjust filters or try again later." />
              </td>
            </tr>
          )}
          {!loading &&
            logs.map((log) => (
              <tr key={log._id || log.id} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3 text-slate-800 dark:text-gray-100">
                  {log.userId?.email || log.userId?.name || log.userId || "—"}
                </td>
                <td className="px-4 py-3 text-slate-600 dark:text-gray-300">{log.action}</td>
                <td className="px-4 py-3 text-slate-500 dark:text-gray-300">{log.details}</td>
                <td className="px-4 py-3 text-slate-500 dark:text-gray-300">{log.ip || "—"}</td>
                <td className="px-4 py-3 text-slate-500 dark:text-gray-400">
                  {log.timestamp ? new Date(log.timestamp).toLocaleString() : "—"}
                </td>
              </tr>
            ))}
        </Table>
      </Card>

      <Card>
        <div className="flex items-center justify-between">
          <div className="text-sm text-slate-600 dark:text-gray-300">
            Page {page} of {totalPages}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              className="rounded-md border border-slate-200 px-3 py-1 text-sm text-slate-600 disabled:opacity-50 dark:border-gray-700 dark:text-gray-200"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </button>
            <button
              type="button"
              className="rounded-md border border-slate-200 px-3 py-1 text-sm text-slate-600 disabled:opacity-50 dark:border-gray-700 dark:text-gray-200"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </button>
          </div>
        </div>
      </Card>
    </div>
  );
};

export default ActivityLog;
