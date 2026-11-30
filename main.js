const hourDisplay = document.getElementById("timer1");
const hourAlert = document.getElementById("message1");
const hourStartBtn = document.getElementById("start1");

const msDisplay = document.getElementById("timer2");
const msRestartBtn = document.getElementById("restart2");

const padZero = (value, size = 2) => String(value).padStart(size, "0");

const hourDuration = 3600000;
let hourTimerId = null;
let hourFinishAt = 0;
let halfTimeShown = false;

const renderHourClock = (msLeft) => {
  const totalMinutes = Math.max(0, Math.ceil(msLeft / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  hourDisplay.textContent = `${padZero(hours)}:${padZero(minutes)}`;
  return totalMinutes;
};

renderHourClock(hourDuration);

hourStartBtn.onclick = () => {
  if (hourTimerId) return;

  hourAlert.textContent = "";
  halfTimeShown = false;
  hourStartBtn.disabled = true;
  hourFinishAt = Date.now() + hourDuration;

  hourTimerId = setInterval(() => {
    const timeLeft = hourFinishAt - Date.now();
    const minutesLeft = renderHourClock(timeLeft);

    if (minutesLeft <= 30 && !halfTimeShown && timeLeft > 0) {
      halfTimeShown = true;
      hourAlert.textContent = "Залишилось менше половини часу!";
    }

    if (timeLeft <= 0) {
      clearInterval(hourTimerId);
      hourTimerId = null;
      renderHourClock(0);
      hourStartBtn.disabled = false;
      hourAlert.textContent = "Час вийшов!";
    }
  }, 100);
};

const msDuration = 30000;
let msTimerId = null;

const runMsTimer = () => {
  clearInterval(msTimerId);
  msTimerId = null;
  msRestartBtn.disabled = true;
  msDisplay.classList.remove("warning-animation");

  const finishAt = Date.now() + msDuration;

  msTimerId = setInterval(() => {
    const timeLeft = finishAt - Date.now();

    if (timeLeft <= 0) {
      clearInterval(msTimerId);
      msTimerId = null;
      msDisplay.textContent = "00.000";
      msDisplay.classList.remove("warning-animation");
      msRestartBtn.disabled = false;
      return;
    }

    msDisplay.classList.toggle("warning-animation", timeLeft <= 10000);

    const seconds = Math.floor(timeLeft / 1000);
    const milliseconds = timeLeft % 1000;
    msDisplay.textContent = `${padZero(seconds)}.${padZero(milliseconds, 3)}`;
  }, 10);
};

msRestartBtn.onclick = runMsTimer;
