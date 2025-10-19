const targetTime = new Date("2026-05-1 00:00:00");

let intervalId;

function updateTime() {
  const now = Date.now();
  const diff = targetTime - now;

  if (diff <= 0) {
    document.querySelector(".heading").textContent = "The wait is over!🎊";
    document.querySelector(".msg").classList.remove("hidden");
    document.querySelector(".timer").classList.add("hidden");
    clearInterval(intervalId);
  }

let days = Math.floor(diff / (1000 * 60 * 60 * 24));
let hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));  //“Okay, after removing full days, how many hours remain?”
let minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60)); //after removing full hours, how many minutes remain?”
let seconds = Math.floor((diff % (1000 * 60)) / 1000);


  document.querySelector(".days").textContent = String(days).padStart(2, "0");
  document.querySelector(".hours").textContent = String(hours).padStart(2, "0");
  document.querySelector(".minutes").textContent = String(minutes).padStart(
    2,
    "0"
  );
  document.querySelector(".seconds").textContent = String(seconds).padStart(
    2,
    "0"
  );
}

updateTime();
intervalId = setInterval(updateTime, 1000);
