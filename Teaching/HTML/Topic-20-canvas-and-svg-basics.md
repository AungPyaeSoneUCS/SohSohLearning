# HTML Topic 20: Canvas and SVG Basics

## Objective
- Understand Canvas and SVG Basics.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Canvas is pixel-based drawing via JS.
- SVG is vector-based and scalable.
- Use SVG for icons/shapes, canvas for dynamic drawing.

## Example
```html
<svg width="160" height="100">
  <rect x="10" y="10" width="60" height="60" fill="#2563eb"></rect>
  <circle cx="120" cy="45" r="28" fill="#16a34a"></circle>
</svg>

<canvas id="c" width="160" height="80" style="border:1px solid #ccc"></canvas>
<script>
const ctx = document.getElementById('c').getContext('2d');
ctx.fillStyle='orange'; ctx.fillRect(10,10,60,40);
</script>
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Draw one shape with SVG and one with canvas.

## Summary
Canvas and SVG Basics is a core HTML topic. Master it by practicing small examples.

## Navigation
- Previous: [HTML5 APIs Overview](./Topic-19-html5-apis-overview.md)
- Next: [Responsive Images](./Topic-21-responsive-images.md)
- HTML Version: [Topic-20-canvas-and-svg-basics.html](./Topic-20-canvas-and-svg-basics.html)
