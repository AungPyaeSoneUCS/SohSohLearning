# JS Topic 19: Error Handling (try/catch)

## Objective
- Understand Error Handling (try/catch).
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- try/catch handles runtime errors safely.
- Use it around risky code.
- Show friendly error messages.

## Example
```javascript
try {
  const data = JSON.parse('{bad json}');
  console.log(data);
} catch (err) {
  console.log('Something went wrong:', err.message);
}
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Wrap JSON.parse in try/catch and show a message.

## Summary
Error Handling (try/catch) is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Fetch API Basics](./Topic-18-fetch-api-basics.md)
- Next: [ES6+ Features](./Topic-20-es6-features.md)
- HTML Version: [Topic-19-error-handling-try-catch.html](./Topic-19-error-handling-try-catch.html)
