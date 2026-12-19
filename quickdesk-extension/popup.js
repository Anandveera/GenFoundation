'use strict';

const calculatorTab = document.getElementById('calculatorTab');
const notepadTab = document.getElementById('notepadTab');
const calculatorPanel = document.getElementById('calculatorPanel');
const notepadPanel = document.getElementById('notepadPanel');
const calculatorDisplay = document.getElementById('calculatorDisplay');
const expressionLine = document.getElementById('expressionLine');
const keypad = document.getElementById('keypad');
const noteText = document.getElementById('noteText');
const characterCount = document.getElementById('characterCount');
const saveStatus = document.getElementById('saveStatus');
const clearNoteButton = document.getElementById('clearNoteButton');
const downloadNoteButton = document.getElementById('downloadNoteButton');

let expression = '';
let justCalculated = false;

// ---------------------------- Tab navigation -----------------------------
function showPanel(panelName) {
  const showCalculator = panelName === 'calculator';
  calculatorPanel.hidden = !showCalculator;
  notepadPanel.hidden = showCalculator;
  calculatorTab.classList.toggle('active', showCalculator);
  notepadTab.classList.toggle('active', !showCalculator);
  calculatorTab.setAttribute('aria-selected', String(showCalculator));
  notepadTab.setAttribute('aria-selected', String(!showCalculator));
  if (!showCalculator) noteText.focus();
}

calculatorTab.addEventListener('click', () => showPanel('calculator'));
notepadTab.addEventListener('click', () => showPanel('notepad'));

// ------------------------------- Calculator ------------------------------
function renderExpression() {
  expressionLine.textContent = expression || 'Ready for a calculation';
  calculatorDisplay.value = expression || '0';
}

function appendValue(value) {
  if (justCalculated && /[0-9.(]/.test(value)) expression = '';
  justCalculated = false;

  // Start a new number after a closing parenthesis only when a multiply is explicit.
  if (value === '.' && /(?:^|[+−×÷(])(?:\d*\.\d*)$/.test(expression)) return;
  expression += value;
  renderExpression();
}

function clearCalculator() {
  expression = '';
  justCalculated = false;
  expressionLine.textContent = 'Ready for a calculation';
  calculatorDisplay.value = '0';
}

function calculate() {
  if (!expression.trim()) return;
  try {
    const result = evaluateExpression(expression);
    if (!Number.isFinite(result)) throw new Error('Result is outside the supported range.');
    const formatted = Number.parseFloat(result.toPrecision(12)).toString();
    expressionLine.textContent = `${expression} =`;
    calculatorDisplay.value = formatted;
    expression = formatted;
    justCalculated = true;
  } catch (error) {
    expressionLine.textContent = error.message || 'Invalid expression';
    calculatorDisplay.value = 'Error';
    justCalculated = false;
  }
}

// A small recursive-descent parser avoids eval() and only accepts arithmetic tokens.
function evaluateExpression(rawExpression) {
  const normalized = rawExpression.replace(/[×]/g, '*').replace(/[÷]/g, '/').replace(/[−]/g, '-');
  const tokens = normalized.match(/\d*\.?\d+|[()+\-*/%]/g) || [];
  const compactInput = normalized.replace(/\s+/g, '');
  if (!tokens.length || tokens.join('') !== compactInput) throw new Error('Check the expression and try again.');

  let position = 0;
  const peek = () => tokens[position];
  const consume = () => tokens[position++];

  function parseExpression() {
    let value = parseTerm();
    while (peek() === '+' || peek() === '-') {
      const operator = consume();
      const right = parseTerm();
      value = operator === '+' ? value + right : value - right;
    }
    return value;
  }

  function parseTerm() {
    let value = parseUnary();
    while (peek() === '*' || peek() === '/') {
      const operator = consume();
      const right = parseUnary();
      if (operator === '/' && right === 0) throw new Error('Cannot divide by zero.');
      value = operator === '*' ? value * right : value / right;
    }
    return value;
  }

  function parseUnary() {
    if (peek() === '+') { consume(); return parseUnary(); }
    if (peek() === '-') { consume(); return -parseUnary(); }
    return parsePostfix();
  }

  function parsePostfix() {
    let value = parsePrimary();
    while (peek() === '%') { consume(); value /= 100; }
    return value;
  }

  function parsePrimary() {
    if (peek() === '(') {
      consume();
      const value = parseExpression();
      if (consume() !== ')') throw new Error('Missing closing parenthesis.');
      return value;
    }
    const token = consume();
    if (token === undefined || !/^\d*\.?\d+$/.test(token)) throw new Error('Check the expression and try again.');
    return Number(token);
  }

  const result = parseExpression();
  if (position !== tokens.length) throw new Error('Check the expression and try again.');
  return result;
}

keypad.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-value], button[data-key]');
  if (!button) return;
  const action = button.dataset.key;
  if (action === 'clear') return clearCalculator();
  if (action === 'backspace') {
    expression = expression.slice(0, -1);
    justCalculated = false;
    return renderExpression();
  }
  if (action === 'equals') return calculate();
  if (button.dataset.value) appendValue(button.dataset.value);
});

