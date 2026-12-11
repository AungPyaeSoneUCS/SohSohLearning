# SohSohLearning

A structured web development learning repository organized into **HTML**, **CSS**, and **JavaScript** with a day-by-day path from **basic to advanced**.

## Root Structure

```text
SohSohLearning/
├── 1.HTML/                  # Pure HTML lessons (Day 001 - Day 100)
├── 2.CSS/                   # External CSS files (Day 001 - Day 100)
├── 3.JS/                    # External JavaScript files (Day 001 - Day 100)
└── README.md
```

## Learning Path (Day 001 - Day 100)

The lessons are split by level:

- **Day 001 - Day 030**: Basic
- **Day 031 - Day 070**: Intermediate
- **Day 071 - Day 100**: Advanced

Each day uses the same folder name across all three roots:

```text
1.HTML/Day001-Introduction/index.html
2.CSS/Day001-Introduction/style.css
3.JS/Day001-Introduction/script.js
```

### How the files connect

- HTML is kept **pure/structural** and links to external assets.
- CSS is stored in `2.CSS/` and connected with `<link rel="stylesheet" ...>`.
- JavaScript is stored in `3.JS/` and connected with `<script src="..."></script>`.

## Included Projects

- `1.HTML/TaKuKu/` — small HTML practice project
- `3.JS/JS-150-Projects/` — 150 JavaScript examples and mini projects  
  Open: [`3.JS/JS-150-Projects/index.html`](./3.JS/JS-150-Projects/index.html)

## How to Run

1. Open any `1.HTML/DayXXX-.../index.html` file in your browser.
2. For best results, run a local server from the repository root:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Tech Stack

- HTML5 (Pure HTML structure)
- CSS3 (External stylesheets)
- JavaScript (External scripts)

## Goal

Practice web development step by step with a clean folder structure and connected HTML, CSS, and JS files.