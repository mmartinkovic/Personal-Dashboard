let globalDate;
let lastDateString = null;

function refreshDate() {
  globalDate = new Date();
}

function clearStorage() {
  localStorage.clear();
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
  const focusTextarea = document.getElementById("focus-textarea");
  const data = focusTextarea.value.trim();
  if (!data) return;
  localStorage.setItem("mainFocus", data);
  displayFocus();
}

function displayFocus() {
  const focusValue = localStorage.getItem("mainFocus");
  let todayString = globalDate.toDateString();
  if (lastDateString !== null && lastDateString !== todayString) clearStorage();
  lastDateString = todayString;
  if (!focusValue) return;

  document.getElementById("focus-card").innerHTML =
    "<div class='focus-wrapper'>" +
    "<h2>Focus for today</h2>" +
    "<span><i>" +
    focusValue +
    "</i></span>" +
    "</div>";
}

refreshDate();
getTimeClock();
getDateClock();
getGreeting();
displayFocus();

setInterval(() => {
  refreshDate();
  getTimeClock();
  getDateClock();
  getGreeting();
  displayFocus();
}, 1000);
