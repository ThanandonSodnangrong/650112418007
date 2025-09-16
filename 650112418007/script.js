let currentInput = '';

function press(val) {
    currentInput += val;
    document.getElementById('display').value = currentInput;
}

function calculate() {
    try {
        // Evaluate the expression
        let result = eval(currentInput);
        document.getElementById('display').value = result;
        currentInput = result.toString();
    } catch (e) {
        document.getElementById('display').value = 'Error';
        currentInput = '';
    }
}

function clearDisplay() {
    currentInput = '';
    document.getElementById('display').value = '';
}
