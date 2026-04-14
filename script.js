function toMinutes(timeStr) {
  let [time, modifier] = timeStr.split(" ");
  let [hours, minutes] = time.split(":");

  hours = parseInt(hours);
  minutes = parseInt(minutes);

  if (modifier === "PM" && hours !== 12) hours += 12;
  if (modifier === "AM" && hours === 12) hours = 0;

  return hours * 60 + minutes;
}

function formatTime(mins) {
  let h = Math.floor(mins / 60);
  let m = mins % 60;
  return `${h} hr ${m} min`;
}

function toClock(mins) {
  let h = Math.floor(mins / 60);
  let m = mins % 60;
  let ampm = h >= 12 ? "PM" : "AM";

  h = h % 12;
  if (h === 0) h = 12;

  return `${h}:${m.toString().padStart(2, "0")} ${ampm}`;
}

function calculate() {
  let text = document.getElementById("data").value;
  let lines = text.split("\n").filter(l => l.includes("AM") || l.includes("PM"));

  let entries = [];

  lines.forEach(line => {
    let match = line.match(/(\d{1,2}:\d{2} (AM|PM))/);
    if (match) entries.push(match[0]);
  });

  let totalWork = 0;
  let totalBreak = 0;

  for (let i = 0; i < entries.length - 1; i++) {
    let start = toMinutes(entries[i]);
    let end = toMinutes(entries[i + 1]);

    if (i % 2 === 0) {
      totalWork += (end - start);
    } else {
      totalBreak += (end - start);
    }
  }

  let lastTime = toMinutes(entries[entries.length - 1]);
  let remaining = 480 - totalWork;

  let logout = lastTime + remaining;
  // First IN time
  let firstIn = toMinutes(entries[0]);

  // 9 hours = 540 minutes
  let logout9 = firstIn + 540;

// Show in UI
document.getElementById("logout9").innerText = toClock(logout9);

  document.getElementById("work").innerText = formatTime(totalWork);
  document.getElementById("break").innerText = formatTime(totalBreak);
  document.getElementById("remaining").innerText = formatTime(remaining);
  document.getElementById("logout").innerText = toClock(logout);
}

function refreshPage() {
  document.getElementById("data").value = "";
  document.getElementById("work").innerText = "--";
  document.getElementById("break").innerText = "--";
  document.getElementById("remaining").innerText = "--";
  document.getElementById("logout").innerText = "--";
  document.title = "Working Hours Tracker";
}