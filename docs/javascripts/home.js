const clock = document.getElementById("site-age");
const start = Date.parse(clock.dateTime);

function showAge() {
  const seconds = Math.max(0, Math.floor((Date.now() - start) / 1000));
  const days = Math.floor(seconds / 86400);
  const time = [Math.floor(seconds / 3600) % 24, Math.floor(seconds / 60) % 60, seconds % 60];
  clock.textContent = days + " 天 " + time.map(n => String(n).padStart(2, "0")).join("∶");
}

showAge();
setInterval(showAge, 1000);
