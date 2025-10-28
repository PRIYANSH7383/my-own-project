const display = document.getElementById('display');

function append(value) {
  display.value += value;
}

function clearDisplay() {
  display.value = '';
}

function deleteLast() {
  display.value = display.value.slice(0, -1);
}

function calculate() {
  try {
    display.value = eval(display.value.replace('÷', '/').replace('×', '*'));
  } catch {
    display.value = 'Error';
  }
}

// Optional: allow keyboard input
document.addEventListener('keydown', (e) => {
  const validKeys = '0123456789+-*/.%';
  if (validKeys.includes(e.key)) append(e.key);
  if (e.key === 'Enter') calculate();
  if (e.key === 'Backspace') deleteLast();
  if (e.key === 'Escape') clearDisplay();
});
