const envelope = document.getElementById("envelope");
const scene = document.getElementById("scene");
const textEl = document.getElementById("text");
const music = document.getElementById("music");

const message = `Sé que he fallado y lo siento mucho. Me importas más de lo que imaginas y quiero esforzarme para que estemos bien. Te amo y eres lo más importante para mí ❤️.`;

let i = 0;
let started = false;

function typeWriter() {
  if (i < message.length) {
    textEl.innerHTML += message.charAt(i);
    i++;
    setTimeout(typeWriter, 32);
  }
}

function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerHTML = "❤️";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = Math.random() * 20 + 28 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 4000);
}

function createBgHeart() {
  const heart = document.createElement("div");
  heart.className = "bg-heart";
  heart.innerHTML = "💗";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.top = "100vh";
  heart.style.fontSize = Math.random() * 10 + 16 + "px";
  document.body.appendChild(heart);
  setTimeout(() => heart.remove(), 10000);
}

envelope.addEventListener("click", () => {
  if (started) return;
  started = true;

  envelope.style.display = "none";
  scene.style.display = "flex";

  music.currentTime = 0.5;
  music.play();

  typeWriter();
  setInterval(createHeart, 350);
  setInterval(createBgHeart, 220);
});


