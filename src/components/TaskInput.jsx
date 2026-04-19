import { useState, useRef } from 'react';

const PRIORITIES = ['low', 'medium', 'high'];
const PRIORITY_ICONS = { low: '🟢', medium: '🟡', high: '🔴' };

export default function TaskInput({ onAdd }) {
  const [text, setText]         = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate]   = useState('');
  const [error, setError]       = useState('');
  const inputRef = useRef(null);

  function handleSubmit(e) {
    e?.preventDefault();
    if (!text.trim()) {
      setError('Task cannot be empty!');
      inputRef.current?.focus();
      return;
    }
    onAdd(text, priority, dueDate);
    setText('');
    setDueDate('');
    setError('');
    inputRef.current?.focus();
  }

  function handleChange(e) {
    setText(e.target.value);
    if (error) setError('');
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleSubmit(e);
  }

  // Min date = today
  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="task-input-group">
      <div className="input-row">
        <input
          id="task-text-input"
          ref={inputRef}
          type="text"
          className={`task-text-input${error ? ' error' : ''}`}
          placeholder="What needs to be done? Press Enter to add..."
          value={text}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          aria-label="New task description"
          aria-invalid={!!error}
          aria-describedby={error ? 'task-input-error' : undefined}
          maxLength={200}
          autoComplete="off"
        />
        <button
          id="btn-add-task"
          className="btn-add"
          onClick={handleSubmit}
          aria-label="Add task"
        >
          ＋ Add Task
        </button>
      </div>

      <div className="task-meta-row">
        <div className="meta-group">
          <span className="meta-label">Priority:</span>
          {PRIORITIES.map(p => (
            <button
              key={p}
              id={`priority-btn-${p}`}
              className={`priority-btn ${p}${priority === p ? ' active' : ''}`}
              onClick={() => setPriority(p)}
              aria-pressed={priority === p}
              aria-label={`Priority: ${p}`}
            >
              {PRIORITY_ICONS[p]} {p.charAt(0).toUpperCase() + p.slice(1)}
            </button>
          ))}
        </div>
        <div className="meta-group">
          <span className="meta-label">Due:</span>
          <input
            id="task-due-date"
            type="date"
            className="date-input"
            value={dueDate}
            min={today}
            onChange={e => setDueDate(e.target.value)}
            aria-label="Task due date"
          />
        </div>
      </div>

      {error && (
        <p id="task-input-error" className="error-msg" role="alert">
          ⚠️ {error}
        </p>
      )}
    </div>
  );
}
