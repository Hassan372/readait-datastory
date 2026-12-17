// Title animation: the 100 real attacks of r/subredditdrama on r/relationships
// fall like sparks on a time line, at their real date.
(function () {
  const canvas = document.getElementById("spark-timeline");
  const counter = document.getElementById("spark-count");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const start = new Date("2014-01-01").getTime();
  const end = new Date("2017-05-01").getTime();
  let sparks = [];
  let width = 0, height = 0, scale = 1;
  let mouse = null;   // where the mouse is on the time line, to show the date of a spark
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

  function resize() {
    scale = window.devicePixelRatio || 1;
    width = canvas.clientWidth;
    height = canvas.clientHeight;
    canvas.width = width * scale;
    canvas.height = height * scale;
    ctx.setTransform(scale, 0, 0, scale, 0, 0);
  }

  const groundY = () => height - 34;
  const xOf = t => 10 + (width - 20) * (t - start) / (end - start);

  function drawAxis() {
    ctx.strokeStyle = "rgba(201, 184, 168, 0.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(10, groundY());
    ctx.lineTo(width - 10, groundY());
    ctx.stroke();
    ctx.fillStyle = "#a8998c";
    ctx.font = "13px Inter, sans-serif";
    ctx.textAlign = "center";
    for (const year of [2014, 2015, 2016, 2017]) {
      const x = xOf(new Date(year + "-01-01").getTime());
      ctx.fillRect(x, groundY(), 1, 6);
      ctx.fillText(year, x + 18, groundY() + 24);
    }
  }

  function drawSpark(x, y, r, alpha) {
    const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 5);
    glow.addColorStop(0, `rgba(255, 190, 110, ${alpha})`);
    glow.addColorStop(0.3, `rgba(255, 120, 30, ${alpha * 0.6})`);
    glow.addColorStop(1, "rgba(232, 89, 12, 0)");
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, r * 5, 0, Math.PI * 2);
    ctx.fill();
  }

  function setup(dates) {
    // sparks on the same month stack up a little, so we can see the busy periods
    const perMonth = {};
    sparks = dates.map((d, i) => {
      const month = d.slice(0, 7);
      perMonth[month] = (perMonth[month] || 0) + 1;
      return {
        t: new Date(d).getTime(),
        label: Number(d.slice(8, 10)) + " " + months[Number(d.slice(5, 7)) - 1] + " " + d.slice(0, 4),
        stack: perMonth[month] - 1,
        delay: i * 45,             // they arrive one after the other, in order
        y: -20 - Math.random() * 60,
        landed: false,
      };
    });
  }

  let begin = null;
  function frame(now) {
    if (begin === null) begin = now;
    const elapsed = now - begin;
    ctx.clearRect(0, 0, width, height);
    drawAxis();
    let landed = 0;
    for (const s of sparks) {
      const x = xOf(s.t);
      const target = groundY() - 8 - s.stack * 12;
      if (elapsed > s.delay && !s.landed) {
        s.y += 7;
        if (s.y >= target) { s.y = target; s.landed = true; }
      }
      if (s.landed) landed++;
      if (elapsed > s.delay) {
        // a landed spark keeps glowing, a falling one leaves a small trail
        if (!s.landed) drawSpark(x, s.y - 10, 1.2, 0.3);
        const flicker = s.landed ? 0.75 + 0.25 * Math.sin(now / 300 + s.t) : 1;
        drawSpark(x, s.y, 2.2, flicker);
      }
    }
    counter.textContent = landed;

    // date of the spark under the mouse
    if (mouse) {
      let best = null, bestDist = 12;
      for (const s of sparks) {
        if (!s.landed) continue;
        const dist = Math.hypot(xOf(s.t) - mouse.x, s.y - mouse.y);
        if (dist < bestDist) { best = s; bestDist = dist; }
      }
      if (best) {
        const x = xOf(best.t);
        ctx.beginPath();
        ctx.arc(x, best.y, 7, 0, Math.PI * 2);
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        const text = "attack on " + best.label;
        ctx.font = "13px Inter, sans-serif";
        const w = ctx.measureText(text).width + 16;
        const bx = Math.min(Math.max(x - w / 2, 0), width - w);
        ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
        ctx.fillRect(bx, best.y - 42, w, 24);
        ctx.fillStyle = "#2b2420";
        ctx.textAlign = "left";
        ctx.fillText(text, bx + 8, best.y - 25);
      }
    }
    requestAnimationFrame(frame);
  }

  fetch(window.STORY_DATA)
    .then(r => r.json())
    .then(d => {
      resize();
      window.addEventListener("resize", resize);
      canvas.addEventListener("mousemove", e => {
        const r = canvas.getBoundingClientRect();
        mouse = { x: e.clientX - r.left, y: e.clientY - r.top };
      });
      canvas.addEventListener("mouseleave", () => (mouse = null));
      setup(d.example.dates);
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        sparks.forEach(s => { s.delay = 0; s.y = 1e9; });
      }
      requestAnimationFrame(frame);
    });
})();
