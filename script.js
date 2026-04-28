
let firstNum = null;
let operator = null;
let currentInput = "0";
let evaluated = false;

const display = document.getElementById('display');

function updateDisplay(value) {
    display .textContent= value;
    
}

function handleDigit(value) {

    if(evaluated){
        currentInput = '0';
        evaluated = false;
    }

    if (currentInput === "0") { 
        currentInput= value;
        
    } else {
        currentInput += value;
        
    }
    updateDisplay(currentInput);

}

function handleOperator(op) {
    if (firstNum !== null && operator !== null) {
        const result = operate(operator, firstNum, parseFloat(currentInput));
        firstNum = result;
        updateDisplay(firstNum);
    } else {
        firstNum = parseFloat(currentInput);
    }    
    operator = op;
    currentInput = '0';
}

function handleEquals(){
    if (firstNum === null || operator === null) return;

    const result = operate(operator, firstNum, parseFloat(currentInput));

    if (result === 'ERROR') {
        updateDisplay("Can't divide by 0!!!")
        firstNum = null;
        operator = null;
        currentInput = '0';
        evaluated = false;
        return;

    }

    updateDisplay(result);
    currentInput = String(result);
    evaluated = true;
    firstNum = null;
    operator = null;

}

const keypad = document.getElementById('keypad');

keypad.addEventListener('click', (e) => {
    const btn = e.target.closest('button');
    if (!btn) return;

    const { action, value } = btn.dataset;

    if (action === 'digit') handleDigit(value);
    else if ( action === 'operator') handleOperator(value);
    else if (action === 'equals') handleEquals();
    else if (action === 'clear') handleClear();
    else if (action === 'backspace') handleBackspace();
    else if (action === 'dot') handleDot();

})

function handleClear(){
    firstNum = null;
    operator = null;
    currentInput = '0';
    evaluated = false;
    updateDisplay('0');
}

function handleBackspace() {
    if (evaluated) return;    
    currentInput = currentInput.slice(0, -1);
    if(currentInput === '') currentInput = '0';
    updateDisplay(currentInput);
}

function handleDot() {

    if (currentInput.includes('.')) return;
    currentInput = currentInput += '.';
    updateDisplay(currentInput);
}



function add(a,b) {return a + b};
function subtract(a,b) {return a-b};
function multiply(a,b) {return a*b};
function divide(a,b) {
    if (b === 0) return'ERROR';
    return a/b
};

function operate(operator, a, b) {
    if (operator === '+') return add(a,b);
    if (operator === '-') return subtract(a,b);
    if (operator === '*') return multiply(a,b);
    if (operator === '/') return divide(a,b);        
    
    return null;
}