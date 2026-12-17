/* EgoGears — charts: finding minis (WP 01), dataset visuals (WP 02), results (WP 05) */
(function () {
  const EG = window.EG, $ = EG.$, $$ = EG.$$, svg = EG.svg, el = EG.el, fmt = EG.fmt;
  const lin = (d0, d1, r0, r1) => v => r0 + (v - d0) / (d1 - d0) * (r1 - r0);
  const chart = (box, w, h, cls) => { box.innerHTML = ""; return svg("svg", { viewBox: "0 0 " + w + " " + h, class: "chart " + (cls || ""), role: "img" }, box); };
  const line = (s, x1, y1, x2, y2, cls) => svg("path", { d: "M" + x1 + " " + y1 + "L" + x2 + " " + y2, class: cls, pathLength: 1 }, s);
  const text = (s, x, y, str, cls, anchor) => svg("text", { x, y, class: cls, "text-anchor": anchor || "start" }, s, str);
  const fullName = r => r[0] + " " + r[1];
  const orig3 = EG.table3.filter(r => r[0] !== "GPT");           // the 31 original multi-video configurations

  /* =====================================================================
     WP 01 — finding minis
     ===================================================================== */
  function fv1() {
    const s = chart($("#fv1"), 300, 196), y = lin(0, 80, 172, 22), X1 = 70, X2 = 230;
    text(s, X1, 12, "SINGLE", "ax", "middle"); text(s, X2, 12, "MULTI", "ax", "middle");
    line(s, X1, 20, X1, 176, "rail"); line(s, X2, 20, X2, 176, "rail");
    EG.table9.forEach(r => line(s, X1, y(r[2]), X2, y(r[3]), "ln draw"));
    line(s, X1, y(EG.table9mean[0]), X2, y(EG.table9mean[1]), "mean draw");
    text(s, X1 - 10, y(EG.table9mean[0]) + 6, fmt(EG.table9mean[0]), "big", "end");
    text(s, X2 + 10, y(EG.table9mean[1]) + 6, fmt(EG.table9mean[1]), "big");
    text(s, X2 + 10, y(EG.table9mean[1]) + 22, "mean of 20", "ax");
  }
  function fv2() {
    const s = chart($("#fv2"), 300, 196), y = lin(30, 75, 172, 22), X1 = 58, X2 = 170;
    text(s, X1, 12, "SINGLE", "ax", "middle"); text(s, X2, 12, "MULTI", "ax", "middle");
    line(s, X1, 20, X1, 176, "rail"); line(s, X2, 20, X2, 176, "rail");
    const f = EG.facts;
    [["Gemma-4-31B", +f.pair_s_gemma.v, +f.pair_m_gemma.v, "Gemma"], ["Qwen3.5-27B", +f.pair_s_qwen.v, +f.pair_m_qwen.v, "Qwen3.5"]].forEach(([n, a, b, fam]) => {
      const p = line(s, X1, y(a), X2, y(b), "pair draw"); p.style.stroke = EG.famVar(fam);
      svg("circle", { cx: X2, cy: y(b), r: 4.5, style: "fill:" + EG.famVar(fam) }, s);
      text(s, X2 + 11, y(b) - 2, fmt(b), "big"); text(s, X2 + 11, y(b) + 13, n, "ax");
    });
    svg("circle", { cx: X1, cy: y(68.5), r: 5.5, class: "node" }, s);
    text(s, X1 - 11, y(68.5) - 4, f.pair_s_qwen.v, "mid", "end"); text(s, X1 - 11, y(68.5) + 11, f.pair_s_gemma.v, "mid", "end");
  }
  function scatter(box, w, h, pad, mini) {
    const s = chart(box, w, h), x = lin(0, 100, pad.l, w - pad.r), y = lin(0, 100, h - pad.b, pad.t);
    [0, 25, 50, 75, 100].forEach(v => {
      line(s, x(v), y(0), x(v), y(100), "grid"); line(s, x(0), y(v), x(100), y(v), "grid");
      if (!mini || v % 50 === 0) { text(s, x(v), y(0) + 15, v, "ax", "middle"); text(s, x(0) - 7, y(v) + 4, v, "ax", "end"); }
    });
    line(s, x(0), y(0), x(100), y(100), "diag");
    text(s, (x(0) + x(100)) / 2, h - (mini ? 2 : 6), mini ? "MULTI-CAPTION" : "MULTI-CAPTION MULTI-CLIP (%)", "ax", "middle");
    const ty = text(s, 0, 0, mini ? "CROSS-VIDEO" : "CROSS-VIDEO (%)", "ax", "middle");
    ty.setAttribute("transform", "translate(" + (mini ? 11 : 14) + "," + (y(0) + y(100)) / 2 + ") rotate(-90)");
    orig3.forEach(r => {
      const mc = r[6], cv = r[8], above = cv > mc;
      const c = svg("circle", { cx: x(mc), cy: y(cv), r: mini ? 4 : 6.5, class: "pt " + (above ? "above" : "below") }, s);
      if (!mini) {
        c.style.setProperty("--c", EG.famVar(r[0]));
        EG.bindTip(c, "<b>" + fullName(r) + "</b> <i>" + EG.modeLabel(r[2]) + "</i><br>multi-caption " + fmt(mc) + " · cross-video " + fmt(cv));
      }
    });
    if (!mini) { text(s, x(4), y(90), "cross-video easier", "ax tag"); text(s, x(97), y(6), "multi-caption easier", "ax tag", "end"); }
    return s;
  }
  function fv3() {
    const s = scatter($("#fv3"), 300, 196, { l: 44, r: 96, t: 10, b: 34 }, true);
    text(s, 218, 78, EG.facts.cv_gt_mc.v + " of " + EG.facts.cv_gt_mc_of.v, "big"); text(s, 218, 94, "above the", "ax"); text(s, 218, 107, "diagonal", "ax");
  }
  function fv4() {
    const s = chart($("#fv4"), 300, 196), r = EG.table10[0], x = lin(0, 100, 62, 262);
    text(s, 62, 11, "GEMINI-3.8-FLASH · MULTI-VIDEO", "ax");
    EG.t10cols.forEach((c, i) => {
      const yy = 24 + i * 21, v = r[4 + i], hot = c[0] === "Turn" || c[0] === "MST";
      text(s, 54, yy + 11, c[0], "ax", "end");
      svg("rect", { x: 62, y: yy, width: 200, height: 13, class: "track" }, s);
      svg("rect", { x: 62, y: yy, width: x(v) - 62, height: 13, class: "bar grow" + (hot ? " hot" : "") }, s);
      text(s, x(v) + 6, yy + 11, fmt(v), hot ? "mid hot" : "ax");
    });
  }
  function fv5() {
    const s = chart($("#fv5"), 300, 196), f = EG.facts, x = lin(0, 16, 20, 250);
    text(s, 20, 12, "MEDIAN GAIN FROM REASONING · POINTS", "ax");
    [["All single-video questions", f.reason_med.v, ""], ["Ego-relative spatial relations", f.reason_sp.v, "hot"], ["Trajectory", f.reason_tr.v, "cold"]].forEach(([n, v, cls], i) => {
      const yy = 34 + i * 54;
      text(s, 20, yy, n, "lab");
      svg("rect", { x: 20, y: yy + 8, width: x(+v) - 20, height: 20, class: "bar grow " + cls }, s);
      text(s, x(+v) + 8, yy + 24, "+" + v, "big");
    });
  }
  function fv6() {
    const s = chart($("#fv6"), 300, 196), x = lin(-16, 4, 30, 280), f = EG.facts;
    text(s, 30, 12, "NIGHT VS DAY · POINTS, 95% CI", "ax");
    [-15, -10, -5, 0].forEach(v => { line(s, x(v), 30, x(v), 160, v === 0 ? "zero" : "grid"); text(s, x(v), 176, v, "ax", "middle"); });
    [["Single-video", -8.0, -13.9, -1.3, f.night_single.v, "s"], ["Multi-video", -0.3, -3.3, 2.5, f.night_multi.v, "m"]].forEach(([n, v, lo, hi, lab, cls], i) => {
      const yy = 62 + i * 62;
      text(s, 30, yy - 14, n, "lab");
      svg("rect", { x: Math.min(x(v), x(0)), y: yy - 6, width: Math.abs(x(0) - x(v)), height: 16, class: "bar grow " + cls }, s);
      line(s, x(lo), yy + 2, x(hi), yy + 2, "ci"); line(s, x(lo), yy - 4, x(lo), yy + 8, "ci"); line(s, x(hi), yy - 4, x(hi), yy + 8, "ci");
      text(s, x(lo) - 6, yy + 7, lab, "big", "end");
    });
  }

  /* =====================================================================
     WP 02 — dataset visuals
     ===================================================================== */
  function coverage() {
    const box = $("#coverVis"), s = chart(box, 460, 392), cx = 205, cy = 200, R = 178;
    const max = EG.coverage[0][1], list = $("#coverList");
    list.innerHTML = "";
    const blob = (r, seed) => {
      let d = "";
      for (let i = 0; i <= 90; i++) {
        const a = i / 90 * Math.PI * 2, rr = r * (1 + .07 * Math.sin(3 * a + seed) + .05 * Math.sin(5 * a + seed * 1.7));
        d += (i ? "L" : "M") + (cx + rr * Math.cos(a) * 1.08).toFixed(1) + " " + (cy + rr * Math.sin(a) * .98).toFixed(1);
      }
      return d + "Z";
    };
    EG.coverage.forEach(([label, n], i) => {
      const r = R * Math.sqrt(n / max);
      const p = svg("path", { d: blob(r, 1.3 + i * .9), class: "ring r" + i, "data-i": i }, s);
      const ly = 62 + i * 34, dy = (ly - cy) / .98, lx = cx + 1.08 * Math.sqrt(Math.max(0, r * r - dy * dy)) - 4;
      line(s, lx, ly, 410, ly, "lead"); svg("circle", { cx: lx, cy: ly, r: 2.6, class: "leaddot" }, s); text(s, 418, ly + 6, n, "ringn");
      const li = el("li", "", "<b>" + n + "</b><span>" + label + "</span>", list);
      li.dataset.i = i;
      const on = () => { $$(".ring", s).forEach(q => q.classList.toggle("on", +q.dataset.i === i)); $$("li", list).forEach(q => q.classList.toggle("on", +q.dataset.i === i)); };
      const off = () => { $$(".ring", s).forEach(q => q.classList.remove("on")); $$("li", list).forEach(q => q.classList.remove("on")); };
      [p, li].forEach(nd => { nd.addEventListener("pointerenter", on); nd.addEventListener("pointerleave", off); });
    });
    svg("path", { d: "M" + (cx - 7) + " " + (cy + 5) + "L" + cx + " " + (cy - 8) + "L" + (cx + 7) + " " + (cy + 5) + "Z", class: "peak" }, s);
    el("p", "fine", "Ring area is proportional to the number of routes.", box);
  }
  function stack(box, parts) {
    box.innerHTML = "";
    const bar = el("div", "stack-bar", null, box), leg = el("div", "stack-leg", null, box);
    parts.forEach(([label, n, cls]) => {
      const seg = el("i", cls, "<b>" + n + "</b>", bar); seg.style.flexGrow = n;
      el("span", "", '<i class="' + cls + '"></i>' + label, leg);
    });
  }
  function datasetBits() {
    const f = EG.facts;
    stack($("#stackLight"), [["Day", +f.rec_day.v, "c-day"], ["Night", +f.rec_night.v, "c-night"]]);
    stack($("#stackSpeed"), [["Slow walk", +f.rec_slow.v, "c-1"], ["Fast walk", +f.rec_fast.v, "c-2"], ["Running", +f.rec_run.v, "c-3"]]);
    /* single-video core types */
    const st = $("#singleTypes"); st.innerHTML = "";
    const bar = el("div", "stack-bar tall", null, st), leg = el("div", "stack-leg col", null, st);
    [["Visually grounded QA", f.single_vg.v, "b-1"], ["Spatiotemporal reasoning", f.single_st.v, "b-2"], ["Trajectory QA", f.single_tr.v, "b-3"]].forEach(([n, v, cls]) => {
      const seg = el("i", cls, "", bar); seg.style.flexGrow = v;
      el("span", "", '<i class="' + cls + '"></i>' + n + "<b>" + v + "%</b>", leg);
    });
    clipsChart();
    /* multi-video question types */
    const mt = $("#multiTypes"); mt.innerHTML = "";
    const b2 = el("div", "stack-bar tall", null, mt), l2 = el("div", "stack-leg grid", null, mt);
    EG.fig2.multi_types.forEach(([n, v], i) => {
      const cls = i === 7 ? "c-rest" : "t" + i;
      const seg = el("i", cls, "", b2); seg.style.flexGrow = v;
      el("span", "", '<i class="' + cls + '"></i>' + n + "<b>" + v + "%</b>", l2);
    });
    /* benchmark comparison */
    const t = $("#cmpTable"), mark = v => v ? '<span class="yes" aria-label="yes">&#10003;</span>' : '<span class="no" aria-label="no">&ndash;</span>';
    t.innerHTML = "<thead><tr><th>Benchmark</th><th>Video source</th><th class='n'>#QA</th><th class='n'>Hours</th><th>Input</th><th class='c'>Route-structure QA</th><th class='c'>Repeat-path protocol</th><th class='c'>Multiple speeds</th><th class='c'>Day / night pairs</th></tr></thead><tbody>" +
      EG.table1.map((r, i) => "<tr" + (i === EG.table1.length - 1 ? " class='ours'" : "") + "><td>" + r[0] + "</td><td>" + r[1] + "</td><td class='n'>" + r[2] + "</td><td class='n'>" + r[3] + "</td><td>" + r[4] + "</td>" +
        r.slice(5).map(v => "<td class='c'>" + mark(v) + "</td>").join("") + "</tr>").join("") + "</tbody>";
  }

  function clipsChart() {
    const box = $("#multiClips"), W = Math.max(260, Math.min(460, box.clientWidth)), H = 158, s = chart(box, W, H);
    const d = EG.fig2.clips_per_q, y = lin(0, 800, 124, 20), bw = (W - 30) / d.length;
    box.style.maxWidth = "460px";
    text(s, 0, 11, "CLIPS PER QUESTION", "ax");
    d.forEach(([k, n], i) => {
      const cx = 20 + bw * i + bw / 2, w = Math.min(64, bw * .62);
      svg("rect", { x: cx - w / 2, y: y(n), width: w, height: 124 - y(n), class: "bar growy m" }, s);
      text(s, cx, y(n) - 6, n, "mid", "middle"); text(s, cx, 143, k, "ax", "middle");
    });
    line(s, 10, 124, W - 4, 124, "zero");
  }

  /* =====================================================================
     WP 05 — results
     ===================================================================== */
  /* 5.1 slope chart with four comparison modes (Table 9) */
  const MODES = [["All questions, exact-set", 0], ["Single-choice only", 1], ["Multi-select only", 2], ["Partial credit (Jaccard)", 3]];
  let slopeMode = 0, slopeHot = -1;
  function slope() {
    const box = $("#slopeChart"), W = Math.max(320, box.clientWidth), H = W > 560 ? 560 : 440, s = chart(box, W, H);
    const X1 = Math.min(170, W * .3), X2 = W - Math.min(150, W * .24), y = lin(0, 80, H - 40, 34), k = 2 + slopeMode * 3;
    [0, 20, 40, 60, 80].forEach(v => { line(s, X1 - 8, y(v), X2 + 8, y(v), "grid"); text(s, X1 - 14, y(v) + 4, v, "ax", "end"); });
    text(s, X1, 16, "SINGLE-VIDEO", "ax strong", "middle"); text(s, X2, 16, "MULTI-VIDEO", "ax strong", "middle");
    line(s, X1, 26, X1, H - 32, "rail"); line(s, X2, 26, X2, H - 32, "rail");
    EG.table9.forEach((r, i) => {
      const g = svg("g", { class: "sl" + (i === slopeHot ? " hot" : ""), "data-i": i }, s);
      svg("path", { d: "M" + X1 + " " + y(r[k]) + "L" + X2 + " " + y(r[k + 1]), class: "ln " + (r[1] === "T" ? "think" : "direct") }, g);
      svg("circle", { cx: X1, cy: y(r[k]), r: 3.5, class: "end " + (r[1] === "T" ? "think" : "direct") }, g);
      svg("circle", { cx: X2, cy: y(r[k + 1]), r: 3.5, class: "end " + (r[1] === "T" ? "think" : "direct") }, g);
      const hitp = svg("path", { d: "M" + X1 + " " + y(r[k]) + "L" + X2 + " " + y(r[k + 1]), class: "hit" }, g);
      hitp.addEventListener("pointerenter", () => hot(i)); hitp.addEventListener("pointerleave", () => hot(-1));
      EG.bindTip(hitp, "<b>" + r[0] + "</b> <i>" + EG.modeLabel(r[1]) + "</i><br>" + fmt(r[k]) + " → " + fmt(r[k + 1]) + " (−" + fmt(r[k + 2]) + ")");
    });
    const m = EG.table9mean;
    svg("path", { d: "M" + X1 + " " + y(m[k - 2]) + "L" + X2 + " " + y(m[k - 1]), class: "mean" }, s);
    text(s, X1 - 44, y(m[k - 2]) + 8, fmt(m[k - 2]), "big mean-t", "end");
    text(s, X2 + 14, y(m[k - 1]) + 7, fmt(m[k - 1]), "big mean-t");
    text(s, X2 + 14, y(m[k - 1]) + 23, "mean", "ax");
    const lg = svg("g", { transform: "translate(" + (X1 + 14) + "," + (H - 12) + ")" }, s);
    svg("path", { d: "M0 -4H26", class: "ln think" }, lg); text(lg, 32, 0, "THINKING", "ax");
    svg("path", { d: "M112 -4H138", class: "ln direct" }, lg); text(lg, 144, 0, "DIRECT", "ax");
  }
  function hot(i) {
    slopeHot = i;
    $$("#slopeChart .sl").forEach(g => g.classList.toggle("hot", +g.dataset.i === i));
    $("#slopeChart").classList.toggle("has-hot", i >= 0);
    $$("#slopeList li").forEach(li => li.classList.toggle("hot", +li.dataset.i === i));
  }
  function slopeSide() {
    const k = 2 + slopeMode * 3, m = EG.table9mean, mn = EG.table9min[slopeMode];
    $("#slopeRead").innerHTML =
      '<div><span class="mono dim">Mean single</span><b class="s">' + fmt(m[k - 2]) + '</b></div>' +
      '<div><span class="mono dim">Mean multi</span><b class="m">' + fmt(m[k - 1]) + '</b></div>' +
      '<div><span class="mono dim">Mean gap</span><b>' + fmt(m[k]) + '</b></div>' +
      '<div><span class="mono dim">Smallest gap</span><b>' + fmt(mn) + '</b></div>';
    const list = $("#slopeList"); list.innerHTML = "";
    const maxD = Math.max.apply(null, EG.table9.map(r => r[k + 2]));
    EG.table9.map((r, i) => [r, i]).sort((a, b) => b[0][k + 2] - a[0][k + 2]).forEach(([r, i]) => {
      const li = el("li", "", '<span class="nm">' + r[0] + ' <i>' + r[1] + '</i></span><span class="gap"><i style="width:' + (r[k + 2] / maxD * 100) + '%"></i></span><b>−' + fmt(r[k + 2]) + "</b>", list);
      li.dataset.i = i;
      li.addEventListener("pointerenter", () => hot(i)); li.addEventListener("pointerleave", () => hot(-1));
    });
  }
  function slopeInit() {
    const tabs = $("#slopeModes");
    MODES.forEach(([label, i]) => {
      const b = el("button", i === 0 ? "on" : "", label, tabs); b.type = "button";
      b.addEventListener("click", () => { slopeMode = i; $$("button", tabs).forEach(q => q.classList.toggle("on", q === b)); slope(); slopeSide(); });
    });
    slope(); slopeSide();
  }

  /* 5.2 leaderboards (Tables 2 and 3) */
  const NOTES = {
    single: "Obj. = objects and attributes · Sp. = ego-relative spatial relations · Tr. = trajectory · SC = single-choice · MS = multi-select",
    multi: "W = whole-video · MC = multi-caption multi-clip · AN = anonymous multi-clip · CV = cross-video · CR = cross-recording"
  };
  let bSplit = "single", bSort = -1, bDir = -1;
  function board() {
    const rows = bSplit === "single" ? EG.table2 : EG.table3, cols = bSplit === "single" ? EG.t2cols : EG.t3cols;
    let order = rows.map((r, i) => i);
    if (bSort >= 0) order.sort((a, b) => (rows[a][4 + bSort] - rows[b][4 + bSort]) * bDir);
    const t = $("#board");
    t.innerHTML = "<thead><tr><th class='rk'>#</th><th data-k='-1' class='srt" + (bSort < 0 ? " on" : "") + "'>Configuration</th><th>Mode</th>" +
      cols.map((c, i) => "<th class='n srt" + (bSort === i ? " on " + (bDir < 0 ? "desc" : "asc") : "") + "' data-k='" + i + "'>" + c + "</th>").join("") + "</tr></thead><tbody>" +
      order.map((ri, n) => {
        const r = rows[ri], mode = r[2];
        return "<tr><td class='rk'>" + (bSort >= 0 ? n + 1 : "") + "</td><td class='nm'><i class='fam' style='background:" + EG.famVar(r[0]) + "'></i><span>" + r[0] + "</span> " + r[1] + "</td>" +
          "<td><span class='mode m-" + mode.replace("+", "p") + "'>" + (mode === "API+" ? "API&dagger;" : mode) + "</span></td>" +
          r.slice(4).map((v, i) => "<td class='n" + (i === 0 ? " all" : "") + "'><span class='cellbar' style='--w:" + v + "%'></span><b>" + fmt(v) + "</b></td>").join("") + "</tr>";
      }).join("") + "</tbody>";
    $$("th.srt", t).forEach(th => th.addEventListener("click", () => {
      const k = +th.dataset.k;
      if (k < 0) { bSort = -1; } else if (bSort === k) { bDir = -bDir; } else { bSort = k; bDir = -1; }
      board();
    }));
    $("#boardNotes").innerHTML = "<p>" + NOTES[bSplit] + "</p><p>T = Thinking (reasoning on) · D = Direct (reasoning off) · &dagger; temperature-1 API supplement; the original leaderboard uses temperature 0. Supplements are not part of the 20-configuration comparison above.</p>" +
      "<p>Candidate questions were generated and partly verified with Gemini models; see the limitations at the end of the page.</p>" +
      (bSplit === "multi" ? "<p>Gemini also took part in adjudicating 322 multi-video questions. On the 445 multi-video questions whose reference answers human reviewers confirmed, the ranking of the 31 original configurations is nearly unchanged (Spearman &rho; = 0.99). <span class='mono'>App. C.6, Table 11</span></p>" : "");
  }
  function boardInit() {
    $$("#boardTabs button").forEach(b => b.addEventListener("click", () => {
      bSplit = b.dataset.split; bSort = -1; bDir = -1;
      $$("#boardTabs button").forEach(q => q.classList.toggle("on", q === b)); board();
    }));
    board();
  }

  /* 5.3 capability heatmap (Table 10) */
  function heat() {
    const box = $("#heat"), cols = EG.t10cols, rnd = EG.table10random;
    let h = "<table class='heat-t'><thead><tr><th></th><th></th>" + cols.map((c, i) => "<th class='n" + (c[0] === "Turn" || c[0] === "MST" ? " hotcol" : "") + "' data-c='" + i + "'>" + c[0] + "<small>" + c[1] + "</small></th>").join("") + "</tr></thead><tbody>";
    h += "<tr class='rnd'><td class='nm'>Uniform random</td><td></td>" + rnd.map(v => "<td class='n'><b>" + fmt(v) + "</b></td>").join("") + "</tr>";
    EG.table10.forEach(r => {
      const vals = r.slice(4), lo7 = Math.min.apply(null, vals.slice(0, 7));
      h += "<tr><td class='nm'><i class='fam' style='background:" + EG.famVar(r[0]) + "'></i><span>" + r[0] + "</span> " + r[1] + "</td><td><span class='mode m-" + r[2] + "'>" + r[2] + "</span></td>" +
        vals.map((v, i) => "<td class='n hc" + (i < 7 && v === lo7 ? " low" : "") + (v <= rnd[i] ? " under" : "") + (v >= 55 ? " hi" : "") + "' style='--v:" + v + "'><b>" + fmt(v) + "</b></td>").join("") + "</tr>";
    });
    box.innerHTML = h + "</tbody></table>";
    $$("th[data-c]", box).forEach(th => EG.bindTip(th, "<b>" + cols[+th.dataset.c][2] + "</b><br>" + cols[+th.dataset.c][1] + " questions"));
    const nTurn = EG.table10.filter(r => { const v = r.slice(4, 11); return v[2] === Math.min.apply(null, v); }).length;
    el("p", "heat-key", "<span class='k-low'></span>lowest of the seven groups for that configuration (computed from Table 10; Turn is the lowest for " + nTurn + " of " + EG.table10.length + ")<span class='k-under'></span>at or below uniform random", box);
  }

  /* 5.4 speed × light (Fig. 3) */
  function cond() {
    const box = $("#condChart"), W = Math.max(300, box.clientWidth), stacked = W < 620, F = EG.fig3;
    const pw = stacked ? W : W / 2, ph = 214, H = stacked ? ph * 2 : ph, s = chart(box, W, H);
    const speeds = [["slow", "Slow walk"], ["fast", "Fast walk"], ["run", "Running"]];
    [["single", "SINGLE-VIDEO · " + F.n_single + " CONFIGURATIONS", "s"], ["multi", "MULTI-VIDEO · " + F.n_multi + " CONFIGURATIONS", "m"]].forEach(([key, title, cls], pi) => {
      const ox = stacked ? 0 : pi * pw, oy = stacked ? pi * ph : 0;
      const x0 = ox + 34, x1 = ox + pw - 12, y = lin(0, 60, oy + ph - 30, oy + 32), bw = (x1 - x0) / 3;
      text(s, x0, oy + 14, title, "ax strong");
      [0, 20, 40, 60].forEach(v => { line(s, x0, y(v), x1, y(v), v ? "grid" : "zero"); text(s, x0 - 6, y(v) + 4, v, "ax", "end"); });
      speeds.forEach(([k, lab], i) => {
        const cx = x0 + bw * i + bw / 2, w = Math.min(38, bw * .4), tight = w < 34;
        [["day", -w - 2], ["night", 2]].forEach(([light, dx]) => {
          const v = F[key][k][light];
          svg("rect", { x: cx + dx, y: y(v), width: w, height: y(0) - y(v), class: "bar growy " + cls + " " + light }, s);
          text(s, cx + dx + w / 2, y(v) - 5, fmt(v), "val" + (tight ? " sm" : ""), "middle");
        });
        text(s, cx, oy + ph - 12, lab.toUpperCase(), "ax", "middle");
      });
    });
    el("p", "legend", '<span><i class="sw"></i>Day</span><span><i class="sw night"></i>Night</span><span class="dim">Mean exact-set accuracy (%)</span>', box);
  }

  /* 5.5 reasoning gain per matched pair (computed from Table 2) */
  function reason() {
    const box = $("#reasonChart"), W = Math.max(280, box.clientWidth), P = EG.reasonPairs, narrow = W < 500;
    const rowH = narrow ? 44 : 31, top = 46, H = top + P.length * rowH + 30;
    const s = chart(box, W, H), nameW = narrow ? 0 : Math.min(150, W * .31), colW = (W - nameW - 6) / 2;
    const defs = svg("defs", {}, s);
    [["up", "good"], ["down", "bad"]].forEach(([id, c]) => {
      const mk = svg("marker", { id: "ah-" + id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerUnits: "userSpaceOnUse", markerWidth: 9, markerHeight: 9, orient: "auto" }, defs);
      svg("path", { d: "M0 1L10 5L0 9z", class: "ah " + c }, mk);
    });
    const rowY = i => top + i * rowH + (narrow ? 28 : 12);
    [["sp", "SPATIAL", EG.facts.reason_sp.v], ["tr", "TRAJECTORY", EG.facts.reason_tr.v]].forEach(([key, title, med], ci) => {
      const x0 = nameW + ci * colW + 10, x1 = x0 + colW - 58, x = lin(10, 80, x0, x1);
      text(s, x0, 14, title, "ax strong");
      [20, 50, 80].forEach(v => { line(s, x(v), 26, x(v), top + P.length * rowH - 6, "grid"); text(s, x(v), 38, v, "ax", "middle"); });
      P.forEach((p, i) => {
        const yy = rowY(i), a = p[key][0], b = p[key][1], up = b >= a;
        svg("circle", { cx: x(a), cy: yy, r: 3.4, class: "from" }, s);
        svg("path", { d: "M" + x(a) + " " + yy + "L" + x(b) + " " + yy, class: "arrow " + (up ? "good" : "bad"), "marker-end": "url(#ah-" + (up ? "up" : "down") + ")" }, s);
        text(s, x1 + 12, yy + 4, (up ? "+" : "−") + fmt(Math.abs(b - a)), "val " + (up ? "good" : "bad"));
      });
      text(s, x0, H - 6, "MEDIAN +" + med, "ax strong");
    });
    P.forEach((p, i) => text(s, narrow ? 10 : 0, narrow ? rowY(i) - 13 : rowY(i) + 4, p.name, "lab" + (narrow ? " boxed" : "")));
  }

  /* 5.6 one recording or several (Table 3) */
  function units() {
    const box = $("#unitChart"), W = Math.max(300, Math.min(520, box.clientWidth));
    scatter(box, W, W * .92, { l: 52, r: 16, t: 14, b: 46 }, false);
  }

  /* ---------- boot ---------- */
  const minis = [fv1, fv2, fv3, fv4, fv5, fv6];
  const responsive = [slope, cond, reason, units, clipsChart];
  document.addEventListener("DOMContentLoaded", () => {
    minis.forEach(f => f()); coverage(); datasetBits();
    slopeInit(); boardInit(); heat(); cond(); reason(); units();
    let w = innerWidth, t = 0;
    addEventListener("resize", () => {
      if (innerWidth === w) return; w = innerWidth;
      clearTimeout(t); t = setTimeout(() => responsive.forEach(f => f()), 150);
    });
  });
})();
