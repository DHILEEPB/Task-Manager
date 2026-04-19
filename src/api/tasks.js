/* ── API base (proxied by Vite) ── */
const BASE = '/api';

async function request(url, options = {}) {
  const res = await fetch(BASE + url, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: res.statusText }));
    throw new Error(err.error || 'API error');
  }
  return res.json();
}

export const tasksApi = {
  getAll:         ()           => request('/tasks'),
  create:         (task)       => request('/tasks',        { method: 'POST',   body: JSON.stringify(task) }),
  update:         (id, changes)=> request(`/tasks/${id}`,  { method: 'PATCH',  body: JSON.stringify(changes) }),
  remove:         (id)         => request(`/tasks/${id}`,  { method: 'DELETE' }),
  clearCompleted: ()           => request('/tasks',        { method: 'DELETE' }),
};
