# JS Topic 22: JSON

## Objective
- Understand JSON.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- JSON is a text format for data exchange.
- JSON.stringify converts object to JSON string.
- JSON.parse converts JSON string to object.

## Example
```javascript
const user = { name: 'Aung', age: 20 };
const json = JSON.stringify(user);
console.log(json);
console.log(JSON.parse(json).name);
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Convert an object to JSON and back.

## Summary
JSON is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Timers (setTimeout/setInterval)](./Topic-21-timers-settimeout-setinterval.md)
- Next: [Debugging and Best Practices](./Topic-23-debugging-and-best-practices.md)
- HTML Version: [Topic-22-json.html](./Topic-22-json.html)
