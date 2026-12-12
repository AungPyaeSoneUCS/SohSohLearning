# JS Topic 13: Forms and Input Handling

## Objective
- Understand Forms and Input Handling.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Read values from inputs.
- Prevent default form submit when needed.
- Validate and show feedback.

## Example
```javascript
const form = document.getElementById('myForm');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  console.log(name);
});
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Build a form that shows the entered name on screen.

## Summary
Forms and Input Handling is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Events](./Topic-12-events.md)
- Next: [Arrays Methods (map/filter/reduce)](./Topic-14-arrays-methods-map-filter-reduce.md)
- HTML Version: [Topic-13-forms-and-input-handling.html](./Topic-13-forms-and-input-handling.html)
