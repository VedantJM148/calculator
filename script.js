function add(num1, num2) {
    return num1 + num2;
}

function subtract(num1, num2) {
    return num1 - num2;
}

function multiply(num1, num2) {
    return num1 * num2;
}

function divide(num1, num2) {
    if (num2 === 0) {
        throw new Error("Cannot divide by zero");
    }
    return num1 / num2;
}

function operate(operator, num1, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);
        default:
            return "Invalid operator";
    }
}

const display = document.querySelector(".display");
const buttons = document.querySelectorAll("button");

let displayValue = "";
let number1;
let operator;
let number2;
let justCalculated = false;

buttons.forEach(button => {
    button.addEventListener("click", () => {
        const value = button.textContent;

        if ((!isNaN(value) || value === ".") && justCalculated) {
            displayValue = "";
            justCalculated = false;
        }

        if (!isNaN(value) || value === ".") {
            displayValue += value;
            display.textContent = displayValue;
        }

        if (value === "C") {
            displayValue = "";
            number1 = null;
            number2 = null;
            operator = null;
            display.textContent = "";
        }

        if (value === "+" || value === "-" || value === "*" || value === "/") {
            if (operator && displayValue === "") {
                operator = value; 
                return;
            }

            if (number1 !== null && operator && displayValue !== "") {
                number2 = parseFloat(displayValue);
                const result = operate(operator, number1, number2);
                display.textContent = result;
                number1 = result;            
                displayValue = "";           
                operator = value;          
            } else {
                number1 = parseFloat(displayValue);
                operator = value;
                displayValue = "";
            }
            justCalculated = false;
        }

        if (value === "=") {
            number2 = parseFloat(displayValue);
            if (number1 !== null && operator && !isNaN(number2)) {
                const result = operate(operator, number1, number2);
                display.textContent = result;
                displayValue = result.toString();
                number1 = null;
                number2 = null;
                operator = null;
                justCalculated = true;
            }
        }

    });
});

