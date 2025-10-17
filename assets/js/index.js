function pad(num, size) {
  return num.toString().padStart(size);
}

function updateTime() {
  const now = new Date();

  const hours = pad(now.getHours(), 2);
  const minutes = pad(now.getMinutes(), 2);
  const seconds = pad(now.getSeconds(), 2);
  const milliseconds = pad(now.getMilliseconds(), 3);

  const formatted = `${hours}:${minutes}:${seconds}:${milliseconds}`;

  const timeElement = document.querySelector("time");
  timeElement.textContent = formatted;

  timeElement.setAttribute("datetime", now.toISOString());
}

setInterval(updateTime, 50);
updateTime();
