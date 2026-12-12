# CSS Topic 13: Responsive Design and Media Queries

## Objective
- Understand Responsive Design and Media Queries.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Responsive design adapts to screen sizes.
- Use media queries for breakpoints.
- Mobile-first is a common approach.

## Example
```css
.grid { display:grid; grid-template-columns: repeat(3,1fr); }
@media (max-width: 768px) {
  .grid { grid-template-columns: 1fr; }
}
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Make a 3-column layout collapse to 1 column on mobile.

## Summary
Responsive Design and Media Queries is a core CSS topic. Master it by practicing small examples.

## Navigation
- Previous: [Transitions and Animations](./Topic-12-transitions-and-animations.md)
- Next: [Units (px, %, rem, vw)](./Topic-14-units-px-rem-vw.md)
- HTML Version: [Topic-13-responsive-design-and-media-queries.html](./Topic-13-responsive-design-and-media-queries.html)
