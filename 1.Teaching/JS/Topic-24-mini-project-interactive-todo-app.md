# JS Topic 24: Mini Project: Interactive Todo App

## Objective
- Understand Mini Project: Interactive Todo App.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Combine DOM, events, arrays, and rendering.
- Allow add/delete/toggle tasks.
- Store tasks in localStorage (bonus).

## Example
```javascript
const tasks = [];
function addTask(text){ tasks.push({text, done:false}); }
function toggleTask(i){ tasks[i].done = !tasks[i].done; }
// Render tasks to the DOM and connect input/button events.
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Build a working todo app with add, complete, and delete.

## Summary
Mini Project: Interactive Todo App is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Debugging and Best Practices](./Topic-23-debugging-and-best-practices.md)
- Next: (none)
- HTML Version: [Topic-24-mini-project-interactive-todo-app.html](./Topic-24-mini-project-interactive-todo-app.html)
