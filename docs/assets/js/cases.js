/* EgoGears — WP 04: the eleven questions of Figs. 4–9, answerable on the page */
(function () {
  const EG = window.EG, $ = EG.$, $$ = EG.$$, el = EG.el;
  const C = EG.cases;
  let cur = 0;
  const state = C.map(() => ({ picked: new Set(), done: false }));

  const same = (a, b) => a.length === b.length && a.split("").every(k => b.includes(k));
  const sets = str => str.split("").join(", ");
  const badge = ok => '<i class="vd ' + (ok ? "ok" : "no") + '">' + (ok ? "&#10003;" : "&#10007;") + "</i>";

  function picker() {
    const box = $("#casePicker"); box.innerHTML = "";
    C.forEach((c, i) => {
      const b = el("button", "pick" + (i === cur ? " on" : "") + (state[i].done ? " done" : ""),
        '<img alt="" src="' + EG.frame(c.frames[0][0]) + '"><span class="mono">' + c.fig + '</span><i class="dot ' + (c.split === "Single" ? "s" : "m") + '"></i>', box);
      b.type = "button"; b.setAttribute("role", "tab"); b.setAttribute("aria-selected", i === cur);
      b.setAttribute("aria-label", c.fig + ", " + c.split + "-video: " + c.q);
      b.addEventListener("click", () => { cur = i; picker(); stage(); });
    });
  }

  function stage() {
    const c = C[cur], st = state[cur], box = $("#caseStage");
    box.className = "sheet case-stage" + (c.tall ? " tall" : "") + (st.done ? " done" : "");
    const frames = c.frames.map(([f, t]) => '<figure><img alt="Frame at ' + t + '" src="' + EG.frame(f) + '">' + (c.burned ? "" : "<figcaption>" + t + "</figcaption>") + "</figure>").join("");
    box.innerHTML =
      '<div class="case-frames n' + c.frames.length + '">' + frames + "</div>" +
      '<div class="case-body">' +
        '<p class="case-meta"><i class="dot ' + (c.split === "Single" ? "s" : "m") + '"></i>EgoGears-' + c.split + " <span>·</span> " + c.tag + " <span>·</span> " + c.fig + "</p>" +
        '<h3 class="case-q">' + c.q + ' <span class="sel">select ' + c.select + "</span></h3>" +
        '<div class="case-opts" role="group" aria-label="Options"></div>' +
        '<div class="case-actions"><button type="button" class="btn solid small" id="caseCheck">Check my answer</button><button type="button" class="btn small" id="caseShow">Just show me</button><button type="button" class="btn small ghost" id="caseNext">Next question</button></div>' +
        '<div class="case-result" id="caseResult" aria-live="polite"></div>' +
      "</div>";
    const opts = $(".case-opts", box);
    c.options.forEach(([k, t]) => {
      const b = el("button", "copt", "<i>" + k + "</i><span>" + t + "</span>", opts);
      b.type = "button"; b.dataset.k = k; b.setAttribute("aria-pressed", "false");
      b.addEventListener("click", () => {
        if (st.done) return;
        if (st.picked.has(k)) st.picked.delete(k);
        else { if (c.select === 1) st.picked.clear(); st.picked.add(k); }
        paint();
      });
    });
    $("#caseCheck").addEventListener("click", () => { if (st.picked.size) { st.done = true; reveal(true); } else hint("Pick " + c.select + " option" + (c.select > 1 ? "s" : "") + " first."); });
    $("#caseShow").addEventListener("click", () => { st.done = true; reveal(false); });
    $("#caseNext").addEventListener("click", () => { cur = (cur + 1) % C.length; picker(); stage(); $("#cases").scrollIntoView({ block: "start", behavior: "smooth" }); });
    paint();
    if (st.done) reveal(st.picked.size > 0);
  }

  function paint() {
    const c = C[cur], st = state[cur];
    $$(".copt").forEach(b => { const on = st.picked.has(b.dataset.k); b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    const n = st.picked.size, chk = $("#caseCheck");
    if (!st.done) chk.textContent = n === 0 ? "Check my answer" : "Check my answer (" + n + " of " + c.select + " selected)";
  }
  function hint(msg) { $("#caseResult").innerHTML = '<p class="case-hint">' + msg + "</p>"; }

  function reveal(scored) {
    const c = C[cur], st = state[cur], box = $("#caseStage"), gold = c.answer;
    box.classList.add("done");
    $$(".copt").forEach(b => {
      const k = b.dataset.k, isGold = gold.includes(k), on = st.picked.has(k);
      b.classList.toggle("gold", isGold); b.classList.toggle("miss", on && !isGold); b.disabled = true;
    });
    $("#caseCheck").hidden = true; $("#caseShow").hidden = true;
    let you = "";
    if (scored) {
      const mine = [...st.picked].sort().join(""), inter = mine.split("").filter(k => gold.includes(k)).length, uni = new Set((mine + gold).split("")).size;
      const exact = same(mine, gold);
      you = '<div class="you ' + (exact ? "ok" : "no") + '"><span class="mono">You</span><b>' + sets(mine) + "</b>" + badge(exact) +
        '<span class="score">exact-set ' + (exact ? "1" : "0") + " · Jaccard " + (inter / uni).toFixed(2) + "</span></div>";
    }
    const rows = c.models.map(([name, off, on]) =>
      "<tr><td>" + name + "</td><td>" + (off == null ? '<span class="na">&ndash;</span>' : sets(off) + badge(same(off, gold))) + "</td><td>" + sets(on) + badge(same(on, gold)) + "</td></tr>").join("");
    $("#caseResult").innerHTML =
      '<div class="gold-line"><span class="mono">Reference answer</span><b>' + sets(gold) + "</b></div>" + you +
      '<table class="case-models"><thead><tr><th>Model</th><th>Reasoning off</th><th>Reasoning on</th></tr></thead><tbody>' + rows + "</tbody></table>" +
      '<p class="case-note">' + c.note + "</p>";
    picker();
    EG.rebuildTrail();
  }

  document.addEventListener("DOMContentLoaded", () => { picker(); stage(); });
})();
