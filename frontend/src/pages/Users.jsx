/**
 * src/pages/Users.jsx
 * Admin-only page — view all users and delete accounts.
 */

import { useState, useEffect } from 'react';
import userService from '../services/userService';
import toast from 'react-hot-toast';

export default function Users() {
  const [users, setUsers] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await userService.getAllUsers({ page, limit: 10 });
      setUsers(res.data.users);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [page]);

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Delete user "${name}"? This will also delete all their tasks.`)) return;

    try {
      await userService.deleteUser(id);
      toast.success('User deleted');
      fetchUsers();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete user');
    }
  };

  if (loading) return <div className="spinner" />;

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div className="page-header">
        <h1>User Management</h1>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          {pagination?.total || 0} total users
        </span>
      </div>

      {users.length === 0 ? (
        <div className="card empty-state">
          <h3>No users found</h3>
        </div>
      ) : (
        <div className="task-list">
          {users.map((user) => (
            <div key={user.id} className="card task-item">
              <div style={{ flex: 1 }}>
                <h3>{user.name}</h3>
                <p>{user.email}</p>
                <div className="task-meta">
                  <span className={`badge badge-${user.role}`}>{user.role}</span>
                  <span>{user._count?.tasks || 0} tasks</span>
                  <span>Joined {new Date(user.createdAt).toLocaleDateString()}</span>
                </div>
              </div>
              <div className="task-actions">
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(user.id, user.name)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Pagination */}
      {pagination && pagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="btn btn-secondary btn-sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            disabled={page >= pagination.totalPages}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
