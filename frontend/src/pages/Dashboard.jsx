/**
 * src/pages/Dashboard.jsx
 * Dashboard page — shows task stats and recent activity.
 */

import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import taskService from '../services/taskService';
import toast from 'react-hot-toast';

export default function Dashboard() {
  const { user, isAdmin } = useAuth();
  const [stats, setStats] = useState(null);
  const [recentTasks, setRecentTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch recent tasks
        const tasksRes = await taskService.getTasks({ page: 1, limit: 5 });
        setRecentTasks(tasksRes.data.tasks);

        // Fetch stats (admin only)
        if (isAdmin) {
          const statsRes = await taskService.getStats();
          setStats(statsRes.data);
        }
      } catch (err) {
        toast.error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [isAdmin]);

  if (loading) return <div className="spinner" />;

  return (
    <div className="container" style={{ paddingTop: '2rem' }}>
      <div className="page-header">
        <h1>Dashboard</h1>
        <span style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>
          Welcome, <strong>{user.name}</strong>!
        </span>
      </div>

      {/* Admin Stats */}
      {isAdmin && stats && (
        <div className="stats-grid">
          <div className="card stat-card">
            <div className="stat-value">{stats.total}</div>
            <div className="stat-label">Total Tasks</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value" style={{ color: 'var(--warning)' }}>
              {stats.pending}
            </div>
            <div className="stat-label">Pending</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value" style={{ color: 'var(--primary)' }}>
              {stats.inProgress}
            </div>
            <div className="stat-label">In Progress</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value" style={{ color: 'var(--success)' }}>
              {stats.completed}
            </div>
            <div className="stat-label">Completed</div>
          </div>
        </div>
      )}

      {/* Recent Tasks */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
          <h2 style={{ fontSize: '1.125rem' }}>Recent Tasks</h2>
          <Link to="/tasks" className="btn btn-primary btn-sm">
            View All Tasks
          </Link>
        </div>

        {recentTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks yet</h3>
            <p>Create your first task to get started!</p>
            <Link to="/tasks" className="btn btn-primary" style={{ marginTop: '1rem' }}>
              Create Task
            </Link>
          </div>
        ) : (
          <div className="task-list">
            {recentTasks.map((task) => (
              <div key={task.id} className="task-item" style={{ padding: '0.75rem 0', borderBottom: '1px solid var(--border)' }}>
                <div style={{ flex: 1 }}>
                  <h3>{task.title}</h3>
                  {task.description && (
                    <p>{task.description.substring(0, 100)}{task.description.length > 100 ? '…' : ''}</p>
                  )}
                  <div className="task-meta">
                    <span className={`badge badge-${task.status}`}>
                      {task.status.replace('_', ' ')}
                    </span>
                    <span>{new Date(task.createdAt).toLocaleDateString()}</span>
                    {isAdmin && task.user && <span>by {task.user.name}</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
