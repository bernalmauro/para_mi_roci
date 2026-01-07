const startBtn = document.getElementById("startBtn");
const index = document.getElementById("index");
const scene = document.getElementById("scene");
const music = document.getElementById("music");

const messages = [
  "Eres la más linda 💛",
  "Te amo mucho 💕",
  "Te amo mocha 🥰",
  "Siempre tú 🌼",
  "Mi persona favorita 💖",
  "Mi lugar seguro 🤍",
  "Eres mi sol amarillo ☀️",
  "Contigo todo es mejor 💫",
  "Me encantas más cada día 🌷",
  "Mi corazón es tuyo ❤️",
  "Eres magia ✨",
  "Gracias por existir 💛",
  "Mi alegría diaria 🌼",
  "Mi amor bonito 💕",
  "Eres arte 🎨",
  "Eres mi paz 🤍",
  "Siempre pienso en ti 💭",
  "Mi flor favorita 🌻",
  "Eres mi casualidad favorita 💛",
  "Te elegiría mil veces 💖",
  "Mi sonrisa empieza contigo 😊",
  "Eres hogar 🏡",
  "Mi amor eterno 🌙",
  "Te amo más de lo que imaginas 💫",
  "Eres mi persona 🌼",
  "Mi sueño bonito ✨",
  "Eres mi suerte 🍀",
  "Todo contigo 💕",
  "Mi amor sincero ❤️",
  "Siempre tú y nadie más 💛",
  "Eres la más linda 💛",
  "Te amo mucho 💕",
  "Te amo mocha 🥰",
  "Siempre tú 🌼",
  "Mi persona favorita 💖",
  "Mi lugar seguro 🤍",
  "Eres mi sol amarillo ☀️",
  "Contigo todo es mejor 💫",
  "Me encantas más cada día 🌷",
  "Mi corazón es tuyo ❤️",
  "Eres magia ✨",
  "Gracias por existir 💛",
  "Mi alegría diaria 🌼",
  "Mi amor bonito 💕",
  "Eres arte 🎨",
  "Eres mi paz 🤍",
  "Siempre pienso en ti 💭",
  "Mi flor favorita 🌻",
  "Eres mi casualidad favorita 💛",
  "Te elegiría mil veces 💖",
  "Mi sonrisa empieza contigo 😊",
  "Eres hogar 🏡",
  "Mi amor eterno 🌙",
  "Te amo más de lo que imaginas 💫",
  "Eres mi persona 🌼",
  "Mi sueño bonito ✨",
  "Eres mi suerte 🍀",
  "Todo contigo 💕",
  "Mi amor sincero ❤️",
  "Siempre tú y nadie más 💛",
  "Eres la más linda 💛",
  "Te amo mucho 💕",
  "Te amo mocha 🥰",
  "Siempre tú 🌼",
  "Mi persona favorita 💖",
  "Mi lugar seguro 🤍",
  "Eres mi sol amarillo ☀️",
  "Contigo todo es mejor 💫",
  "Me encantas más cada día 🌷",
  "Mi corazón es tuyo ❤️",
  "Eres magia ✨",
  "Gracias por existir 💛",
  "Mi alegría diaria 🌼",
  "Mi amor bonito 💕",
  "Eres arte 🎨",
  "Eres mi paz 🤍",
  "Siempre pienso en ti 💭",
  "Mi flor favorita 🌻",
  "Eres mi casualidad favorita 💛",
  "Te elegiría mil veces 💖",
  "Mi sonrisa empieza contigo 😊",
  "Eres hogar 🏡",
  "Mi amor eterno 🌙",
  "Te amo más de lo que imaginas 💫",
  "Eres mi persona 🌼",
  "Mi sueño bonito ✨",
  "Eres mi suerte 🍀",
  "Todo contigo 💕",
  "Mi amor sincero ❤️",
  "Siempre tú y nadie más 💛",
  "Eres la más linda 💛",
  "Te amo mucho 💕",
  "Te amo mocha 🥰",
  "Siempre tú 🌼",
  "Mi persona favorita 💖",
  "Mi lugar seguro 🤍",
  "Eres mi sol amarillo ☀️",
  "Contigo todo es mejor 💫",
  "Me encantas más cada día 🌷",
  "Mi corazón es tuyo ❤️",
  "Eres magia ✨",
  "Gracias por existir 💛",
  "Mi alegría diaria 🌼",
  "Mi amor bonito 💕",
  "Eres arte 🎨",
  "Eres mi paz 🤍",
  "Siempre pienso en ti 💭",
  "Mi flor favorita 🌻",
  "Eres mi casualidad favorita 💛",
  "Te elegiría mil veces 💖",
  "Mi sonrisa empieza contigo 😊",
  "Eres hogar 🏡",
  "Mi amor eterno 🌙",
  "Te amo más de lo que imaginas 💫",
  "Eres mi persona 🌼",
  "Mi sueño bonito ✨",
  "Eres mi suerte 🍀",
  "Todo contigo 💕",
  "Mi amor sincero ❤️",
  "Siempre tú y nadie más 💛",
  "Eres la más linda 💛",
  "Te amo mucho 💕",
  "Te amo mocha 🥰",
  "Te amo Roci 🥰",
  "Siempre tú 🌼",
  "Mi persona favorita 💖",
  "Mi fortaleza 🤍",
  "Contigo todo es mejor 💫",
  "Me encantas más cada día 🌷",
  "Mi corazón es tuyo ❤️",
  "Eres magia ✨",
  "Gracias por existir 💛",
  "Mi alegría diaria 🌼",
  "Amor eterno 💕",
  "Eres arte 🎨",
  "Eres mi paz 🤍",
  "Siempre pienso en ti 💭",
  "Mi flor favorita 🌻",
  "Eres mi casualidad favorita 💛",
  "Te elegiría siempre 💖",
  "Mi sonrisa empieza contigo 😊",
  "Eres mi hogar 🏡",
  "Mi amor eterno 🌙",
  "Te amo más de lo que imaginas 💫",
  "Eres mi compañera 🌼",
  "Mi sueño bonito ✨",
  "Eres mi suerte 🍀",
  "Todo contigo 💕",
  "Mi amor sincero ❤️",
  "Siempre tú y nadie más 💛",
];


/* ===== AL CARGAR LA PÁGINA ===== */
window.onload = () => {
  // quitar animación inicial
  document.body.classList.remove("container");

  // ocultar escena de flores
  scene.style.display = "none";
};

/* ===== CLICK BOTÓN ===== */
startBtn.addEventListener("click", () => {
  document.body.classList.remove("container"); // 🔑 CLAVE
  index.style.display = "none";
  scene.style.display = "block";
  music.play();
  grow();
});

/* ===== CORAZONES ===== */
setInterval(() => {
  if (scene.style.display !== "block") return;

  const heart = document.createElement("div");
  heart.className = "heart";
  heart.style.left = Math.random() * 100 + "vw";

  const shape = document.createElement("div");
  shape.className = "heart-shape";

  const text = document.createElement("div");
  text.className = "heart-text";
  text.textContent = messages[Math.floor(Math.random() * messages.length)];

  heart.appendChild(shape);
  heart.appendChild(text);
  document.body.appendChild(heart);

  setTimeout(() => heart.remove(), 6000);
}, 800);

/* ===== CRECIMIENTO FLORES ===== */
function grow() {
  document.querySelectorAll(".flower").forEach((f, i) => {
    setTimeout(() => f.classList.add("active"), i * 400);
  });
}
