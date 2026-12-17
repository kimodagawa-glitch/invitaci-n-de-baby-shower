// PERSONALIZA LOS DATOS DEL EVENTO EN ESTE BLOQUE
const CONFIG = {
  date: "2027-01-24T16:00:00", // AAAA-MM-DDTHH:MM
  dateLabel: "Sábado, 24 de enero",
  timeLabel: "4:00 p. m.",
  place: "Jardín de los Sueños",
  address: "Av. de la Alegría 123 · Tu ciudad",
  whatsapp: "", // Ejemplo: 51987654321 (código de país + número, sin + ni espacios)
  message: "¡Hola! Confirmo mi asistencia al Baby Shower. ¡Muchas gracias por invitarme!"
};

document.getElementById("eventDate").textContent = CONFIG.dateLabel;
document.getElementById("eventTime").textContent = CONFIG.timeLabel;
document.getElementById("eventPlace").textContent = CONFIG.place;
document.getElementById("eventAddress").textContent = CONFIG.address;
if (CONFIG.whatsapp) {
  document.getElementById("rsvpBtn").href =
    `https://wa.me/${CONFIG.whatsapp}?text=${encodeURIComponent(CONFIG.message)}`;
}

const shell = document.querySelector(".invite-shell");
const hint = document.getElementById("hint");
document.getElementById("openBtn").addEventListener("click", () => {
  shell.classList.add("open");
  hint.textContent = "¡Qué alegría compartir este día contigo!";
  launchConfetti(90);
  toast("¡Una celebración llena de amor! 💛");
  playBackgroundMusic();
});

function updateCountdown() {
  const target = new Date(CONFIG.date).getTime();
  const diff = Math.max(0, target - Date.now());
  const values = {
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    minutes: Math.floor(diff / 60000) % 60,
    seconds: Math.floor(diff / 1000) % 60
  };
  Object.entries(values).forEach(([id, value]) => {
    document.getElementById(id).textContent = String(value).padStart(2, "0");
  });
}
updateCountdown();
setInterval(updateCountdown, 1000);

function launchConfetti(amount = 45) {
  const colors = ["#ff6b6b", "#42c6bd", "#ffd166", "#9b8afb", "#fff1d0"];
  for (let i = 0; i < amount; i++) {
    const piece = document.createElement("i");
    piece.className = "confetti";
    piece.style.left = Math.random() * 100 + "vw";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.animationDuration = (2.5 + Math.random() * 3) + "s";
    piece.style.animationDelay = (Math.random() * .7) + "s";
    piece.style.transform = `rotate(${Math.random() * 360}deg)`;
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 6500);
  }
}
function toast(message) {
  const el = document.getElementById("toast");
  el.textContent = message;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 2600);
}

// Brillos flotantes decorativos
const sparkleLayer = document.getElementById("sparkles");
function addSparkle() {
  const s = document.createElement("span");
  s.className = "sparkle";
  s.textContent = Math.random() > .5 ? "✦" : "✧";
  s.style.left = Math.random() * 100 + "vw";
  s.style.fontSize = (8 + Math.random() * 14) + "px";
  s.style.animationDuration = (5 + Math.random() * 6) + "s";
  sparkleLayer.appendChild(s);
  setTimeout(() => s.remove(), 11000);
}
setInterval(addSparkle, 650);

// Música de fondo: primeros 20 segundos del audio proporcionado.
const backgroundMusic = document.getElementById("backgroundMusic");
let musicTimer = null;
let musicOn = false;
const musicBtn = document.getElementById("musicBtn");
function updateMusicButton() {
  musicBtn.innerHTML = musicOn ? "♫ <span>SONIDO: ON</span>" : "♫ <span>SONIDO</span>";
  musicBtn.setAttribute("aria-label", musicOn ? "Desactivar sonido" : "Activar sonido");
}
async function playBackgroundMusic() {
  clearTimeout(musicTimer);
  backgroundMusic.pause();
  backgroundMusic.currentTime = 0;
  try {
    await backgroundMusic.play();
    musicOn = true;
    updateMusicButton();
    musicTimer = setTimeout(stopBackgroundMusic, 20000);
  } catch (error) {
    musicOn = false;
    updateMusicButton();
    toast("Toca el botón SONIDO para reproducir la música 🎵");
  }
}
function stopBackgroundMusic() {
  clearTimeout(musicTimer);
  backgroundMusic.pause();
  backgroundMusic.currentTime = 0;
  musicOn = false;
  updateMusicButton();
}
musicBtn.addEventListener("click", () => {
  if (musicOn) {
    stopBackgroundMusic();
    toast("Sonido desactivado");
  } else {
    playBackgroundMusic();
  }
});
backgroundMusic.addEventListener("ended", () => {
  musicOn = false;
  updateMusicButton();
});
updateMusicButton();
