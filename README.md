# Task-Manager

A full-stack React Task Manager with an Express REST API backend and file-based database persistence.

## Features
- **Frontend**: React, React-Router, Vite, Vanilla CSS with Glassmorphism theme.
- **Backend**: Express.js REST API server.
- **Database**: Local JSON persistence (`server/tasks.json`).
- **Functionality**: Live searching, priority tagging, due dates, inline editing, and more.

## Quickstart

### Prerequisites
- Node.js installed

### Running Local Servers
To run both the Vite client API and the Express Backend, simply use:
```bash
npm run dev
```

(Or, if `concurrently` isn't supported in your shell, start them in two separate terminal tabs:)
```bash
npm run dev:server    # Terminal 1 - Starts the backend
npm run dev:client    # Terminal 2 - Starts the frontend
```

Now open the app in your browser at the given Local URL (usually `http://localhost:5173/` or `5174/`!).
