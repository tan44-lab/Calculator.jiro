let runningTotal = 0;
let buffer = "0";
let previousOperator;

const screen = document.querySelector(".screen");

function buttonClick(value){
    if(isNaN(value)){
        handleSymbol(value);
    } else {
        handleNumber(value);
    }
    screen.innerText = buffer;
}

function handleSymbol(symbol){
    switch(symbol.toLowerCase()){
        case 'c':
            buffer = "0";
            runningTotal = 0;
            previousOperator = null;
            break;
        case '=':
            if(previousOperator === null){
                return;
            }
            flushOperation(parseFloat(buffer));
            previousOperator = null;
            buffer = runningTotal;
            runningTotal = 0;
            break;
        case '←':
            if(buffer.length === 1){
                buffer = "0";
            } else {
                buffer = buffer.substring(0, buffer.length - 1);
            }
            break;
        case '+':
        case '×':
        case '÷':
        case '-':      // ASCII minus
        case '−':      // Unicode minus
            handleMath(symbol === '−' ? '-' : symbol); // Normalize to ASCII minus
            break;
    }
}

function handleMath(symbol){
    if(buffer === "0"){
        return;
    }

    const intBuffer = parseFloat(buffer); // Use parseFloat for minus bug

    if(runningTotal === 0){
        runningTotal = intBuffer;
    } else {
        flushOperation(intBuffer);
    }
    previousOperator = symbol;
    buffer = "0";
}

function flushOperation(intBuffer){
    if(previousOperator === '+'){
        runningTotal += intBuffer;
    } else if(previousOperator === '-'){
        runningTotal -= intBuffer;
    } else if(previousOperator === '×'){
        runningTotal *= intBuffer;
    } else if(previousOperator === '÷'){
        runningTotal /= intBuffer;
    }
}

function handleNumber(numberString){
    if(buffer === "0"){
        buffer = numberString;
    } else {
        buffer += numberString;
    }
}

function init(){
    document.querySelector(".calc-buttons").addEventListener("click", function(event){
        const btn = event.target.closest("button");
        if (!btn) return;
        buttonClick(btn.innerText.trim());
    });
}

init();