document.addEventListener('keydown', (event) => {
  // Do not steal keyboard input while the user is writing a note.
  if (!notepadPanel.hidden) return;
  if (/^[0-9.]$/.test(event.key)) appendValue(event.key);
  else if (event.key === '+') appendValue('+');
  else if (event.key === '-') appendValue('−');
  else if (event.key === '*') appendValue('×');
  else if (event.key === '/') { event.preventDefault(); appendValue('÷'); }
  else if (event.key === '%') appendValue('%');
  else if (event.key === '(' || event.key === ')') appendValue(event.key);
  else if (event.key === 'Enter' || event.key === '=') { event.preventDefault(); calculate(); }
  else if (event.key === 'Backspace') { expression = expression.slice(0, -1); justCalculated = false; renderExpression(); }
  else if (event.key === 'Escape') clearCalculator();
});

// -------------------------------- Notepad ---------------------------------
function setSaveStatus(status, message) {
  saveStatus.classList.remove('saved', 'error');
  if (status) saveStatus.classList.add(status);
  saveStatus.lastChild.textContent = ` ${message}`;
}

function updateCharacterCount() {
  characterCount.textContent = `${noteText.value.length.toLocaleString()} / 20,000 characters`;
}

function loadNote() {
  if (!chrome?.storage?.local) {
    setSaveStatus('error', 'Storage unavailable');
    return;
  }
  chrome.storage.local.get({ quickDeskNote: '' }, (result) => {
    if (chrome.runtime.lastError) {
      setSaveStatus('error', 'Could not load note');
      return;
    }
    noteText.value = result.quickDeskNote || '';
    updateCharacterCount();
    setSaveStatus('saved', 'Saved locally');
  });
}

function saveNote() {
  updateCharacterCount();
  setSaveStatus('', 'Saving…');
  if (!chrome?.storage?.local) {
    setSaveStatus('error', 'Storage unavailable');
    return;
  }
  chrome.storage.local.set({ quickDeskNote: noteText.value }, () => {
    if (chrome.runtime.lastError) setSaveStatus('error', 'Save failed');
    else setSaveStatus('saved', 'Saved locally');
  });
}

noteText.addEventListener('input', saveNote);
clearNoteButton.addEventListener('click', () => {
  if (!noteText.value) return;
  const shouldClear = window.confirm('Clear all text from your note?');
  if (!shouldClear) return;
  noteText.value = '';
  saveNote();
  noteText.focus();
});

downloadNoteButton.addEventListener('click', () => {
  const blob = new Blob([noteText.value], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'quickdesk-note.txt';
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
});

loadNote();
renderExpression();
