# JS Topic 21: Timers (setTimeout/setInterval)

## Objective
- Understand the key ideas of **Timers (setTimeout/setInterval)**.
- Practice with a small example.
- Apply the concept in a mini task.

## Lesson
This topic covers timers (settimeout/setinterval) in JS. Focus on understanding the purpose, the basic syntax, and when to use it.

### Key Points
- What it is: Timers (setTimeout/setInterval)
- Why it matters: helps you build better interactive web behavior.
- How to use it: start with a simple example, then expand.

> Tip: In JavaScript, test your code in the browser console and use clear variable/function names.

## Example
```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Timers (setTimeout/setInterval) Example</title>
</head>
<body>
  <h1>Timers (setTimeout/setInterval)</h1>
  <button id="btn">Click Me</button>
  <p id="output"></p>

  <script>
    document.getElementById('btn').addEventListener('click', function () {
      document.getElementById('output').textContent = 'Timers (setTimeout/setInterval) example is working!';
    });
  </script>
</body>
</html>
```

## Practice
1. Recreate the example yourself.
2. Change one value/style/logic and observe the result.
3. Write 3 short notes about what you learned.

## Mini Task
- Build a small JS example focused on **Timers (setTimeout/setInterval)** and save it as your practice file.

## Summary
- Timers (setTimeout/setInterval) is an important step in learning JS.
- Practice is the best way to remember this topic.

## Navigation
- Previous: [ES6+ Features](./Topic-20-es6-features.md)
- Next: [JSON](./Topic-22-json.md)
