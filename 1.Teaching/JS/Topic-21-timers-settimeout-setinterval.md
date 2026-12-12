# JS Topic 21: Timers (setTimeout/setInterval)

## Objective
- Understand Timers (setTimeout/setInterval).
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- setTimeout runs once after delay.
- setInterval runs repeatedly.
- Clear timers to avoid bugs.

## Example
```javascript
setTimeout(() => console.log('Runs once'), 1000);
const id = setInterval(() => console.log('Tick'), 1000);
setTimeout(() => clearInterval(id), 3500);
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Make a simple countdown or clock using timers.

## Summary
Timers (setTimeout/setInterval) is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [ES6+ Features](./Topic-20-es6-features.md)
- Next: [JSON](./Topic-22-json.md)
- HTML Version: [Topic-21-timers-settimeout-setinterval.html](./Topic-21-timers-settimeout-setinterval.html)
