let display = document.getElementById("display");
let buttons = document.querySelectorAll(".btn");

let currentValue = "";
let previousValue = "";
let operator = "";

buttons.forEach(btn => {
    btn.addEventListener("click", function(){
        let value = this.dataset.value;

        handleInput(value);
    })
});

function handleInput(value) {

    // If user presses C → clear everything
    if (value === "C") {
        currentValue = "";
        previousValue = "";
        operator = "";
        display.textContent = "0";
        return;
    }

    // If user presses an operator (+, -, *, /)
    if (["+", "-", "*", "/"].includes(value)) {
        operator = value;
        previousValue = currentValue;
        currentValue = "";
        return;
    }

    // If user presses "=" → calculate
    if (value === "=") {
        if (previousValue && currentValue && operator) {
            let result = calculate(previousValue, currentValue, operator);
            display.textContent = result;
            currentValue = result;
            operator = "";
            previousValue = "";
        }
        return;
    }

    // Otherwise, it's a number or "."
    currentValue += value;
    display.textContent = currentValue;
}

function calculate(num1, num2, operator) {
    num1 = parseFloat(num1);
    num2 = parseFloat(num2);

    if (operator === "+") return num1 + num2;
    if (operator === "-") return num1 - num2;
    if (operator === "*") return num1 * num2;
    if (operator === "/") return num1 / num2;
}
