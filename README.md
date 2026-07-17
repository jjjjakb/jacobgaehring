# Task Tracker

A polished single-page task tracker built with plain HTML, CSS, and JavaScript — no frameworks, no build step.

## Features

- **Add tasks** — type and press Enter (or click Add); blank titles are rejected
- **Complete tasks** — checkbox toggles a strikethrough completed state
- **Edit tasks** — pencil button or double-click the title; Enter saves, Esc cancels
- **Delete tasks** — trash button removes a task instantly
- **Filters** — All / Active / Completed views with live counts
- **Persistence** — tasks survive reloads via `localStorage` (key `tasktracker.tasks.v1`)
- **Empty state** — contextual message when a filter has nothing to show
- **Light/dark theme** — toggle in the header; respects `prefers-color-scheme` on first visit and remembers your choice
- **Responsive** — full-width layout with touch-friendly controls on small screens
- **Extras** — "Clear completed" button, item counter, keyboard accessible, reduced-motion support

## Project structure

```
index.html          markup and task template
css/styles.css      design tokens (light/dark), layout, responsive rules
js/store.js         TaskStore — state, filters, and localStorage persistence
js/app.js           DOM wiring between the page and TaskStore
tests/store.test.js automated tests (Node built-in test runner)
```

`js/store.js` is environment-agnostic: it runs in the browser (`window.TaskStore`) and in Node (`require`), which is what makes it directly testable.

## Run the app

No dependencies are needed. Serve the folder with any static file server:

```bash
cd /workspace/project
npm start                 # python3 -m http.server 8000
```

Then open <http://localhost:8000>. Any equivalent server works too, e.g. `npx serve` or opening `index.html` directly in a browser.

## Run the tests

Requires Node.js 18+ (uses the built-in `node:test` runner — no packages to install):

```bash
cd /workspace/project
npm test                  # node --test
```

The suite covers the core task operations end to end: add (including input validation), toggle, edit, delete, clear-completed, All/Active/Completed filters, item counts, persistence round-trips through an in-memory Web Storage implementation, recovery from corrupt or malformed stored data, and subscriber notifications.
