// Simple Calculator
// Works like a pocket calculator: type a number, pick an operation, type another number, press =.
// Operations can be chained: 2 + 3 × 4 shows 5 after ×, then 20 after =.

const OPERATIONS = {
  "+": (a, b) => a + b,
  "−": (a, b) => a - b,
  "×": (a, b) => a * b,
  "÷": (a, b) => (b === 0 ? NaN : a / b),
};

const displayEl = document.getElementById("display");
const expressionEl = document.getElementById("expression");

// Calculator state
let display = "0"; // the number on screen, as text
let stored = null; // the first number of the current operation
let operator = null; // "+", "−", "×" or "÷"
let fresh = true; // true when the next digit should start a new number
let expression = ""; // the small line above the number

/** Removes floating-point noise, so 0.1 + 0.2 shows 0.3 */
function clean(n) {
  return Number.isFinite(n) ? Number.parseFloat(n.toPrecision(12)) : NaN;
}

/** Adds thousands separators: 1234567.5 -> 1,234,567.5 */
function format(text) {
  if (text === "Error") return text;
  const [whole, decimals] = text.split(".");
  const negative = whole.startsWith("-");
  const digits = negative ? whole.slice(1) : whole;
  const grouped = digits.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (negative ? "-" : "") + grouped + (decimals !== undefined ? "." + decimals : "");
}

function reset() {
  display = "0";
  stored = null;
  operator = null;
  fresh = true;
  expression = "";
}

function showError(message) {
  reset();
  display = "Error";
  expression = message;
}

function inputDigit(digit) {
  if (fresh) {
    display = digit;
    fresh = false;
    return;
  }
  if (display.replace(/[-.]/g, "").length >= 15) return; // limit length
  if (display === "0") display = digit;
  else if (display === "-0") display = "-" + digit;
  else display += digit;
}

function inputDecimal() {
  if (fresh) {
    display = "0.";
    fresh = false;
  } else if (!display.includes(".")) {
    display += ".";
  }
}

function chooseOperator(next) {
  const current = Number(display);
  if (operator && !fresh) {
    // finish the previous operation first
    const result = clean(OPERATIONS[operator](stored, current));
    if (Number.isNaN(result)) return showError("Can't divide by zero");
    display = String(result);
    stored = result;
  } else if (!(operator && fresh)) {
    stored = current;
  }
  operator = next;
  fresh = true;
  expression = `${format(String(stored))} ${next}`;
}

function equals() {
  if (!operator) return;
  const current = Number(display);
  const result = clean(OPERATIONS[operator](stored, current));
  if (Number.isNaN(result)) return showError("Can't divide by zero");
  expression = `${format(String(stored))} ${operator} ${format(display)} =`;
  display = String(result);
  stored = null;
  operator = null;
  fresh = true;
}

function backspace() {
  if (fresh) return;
  const isSingleDigit = display.length === 1 || (display.length === 2 && display.startsWith("-"));
  display = isSingleDigit ? "0" : display.slice(0, -1);
}

function toggleSign() {
  if (display === "0") return;
  display = display.startsWith("-") ? display.slice(1) : "-" + display;
}

function percent() {
  display = String(clean(Number(display) / 100));
  fresh = true;
}

function press(key) {
  if (display === "Error" && key !== "AC") return;
  if (/^[0-9]$/.test(key)) inputDigit(key);
  else if (key === ".") inputDecimal();
  else if (key in OPERATIONS) chooseOperator(key);
  else if (key === "=") equals();
  else if (key === "AC") reset();
  else if (key === "⌫") backspace();
  else if (key === "±") toggleSign();
  else if (key === "%") percent();
  render();
}

function render() {
  const text = format(display);
  displayEl.textContent = text;
  displayEl.className = "display" + (text.length > 12 ? " small" : text.length > 9 ? " medium" : "");
  expressionEl.textContent = expression;
  document.querySelectorAll(".key.op").forEach((button) => {
    button.classList.toggle("active", button.dataset.key === operator && fresh);
  });
}

// Mouse / touch
document.querySelectorAll(".key").forEach((button) => {
  button.addEventListener("click", () => press(button.dataset.key));
});

// Keyboard
const KEYBOARD = {
  "+": "+", "-": "−", "*": "×", x: "×", "/": "÷",
  Enter: "=", "=": "=", Backspace: "⌫", Escape: "AC", Delete: "AC", "%": "%", ".": ".", ",": ".",
};
document.addEventListener("keydown", (event) => {
  const key = /^[0-9]$/.test(event.key) ? event.key : KEYBOARD[event.key];
  if (!key) return;
  event.preventDefault();
  press(key);
});

render();
