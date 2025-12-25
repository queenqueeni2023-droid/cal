let display = document.getElementById("display");
let current = "";

function input(value) {
  if (current === "0") current = "";
  current += value;
  display.innerText = current;
}

function clearAll() {
  current = "";
  display.innerText = "0";
}

function deleteLast() {
  current = current.slice(0, -1);
  display.innerText = current || "0";
}

function calculate() {
  try {
    let result = Function('"use strict";return (' + current + ')')();
    current = result.toString();
    display.innerText = current;
  } catch {
    display.innerText = "Error";
    current = "";
  }
}
