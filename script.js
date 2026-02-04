const phases = [
  document.getElementById("phase-1"),
  document.getElementById("phase-2"),
  document.getElementById("phase-3"),
];

const yesButton = document.getElementById("yes-btn");
const noButton = document.getElementById("no-btn");
const nextButton = document.getElementById("next-btn");
const loveSlider = document.getElementById("love-slider");
const meterOutput = document.getElementById("meter-output");
const loveNote = document.getElementById("love-note");
const fallingItemsContainer = document.querySelector(".falling-items");

const phrases = [
  "Overflowing with love 💗",
  "A galaxy of love 🌌",
  "Endless cuddles ahead 🧸",
  "Sweet as roses 🌹",
  "All of my heart 💞",
];

function showPhase(index) {
  phases.forEach((phase, phaseIndex) => {
    phase.classList.toggle("active", phaseIndex === index);
  });
}

function moveNoButton() {
  const container = document.querySelector(".button-row");
  const containerRect = container.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const maxLeft = containerRect.width - buttonRect.width;
  const maxTop = containerRect.height - buttonRect.height;

  const newLeft = Math.max(0, Math.random() * maxLeft);
  const newTop = Math.max(0, Math.random() * maxTop);

  noButton.style.left = `${newLeft}px`;
  noButton.style.top = `${newTop}px`;
}

function handleLoveSlider(event) {
  const value = Number(event.target.value);
  if (value > 70) {
    const playfulReset = Math.floor(Math.random() * 50) + 10;
    loveSlider.value = playfulReset;
    meterOutput.textContent = "It keeps going...";
    loveNote.textContent = "I love you more than this bar can show.";
    return;
  }

  const phraseIndex = Math.floor((value / 70) * (phrases.length - 1));
  meterOutput.textContent = phrases[phraseIndex];
  loveNote.textContent = "Every tick is another reason I adore you.";
}

function createFallingItems() {
  const items = ["💗", "💖", "🌹", "🧸", "💕", "💞"];
  for (let i = 0; i < 25; i += 1) {
    const item = document.createElement("span");
    item.className = "falling-item";
    item.textContent = items[Math.floor(Math.random() * items.length)];
    item.style.left = `${Math.random() * 100}%`;
    item.style.animationDuration = `${8 + Math.random() * 8}s`;
    item.style.animationDelay = `${Math.random() * 5}s`;
    fallingItemsContainer.appendChild(item);
  }
}

noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("click", moveNoButton);

yesButton.addEventListener("click", () => showPhase(1));

nextButton.addEventListener("click", () => showPhase(2));

loveSlider.addEventListener("input", handleLoveSlider);

createFallingItems();
