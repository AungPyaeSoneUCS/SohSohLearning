# CSS Topic 12: Transitions and Animations

## Objective
- Understand Transitions and Animations.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- Transitions animate property changes smoothly.
- @keyframes creates animations.
- Use motion subtly.

## Example
```css
.btn { transition: transform .2s ease; }
.btn:hover { transform: translateY(-2px); }
@keyframes fadeIn { from{opacity:0} to{opacity:1} }
.box { animation: fadeIn .5s ease; }
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Animate a button hover and fade-in box.

## Summary
Transitions and Animations is a core CSS topic. Master it by practicing small examples.

## Navigation
- Previous: [Pseudo-classes and Pseudo-elements](./Topic-11-pseudo-classes-and-pseudo-elements.md)
- Next: [Responsive Design and Media Queries](./Topic-13-responsive-design-and-media-queries.md)
- HTML Version: [Topic-12-transitions-and-animations.html](./Topic-12-transitions-and-animations.html)
