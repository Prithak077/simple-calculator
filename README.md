# Simple Calculator

A calculator that runs in the browser. It adds, subtracts, multiplies and divides, and works with both the mouse and the keyboard.

**Live demo:** https://prithak077.github.io/simple-calculator/

## Features

- Addition, subtraction, multiplication and division
- Percent, plus/minus and delete-last-digit buttons
- Chained operations: `2 + 3 × 4 =` shows `5` after `×` and `20` after `=`
- The line above the result shows the calculation, for example `12 + 7 =`
- Thousands separators: `1234567` shows as `1,234,567`
- No floating-point noise: `0.1 + 0.2` shows `0.3`, not `0.30000000000000004`
- Dividing by zero shows `Error` instead of `Infinity`
- Keyboard support

## Keyboard

| Key | Action |
|---|---|
| `0`–`9`, `.` | Type a number |
| `+` `-` `*` `/` | Add, subtract, multiply, divide |
| `Enter` or `=` | Result |
| `Backspace` | Delete the last digit |
| `Esc` | Clear everything |
| `%` | Percent |

## Run it locally

No install needed. Download the project and open `index.html` in a browser.

## How it works

- `index.html` has the display and the buttons. Each button has a `data-key` with the key it stands for.
- `script.js` keeps the calculator state in a few variables: the number on screen, the stored first number and the chosen operator.
- Every button click or key press goes through one `press()` function, then `render()` updates the screen.
- Results are rounded to 12 significant digits to remove floating-point noise.

## Project structure

```text
simple-calculator/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Author

Prithak Luitel · [LinkedIn](https://www.linkedin.com/in/prithakluitel/)
