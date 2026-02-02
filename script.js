let messageIndex = 0;

const messages = [
  "Really sure?",
  "Are you sure??",
  "Think again 😏",
  "Last chance!",
  "You have no escape 😈"
];

const runSound = new Audio("https://www.soundjay.com/buttons/sounds/button-16.mp3");
const yesSound = new Audio("https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3");
const crySound = new Audio("https://www.soundjay.com/human/sounds/crying-baby-01.mp3");

let audioUnlocked = false;
function unlockAudioOnce() {
  if (audioUnlocked) return;
  audioUnlocked = true;

  [runSound, yesSound, crySound].forEach(a => {
    a.volume = 0.6;
    a.play().then(() => {
      a.pause();
      a.currentTime = 0;
    }).catch(() => {});
  });
}

document.addEventListener("click", unlockAudioOnce, { once: true });
document.addEventListener("touchstart", unlockAudioOnce, { once: true });

function moveNoButton(withSound) {
  const noButton = document.querySelector(".no-button");
  if (!noButton) return;

  if (withSound && audioUnlocked) {
    runSound.currentTime = 0;
    runSound.play().catch(() => {});
  }

  const padding = 20;
  const r = noButton.getBoundingClientRect();
  const maxX = window.innerWidth - r.width - padding;
  const maxY = window.innerHeight - r.height - padding;

  const x = padding + Math.random() * Math.max(1, maxX);
  const y = padding + Math.random() * Math.max(1, maxY);

  noButton.style.left = x + "px";
  noButton.style.top = y + "px";
  noButton.style.transform = "none";
}

function handleNoClick() {
  const noButton = document.querySelector(".no-button");
  const yesButton = document.querySelector(".yes-button");
  if (!noButton || !yesButton) return;

  noButton.textContent = messages[messageIndex];
  messageIndex = (messageIndex + 1) % messages.length;

  const currentSize = parseFloat(window.getComputedStyle(yesButton).fontSize);
  yesButton.style.fontSize = (currentSize * 1.35) + "px";

  if (audioUnlocked) {
    crySound.currentTime = 0;
    crySound.play().catch(() => {});
  }

  moveNoButton(true);
}

function handleYesClick() {
  if (audioUnlocked) {
    yesSound.currentTime = 0;
    yesSound.play().catch(() => {});
  }
  alert("Yayyy 💕 I knew it!");
}

document.addEventListener("DOMContentLoaded", () => {
  const noButton = document.querySelector(".no-button");
  if (!noButton) return;

  noButton.addEventListener("mouseover", () => moveNoButton(true));
  noButton.addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      moveNoButton(true);
    },
    { passive: false }
  );
});
