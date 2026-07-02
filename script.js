// Get HTML elements
const display = document.getElementById("display");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");
const laps = document.getElementById("laps");

// Stopwatch variables
let hours = 0;
let minutes = 0;
let seconds = 0;
let milliseconds = 0;

let timer = null;

// Update stopwatch
function stopwatch() {
    milliseconds++;

    if (milliseconds === 100) {
        milliseconds = 0;
        seconds++;
    }

    if (seconds === 60) {
        seconds = 0;
        minutes++;
    }

    if (minutes === 60) {
        minutes = 0;
        hours++;
    }

    display.innerHTML =
        String(hours).padStart(2, "0") + ":" +
        String(minutes).padStart(2, "0") + ":" +
        String(seconds).padStart(2, "0") + ":" +
        String(milliseconds).padStart(3, "0");
}

// Start button
startBtn.addEventListener("click", function () {
    if (timer !== null) {
        clearInterval(timer);
    }

    timer = setInterval(stopwatch, 10);
});

// Pause button
pauseBtn.addEventListener("click", function () {
    clearInterval(timer);
});

// Reset button
resetBtn.addEventListener("click", function () {
    clearInterval(timer);

    timer = null;
    hours = 0;
    minutes = 0;
    seconds = 0;
    milliseconds = 0;

    display.innerHTML = "00:00:00:000";
    laps.innerHTML = "";
});

// Lap button
lapBtn.addEventListener("click", function () {
    if (timer === null) {
        return;
    }

    const li = document.createElement("li");
    li.textContent = display.innerHTML;
    laps.appendChild(li);
});