# Assignment 2 — Async Data Dashboard

## How to Run
```bash
npm start
```

## What I Learned
- `Promise.all` is powerful for making independent async operations run in parallel, which saves time.
- `fs/promises` provides a much cleaner API for file operations compared to the traditional callback-based `fs` module.
- `async/await` makes asynchronous code look and behave more like synchronous code, making it easier to read and maintain.
- `try/catch` is essential for handling errors in async workflows.
- `console.table` is a great way to output structured data to the console for a cleaner "dashboard" feel.

## What Was Hard
Handling path resolution in ES modules (using `import.meta.url`) in a way that works consistently across different environments can be a bit tricky compared to CommonJS `__dirname`. I chose to use `fileURLToPath` and `dirname` for cross-platform compatibility.
