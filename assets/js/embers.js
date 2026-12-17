// small decoration: embers floating on the sides of the page
(function () {
const canvas = document.getElementById("embers");
const ctx = canvas.getContext("2d");
let embers = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function newEmber(anywhere) {
  // only in the margins, not behind the text
  const margin = Math.max((window.innerWidth - 900) / 2, 40);
  const left = Math.random() < 0.5;
  return {
    x: left ? Math.random() * margin : window.innerWidth - Math.random() * margin,
    y: anywhere ? Math.random() * window.innerHeight : window.innerHeight + 10,
    r: 1 + Math.random() * 2.5,
    speed: 0.2 + Math.random() * 0.6,
    wobble: Math.random() * Math.PI * 2,
    life: 0.4 + Math.random() * 0.6,
  };
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const e of embers) {
    e.y -= e.speed;
    e.wobble += 0.02;
    const x = e.x + Math.sin(e.wobble) * 8;
    const fade = Math.min(1, e.y / window.innerHeight) * e.life;
    const glow = ctx.createRadialGradient(x, e.y, 0, x, e.y, e.r * 4);
    glow.addColorStop(0, `rgba(255, 150, 50, ${0.9 * fade})`);
    glow.addColorStop(1, "rgba(232, 89, 12, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, e.y, e.r * 4, 0, Math.PI * 2);
    ctx.fill();
  }
  embers = embers.map(e => (e.y < -20 ? newEmber(false) : e));
  requestAnimationFrame(animate);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  resize();
  window.addEventListener("resize", resize);
  for (let i = 0; i < 45; i++) embers.push(newEmber(true));
  animate();
}
})();
