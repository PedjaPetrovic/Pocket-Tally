// The browser stores the count locally so it survives closing the app.
const STORAGE_KEY = "pocket-tally-count-v1";
const MAX_COUNT = 999999;

const countDisplay = document.getElementById("count");
const increaseButton = document.getElementById("increase");
const decreaseButton = document.getElementById("decrease");
const resetButton = document.getElementById("reset");
const connectionStatus = document.getElementById("connection-status");
const statusDot = document.querySelector(".status-dot");

let count = 0;

// Read the previous count, if the browser has one.
try {
  const saved = localStorage.getItem(STORAGE_KEY);
  const parsed = Number(saved);
  if (saved !== null && Number.isSafeInteger(parsed) && parsed >= 0 && parsed <= MAX_COUNT) {
    count = parsed;
  }
} catch (error) {
  console.warn("Local storage is unavailable; the count may not persist.", error);
}

function render() {
  countDisplay.textContent = count.toLocaleString("en-US");
  decreaseButton.disabled = count === 0;
  increaseButton.disabled = count === MAX_COUNT;
}

function save() {
  try {
    localStorage.setItem(STORAGE_KEY, String(count));
  } catch (error) {
    console.warn("Could not save the count.", error);
  }
}

function changeCount(amount) {
  count = Math.max(0, Math.min(MAX_COUNT, count + amount));
  save();
  render();
  if (navigator.vibrate) navigator.vibrate(12); // Supported Android browsers only.
}

increaseButton.addEventListener("click", () => changeCount(1));
decreaseButton.addEventListener("click", () => changeCount(-1));

resetButton.addEventListener("click", () => {
  if (count === 0) return;
  if (window.confirm("Reset the counter to zero?")) {
    count = 0;
    save();
    render();
  }
});

function updateConnectionStatus() {
  const online = navigator.onLine;
  connectionStatus.textContent = online ? "Online" : "Offline";
  statusDot.classList.toggle("offline", !online);
}
window.addEventListener("online", updateConnectionStatus);
window.addEventListener("offline", updateConnectionStatus);

render();
updateConnectionStatus();

// A service worker caches the app files for offline use after the first successful load.
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(error => {
      console.warn("Offline caching could not be enabled.", error);
    });
  });
}
