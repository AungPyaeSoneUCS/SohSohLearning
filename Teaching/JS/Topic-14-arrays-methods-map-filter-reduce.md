# JS Topic 14: Arrays Methods (map/filter/reduce)

## Objective
- Understand Arrays Methods (map/filter/reduce).
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- map transforms items.
- filter keeps matching items.
- reduce combines items into one value.

## Example
```javascript
const nums = [1,2,3,4,5];
const doubled = nums.map(n => n*2);
const evens = nums.filter(n => n%2===0);
const sum = nums.reduce((a,b)=>a+b,0);
console.log(doubled, evens, sum);
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Use map/filter/reduce on a number array.

## Summary
Arrays Methods (map/filter/reduce) is a core JS topic. Master it by practicing small examples.

## Navigation
- Previous: [Forms and Input Handling](./Topic-13-forms-and-input-handling.md)
- Next: [String and Number Methods](./Topic-15-string-and-number-methods.md)
- HTML Version: [Topic-14-arrays-methods-map-filter-reduce.html](./Topic-14-arrays-methods-map-filter-reduce.html)
