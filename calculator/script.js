// --- STATE ---
let currentInput = ''    // what the user is currently typing
let expression = ''      // the full expression shown above
let justEvaled = false   // did we just press equals?

// --- SELECTORS ---
const resultEl = document.getElementById('result')
const expressionEl = document.getElementById('expression')
const operatorBtns = document.querySelectorAll('.btn-operator')

// --- UPDATE DISPLAY ---
function updateDisplay(value, expr = '') {
  resultEl.textContent = value || '0'
  expressionEl.textContent = expr
}

// --- HIGHLIGHT ACTIVE OPERATOR ---
function highlightOperator(op) {
  operatorBtns.forEach(btn => btn.classList.remove('active'))
  if (op) {
    operatorBtns.forEach(btn => {
      if (btn.dataset.op === op) btn.classList.add('active')
    })
  }
}

// --- HANDLE NUMBER INPUT ---
function inputNumber(num) {
  // if we just evaluated, start fresh
  if (justEvaled) {
    currentInput = ''
    expression = ''
    justEvaled = false
  }

  // prevent multiple decimals
  if (num === '.' && currentInput.includes('.')) return

  // prevent leading zeros (but allow 0.)
  if (num !== '.' && currentInput === '0') {
    currentInput = num
  } else {
    currentInput += num
  }

  updateDisplay(currentInput, expression)
}

// --- HANDLE OPERATOR ---
function inputOperator(op) {
  if (currentInput === '' && expression === '') return

  // if there's already a full expression waiting, evaluate it first
  if (currentInput !== '' && expression !== '') {
    const result = evaluate()
    expression = result + ' ' + op + ' '
    currentInput = ''
    updateDisplay(result, expression)
  } else if (currentInput !== '') {
    expression = currentInput + ' ' + op + ' '
    currentInput = ''
    updateDisplay('', expression)
  } else {
    // replace the last operator
    expression = expression.trim().slice(0, -1) + op + ' '
    updateDisplay('', expression)
  }

  highlightOperator(op)
  justEvaled = false
}

// --- EVALUATE ---
function evaluate() {
  if (expression === '' || currentInput === '') return currentInput || '0'

  const fullExpr = expression + currentInput

  try {
    // safely evaluate the math expression
    let result = Function('"use strict"; return (' + fullExpr + ')')()

    // handle floating point weirdness (0.1 + 0.2 = 0.30000000004)
    result = parseFloat(result.toFixed(10))

    return String(result)
  } catch {
    return 'Error'
  }
}

// --- HANDLE EQUALS ---
function handleEquals() {
  if (expression === '' || currentInput === '') return

  const fullExpr = expression + currentInput
  const result = evaluate()

  expressionEl.textContent = fullExpr + ' ='
  resultEl.textContent = result

  currentInput = result
  expression = ''
  justEvaled = true

  highlightOperator(null)
}

// --- CLEAR ---
function clear() {
  currentInput = ''
  expression = ''
  justEvaled = false
  highlightOperator(null)
  updateDisplay('0', '')
}

// --- BACKSPACE ---
function backspace() {
  if (justEvaled) return clear()
  currentInput = currentInput.slice(0, -1)
  updateDisplay(currentInput || '0', expression)
}

// --- BUTTON CLICK EVENTS ---
document.querySelectorAll('.btn-number').forEach(btn => {
  btn.addEventListener('click', () => inputNumber(btn.dataset.num))
})

document.querySelectorAll('.btn-operator').forEach(btn => {
  btn.addEventListener('click', () => inputOperator(btn.dataset.op))
})

document.getElementById('equals').addEventListener('click', handleEquals)
document.getElementById('clear').addEventListener('click', clear)
document.getElementById('backspace').addEventListener('click', backspace)

// --- KEYBOARD SUPPORT ---
document.addEventListener('keydown', (e) => {
  if (e.key >= '0' && e.key <= '9') inputNumber(e.key)
  else if (e.key === '.') inputNumber('.')
  else if (e.key === '+') inputOperator('+')
  else if (e.key === '-') inputOperator('-')
  else if (e.key === '*') inputOperator('*')
  else if (e.key === '/') { e.preventDefault(); inputOperator('/') }
  else if (e.key === 'Enter' || e.key === '=') handleEquals()
  else if (e.key === 'Backspace') backspace()
  else if (e.key === 'Escape') clear()
})