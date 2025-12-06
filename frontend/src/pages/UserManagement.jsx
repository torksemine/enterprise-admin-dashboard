import { useEffect, useMemo, useState } from "react";
import api from "../utils/api";
import Skeleton from "../components/ui/Skeleton";
import { useToast } from "../components/ui/ToastProvider";
import Card from "../components/ui/Card";
import Table from "../components/ui/Table";
import Button from "../components/ui/Button";
import Modal from "../components/ui/Modal";
import EmptyState from "../components/ui/EmptyState";

const roles = ["admin", "manager", "user"];

const UserForm = ({ initial = {}, onSubmit, submitLabel }) => {
  const [name, setName] = useState(initial.name || "");
  const [email, setEmail] = useState(initial.email || "");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState(initial.role || "user");
  const [isActive, setIsActive] = useState(
    typeof initial.isActive === "boolean" ? initial.isActive : true
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    try {
      await onSubmit({ name, email, password: password || undefined, role, isActive });
    } catch (err) {
      const message = err.response?.data?.message || "Unable to save user";
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="space-y-4" onSubmit={handleSubmit}>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-gray-200">Name</label>
        <input
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-gray-200">Email</label>
        <input
          type="email"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 dark:text-gray-200">
          Password{initial.id ? " (leave blank to keep current)" : ""}
        </label>
        <input
          type="password"
          className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={initial.id ? "••••••••" : ""}
          required={!initial.id}
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-gray-200">Role</label>
          <select
            className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          >
            {roles.map((r) => (
              <option key={r} value={r}>
                {r}
              </option>
            ))}
          </select>
        </div>
        <div className="flex items-center gap-3 pt-6">
          <input
            id="isActive"
            type="checkbox"
            checked={isActive}
            onChange={(e) => setIsActive(e.target.checked)}
            className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
          />
          <label htmlFor="isActive" className="text-sm text-slate-700 dark:text-gray-200">
            Active
          </label>
        </div>
      </div>
      {error && (
        <div className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-sm text-rose-700 dark:border-rose-800 dark:bg-rose-900/40 dark:text-rose-100">
          {error}
        </div>
      )}
      <Button type="submit" disabled={saving} className="w-full">
        {saving ? "Saving..." : submitLabel}
      </Button>
    </form>
  );
};

const UserManagement = () => {
  const [users, setUsers] = useState([]);
  const [page, setPage] = useState(1);
  const [limit] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [createOpen, setCreateOpen] = useState(false);
  const [editOpen, setEditOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const { showToast } = useToast();

  const fetchUsers = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await api.get("/users", { params: { page, limit, search } });
      setUsers(data.data || []);
      setTotalPages(data.totalPages || 1);
    } catch (err) {
      const message = err.response?.data?.message || "Failed to load users";
      setError(message);
      showToast({ type: "error", message });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page, search]);

  const handleCreate = async (payload) => {
    await api.post("/users", payload);
    setCreateOpen(false);
    showToast({ type: "success", message: "User created" });
    fetchUsers();
  };

  const handleEdit = async (payload) => {
    if (!selectedUser) return;
    await api.put(`/users/${selectedUser.id || selectedUser._id}`, payload);
    setEditOpen(false);
    setSelectedUser(null);
    showToast({ type: "success", message: "User updated" });
    fetchUsers();
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this user?")) return;
    await api.delete(`/users/${id}`);
    showToast({ type: "success", message: "User deleted" });
    fetchUsers();
  };

  const statusBadge = useMemo(
    () => ({
      true: "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-100",
      false: "bg-slate-100 text-slate-700 dark:bg-gray-800 dark:text-gray-200",
    }),
    []
  );

  return (
    <div className="space-y-6">
      <Card>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-sm text-slate-500 dark:text-gray-400">Admin only</p>
            <h1 className="text-2xl font-semibold text-slate-900 dark:text-gray-100">User Management</h1>
          </div>
          <div className="flex gap-2">
            {loading ? (
              <>
                <Skeleton width="16rem" height="40px" />
                <Skeleton width="110px" height="40px" />
              </>
            ) : (
              <>
                <input
                  className="w-64 rounded-lg border border-slate-200 px-3 py-2 text-sm shadow-sm focus:border-indigo-500 focus:outline-none dark:border-gray-700 dark:bg-gray-800 dark:text-gray-100"
                  placeholder="Search name or email"
                  value={search}
                  onChange={(e) => {
                    setPage(1);
                    setSearch(e.target.value);
                  }}
                />
                <Button onClick={() => setCreateOpen(true)} type="button">
                  Create User
                </Button>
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
        <Table headers={["Name", "Email", "Role", "Status", "Created", "Actions"]}>
          {loading &&
            Array.from({ length: 5 }).map((_, idx) => (
              <tr key={idx} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="140px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="180px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="80px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="80px" />
                </td>
                <td className="px-4 py-3">
                  <Skeleton height="16px" width="100px" />
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Skeleton height="28px" width="60px" />
                    <Skeleton height="28px" width="60px" />
                  </div>
                </td>
              </tr>
            ))}
          {!loading && users.length === 0 && (
            <tr>
              <td colSpan={6} className="px-4 py-6">
                <EmptyState title="No users found." description="Try adjusting filters or create one." />
              </td>
            </tr>
          )}
          {!loading &&
            users.map((user) => (
              <tr key={user.id || user._id} className="border-b border-slate-100 dark:border-gray-800">
                <td className="px-4 py-3 font-medium text-slate-900 dark:text-gray-100">{user.name}</td>
                <td className="px-4 py-3 text-slate-600 dark:text-gray-300">{user.email}</td>
                <td className="px-4 py-3 text-slate-600 capitalize dark:text-gray-300">{user.role}</td>
                <td className="px-4 py-3">
                  <span className={`rounded-full px-3 py-1 text-xs font-semibold ${statusBadge[user.isActive]}`}>
                    {user.isActive ? "Active" : "Inactive"}
                  </span>
                </td>
                <td className="px-4 py-3 text-slate-500 dark:text-gray-400">
                  {user.createdAt ? new Date(user.createdAt).toLocaleDateString() : "—"}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex justify-end gap-2">
                    <Button
                      variant="secondary"
                      className="px-3 py-1 text-xs"
                      onClick={() => {
                        setSelectedUser(user);
                        setEditOpen(true);
                      }}
                      type="button"
                    >
                      Edit
                    </Button>
                    <Button
                      variant="danger"
                      className="px-3 py-1 text-xs"
                      onClick={() => handleDelete(user.id || user._id)}
                      type="button"
                    >
                      Delete
                    </Button>
                  </div>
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
            <Button
              variant="secondary"
              type="button"
              className="px-3 py-1"
              disabled={page === 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              Previous
            </Button>
            <Button
              variant="secondary"
              type="button"
              className="px-3 py-1"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      <Modal open={createOpen} title="Create User" onClose={() => setCreateOpen(false)}>
        <UserForm submitLabel="Create User" onSubmit={handleCreate} />
      </Modal>

      <Modal open={editOpen} title="Edit User" onClose={() => setEditOpen(false)}>
        <UserForm initial={selectedUser || {}} submitLabel="Save Changes" onSubmit={handleEdit} />
      </Modal>
    </div>
  );
};

export default UserManagement;
