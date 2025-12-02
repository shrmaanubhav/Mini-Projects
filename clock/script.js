let is24hr = true;

function updateClock() {
  const now = new Date();
  let hours = now.getHours();
  let minutes = now.getMinutes();
  let seconds = now.getSeconds();
  let AmPm = "";

  if (!is24hr) {
    if (hours >= 12) {
      AmPm = "PM";
    } else AmPm = "AM";

    hours = hours % 12 || 12;
  }
  minutes = minutes.toString().padStart(2, "0");
  seconds = seconds.toString().padStart(2, "0");

  document.getElementById(
    "clock"
  ).innerText = `${hours}:${minutes}:${seconds}${AmPm}`;
}

function toggle() {
  is24hr = !is24hr;
  updateClock();
}

setInterval(updateClock, 1000);
updateClock();
