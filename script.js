let display = document.getElementById("display");

function appendInput(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function del() {
    display.value = display.value.slice(0, -1);
}

function calculate() {
    try {
        let exp = display.value.replace(/\^/g, "**");
        display.value = eval(exp);
    } catch {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", (e) => {
    if ("0123456789+-*/.^".includes(e.key)) appendInput(e.key);
    if (e.key === "Enter") calculate();
    if (e.key === "Backspace") del();
    if (e.key === "Escape") clearDisplay();
});
