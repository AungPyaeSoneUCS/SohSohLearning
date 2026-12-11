# CSS Topic 18: Layout Patterns

## Objective
- Understand Layout Patterns.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Common patterns: header, sidebar, cards, footer.
- Combine Flexbox/Grid for layouts.
- Keep layouts simple and consistent.

## Example
```css
.layout { display:grid; grid-template-columns: 240px 1fr; gap:20px; }
.header, .footer { grid-column: 1 / -1; }
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Create a simple page layout with header, sidebar, content, footer.

## Summary
Layout Patterns is a core CSS topic. Master it by practicing small examples.

## Navigation
- Previous: [Tables and Lists Styling](./Topic-17-tables-and-lists-styling.md)
- Next: [Overflow and Z-index](./Topic-19-overflow-and-z-index.md)
- HTML Version: [Topic-18-layout-patterns.html](./Topic-18-layout-patterns.html)
