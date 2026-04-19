export default function Filter({ currentFilter, onFilterChange, totalCount, completedCount, pendingCount }) {
  const FILTERS = [
    { label: 'All',       count: totalCount,     emoji: '📋' },
    { label: 'Pending',   count: pendingCount,   emoji: '⏳' },
    { label: 'Completed', count: completedCount, emoji: '✅' },
  ];

  return (
    <nav className="filter-bar" aria-label="Task filters" role="tablist">
      {FILTERS.map(({ label, count, emoji }) => (
        <button
          key={label}
          id={`filter-${label.toLowerCase()}`}
          className={`filter-btn${currentFilter === label ? ' active' : ''}`}
          onClick={() => onFilterChange(label)}
          role="tab"
          aria-selected={currentFilter === label}
          aria-label={`${label} tasks (${count})`}
        >
          {emoji} {label}
          <span className="filter-count">{count}</span>
        </button>
      ))}
    </nav>
  );
}
