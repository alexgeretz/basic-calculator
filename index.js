// Calculator Program

const display = document.getElementById('display');
const operators = ['+', '−', '×', '÷', '^'];
adjustFontSize();

function appendToDisplay(value) {
    if (['Error', 'NaN', 'Infinity'].includes(display.value)) return;

    // Split into current number
    const parts = display.value.split(new RegExp(`[${operators.join('\\')}]+`));
    const current = parts[parts.length - 1];

    // Handle decimal
    if (value === '.') {
        if (current.includes('.'))
            return;
        if (current === '')
            value = '0.'; // ".5" → "0.5"
    }

    // Handle leading zero (prevent "000" or "05")
    if (/^\d$/.test(value)) {
        if (current === '0') {
            // replace the 0 instead of appending
            display.value = display.value.slice(0, -1) + value;
            adjustFontSize();
            return;
        }
    }

    // Normal append
    display.value += value;

    display.value = display.value
        .replace(/−−/g, '+')
        .replace(/\+−/g, '−')
        .replace(/−\+/g, '−')
        .replace(/−×/g, '×')
        .replace(/\+×/g, '×')
        .replace(/−÷/g, '÷')
        .replace(/\+÷/g, '÷')
        .replace(/\+\+/g, '+')
        .replace(/÷÷/g, '÷')
        .replace(/×÷/g, '÷')
        .replace(/÷×/g, '×')
        .replace(/×\+/g, '×')
        .replace(/÷\+/g, '÷')
        .replace(/××/g, '^')
        .replace(/\^×/g, '^')
        .replace(/\^÷/g, '^')
        .replace(/\^\+/g, '^')
        .replace(/\.\+/g, '+')
        .replace(/\.÷/g, '÷')
        .replace(/\.×/g, '×')
        .replace(/\.−/g, '−')
        .replace(/%%/g, '%');

    adjustFontSize();
}

function clearDisplay() {
    display.value = '';
    decimalAdded = false;
    adjustFontSize();
}

function backspace() {
    if (display.value != 'Error' && display.value != 'NaN' &&
        display.value != 'Infinity') {
        display.value = display.value.slice(0, -1);
        adjustFontSize();
    }
}

function calculate() {
    try {
        // Replace custom operators with JavaScript equivalents
        const expression = display.value
            .replace(/÷/g, '/')
            .replace(/×/g, '*')
            .replace(/−/g, '-')
            .replace(/%/g, '/100')
            .replace(/\^/g, '**');

        const result = eval(expression);
        display.value = parseFloat(result.toFixed(15)).toString(); // Limit to 10 decimal places
        if (display.value.startsWith('-')) {
            // Replace minus sign with custom symbol
            display.value = '−' + display.value.slice(1);;
        }
    } catch (error) {
        display.value = 'Error';
    }

    adjustFontSize();
}

function negate() {
    if (display.value) {
        calculate(); // Ensure the current expression is evaluated before negating

        if (display.value === '0' || display.value === 'Error' || display.value === 'NaN') {
            return; // Don't negate if the display shows an error or invalid result
        }

        if (display.value.startsWith('−')) {
            display.value = display.value.slice(1);
        } else {
            display.value = '−' + display.value;
        }
    }

    adjustFontSize();
}

function adjustFontSize() {
    let size = 5;   // starting size
    const minSize = 1;   // smallest allowed

    display.style.fontSize = size + 'rem';

    while (display.scrollWidth > display.clientWidth && size > minSize) {
        size -= 0.01;
        display.style.fontSize = size + 'rem';
    }
}



