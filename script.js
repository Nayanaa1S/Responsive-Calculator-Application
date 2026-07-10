const display = document.getElementById("display");
const buttons = document.querySelectorAll("button");


buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "C") {
            clearDisplay();
        } 
        else if (value === "DEL") {
            deleteLast();
        } 
        else if (value === "=") {
            calculateResult();
        } 
        else {
            appendValue(value);
        }
    });
});


function appendValue(value) {

    const current = display.value;
    const lastChar = current.slice(-1);

    // Prevent two operators together
    if (isOperator(lastChar) && isOperator(value)) {
        return;
    }

    // Prevent multiple decimal points in the same number
    if (value === ".") {
        const parts = current.split(/[+\-*/]/);
        const lastNumber = parts[parts.length - 1];

        if (lastNumber.includes(".")) {
            return;
        }
    }

    display.value += value;
}


function isOperator(char) {
    return ["+", "-", "*", "/"].includes(char);
}


function clearDisplay() {
    display.value = "";
}


function deleteLast() {
    display.value = display.value.slice(0, -1);
}


function calculateResult() {

    if (display.value === "") return;

    try {

        const result = eval(display.value);

        if (!isFinite(result)) {
            display.value = "Error";
            return;
        }

        display.value = result;

    } catch {

        display.value = "Error";

    }

}


// Keyboard Support
document.addEventListener("keydown", (event) => {

    const key = event.key;

    if (!isNaN(key) || ["+", "-", "*", "/", "."].includes(key)) {
        appendValue(key);
    }

    else if (key === "Enter") {
        event.preventDefault();
        calculateResult();
    }

    else if (key === "Backspace") {
        deleteLast();
    }

    else if (key === "Escape") {
        clearDisplay();
    }

});