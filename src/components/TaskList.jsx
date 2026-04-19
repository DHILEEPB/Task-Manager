import Task from './Task';

const EMPTY_MESSAGES = {
  All:       { icon: '📭', title: 'No tasks yet!',           sub: 'Add your first task above to get started.' },
  Pending:   { icon: '🎉', title: "You're all caught up!",   sub: 'No pending tasks — great work!' },
  Completed: { icon: '🚀', title: 'Nothing completed yet.',  sub: 'Start checking off tasks from your list.' },
  Search:    { icon: '🔍', title: 'No results found.',       sub: 'Try a different search term.' },
};

export default function TaskList({ tasks, onToggle, onDelete, onEdit, filter, searchQuery }) {
  const emptyKey = searchQuery ? 'Search' : filter;
  const { icon, title, sub } = EMPTY_MESSAGES[emptyKey] || EMPTY_MESSAGES.All;

  if (tasks.length === 0) {
    return (
      <div className="task-list-wrapper">
        <div className="task-list-empty" role="status">
          <div className="empty-icon">{icon}</div>
          <div className="empty-title">{title}</div>
          <div className="empty-sub">{sub}</div>
        </div>
      </div>
    );
  }

  return (
    <div
      className="task-list-wrapper"
      role="list"
      aria-label={`${tasks.length} task${tasks.length !== 1 ? 's' : ''}`}
    >
      {tasks.map(task => (
        <Task
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
        />
      ))}
    </div>
  );
}
