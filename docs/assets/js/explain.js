/* EgoGears — WP 03 (question design) and WP 06 (pipeline) */
(function () {
  const EG = window.EG, $ = EG.$, $$ = EG.$$, el = EG.el, svg = EG.svg;
  const f = EG.facts;

  /* ---------- anatomy: hover a part of the question or its legend ---------- */
  function anatomy() {
    const all = $$("#anatQ [data-part], #anatLegend [data-part]");
    const set = part => all.forEach(n => n.classList.toggle("on", n.dataset.part === part));
    all.forEach(n => {
      n.addEventListener("pointerenter", () => set(n.dataset.part));
      n.addEventListener("focus", () => set(n.dataset.part));
      n.addEventListener("pointerleave", () => set(null));
      n.addEventListener("blur", () => set(null));
    });
  }

  /* ---------- near-miss distractors (real option pairs from the figures) ---------- */
  const DIST = [
    { name: "Direction reversed", src: "Fig. 4(b)", ok: ["sculpture: ", ["L"], " in B, ", ["R"], " in D"], bad: ["sculpture: ", ["R"], " in B, ", ["L"], " in D"],
      why: "Spatial and directional reversals swap left and right, or reverse a turn." },
    { name: "Order changed", src: "Fig. 5(b)", ok: ["F: ", ["hose"], ", then ", ["container"]], bad: ["F: ", ["container"], ", then ", ["hose"]],
      why: "Temporal and phase mismatches reverse event order, or apply an outbound observation to the return leg." },
    { name: "Wrong observation", src: "Fig. 5(a)", ok: [["H"], ": right past striped posts"], bad: [["A"], ": right past striped posts"],
      why: "Attribution errors assign a real landmark or event to the wrong clip or recording." },
    { name: "State confused", src: "§3.1", ok: null, bad: null,
      why: "Entity-state confusion mixes up a parked object with a moving one, or alters the direction of motion. No option pair of this type is shown here." },
  ];
  function distractors() {
    const tabs = $("#distTabs"), stage = $("#distStage");
    const span = parts => parts.map(p => Array.isArray(p) ? "<mark>" + p[0] + "</mark>" : p).join("");
    function show(i) {
      const d = DIST[i];
      $$("button", tabs).forEach((b, k) => b.classList.toggle("on", k === i));
      stage.innerHTML = (d.ok
        ? '<div class="dist-pair"><div class="opt ok"><i>&#10003;</i><span>' + span(d.ok) + '</span></div><div class="swap" aria-hidden="true"></div><div class="opt bad"><i>&#10007;</i><span>' + span(d.bad) + "</span></div></div>"
        : '<div class="dist-none">No example pair in the figures</div>') +
        '<p class="dist-why">' + d.why + ' <span class="mono dim">' + d.src + "</span></p>";
    }
    DIST.forEach((d, i) => { const b = el("button", "", d.name, tabs); b.type = "button"; b.addEventListener("click", () => show(i)); });
    show(0);
  }

  /* ---------- exact-set scoring demo (the question of Fig. 4a) ---------- */
  function scoring() {
    const c = EG.cases[0], box = $("#scoreDemo"), picked = new Set(["B", "D", "F"]);
    box.innerHTML = '<p class="sd-q">' + c.q + ' <span class="mono dim">select ' + c.select + " · " + c.fig + '</span></p><div class="sd-opts"></div><div class="sd-out"></div>';
    const opts = $(".sd-opts", box), out = $(".sd-out", box);
    function render() {
      $$("button", opts).forEach(b => b.classList.toggle("on", picked.has(b.dataset.k)));
      const gold = new Set(c.answer.split("")), inter = [...picked].filter(k => gold.has(k)).length, uni = new Set([...picked, ...gold]).size;
      const exact = inter === gold.size && picked.size === gold.size, jac = uni ? inter / uni : 0;
      out.innerHTML = '<div class="' + (exact ? "good" : "bad") + '"><span class="mono">Exact-set</span><b>' + (exact ? "1" : "0") + '</b></div>' +
        '<div><span class="mono">Jaccard</span><b>' + jac.toFixed(2) + '</b></div>' +
        '<p>' + (exact ? "All correct options, nothing else." : picked.size === 0 ? "Nothing selected." : inter + " of " + gold.size + " correct options selected" + (picked.size > inter ? ", plus " + (picked.size - inter) + " wrong" : "") + ".") + "</p>";
    }
    c.options.forEach(([k, t]) => {
      const b = el("button", "", "<i>" + k + "</i>" + t, opts); b.type = "button"; b.dataset.k = k;
      b.addEventListener("click", () => { picked.has(k) ? picked.delete(k) : picked.add(k); render(); });
    });
    render();
  }

  /* ---------- where the evidence lives ---------- */
  function unitTiles() {
    const box = $("#unitTiles");
    const strip = (g, x, y, w, wins, label) => {
      svg("rect", { x, y, width: w, height: 22, class: "film" }, g);
      for (let i = 0; i < w / 14; i++) svg("rect", { x: x + 4 + i * 14, y: y + 3, width: 6, height: 3, class: "perf" }, g);
      wins.forEach(([a, b]) => svg("rect", { x: x + a, y: y - 3, width: b, height: 28, class: "win" }, g));
      if (label) svg("text", { x: x, y: y - 8, class: "ax" }, g, label);
    };
    const tiles = [
      { n: f.unit_within.v, share: f.within_share.v + "%", name: "Within one recording", units: "Whole-video · multi-caption multi-clip",
        text: "All clips come from one recording, whole or as several evidence windows.",
        draw: g => strip(g, 10, 36, 220, [[26, 44], [140, 44]], "RECORDING 1") },
      { n: f.unit_anon.v, share: null, name: "Anonymous clips", units: "Anonymous multi-clip",
        text: "Clips from independent recordings, shown under anonymized labels.",
        draw: g => { strip(g, 10, 22, 100, [[20, 44]], "CLIP_A"); strip(g, 130, 22, 100, [[36, 44]], "CLIP_B"); strip(g, 70, 64, 100, [[30, 44]], "CLIP_C"); } },
      { n: f.unit_explicit.v, share: null, name: "Explicit cross-recording", units: "Cross-video · cross-recording",
        text: "The question asks outright for a comparison between independent recordings.",
        draw: g => { strip(g, 10, 22, 220, [[40, 44]], "RECORDING 1"); strip(g, 10, 68, 220, [[150, 44]], "RECORDING 2"); svg("path", { d: "M72 47 C72 60,182 52,182 65", class: "link" }, g); } },
    ];
    box.innerHTML = "";
    tiles.forEach(t => {
      const d = el("div", "unit", null, box);
      const s = svg("svg", { viewBox: "0 0 240 100", class: "unit-svg", "aria-hidden": "true" }, d); t.draw(s);
      el("p", "unit-n", "<b>" + t.n + "</b> questions" + (t.share ? " <span>" + t.share + "</span>" : ""), d);
      el("h4", "", t.name, d); el("p", "mono dim", t.units, d); el("p", "unit-t", t.text, d);
    });
    el("p", "unit-sum", "The last two groups are the <b>" + f.q_cross.v + "</b> questions (" + f.cross_share.v + "%) that need correspondence across independent recordings.", box);
  }

  /* ---------- WP 06: two candidate paths; circle area is proportional to the count ---------- */
  const num = k => parseInt(f[k].v.replace(/,/g, ""), 10);
  function lanes() {
    const box = $("#lanes"); box.innerHTML = "";
    const data = [
      { name: "EgoGears-Single", cls: "s", steps: [
        [f.p_single_pool.v, "Candidates", "Captions and questions generated per 60-second clip, then a three-attempt text-only screen."],
        [f.p_single_cand.v, "On usable clips", f.p_single_bad.v + " questions on truncated or weak footage removed."],
        [f.p_single_ok.v, "Verified correct", "Every candidate checked against its clip, captions withheld."],
        [f.p_single_rev.v, "Sampled for review", "Quota sampling over nine categories, at most " + f.p_single_cap.v + " per recording."],
        [f.q_single.v, "Released", "Human review and adjudication."]] },
      { name: "EgoGears-Multi", cls: "m", steps: [
        ["≈" + f.p_multi_cand.v, "Candidates", "Generated from structured observations of whole recordings, excerpts and independent recordings observed jointly."],
        [f.p_multi_pkg.v, "Passed the gates", "Five automated stages for whole-recording questions, eight for multi-clip and cross-video ones."],
        [f.q_multi.v, "Released", "Human review with answers withheld, then adjudication."]] },
    ];
    const max = num("p_multi_cand");
    data.forEach(lane => {
      const row = el("div", "lane " + lane.cls, '<p class="lane-name"><i class="dot ' + lane.cls + '"></i>' + lane.name + "</p>", box);
      const steps = el("ol", "lane-steps", null, row);
      lane.steps.forEach(([n, title, cap]) => {
        const v = parseInt(String(n).replace(/[^\d]/g, ""), 10), d = Math.max(16, 150 * Math.sqrt(v / max));
        el("li", "", '<div class="pool"><i style="width:' + d.toFixed(1) + "px;height:" + d.toFixed(1) + 'px"></i></div><b>' + n + "</b><h4>" + title + "</h4><p>" + cap + "</p>", steps);
      });
    });
    el("p", "fine", "Circle area is proportional to the number of questions.", box);
  }
  function audit(id, parts) {
    const box = $(id); box.innerHTML = "";
    const bar = el("div", "stack-bar", null, box), leg = el("div", "stack-leg col", null, box);
    parts.forEach(([label, key, cls]) => {
      const seg = el("i", cls, "", bar); seg.style.flexGrow = num(key);
      el("span", "", '<i class="' + cls + '"></i>' + label + "<b>" + f[key].v + "</b>", leg);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    anatomy(); distractors(); scoring(); unitTiles(); lanes();
    audit("#auditBar", [["Confirmed", "p_multi_conf", "a-ok"], ["Passed repair", "p_multi_rep", "a-fix"], ["Answer changed", "p_multi_chg", "a-chg"], ["Removed", "p_multi_rm", "a-rm"]]);
    audit("#verifyBar", [["Correct", "p_single_ok", "a-ok"], ["Wrong", "p_single_wrong", "a-rm"], ["Insufficient", "p_single_insuf", "a-chg"]]);
  });
})();
