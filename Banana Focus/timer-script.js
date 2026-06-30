const hourText = document.getElementById("hour");
const minuteText = document.getElementById("minute");
const secondText = document.getElementById("second");
let hours = 0;
let minutes = 0;
let seconds = 0;
let startTime = null;
let btnEnd = document.querySelector('button.end-btn');
let elapsedTime = 0;
let runBoolean = localStorage.getItem("isRunning");
chrome.storage.sync.set({ focusOn: "true" });

if (runBoolean == "true") {
    startTime = parseInt(localStorage.getItem("startTime"));
} else {
    startTime = Date.now();
    localStorage.setItem("startTime", startTime);
}
btnEnd.addEventListener('click', () =>{
    localStorage.setItem("isRunning", "false");
    window.location.href = 'index.html';
})
localStorage.setItem("isRunning", "true");
function updateTime() {
    elapsedTime = Date.now() - startTime;
    if (elapsedTime >= 3600000) {
        hours = Math.floor(elapsedTime / 3600000);
        elapsedTime -= hours * 3600000;
        hourText.textContent = String(hours).padStart(2, "0");
        minuteText.textContent = "00";
    }
    if (elapsedTime >= 60000) {
        minutes = Math.floor(elapsedTime / 60000);
        elapsedTime -= minutes * 60000;
        minuteText.textContent = String(minutes).padStart(2, "0");
        secondText.textContent = "00";
    }
    if (elapsedTime >= 1000) {
        seconds = Math.floor(elapsedTime / 1000);
        secondText.textContent = String(seconds).padStart(2, "0");
    }
}
timerInterval = setInterval(updateTime, 10);