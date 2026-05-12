let globalDate;

function refreshDate() {
  globalDate = new Date();
}

function getTimeClock() {
  if (!globalDate) return;
  document.getElementById("clock-time").innerHTML =
    globalDate.toLocaleTimeString();
}

function getDateClock() {
  if (!globalDate) return;
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  let monthName = months[globalDate.getMonth()];
  document.getElementById("clock-date").innerHTML =
    globalDate.getDate().toString() + " " + monthName;
}

function getGreeting() {
  if (!globalDate) return;
  const greetings = [
    "Good morning",
    "Good afternoon",
    "Good evening",
    "Goodnight",
  ];
  let hourCount = globalDate.getHours();
  if (hourCount > 5 && hourCount < 13) greetingMsg = greetings[0];
  else if (hourCount > 12 && hourCount < 19) greetingMsg = greetings[1];
  else if (hourCount > 18 && hourCount <= 23) greetingMsg = greetings[2];
  else {
    greetingMsg = greetings[3];
  }
  document.getElementById("greeting-text").innerHTML =
    greetingMsg + ", " + "Matej!";
}

function saveFocus() {
  const data = document.getElementById("focus-textarea").value;
  localStorage.setItem("mainFocus", data);
}

refreshDate();
getTimeClock();
getDateClock();
getGreeting();

setInterval(() => {
  refreshDate();
  getTimeClock();
  getDateClock();
  getGreeting();
}, 1000);
