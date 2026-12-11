# JS Topic 01: Introduction to JavaScript

## Objective
- Understand Introduction to JavaScript.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- JavaScript makes web pages interactive.
- It runs in the browser and can manipulate the DOM.
- You can write it in <script> or external .js files.

## Example
```javascript
<button id="btn">Click</button>
<p id="msg"></p>
<script>
  document.getElementById('btn').onclick = function(){
    document.getElementById('msg').textContent = 'Hello JavaScript!';
  };
</script>
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Create a button that shows a message when clicked.

## Summary
Introduction to JavaScript is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: (none)
- Next: [Variables (let, const, var)](./Topic-02-variables-let-const-var.md)
- HTML Version: [Topic-01-introduction-to-javascript.html](./Topic-01-introduction-to-javascript.html)
