# Calendar & Task Manager

A modern calendar and task management web application with drag-and-drop support, task completion tracking, and weekly summaries.

## Features

- 📅 Week view calendar display
- ✅ Task creation, editing, and deletion
- 🎯 Drag tasks to different dates
- ✓ Mark tasks as complete/incomplete
- 📊 Weekly summary statistics
- 💾 Local storage persistence

## Tech Stack

- React 18 + TypeScript
- Vite
- React DnD (drag and drop functionality)
- date-fns (date handling)
- Vitest (unit testing)
- Playwright (E2E testing)

## Installation

```bash
npm install
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Testing

### Unit Tests

```bash
npm test
```

### E2E Tests

```bash
npm run test:e2e
```

## Project Structure

```
├── src/
│   ├── components/      # React components
│   ├── hooks/          # Custom Hooks
│   ├── utils/          # Utility functions
│   ├── types.ts        # TypeScript type definitions
│   └── test/           # Test configuration
├── e2e/                # E2E tests
└── public/             # Static assets
```
