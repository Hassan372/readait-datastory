// Two small interactions: guess before you see (chapter 1), and look up a subreddit (chapter 4)

(function () {
  // ---------- guess before you see ----------
  const slider = document.getElementById("guess-slider");
  const value = document.getElementById("guess-value");
  const button = document.getElementById("guess-button");
  const result = document.getElementById("guess-result");
  const answer = document.getElementById("rq1-answer");
  if (slider && answer) {
    answer.classList.add("hidden-answer");
    slider.addEventListener("input", () => (value.textContent = slider.value));
    button.addEventListener("click", () => {
      const guess = Number(slider.value);
      const real = 2.8;   // 175 out of 63,228 attacks, per 1,000
      let text;
      if (guess <= 5) text = `You guessed ${guess}. Well done, that's right: only about 3 out of 1,000.`;
      else text = `You guessed ${guess}. The real answer is only about 3 out of 1,000, so your guess was ${Math.round(guess / real)} times too high.`;
      result.textContent = text;
      result.hidden = false;
      button.hidden = true;
      slider.disabled = true;
      answer.classList.remove("hidden-answer");
      // the chart was hidden, so we draw it again at its real size
      const chart = document.getElementById("chart-rq1");
      if (window.Plotly && chart) Plotly.Plots.resize(chart);
    });
  }

  // ---------- look up a subreddit ----------
  const input = document.getElementById("lookup-input");
  const card = document.getElementById("lookup-card");
  if (!input) return;
  let table = {};

  const list = names => names.length ? names.map(n => "r/" + n).join(", ") : "none";

  function show(name) {
    name = name.trim().toLowerCase().replace(/^r\//, "");
    const c = table[name];
    card.hidden = false;
    if (!c) {
      card.innerHTML = `<p>We don't have r/${name} among the 5,133 tested communities (it may be too small, or spelled differently).</p>`;
      return;
    }
    const ratio = c.attack_rate / c.expected_rate;
    card.innerHTML = `
      <p class="lookup-name">r/${c.name} <span class="badge ${c.hostile ? "hot" : "calm"}">${c.hostile ? "🔥 hostile: attacks more than expected" : "not hostile"}</span></p>
      <p><b>${c.attack_rate}%</b> of its ${c.posts.toLocaleString("en")} posts are attacks (we would expect ${c.expected_rate}%${ratio > 1.5 ? ", so " + ratio.toFixed(1) + " times more" : ""}).</p>
      <p>It attacks most: ${list(c.top_targets)}.</p>
      <p>It receives ${c.attacks_received.toLocaleString("en")} attacks, mostly from: ${list(c.top_attackers)}.</p>`;
    if (window.highlightCommunity) {
      const shown = window.highlightCommunity(c.name);
      const where = [];
      if (shown.includes("chart-stability")) where.push('<a href="#chart-stability">the stability plot</a>');
      if (shown.includes("chart-network")) where.push('<a href="#chart-network">the network</a>');
      if (where.length) card.insertAdjacentHTML("beforeend", `<p class="note">We circled it in ${where.join(" and ")} below.</p>`);
    }
  }

  fetch(window.COMMUNITY_DATA)
    .then(r => r.json())
    .then(d => {
      const datalist = document.getElementById("lookup-names");
      const options = [];
      d.rows.forEach(row => {
        const c = {};
        d.columns.forEach((col, i) => (c[col] = row[i]));
        table[c.name] = c;
        options.push(`<option value="${c.name}">`);
      });
      datalist.innerHTML = options.join("");
      input.addEventListener("change", () => show(input.value));
      input.addEventListener("keydown", e => { if (e.key === "Enter") show(input.value); });
      document.querySelectorAll(".lookup-try a").forEach(a => a.addEventListener("click", e => {
        e.preventDefault();
        input.value = a.dataset.name;
        show(a.dataset.name);
      }));
    });
})();
