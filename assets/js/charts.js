// Interactive charts of the data story (Plotly).
// The numbers come from assets/data/story.json, exported from our project notebook.

const FIRE = "#e8590c";   // attacks, hostile communities, pairs with a common enemy
const BLUE = "#3b6fd8";   // other communities, first comparison group
const TEAL = "#2a9d8f";   // second comparison group (always dashed or with a different marker)
const GRID = "#eee7de";
const INK = "#2b2420";
const MUTED = "#6f655d";

const FONT = { family: "Inter, sans-serif", size: 13, color: INK };
const CONFIG = { displayModeBar: false, responsive: true };

function layout(extra) {
  const base = {
    font: FONT,
    paper_bgcolor: "rgba(0,0,0,0)",
    plot_bgcolor: "rgba(0,0,0,0)",
    margin: { l: 60, r: 20, t: 20, b: 50 },
    hoverlabel: { bgcolor: "#fff", bordercolor: GRID, font: { family: "Inter, sans-serif", color: INK } },
    legend: { orientation: "h", x: 0, y: 1.12, font: { size: 12, color: MUTED } },
    xaxis: { gridcolor: GRID, zeroline: false, linecolor: "#d8cdbf", tickfont: { color: MUTED } },
    yaxis: { gridcolor: GRID, zeroline: false, linecolor: "#d8cdbf", tickfont: { color: MUTED } },
    bargap: 0.25,
  };
  for (const key in extra) {
    if (typeof extra[key] === "object" && !Array.isArray(extra[key]) && base[key]) {
      base[key] = Object.assign({}, base[key], extra[key]);
    } else {
      base[key] = extra[key];
    }
  }
  return base;
}

function draw(id, traces, extra) {
  const el = document.getElementById(id);
  if (el) Plotly.newPlot(el, traces, layout(extra || {}), CONFIG);
}

function vline(x, color, text, dash) {
  return {
    shape: { type: "line", x0: x, x1: x, yref: "paper", y0: 0, y1: 1, line: { color: color, width: 1.5, dash: dash || "dash" } },
    note: { x: x, yref: "paper", y: 1, text: text, showarrow: false, xanchor: "left", yanchor: "top", xshift: 6, font: { size: 12, color: MUTED } },
  };
}

