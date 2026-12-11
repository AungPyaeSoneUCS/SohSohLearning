# HTML Topic 21: Responsive Images

## Objective
- Understand Responsive Images.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Use CSS max-width:100% for fluid images.
- srcset/picture can serve different sizes.
- Responsive images improve performance.

## Example
```html
<img src="https://via.placeholder.com/800x400" alt="Responsive" style="max-width:100%;height:auto;">

<picture>
  <source media="(min-width: 800px)" srcset="https://via.placeholder.com/800x300">
  <img src="https://via.placeholder.com/400x250" alt="Responsive sample">
</picture>
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Make an image responsive using CSS and picture/srcset.

## Summary
Responsive Images is a core HTML topic. Master it by practicing small examples.

## Navigation
- Previous: [Canvas and SVG Basics](./Topic-20-canvas-and-svg-basics.md)
- Next: [Favicons and Page Icons](./Topic-22-favicons-and-page-icons.md)
- HTML Version: [Topic-21-responsive-images.html](./Topic-21-responsive-images.html)
