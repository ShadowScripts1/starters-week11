# Assignment 1 — ES6 Refactor Pack

## How to Run
```bash
node modern.js
```

## What I Learned
Refactoring legacy code to ES6+ significantly improves readability and reduces boilerplate. 
- Using `const` and `let` provides better scoping than `var`.
- Array methods like `map`, `filter`, and `reduce` make data transformations much more declarative.
- Destructuring simplifies accessing object properties.
- Template literals make string interpolation much cleaner.
- ES Modules allow for better code organization and reusability.

## What Was Hard
The hardest part was deciding which logic to extract into a separate module to strike a good balance between code organization and simplicity for such a small project. I decided to move the data processing logic to `mathUtils.js` to keep `modern.js` focused on the main execution flow.
