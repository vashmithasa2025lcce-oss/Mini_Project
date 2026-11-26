
const display = document.getElementById("display");
const history = document.getElementById("history");
const buttons = document.querySelector(".buttons");

let currentInput = "0";
let previousInput = null;
let operator = null;
let shouldResetDisplay = false;

// Update screen
function updateDisplay() {
    display.textContent = currentInput;
}

// Enter number
function inputNumber(number) {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldResetDisplay) {
        currentInput = number;
        shouldResetDisplay = false;
    } else {
        currentInput =
            currentInput === "0"
                ? number
                : currentInput + number;
    }

    updateDisplay();
}

// Enter decimal
function inputDecimal() {
    if (currentInput === "Error") {
        currentInput = "0";
    }

    if (shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    }

    if (!currentInput.includes(".")) {
        currentInput += ".";
    }

    updateDisplay();
}

// Select operator
function chooseOperator(selectedOperator) {
    if (currentInput === "Error") return;

    // Calculate previous operation first
    if (operator !== null && !shouldResetDisplay) {
        calculate();
    }

    previousInput = currentInput;
    operator = selectedOperator;
    shouldResetDisplay = true;

    history.textContent =
        `${previousInput} ${operator}`;
}

// Calculate
function calculate() {
    if (operator === null || previousInput === null) {
        return;
    }

    const firstNumber = Number(previousInput);
    const secondNumber = Number(currentInput);

    let result;

    switch (operator) {
        case "+":
            result = firstNumber + secondNumber;
            break;

        case "-":
            result = firstNumber - secondNumber;
            break;

        case "*":
            result = firstNumber * secondNumber;
            break;

        case "/":
            result = secondNumber === 0
                ? "Error"
                : firstNumber / secondNumber;
            break;
    }

    // Avoid infinity and invalid results
    if (
        typeof result === "number" &&
        !Number.isFinite(result)
    ) {
        result = "Error";
    }

    // Show calculation history
    history.textContent =
        `${previousInput} ${operator} ${currentInput} =`;

    // Display result
    currentInput =
        result === "Error"
            ? "Error"
            : String(Number(result.toFixed(10)));

    operator = null;
    previousInput = null;
    shouldResetDisplay = true;

    updateDisplay();
}

// Clear everything
function clearCalculator() {
    currentInput = "0";
    previousInput = null;
    operator = null;
    shouldResetDisplay = false;

    history.textContent = "";

    updateDisplay();
}

// Delete last digit
function deleteNumber() {
    if (currentInput === "Error" || shouldResetDisplay) {
        currentInput = "0";
        shouldResetDisplay = false;
    } else {
        currentInput =
            currentInput.length > 1
                ? currentInput.slice(0, -1)
                : "0";
    }

    updateDisplay();
}

// Percentage
function percentage() {
    if (currentInput === "Error") return;

    currentInput = String(Number(currentInput) / 100);
    shouldResetDisplay = false;

    updateDisplay();
}

// Change positive to negative and vice versa
function toggleSign() {
    if (
        currentInput === "Error" ||
        currentInput === "0"
    ) {
        return;
    }

    currentInput = currentInput.startsWith("-")
        ? currentInput.slice(1)
        : "-" + currentInput;

    updateDisplay();
}

// Button click handling
buttons.addEventListener("click", function(event) {
    const button = event.target;

    if (button.tagName !== "BUTTON") return;

    // Numbers
    if (button.dataset.number !== undefined) {
        inputNumber(button.dataset.number);
    }

    // Operators
    if (button.dataset.operator !== undefined) {
        chooseOperator(button.dataset.operator);
    }

    // Functions
    switch (button.dataset.action) {
        case "clear":
            clearCalculator();
            break;

        case "delete":
            deleteNumber();
            break;

        case "decimal":
            inputDecimal();
            break;

        case "calculate":
            calculate();
            break;

        case "percent":
            percentage();
            break;

        case "sign":
            toggleSign();
            break;
    }
});

// Keyboard support
document.addEventListener("keydown", function(event) {
    // Number keys
    if (event.key >= "0" && event.key <= "9") {
        inputNumber(event.key);
    }

    // Decimal
    if (event.key === ".") {
        inputDecimal();
    }

    // Operators
    if (["+", "-", "*", "/"].includes(event.key)) {
        chooseOperator(event.key);
    }

    // Calculate
    if (event.key === "Enter" || event.key === "=") {
        event.preventDefault();
        calculate();
    }

    // Delete
    if (event.key === "Backspace") {
        deleteNumber();
    }

    // Clear
    if (event.key === "Escape") {
        clearCalculator();
    }

    // Percentage
    if (event.key === "%") {
        percentage();
    }
});

// Start calculator
updateDisplay();
