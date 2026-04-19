import express from 'express';
import cors from 'cors';
import { getAll, create, update, remove, clearCompleted } from './db.js';

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ── GET all tasks ──────────────────────────────
app.get('/api/tasks', (req, res) => {
  try {
    const tasks = getAll();
    res.json(tasks);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ── POST create task ───────────────────────────
app.post('/api/tasks', (req, res) => {
  try {
    const task = create(req.body);
    res.status(201).json(task);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── PATCH update task (toggle / edit / change priority) ─
app.patch('/api/tasks/:id', (req, res) => {
  try {
    const updated = update(req.params.id, req.body);
    if (!updated) return res.status(404).json({ error: 'Task not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── DELETE task ────────────────────────────────
app.delete('/api/tasks/:id', (req, res) => {
  try {
    remove(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// ── DELETE all completed ───────────────────────
app.delete('/api/tasks', (req, res) => {
  try {
    clearCompleted();
    res.json({ success: true });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`\n✅ TaskFlow API running at http://localhost:${PORT}\n`);
});