fetch(window.STORY_DATA)
  .then(r => r.json())
  .then(d => {
    // ---------- intro: links and attacks per month ----------
    const others = d.monthly.links.map((n, i) => n - d.monthly.attacks[i]);
    const share = d.monthly.attacks.map((a, i) => (100 * a / d.monthly.links[i]).toFixed(1));
    draw("chart-monthly", [
      { type: "bar", name: "attacks", x: d.monthly.month, y: d.monthly.attacks, marker: { color: FIRE },
        customdata: share, hovertemplate: "%{x|%B %Y}<br>%{y:,} attacks (%{customdata}% of links)<extra></extra>" },
      { type: "bar", name: "other links", x: d.monthly.month, y: others, marker: { color: "#c8d5f3" },
        hovertemplate: "%{x|%B %Y}<br>%{y:,} other links<extra></extra>" },
    ], { barmode: "stack", bargap: 0.15, yaxis: { title: "links per month" } });


    // ---------- intro: one example ----------
    if (d.example) {
      draw("chart-example", [
        { type: "bar", x: d.example.quarter, y: d.example.attacks, marker: { color: FIRE },
          hovertemplate: "%{x}: %{y} attacks<extra></extra>" },
      ], { showlegend: false, bargap: 0.3, margin: { l: 50, r: 10, t: 10, b: 40 },
           yaxis: { title: "attacks" }, xaxis: { tickangle: -40, tickfont: { size: 11, color: MUTED } } });
    }

    // ---------- chapter 4: network of the biggest attacks ----------
    if (d.network) {
      const nodes = d.network.nodes;
      const where = {};
      nodes.forEach(n => (where[n.name] = n));
      const ex = [], ey = [];
      d.network.edges.forEach(e => {
        ex.push(where[e.source].x, where[e.target].x, null);
        ey.push(where[e.source].y, where[e.target].y, null);
      });
      // names written only for the biggest nodes, the others on hover
      const topBy = (list, key, k) => list.slice().sort((a, b) => b[key] - a[key]).slice(0, k);
      const labelled = topBy(nodes.filter(n => n.hostile), "sent", 5).concat(topBy(nodes.filter(n => !n.hostile), "received", 5));
      // names in two columns on the sides of the network, joined to their point by a thin line,
      // so they never cover the points or each other
      const xs = nodes.map(n => n.x), ys = nodes.map(n => n.y);
      const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
      const cx = (minX + maxX) / 2;
      const spanX = maxX - minX;
      const column = (list, x, anchor) => {
        // each name at the height of its point, but at least "gap" away from the name above
        list.sort((a, b) => b.y - a.y);
        const gap = (maxY - minY) / 9;
        const ys = [];
        list.forEach((n, i) => ys.push(i === 0 ? n.y : Math.min(n.y, ys[i - 1] - gap)));
        // if the last names went below the graph, move the whole column up
        const below = minY - ys[ys.length - 1];
        if (below > 0) for (let i = 0; i < ys.length; i++) ys[i] += below;
        return list.map((n, i) => ({
          x: n.x, y: n.y, xref: "x", yref: "y", axref: "x", ayref: "y",
          ax: x, ay: ys[i],
          text: "r/" + n.name, showarrow: true, arrowhead: 0, arrowwidth: 1, arrowcolor: "#b8a898",
          xanchor: anchor, bgcolor: "rgba(255,255,255,0.95)", bordercolor: GRID, borderpad: 3,
          font: { size: 12, color: INK },
        }));
      };
      const labels = column(labelled.filter(n => n.x < cx), minX - 0.32 * spanX, "right")
        .concat(column(labelled.filter(n => n.x >= cx), maxX + 0.32 * spanX, "left"));
      const xRange = [minX - 0.55 * spanX, maxX + 0.55 * spanX];
      const nodeTrace = (flag, name, color) => {
        const ns = nodes.filter(n => n.hostile === flag);
        return { type: "scatter", mode: "markers", name: name, x: ns.map(n => n.x), y: ns.map(n => n.y),
          customdata: ns.map(n => ["r/" + n.name, n.sent, n.received]),
          marker: { color: color, size: ns.map(n => 6 + Math.sqrt(n.sent + n.received) / 4), opacity: 0.9, line: { color: "#fff", width: 1 } },
          hovertemplate: "<b>%{customdata[0]}</b><br>%{customdata[1]:,} attacks sent<br>%{customdata[2]:,} attacks received<extra></extra>" };
      };
      draw("chart-network", [
        { type: "scatter", mode: "lines", x: ex, y: ey, line: { color: "rgba(160,140,120,0.25)", width: 1 }, hoverinfo: "skip", showlegend: false },
        nodeTrace(false, "attacked community", BLUE),
        nodeTrace(true, "hostile community", FIRE),
      ], { margin: { l: 10, r: 10, t: 30, b: 10 }, annotations: labels,
           xaxis: { visible: false, range: xRange }, yaxis: { visible: false } });
    }

    // ---------- chapter 1 ----------
    draw("chart-rq1", [
      { type: "bar", orientation: "h", y: ["after a normal link", "after an attack"], x: [d.rq1.normal, d.rq1.attack],
        marker: { color: [BLUE, FIRE] }, text: [d.rq1.normal.toFixed(2) + "%", d.rq1.attack.toFixed(2) + "%"],
        textposition: "outside", cliponaxis: false, hovertemplate: "%{y}: %{x:.3f}% get an attack back<extra></extra>" },
    ], { margin: { l: 140, r: 60, t: 10, b: 50 }, showlegend: false, bargap: 0.45,
         xaxis: { title: "B attacks A back within a week (%)", range: [0, 0.34] } });

    const bins = d.rq1_delays.bins.map(b => b + 0.25);
    draw("chart-rq1-delays", [
      { type: "bar", name: "after an attack", x: bins, y: d.rq1_delays.attack, marker: { color: FIRE },
        hovertemplate: "day %{x:.1f}: %{y} attacks back<extra>after an attack</extra>" },
      { type: "bar", name: "after a normal link", x: bins, y: d.rq1_delays.normal, marker: { color: BLUE },
        hovertemplate: "day %{x:.1f}: %{y} attacks back<extra>after a normal link</extra>" },
    ], { barmode: "group", bargap: 0.2, xaxis: { title: "days after the first link", dtick: 1 },
         yaxis: { title: "number of attacks back" } });

    // ---------- chapter 2: pairs over time ----------
    const sim = d.similarity;
    const m1 = vline(sim.means["common enemy"], FIRE, "mean " + sim.means["common enemy"].toFixed(2));
    const m2 = vline(sim.means["random partner"], BLUE, "mean " + sim.means["random partner"].toFixed(2));
    m2.note.xanchor = "right"; m2.note.xshift = -6;
    draw("chart-similarity", [
      { type: "scatter", mode: "lines", name: "random partner", x: sim.x, y: sim["random partner"], fill: "tozeroy",
        line: { color: BLUE, width: 2, shape: "spline" }, fillcolor: "rgba(59,111,216,0.15)",
        hovertemplate: "similarity %{x:.2f}<extra>random partner</extra>" },
      { type: "scatter", mode: "lines", name: "common enemy", x: sim.x, y: sim["common enemy"], fill: "tozeroy",
        line: { color: FIRE, width: 2, shape: "spline" }, fillcolor: "rgba(232,89,12,0.15)",
        hovertemplate: "similarity %{x:.2f}<extra>common enemy</extra>" },
    ], { shapes: [m1.shape, m2.shape], annotations: [m1.note, m2.note],
         xaxis: { title: "how similar the two communities are (shared users)" }, yaxis: { title: "density", showticklabels: false } });

    const mo = d.months;
    const enemy = vline(-0.5, INK, "common enemy appears");
    draw("chart-months", [
      { type: "scatter", mode: "lines+markers", name: "common enemy", x: mo.x, y: mo["common enemy"],
        line: { color: FIRE, width: 2.5 }, marker: { size: 8 }, hovertemplate: "period %{x}: %{y:.1f}% of pairs link<extra>common enemy</extra>" },
      { type: "scatter", mode: "lines+markers", name: "enemy only later", x: mo.x, y: mo["enemy only later"],
        line: { color: TEAL, width: 2, dash: "dash" }, marker: { size: 8, symbol: "square" }, hovertemplate: "period %{x}: %{y:.1f}% of pairs link<extra>enemy only later</extra>" },
      { type: "scatter", mode: "lines+markers", name: "random partner", x: mo.x, y: mo["random partner"],
        line: { color: BLUE, width: 2, dash: "dot" }, marker: { size: 8, symbol: "diamond" }, hovertemplate: "period %{x}: %{y:.1f}% of pairs link<extra>random partner</extra>" },
    ], { shapes: [enemy.shape], annotations: [enemy.note],
         xaxis: { title: "30-day periods around the common enemy", dtick: 1 }, yaxis: { title: "pairs that link at least once (%)", range: [0, 5.5] } });

    const ch = d.checks;
    const connectors = ch.version.map((v, i) => ({ type: "line", y0: v, y1: v, x0: ch["common enemy"][i], x1: ch["enemy only later"][i], line: { color: "#d8cdbf", width: 3 }, layer: "below" }));
    connectors.push({ type: "line", x0: 0, x1: 0, yref: "paper", y0: 0, y1: 1, line: { color: MUTED, width: 1 }, layer: "below" });
    draw("chart-checks", [
      { type: "scatter", mode: "markers", name: "enemy only later", y: ch.version, x: ch["enemy only later"],
        marker: { color: TEAL, size: 13, symbol: "square" }, hovertemplate: "%{y}: contact grows by %{x:.1f}%<extra>enemy only later</extra>" },
      { type: "scatter", mode: "markers", name: "common enemy", y: ch.version, x: ch["common enemy"],
        marker: { color: FIRE, size: 14 }, hovertemplate: "%{y}: contact grows by %{x:.1f}%<extra>common enemy</extra>" },
    ], { shapes: connectors, margin: { l: 170, r: 20, t: 20, b: 50 },
         xaxis: { title: "growth of contact after the date (%)", ticksuffix: "%" }, yaxis: { gridcolor: "rgba(0,0,0,0)", autorange: "reversed" } });

    // ---------- chapter 2: triangles ----------
    const tr = d.triangles;
    const cols = Object.keys(tr).filter(k => k !== "type");
    const triColors = [FIRE, BLUE, TEAL];
    const balance = ["theory: friends", "theory: enemies", "theory: friends"];
    draw("chart-triangles", cols.map((c, i) => ({
      type: "bar", name: c, x: tr.type, y: tr[c], marker: { color: triColors[i], pattern: { shape: i === 2 ? "/" : "", fillmode: "overlay", fgcolor: "rgba(255,255,255,0.5)" } },
      hovertemplate: "%{x}<br>A and B are friends in %{y:.1f}%<extra>" + c + "</extra>",
    })), { barmode: "group", yaxis: { title: "A and B are friends (%)", range: [0, 105] },
           xaxis: { title: "the two other edges of the triangle (A–C and B–C)" },
           annotations: tr.type.map((t, i) => ({ x: t, y: 100, text: balance[i], showarrow: false, font: { size: 12, color: MUTED } })) });


    // ---------- chapter 3: do fires burn out? ----------
    if (d.burnout) {
      const bo = d.burnout;
      draw("chart-burnout-months", [
        { type: "scatter", mode: "lines+markers", name: "share of attacks", x: bo.month, y: bo.negative, line: { color: FIRE, width: 2.5 }, marker: { size: 7 },
          hovertemplate: "month %{x}: %{y:.1f}% of their links are attacks<extra></extra>" },
        { type: "bar", name: "pairs that still link", x: bo.month, y: bo.active, xaxis: "x", yaxis: "y2", marker: { color: "#c8d5f3" },
          hovertemplate: "month %{x}: %{y} of the 915 pairs link<extra></extra>" },
      ], { grid: { rows: 2, columns: 1, roworder: "top to bottom" }, showlegend: false,
           xaxis: { title: "months after the burst (0 = the burst)", dtick: 1, anchor: "y2" },
           yaxis: { title: "attacks (%)", domain: [0.45, 1], range: [0, 70] },
           yaxis2: { title: "pairs that link", domain: [0, 0.35], gridcolor: GRID, tickfont: { color: MUTED }, range: [0, 950] } });

      const order = ["Persistent negativity", "Cooling", "Sparse contact", "No contact"];
      const names = { "Persistent negativity": "still hostile", "Cooling": "cooling down", "Sparse contact": "rare contact", "No contact": "no contact" };
      const colors = { "Persistent negativity": FIRE, "Cooling": TEAL, "Sparse contact": "#cfc6bb", "No contact": "#a89a8d" };
      const total = order.reduce((a, k) => a + bo.outcomes[k], 0);
      draw("chart-burnout-outcomes", order.map(k => ({
        type: "bar", orientation: "h", name: names[k], y: [""], x: [100 * bo.outcomes[k] / total],
        marker: { color: colors[k], line: { color: "#fff", width: 2 } },
        text: [names[k] + "<br>" + Math.round(100 * bo.outcomes[k] / total) + "%"], textposition: "inside", insidetextanchor: "middle",
        textfont: { color: k === "Sparse contact" ? INK : "#fff", size: 13 },
        hovertemplate: names[k] + ": " + bo.outcomes[k] + " pairs (%{x:.0f}%)<extra></extra>",
      })), { barmode: "stack", showlegend: false, margin: { l: 10, r: 10, t: 10, b: 30 },
             xaxis: { range: [0, 100], ticksuffix: "%" }, yaxis: { showticklabels: false } });

      const trace = (outcome, name, color) => {
        const ps = bo.pairs.filter(p => p[5] === outcome);
        return { type: "scatter", mode: "markers", name: name, x: ps.map(p => p[2] + (Math.random() - 0.5) * 1.5), y: ps.map(p => p[3] + (Math.random() - 0.5) * 1.5),
          customdata: ps.map(p => ["r/" + p[0] + " and r/" + p[1], p[2], p[3], p[4]]),
          marker: { color: color, size: 8, opacity: 0.7, line: { color: "#fff", width: 0.5 } },
          hovertemplate: "<b>%{customdata[0]}</b><br>burst: %{customdata[1]}% attacks<br>last 90 days: %{customdata[2]}% attacks (%{customdata[3]} links)<extra></extra>" };
      };
      draw("chart-burnout-pairs", [trace("Cooling", "cooling down", TEAL), trace("Persistent negativity", "still hostile", FIRE)], {
        shapes: [
          { type: "line", x0: 0, y0: 0, x1: 100, y1: 100, line: { color: MUTED, dash: "dot", width: 1 }, layer: "below" },
          { type: "line", x0: 0, y0: 0, x1: 100, y1: 50, line: { color: MUTED, dash: "dash", width: 1 }, layer: "below" },
        ],
        annotations: [
          { x: 88, y: 92, text: "same as the burst", showarrow: false, textangle: -36, font: { size: 12, color: MUTED } },
          { x: 88, y: 38, text: "half of the burst", showarrow: false, textangle: -20, font: { size: 12, color: MUTED } },
        ],
        xaxis: { title: "attacks during the burst (%)", range: [0, 102] }, yaxis: { title: "attacks in the last 90 days (%)", range: [0, 102] } });

      const sh3 = bo.shuffle;
      if (sh3) {
        draw("chart-burnout-shuffle", [
          { type: "scatter", mode: "markers", name: "attacks shuffled at random", y: ["shuffled", "shuffled"], x: [sh3.low, sh3.high],
            marker: { size: 1, color: BLUE }, hoverinfo: "skip", showlegend: false },
          { type: "scatter", mode: "markers", name: "attacks shuffled at random (average)", y: ["shuffled"], x: [sh3.mean],
            marker: { size: 13, color: BLUE, symbol: "square" },
            hovertemplate: "shuffled: " + sh3.mean + "% on average (middle 95%: " + sh3.low + "–" + sh3.high + "%)<extra></extra>" },
          { type: "scatter", mode: "markers", name: "real data", y: ["real data"], x: [sh3.observed],
            marker: { size: 14, color: FIRE }, hovertemplate: "real data: %{x}% cool down<extra></extra>" },
        ], { shapes: [{ type: "line", yref: "y", y0: "shuffled", y1: "shuffled", x0: sh3.low, x1: sh3.high, line: { color: BLUE, width: 4 }, layer: "below" }],
             showlegend: false, margin: { l: 90, r: 20, t: 10, b: 40 },
             xaxis: { title: "pairs that cool down (%)", range: [50, 75], ticksuffix: "%" } });
      }
    }

    // ---------- chapter 4 ----------
    const ra = d.rates;
    const med = vline(ra.median, INK, "typical community " + ra.median.toFixed(1) + "%");
    const post = vline(ra.random_post, MUTED, "random post " + ra.random_post.toFixed(1) + "%", "dot");
    post.note.y = 0.88;
    draw("chart-rates", [
      { type: "histogram", name: "other communities", x: ra.other, xbins: { start: 0, end: 100, size: 2.5 }, marker: { color: BLUE },
        hovertemplate: "%{x}%: %{y} communities<extra>other</extra>" },
      { type: "histogram", name: "hostile communities", x: ra.hostile, xbins: { start: 0, end: 100, size: 2.5 }, marker: { color: FIRE },
        hovertemplate: "%{x}%: %{y} communities<extra>hostile</extra>" },
    ], { barmode: "stack", bargap: 0.08, shapes: [med.shape, post.shape], annotations: [med.note, post.note],
         xaxis: { title: "share of a community's posts that are attacks (%)", range: [0, 80] },
         yaxis: { title: "number of communities (log scale)", type: "log", dtick: 1 } });

    const st = d.stability;
    const pick = flag => st.name.map((n, i) => i).filter(i => st.hostile[i] === flag);
    const group = (flag, name, color, size, opacity) => {
      const idx = pick(flag);
      return { type: "scatter", mode: "markers", name: name, x: idx.map(i => st.before[i]), y: idx.map(i => st.after[i]),
        text: idx.map(i => "r/" + st.name[i]), marker: { color: color, size: size, opacity: opacity },
        hovertemplate: "<b>%{text}</b><br>first half: %{x:.1f}%<br>second half: %{y:.1f}%<extra></extra>" };
    };
    draw("chart-stability", [group(false, "not hostile in the first half", BLUE, 6, 0.35), group(true, "hostile in the first half", FIRE, 8, 0.85)],
      { shapes: [{ type: "line", x0: 0, y0: 0, x1: 80, y1: 80, line: { color: MUTED, dash: "dash", width: 1 } }],
        xaxis: { title: "attack rate, Jan 2014 – Aug 2015 (%)", range: [0, 80] },
        yaxis: { title: "attack rate, Sep 2015 – Apr 2017 (%)", range: [0, 80] },
        annotations: [{ x: 70, y: 72, text: "same rate", showarrow: false, textangle: -38, font: { size: 12, color: MUTED } }] });

    window.highlightCommunity = function (name) {
      const spots = [];
      const si = st.name.indexOf(name);
      if (si >= 0) spots.push(["chart-stability", 2, st.before[si], st.after[si]]);
      if (d.network) {
        const node = d.network.nodes.find(n => n.name === name);
        if (node) spots.push(["chart-network", 3, node.x, node.y]);
      }
      ["chart-stability", "chart-network"].forEach(id => {
        const el = document.getElementById(id);
        const base = id === "chart-stability" ? 2 : 3;
        if (el && el.data && el.data.length > base) Plotly.deleteTraces(el, -1);
      });
      spots.forEach(([id, base, x, y]) => {
        Plotly.addTraces(id, { type: "scatter", mode: "markers+text", x: [x], y: [y], text: ["r/" + name], textposition: "top center",
          textfont: { size: 13, color: INK }, name: "your search", showlegend: false, hoverinfo: "skip",
          marker: { size: 22, color: "rgba(0,0,0,0)", line: { color: INK, width: 2.5 } } });
      });
      return spots.map(s => s[0]);
    };

    // where the attacks go: a Sankey from senders (left) to receivers (right)
    const fl = d.flows;
    const side = { hostile: 0, others: 1 };
    draw("chart-flows", [{
      type: "sankey", arrangement: "fixed",
      node: { label: ["hostile communities", "other communities", "hostile communities", "other communities"],
              color: [FIRE, BLUE, FIRE, BLUE], pad: 30, thickness: 22, line: { width: 0 },
              x: [0.01, 0.01, 0.99, 0.99], y: [0.25, 0.75, 0.25, 0.75],
              hovertemplate: "%{label}: %{value:,} attacks<extra></extra>" },
      link: { source: fl.map(r => side[r.from]), target: fl.map(r => side[r.to] + 2), value: fl.map(r => r.attacks),
              color: fl.map(r => (r.from === "hostile" ? "rgba(232,89,12,0.35)" : "rgba(59,111,216,0.35)")),
              customdata: fl.map(r => [(100 * r.share_of_all_attacks).toFixed(0), (100 * r.attack_rate).toFixed(1)]),
              hovertemplate: "from %{source.label} to %{target.label}<br>%{value:,} attacks (%{customdata[0]}% of all)<br>%{customdata[1]}% of the links on this flow are attacks<extra></extra>" },
    }], { margin: { l: 10, r: 10, t: 50, b: 10 },
          annotations: [
            { text: "who sends the attacks", x: 0, y: 1.12, xref: "paper", yref: "paper", showarrow: false, xanchor: "left", font: { size: 13, color: MUTED } },
            { text: "who receives them", x: 1, y: 1.12, xref: "paper", yref: "paper", showarrow: false, xanchor: "right", font: { size: 13, color: MUTED } },
          ] });

    const sh = d.shared;
    const hl = vline(sh.hostile, FIRE, "hostile communities: " + sh.hostile.toFixed(2));
    hl.note.xanchor = "right"; hl.note.xshift = -6;
    draw("chart-shared", [
      { type: "histogram", name: "random groups of the same size", x: sh.random, nbinsx: 15, marker: { color: BLUE },
        hovertemplate: "similarity %{x}: %{y} draws<extra></extra>" },
    ], { shapes: [hl.shape], annotations: [hl.note], showlegend: true,
         xaxis: { title: "average similarity between two communities (shared users)", range: [0.2, 0.46] },
         yaxis: { title: "number of random draws" } });

    const po = d.politics;
    const pcols = Object.keys(po).filter(k => k !== "month");
    const el = vline("2016-11", INK, "election");
    function drawPolitics(sub) {
      const pick = sub === "all" ? po[pcols[1]] : d.politics_by_sub[sub].share;
      const name = sub === "all" ? "links involving the 21 political subreddits" : "links involving r/" + sub;
      draw("chart-politics", [
        { type: "scatter", mode: "lines", name: "all other links", x: po.month, y: po[pcols[0]], line: { color: BLUE, width: 2, dash: "dot" },
          hovertemplate: "%{x}: %{y:.1f}%<extra>other links</extra>" },
        { type: "scatter", mode: "lines+markers", name: name, x: po.month, y: pick, connectgaps: false, line: { color: FIRE, width: 2.5 }, marker: { size: 6 },
          hovertemplate: "%{x}: %{y:.1f}%<extra>" + (sub === "all" ? "political subreddits" : "r/" + sub) + "</extra>" },
      ], { shapes: [el.shape], annotations: [el.note], yaxis: { title: "links that are attacks (%)", rangemode: "tozero" } });
    }
    const menu = document.getElementById("politics-select");
    if (menu && d.politics_by_sub) {
      Object.entries(d.politics_by_sub)
        .filter(([sub, v]) => v.share.filter(x => x !== null).length >= 9)
        .sort((a, b) => b[1].links - a[1].links)
        .forEach(([sub, v]) => menu.insertAdjacentHTML("beforeend", `<option value="${sub}">r/${sub} (${v.links.toLocaleString("en")} links)</option>`));
      menu.addEventListener("change", () => drawPolitics(menu.value));
    }
    drawPolitics("all");

    const pl = d.placebo;
    const lookup = {};
    pl.date.forEach((t, i) => (lookup[t] = pl.change[i]));
    draw("chart-placebo", [
      { type: "scatter", mode: "lines", name: "all other dates", x: pl.date, y: pl.change, line: { color: "#d8cdbf", width: 1.5 },
        hovertemplate: "%{x}: %{y:+.1f} points<extra></extra>" },
      { type: "scatter", mode: "markers", name: "dates with similar activity", x: pl.similar, y: pl.similar.map(t => lookup[t]),
        marker: { color: BLUE, size: 9 }, hovertemplate: "%{x}: %{y:+.1f} points<extra>similar activity</extra>" },
      { type: "scatter", mode: "markers", name: "same time of year", x: pl.season, y: pl.season.map(t => lookup[t]),
        marker: { color: TEAL, size: 10, symbol: "square" }, hovertemplate: "%{x}: %{y:+.1f} points<extra>same time of year</extra>" },
      { type: "scatter", mode: "markers", name: "2016 election", x: [pl.election], y: [pl.election_change],
        marker: { color: FIRE, size: 16, symbol: "star", line: { color: "#fff", width: 1 } }, hovertemplate: "election: %{y:+.1f} points<extra></extra>" },
    ], { shapes: [{ type: "line", xref: "paper", x0: 0, x1: 1, y0: 0, y1: 0, line: { color: MUTED, width: 1 } }],
         yaxis: { title: "change in the share of attacks (points)" } });
  });
