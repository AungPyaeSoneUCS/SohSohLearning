# HTML Topic 19: HTML5 APIs Overview

## Objective
- Understand HTML5 APIs Overview.
- Learn the key concepts and syntax.
- Practice with a working example.

## Key Points
- HTML5 works with APIs like Geolocation, Drag/Drop, Web Storage.
- HTML provides structure; JS often controls the API.
- Know what is possible in modern browsers.

## Example
```html
<p id="status">Location status...</p>
<button onclick="getLocation()">Get Location</button>
<script>
function getLocation(){
  if(!navigator.geolocation){ status.textContent='Not supported'; return; }
  navigator.geolocation.getCurrentPosition(p=>{
    status.textContent = p.coords.latitude + ', ' + p.coords.longitude;
  });
}
</script>
```

## Practice
1. Type the example yourself.
2. Modify it and observe the result.
3. Explain the concept in your own words.

## Mini Task
- Read about one HTML5 API and write a small demo.

## Summary
HTML5 APIs Overview is a core HTML topic. Master it by practicing small examples.

## Navigation
- Previous: [Forms Validation Attributes](./Topic-18-forms-validation-attributes.md)
- Next: [Canvas and SVG Basics](./Topic-20-canvas-and-svg-basics.md)
- HTML Version: [Topic-19-html5-apis-overview.html](./Topic-19-html5-apis-overview.html)
