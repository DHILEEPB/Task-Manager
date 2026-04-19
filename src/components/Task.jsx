import { useState, useCallback, useRef, useEffect } from 'react';

const PRIORITY_ICONS = { low: '🟢', medium: '🟡', high: '🔴' };

function getDueDateLabel(dueDate) {
  if (!dueDate) return null;
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const due   = new Date(dueDate + 'T00:00:00');
  const diff  = Math.round((due - today) / (1000 * 60 * 60 * 24));
  if (diff < 0)  return { label: `Overdue by ${-diff}d`, cls: 'overdue' };
  if (diff === 0) return { label: 'Due Today', cls: 'today' };
  if (diff === 1) return { label: 'Due Tomorrow', cls: '' };
  return { label: `Due ${due.toLocaleDateString('en-US', { month:'short', day:'numeric' })}`, cls: '' };
}

export default function Task({ task, onToggle, onDelete, onEdit }) {
  const { id, text, completed, priority, dueDate } = task;
  const [isRemoving, setIsRemoving] = useState(false);
  const [isEditing, setIsEditing]   = useState(false);
  const [editText, setEditText]     = useState(text);
  const editRef = useRef(null);

  useEffect(() => {
    if (isEditing) editRef.current?.focus();
  }, [isEditing]);

  const handleDelete = useCallback(() => {
    setIsRemoving(true);
    setTimeout(() => onDelete(id), 270);
  }, [id, onDelete]);

  const handleToggle = useCallback(() => onToggle(id), [id, onToggle]);

  const startEdit = useCallback(() => {
    setEditText(text);
    setIsEditing(true);
  }, [text]);

  const saveEdit = useCallback(() => {
    const trimmed = editText.trim();
    if (trimmed && trimmed !== text) onEdit(id, trimmed);
    setIsEditing(false);
  }, [editText, text, id, onEdit]);

  const cancelEdit = useCallback(() => {
    setEditText(text);
    setIsEditing(false);
  }, [text]);

  function handleEditKeyDown(e) {
    if (e.key === 'Enter') saveEdit();
    if (e.key === 'Escape') cancelEdit();
  }

  const dueDateInfo = getDueDateLabel(dueDate);
  const isOverdue   = dueDateInfo?.cls === 'overdue' && !completed;

  return (
    <article
      className={[
        'task-card',
        `priority-${priority}`,
        completed ? 'completed' : '',
        isRemoving ? 'removing' : '',
        isOverdue  ? 'overdue' : '',
      ].filter(Boolean).join(' ')}
      role="listitem"
      aria-label={`Task: ${text}${completed ? ' (completed)' : ''}`}
    >
      {/* Checkbox */}
      <input
        type="checkbox"
        id={`cb-${id}`}
        className="task-checkbox"
        checked={completed}
        onChange={handleToggle}
        aria-label={`Mark "${text}" as ${completed ? 'pending' : 'completed'}`}
      />
      <label htmlFor={`cb-${id}`} className="task-checkbox-label" />

      {/* Body */}
      <div className="task-body">
        <div className="task-text-wrapper">
          {isEditing ? (
            <input
              ref={editRef}
              className="task-edit-input"
              value={editText}
              onChange={e => setEditText(e.target.value)}
              onKeyDown={handleEditKeyDown}
              onBlur={saveEdit}
              maxLength={200}
              aria-label="Edit task"
            />
          ) : (
            <p className="task-text" onDoubleClick={startEdit} title="Double-click to edit">
              {text}
            </p>
          )}
        </div>

        <div className="task-footer">
          <span className={`priority-tag ${priority}`} aria-label={`Priority: ${priority}`}>
            {PRIORITY_ICONS[priority]} {priority}
          </span>
          {dueDateInfo && (
            <span className={`due-date-tag ${dueDateInfo.cls}`} aria-label={dueDateInfo.label}>
              📅 {dueDateInfo.label}
            </span>
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="task-actions">
        {isEditing ? (
          <button
            className="btn-icon save"
            onClick={saveEdit}
            aria-label="Save edit"
            title="Save (Enter)"
          >💾</button>
        ) : (
          <button
            id={`btn-edit-${id}`}
            className="btn-icon edit"
            onClick={startEdit}
            aria-label={`Edit task: ${text}`}
            title="Edit (or double-click text)"
          >✏️</button>
        )}
        <button
          id={`btn-delete-${id}`}
          className="btn-icon delete"
          onClick={handleDelete}
          aria-label={`Delete task: ${text}`}
          title="Delete"
          disabled={isRemoving}
        >🗑</button>
      </div>
    </article>
  );
}
