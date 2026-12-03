const prompt = require("prompt-sync")();

var num1 = Number(prompt("Enter first number: "));
var num2 = Number(prompt("Enter second number: "));

var operator = prompt("Enter operator (+, -, *, /): ");
function calculator(a, b, operator) {

    if (operator == "+") {
        return a + b;
    }
    else if (operator == "-") {
        return a - b;
    }
    else if (operator == "*") {
        return a * b;
    }
    else if (operator == "/") {
        if (b == 0) {
            return "Cannot divide by zero";
        }
        return a / b;
    }
    else {
        return "Invalid operator";
    }
}

var result = calculator(num1, num2, operator);

console.log("Result is:", result);