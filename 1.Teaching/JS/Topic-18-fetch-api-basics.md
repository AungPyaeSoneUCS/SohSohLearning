# JS Topic 18: Fetch API Basics

## Objective
- Understand Fetch API Basics.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- fetch() requests data from URLs/APIs.
- It returns a Promise.
- Handle success and errors.

## Example
```javascript
fetch('https://jsonplaceholder.typicode.com/posts/1')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Fetch sample data and display one field.

## Summary
Fetch API Basics is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Local Storage](./Topic-17-local-storage.md)
- Next: [Error Handling (try/catch)](./Topic-19-error-handling-try-catch.md)
- HTML Version: [Topic-18-fetch-api-basics.html](./Topic-18-fetch-api-basics.html)
