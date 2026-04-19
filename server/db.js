import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, 'tasks.json');

/* ── Helpers ── */
function read() {
  if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ tasks: [] }, null, 2));
  }
  return JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
}

function write(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

/* ── CRUD ── */
export function getAll() {
  return read().tasks;
}

export function create(taskData) {
  const data = read();
  const task = {
    id:        taskData.id || `t-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text:      String(taskData.text || '').trim(),
    completed: Boolean(taskData.completed),
    priority:  taskData.priority || 'medium',
    dueDate:   taskData.dueDate || null,
    createdAt: taskData.createdAt || new Date().toISOString(),
  };
  if (!task.text) throw new Error('Task text is required');
  data.tasks.unshift(task);
  write(data);
  return task;
}

export function update(id, changes) {
  const data = read();
  const idx  = data.tasks.findIndex(t => t.id === id);
  if (idx === -1) return null;
  data.tasks[idx] = { ...data.tasks[idx], ...changes, id }; // id is immutable
  write(data);
  return data.tasks[idx];
}

export function remove(id) {
  const data = read();
  data.tasks = data.tasks.filter(t => t.id !== id);
  write(data);
}

export function clearCompleted() {
  const data = read();
  data.tasks = data.tasks.filter(t => !t.completed);
  write(data);
}
