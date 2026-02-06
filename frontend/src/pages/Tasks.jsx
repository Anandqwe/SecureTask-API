/**
 * src/pages/Tasks.jsx
 * Full tasks page — CRUD operations with filtering, search, and pagination.
 */

import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../hooks/useAuth';
import taskService from '../services/taskService';
import TaskModal from '../components/TaskModal';
import toast from 'react-hot-toast';

export default function Tasks() {
  const { isAdmin } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [pagination, setPagination] = useState(null);
  const [loading, setLoading] = useState(true);

  // Filters
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState('');
  const [search, setSearch] = useState('');
  const [searchInput, setSearchInput] = useState('');

  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // ── Fetch Tasks ──────────────────────────────
  const fetchTasks = useCallback(async () => {
    setLoading(true);
    try {
      const params = { page, limit: 10 };
      if (statusFilter) params.status = statusFilter;
      if (search) params.search = search;

      const res = await taskService.getTasks(params);
      setTasks(res.data.tasks);
      setPagination(res.data.pagination);
    } catch {
      toast.error('Failed to load tasks');
    } finally {
      setLoading(false);
    }
  }, [page, statusFilter, search]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks]);

  // ── Search (debounced) ───────────────────────
  useEffect(() => {
    const timeout = setTimeout(() => {
      setSearch(searchInput);
      setPage(1);
    }, 400);
    return () => clearTimeout(timeout);
  }, [searchInput]);

  // ── Create Task ──────────────────────────────
  const handleCreate = async (data) => {
    try {
      await taskService.createTask(data);
      toast.success('Task created!');
      setShowModal(false);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to create task');
    }
  };

  // ── Update Task ──────────────────────────────
  const handleUpdate = async (data) => {
    try {
      await taskService.updateTask(editingTask.id, data);
      toast.success('Task updated!');
      setEditingTask(null);
      setShowModal(false);
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update task');
    }
  };

  // ── Delete Task ──────────────────────────────
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this task?')) return;

    try {
      await taskService.deleteTask(id);
      toast.success('Task deleted!');
      fetchTasks();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to delete task');
    }
  };

  // ── Open Edit Modal ──────────────────────────
  const openEdit = (task) => {
    setEditingTask(task);
    setShowModal(true);
  };

  // ── Open Create Modal ────────────────────────
  const openCreate = () => {
    setEditingTask(null);
    setShowModal(true);
  };

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div className="page-header">
        <h1>Tasks</h1>
        <button className="btn btn-primary" onClick={openCreate}>
          + New Task
        </button>
      </div>

      {/* Filters */}
      <div className="filters">
        <input
          type="text"
          placeholder="Search tasks…"
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          style={{ flex: 1, minWidth: '200px' }}
        />
        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value);
            setPage(1);
          }}
        >
          <option value="">All Statuses</option>
          <option value="pending">Pending</option>
          <option value="in_progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>
      </div>

      {/* Task List */}
      {loading ? (
        <div className="spinner" />
      ) : tasks.length === 0 ? (
        <div className="card empty-state">
          <h3>No tasks found</h3>
          <p>{search || statusFilter ? 'Try adjusting your filters' : 'Create your first task!'}</p>
        </div>
      ) : (
        <div className="task-list">
          {tasks.map((task) => (
            <div key={task.id} className="card task-item">
              <div style={{ flex: 1 }}>
                <h3>{task.title}</h3>
                {task.description && (
                  <p>{task.description.substring(0, 150)}{task.description.length > 150 ? '…' : ''}</p>
                )}
                <div className="task-meta">
                  <span className={`badge badge-${task.status}`}>
                    {task.status.replace('_', ' ')}
                  </span>
                  <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                  {isAdmin && task.user && <span>by {task.user.name}</span>}
                </div>
              </div>
              <div className="task-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => openEdit(task)}>
                  Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(task.id)}>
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
            disabled={!pagination.hasPrevPage}
            onClick={() => setPage((p) => p - 1)}
          >
            Previous
          </button>
          <span>
            Page {pagination.page} of {pagination.totalPages}
          </span>
          <button
            className="btn btn-secondary btn-sm"
            disabled={!pagination.hasNextPage}
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </button>
        </div>
      )}

      {/* Task Modal */}
      {showModal && (
        <TaskModal
          task={editingTask}
          onSave={editingTask ? handleUpdate : handleCreate}
          onClose={() => {
            setShowModal(false);
            setEditingTask(null);
          }}
        />
      )}
    </div>
  );
}
