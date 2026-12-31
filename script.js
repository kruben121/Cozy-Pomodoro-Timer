const durationButtons = document.querySelectorAll(".duration-btn");
const timerDisplay = document.getElementById("timer-display");
const startBtn = document.getElementById("start-btn");
const pauseBtn = document.getElementById("pause-btn");
const resetBtn = document.getElementById("reset-btn");

const completeSound = new Audio("sounds/complete.mp3");
completeSound.volume = 0.3;

let selectedMinutes = 25;
let remainingTime = selectedMinutes * 60;
let timerInterval = null;

function updateDisplay () {
    const minutes = Math.floor(remainingTime / 60);
    const seconds = remainingTime % 60;

    timerDisplay.textContent = 
    `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

durationButtons.forEach(button => {
    button.addEventListener("click", () => {
        clearInterval(timerInterval);
        timerInterval = null;

        selectedMinutes = Number(button.dataset.minutes);
        remainingTime = selectedMinutes * 60;

        durationButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        updateDisplay();
    });
});

//Start timer
function startTimer() {
    if (timerInterval !== null || remainingTime === 0) {
        return;
    }

    timerInterval = setInterval (() => {
        remainingTime--;

        updateDisplay();

        if (remainingTime === 0) {
            pauseTimer();

            completeSound.currentTime = 0;
            completeSound.play().catch(error => {
                console.log("Unable to play sound:", error);
            });
        }
    }, 1000);
}

//Pause timer
function pauseTimer() {
    clearInterval(timerInterval);
    timerInterval = null;
}

//Reset timer
function resetTimer() {
    pauseTimer();
    remainingTime = selectedMinutes * 60;
    updateDisplay();
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();
