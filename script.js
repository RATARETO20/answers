const display = document.getElementById('text-display');
let count = 5;

const countdownInterval = setInterval(() => {
    count--;
    if (count > 0) {
        display.textContent = count;
    } else {
        clearInterval(countdownInterval);
        showDots();
    }
}, 1000);
function showDots() {
    display.textContent = "...";
    setTimeout(showThinking, 3000);
}

function showThinking() {
    display.textContent = "я думаю";
    setTimeout(showFinalText, 2000);
}

function showFinalText() {
    display.textContent = "в процесі";
}