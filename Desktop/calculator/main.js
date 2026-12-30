$(function() {

    let currentNumber = "0";
    let firstNumber = null;
    let symbol = null;
    let resetDisplay = false;
    let displayExpression = "";

    function updateDisplay() {
        $("#display").text(currentNumber);
    }

    $(".number").on("click", function() {

        const value = $(this).text();

        if (resetDisplay) {
            currentNumber = "0";
            resetDisplay = false;
        }

        if (value === ".") {
            if (!currentNumber.includes(".")) {
                currentNumber += ".";
            }
        } else {
            if (currentNumber === "0") {
                currentNumber = value;
            } else {
                currentNumber += value;
            }
        }

        if (symbol !== null) {
            $("#display").text(displayExpression + " " + currentNumber);
        } else {
            updateDisplay();
        }
    });

    $(".symbol").on("click", function() {

        if (symbol !== null && !resetDisplay) {
            calculate();
        }
        firstNumber = Number(currentNumber);
        symbol = $(this).text();
        displayExpression = currentNumber + " " + symbol;
        $("#display").text(displayExpression);
            
        resetDisplay = true;
    });

    function calculate() {
        if (firstNumber === null || symbol === null) {
            return;
        }
        const secondNumber = Number(currentNumber);
        let result;

        switch (symbol) {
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
                result = firstNumber / secondNumber;
                break;
        }
        currentNumber = result.toString();
            firstNumber = null;
            symbol = null;
            displayExpression = "";
            resetDisplay = true;

        updateDisplay();
    } 

    $("#equal").on("click", function() {
        calculate();
    });

    $("#clear").on("click", function() {
        currentNumber = "0";
        firstNumber = null;
        symbol = null;
        displayExpression = "";
        resetDisplay = false;

        updateDisplay();
    });
});