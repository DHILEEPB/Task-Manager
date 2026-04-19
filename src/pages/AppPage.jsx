import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { tasksApi } from '../api/tasks';
import TaskInput from '../components/TaskInput';
import Filter from '../components/Filter';
import TaskList from '../components/TaskList';
import Celebration from '../components/Celebration';

const CONFETTI_COLORS = ['#7c6cf0','#5e9df5','#34d399','#fbbf24','#f87171','#a78bfa','#fff'];

export default function AppPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const highlightFeature = searchParams.get('highlight');

  const [tasks, setTasks]       = useState([]);
  const [loading, setLoading]   = useState(true);
  const [error, setError]       = useState(null);
  const [filter, setFilter]     = useState('All');
  const [searchQuery, setSearch]= useState('');
  const [sortBy, setSortBy]     = useState('newest');
  const [celebration, setCelebration] = useState(false);
  const [confettiPieces, setConfetti] = useState([]);
  const prevAllDone = useRef(false);

  /* ── Load tasks from DB on mount ── */
  useEffect(() => {
    tasksApi.getAll()
      .then(data => { setTasks(data); setLoading(false); })
      .catch(err => { setError('Could not connect to server. Is it running?'); setLoading(false); });
  }, []);

  /* ── Highlight feature if navigated from landing ── */
  useEffect(() => {
    if (highlightFeature === 'search') {
      setTimeout(() => document.getElementById('task-search')?.focus(), 500);
    }
    if (highlightFeature === 'realtime' || highlightFeature === 'editing') {
      setTimeout(() => document.getElementById('task-text-input')?.focus(), 500);
    }
  }, [highlightFeature]);

  /* ── Confetti when all done ── */
  useEffect(() => {
    const allDone = tasks.length > 0 && tasks.every(t => t.completed);
    if (allDone && !prevAllDone.current) {
      setCelebration(true);
      setConfetti(Array.from({ length: 60 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        color: CONFETTI_COLORS[Math.floor(Math.random() * CONFETTI_COLORS.length)],
        duration: 2 + Math.random() * 2,
        delay: Math.random() * 1.5,
        size: 6 + Math.random() * 8,
      })));
      setTimeout(() => { setCelebration(false); setConfetti([]); }, 3500);
    }
    prevAllDone.current = allDone;
  }, [tasks]);

  /* ── Keyboard shortcut: Ctrl+/ ── */
  useEffect(() => {
    function onKey(e) {
      if ((e.ctrlKey || e.metaKey) && e.key === '/') {
        e.preventDefault();
        document.getElementById('task-text-input')?.focus();
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  /* ── CRUD handlers (optimistic + API) ── */
  const addTask = useCallback(async (text, priority, dueDate) => {
    const optimistic = {
      id: `temp-${Date.now()}`, text, completed: false,
      priority, dueDate: dueDate || null,
      createdAt: new Date().toISOString(),
    };
    setTasks(prev => [optimistic, ...prev]);
    try {
      const saved = await tasksApi.create(optimistic);
      setTasks(prev => prev.map(t => t.id === optimistic.id ? saved : t));
    } catch {
      setTasks(prev => prev.filter(t => t.id !== optimistic.id));
      setError('Failed to save task.');
    }
  }, []);

  const toggleTask = useCallback(async (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
    const task = tasks.find(t => t.id === id);
    try {
      await tasksApi.update(id, { completed: !task.completed });
    } catch {
      setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: task.completed } : t));
    }
  }, [tasks]);

  const deleteTask = useCallback(async (id) => {
    const backup = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    try {
      await tasksApi.remove(id);
    } catch {
      setTasks(prev => [backup, ...prev]);
    }
  }, [tasks]);

  const editTask = useCallback(async (id, newText) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text: newText } : t));
    try {
      await tasksApi.update(id, { text: newText });
    } catch {
      setError('Failed to save edit.');
    }
  }, []);

  const clearCompleted = useCallback(async () => {
    const backup = [...tasks];
    setTasks(prev => prev.filter(t => !t.completed));
    try {
      await tasksApi.clearCompleted();
    } catch {
      setTasks(backup);
    }
  }, [tasks]);

  /* ── Derived stats ── */
  const totalCount     = tasks.length;
  const completedCount = tasks.filter(t => t.completed).length;
  const pendingCount   = totalCount - completedCount;
  const completionPct  = totalCount === 0 ? 0 : Math.round((completedCount / totalCount) * 100);

  /* ── Filter + search + sort ── */
  const visibleTasks = tasks
    .filter(t => {
      if (filter === 'Completed') return t.completed;
      if (filter === 'Pending')   return !t.completed;
      return true;
    })
    .filter(t => t.text.toLowerCase().includes(searchQuery.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'newest')   return new Date(b.createdAt) - new Date(a.createdAt);
      if (sortBy === 'oldest')   return new Date(a.createdAt) - new Date(b.createdAt);
      if (sortBy === 'priority') return (['high','medium','low'].indexOf(a.priority)) - (['high','medium','low'].indexOf(b.priority));
      if (sortBy === 'az')       return a.text.localeCompare(b.text);
      if (sortBy === 'duedate') {
        if (!a.dueDate) return 1; if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      return 0;
    });

  return (
    <>
      <div className="orb orb-1" aria-hidden="true"/>
      <div className="orb orb-2" aria-hidden="true"/>

      {celebration && <Celebration confetti={confettiPieces} />}

      <div className="app-container">
        {/* Back to landing */}
        <div className="app-topbar">
          <button className="back-btn" onClick={() => navigate('/')} aria-label="Back to home">
            ← Home
          </button>
          <div className="app-topbar-logo">
            <span>✅</span> TaskFlow
          </div>
          <div className="db-indicator" title="Connected to backend database">
            <span className="db-dot" />
            {error ? 'Offline' : 'DB Connected'}
          </div>
        </div>

        {/* Hero */}
        <header className="app-hero">
          <h1 className="app-hero-title">My Tasks</h1>
          <p className="app-hero-sub">All your tasks are saved to the backend database in real time.</p>
        </header>

        {/* Error banner */}
        {error && (
          <div className="error-banner" role="alert">
            ⚠️ {error}
            <button onClick={() => setError(null)} className="error-dismiss">✕</button>
          </div>
        )}

        {/* Stats */}
        <section className="dashboard-section" aria-label="Task statistics">
          <div className="stats-grid">
            <div className="stat-card total">
              <div className="stat-icon">📋</div>
              <div className="stat-number">{totalCount}</div>
              <div className="stat-label">Total</div>
            </div>
            <div className="stat-card done">
              <div className="stat-icon">✅</div>
              <div className="stat-number">{completedCount}</div>
              <div className="stat-label">Done</div>
            </div>
            <div className="stat-card pending">
              <div className="stat-icon">⏳</div>
              <div className="stat-number">{pendingCount}</div>
              <div className="stat-label">Pending</div>
            </div>
          </div>

          {totalCount > 0 && (
            <div className="progress-bar-wrapper">
              <div className="progress-header">
                <span className="progress-title">🚀 Progress</span>
                <span className="progress-pct">{completionPct}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${completionPct}%` }}
                  role="progressbar" aria-valuenow={completionPct} aria-valuemin={0} aria-valuemax={100}/>
              </div>
              <div className="progress-segments">
                <span>{completedCount} completed</span>
                <span>{pendingCount} remaining</span>
              </div>
            </div>
          )}
        </section>

        {/* Main panel */}
        <main className="main-panel">
          <div className="panel-top-bar">
            <h2>Task Manager</h2>
            <div className="panel-actions">
              {completedCount > 0 && (
                <button id="btn-clear-completed" className="btn-ghost danger" onClick={clearCompleted}>
                  🗑 Clear Done ({completedCount})
                </button>
              )}
            </div>
          </div>

          <div className="panel-body">
            {loading ? (
              <div className="loading-state" role="status">
                <div className="spinner" /> Loading tasks from database…
              </div>
            ) : (
              <>
                <TaskInput onAdd={addTask} />

                <div className="search-sort-row">
                  <div className="search-wrapper">
                    <span className="search-icon" aria-hidden="true">🔍</span>
                    <input
                      id="task-search"
                      type="search"
                      className="search-input"
                      placeholder="Search tasks..."
                      value={searchQuery}
                      onChange={e => setSearch(e.target.value)}
                      aria-label="Search tasks"
                    />
                  </div>
                  <select id="task-sort" className="sort-select" value={sortBy}
                    onChange={e => setSortBy(e.target.value)} aria-label="Sort tasks">
                    <option value="newest">↓ Newest</option>
                    <option value="oldest">↑ Oldest</option>
                    <option value="priority">🔥 Priority</option>
                    <option value="az">🔤 A–Z</option>
                    <option value="duedate">📅 Due Date</option>
                  </select>
                </div>

                <Filter
                  currentFilter={filter}
                  onFilterChange={setFilter}
                  totalCount={totalCount}
                  completedCount={completedCount}
                  pendingCount={pendingCount}
                />

                <TaskList
                  tasks={visibleTasks}
                  onToggle={toggleTask}
                  onDelete={deleteTask}
                  onEdit={editTask}
                  filter={filter}
                  searchQuery={searchQuery}
                />

                <div className="keyboard-hint" aria-label="Keyboard shortcuts">
                  <kbd>Ctrl</kbd>+<kbd>/</kbd> focus input &nbsp;·&nbsp;
                  <kbd>Enter</kbd> add task &nbsp;·&nbsp;
                  <kbd>Esc</kbd> cancel edit
                </div>
              </>
            )}
          </div>
        </main>

        <footer className="app-footer">
          <div>TaskFlow — Data saved to <strong>backend database</strong> ✅</div>
          <div>Built with React + Express.js + JSON Database</div>
        </footer>
      </div>
    </>
  );
}
