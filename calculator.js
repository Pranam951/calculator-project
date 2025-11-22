let display = document.getElementById("display");
const clickSound = document.getElementById("clickSound");

function playSound() {
    clickSound.currentTime = 0;
    clickSound.play();
}

function appendValue(value) {
    playSound();
    display.value += value;
}

function clearDisplay() {
    playSound();
    display.value = "";
}

function backspace() {
    playSound();
    display.value = display.value.slice(0, -1);
}

function scientific(value) {
    playSound();
    display.value += value;
}

function calculate() {
    playSound();
    try {
        let result = eval(display.value);
        display.value = result;
    } catch {
        display.value = "Error";
    }
}

// Keyboard Support
document.addEventListener("keydown", (event) => {
    let key = event.key;

    if (!isNaN(key) || "+-*/.".includes(key)) {
        appendValue(key);
    }

    if (key === "Enter") calculate();
    if (key === "Backspace") backspace();
    if (key === "Escape") clearDisplay();
});
