/* EgoGears — leaderboard (Tables 2 and 3)
   Rank numbers go to the original temperature-0 configurations only, the set the paper marks its best
   scores in. Temperature-1 API supplements (mode "API+") sit at their score without a number. */
(function () {
  const EG = window.EG, $ = EG.$, $$ = EG.$$, fmt = EG.fmt;

  // [header label, full name], in the column order of the tables
  const SPLITS = {
    multi: { rows: EG.table3, color: "var(--multi)", cols: [
      ["Overall", "Overall"], ["Whole-<br>video", "Whole-video questions"], ["Multi-<br>caption", "Multi-caption multi-clip questions"],
      ["Anony-<br>mous", "Anonymous multi-clip questions"], ["Cross-<br>video", "Cross-video questions"], ["Cross-<br>recording", "Cross-recording questions"]] },
    single: { rows: EG.table2, color: "var(--single)", cols: [
      ["Overall", "Overall"], ["Objects", "Objects and attributes"], ["Spatial", "Ego-relative spatial relations"],
      ["Trajec-<br>tory", "Trajectory"], ["Single-<br>choice", "Single-choice questions"], ["Multi-<br>select", "Multi-select questions"]] }
  };
  const MODE = { T: "Thinking", D: "Direct", API: "API", "API+": "API&dagger;" };
  const st = { split: "multi", by: 0, mode: "all" };
  const supplement = r => r[2] === "API+";
  const score = (r, k) => r[4 + k];
  const key = r => r.slice(0, 3).join("|");
  const still = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)");

  function render() {
    const S = SPLITS[st.split], table = $("#lb");
    const ranked = S.rows.filter(r => !supplement(r));
    const rankOf = (r, k) => 1 + ranked.filter(q => score(q, k) > score(r, k)).length;   // ties share a rank
    const best = S.cols.map((c, k) => Math.max.apply(null, ranked.map(r => score(r, k))));
    const order = k => S.rows
      .filter(r => st.mode === "all" || (st.mode === "API" ? r[2].slice(0, 3) === "API" : r[2] === st.mode))
      .sort((a, b) => score(b, k) - score(a, k));
    const shown = order(st.by);

    // remember where every row was, so a re-rank can be seen as movement
    const before = new Map($$("tbody tr", table).map(tr => [tr.dataset.key, { top: tr.offsetTop, w: $(".lb-track i", tr).style.width }]));
    const focused = document.activeElement && document.activeElement.dataset ? document.activeElement.dataset.by : null;

    table.style.setProperty("--lb", S.color);
    table.innerHTML = "<thead><tr><th class='rk' scope='col'>Rank</th><th class='nm' scope='col'>Configuration</th><th class='md' scope='col'>Mode</th><th class='br' scope='col'>" +
      S.cols[st.by][1] + ", %</th>" +
      S.cols.map((c, k) => "<th class='n" + (k === st.by ? " on" : "") + "' scope='col'" + (k === st.by ? " aria-sort='descending'" : "") + "><button type='button' data-by='" + k + "' title='Rank by: " + c[1] + "'>" + c[0] + "</button></th>").join("") +
      "</tr></thead><tbody>" + shown.map(r => {
        const sup = supplement(r), rk = rankOf(r, st.by);
        return "<tr data-key='" + key(r) + "' class='" + (sup ? "sup" : rk <= 3 ? "top" : "") + "'>" +
          "<td class='rk'>" + (sup ? "<span title='Temperature-1 supplement, not ranked'>&dagger;</span>" : rk) + "</td>" +
          "<td class='nm'>" + EG.logo(r[0]) + r[0] + "-" + r[1] + "</td>" +
          "<td class='md'><span class='mode m-" + r[2].replace("+", "p") + "'>" + MODE[r[2]] + "</span></td>" +
          "<td class='br'><div class='lb-bar'><span class='lb-track'><i style='width:" + score(r, st.by) + "%'></i></span><b>" + fmt(score(r, st.by)) + "</b></div></td>" +
          S.cols.map((c, k) => "<td class='n" + (k === st.by ? " on" : "") + (!sup && score(r, k) === best[k] ? " best" : "") + "'>" + fmt(score(r, k)) + "</td>").join("") + "</tr>";
      }).join("") + "</tbody>";

    if (focused != null) { const b = $("button[data-by='" + focused + "']", table); if (b) b.focus({ preventScroll: true }); }
    $$("thead button", table).forEach(b => b.addEventListener("click", () => { st.by = +b.dataset.by; render(); }));

    if (before.size && !(still && still.matches) && document.body.animate) $$("tbody tr", table).forEach(tr => {
      const old = before.get(tr.dataset.key); if (!old) return;
      const opt = { duration: 480, easing: "cubic-bezier(.2,.8,.2,1)" }, bar = $(".lb-track i", tr), dy = old.top - tr.offsetTop;
      if (dy) tr.animate([{ transform: "translateY(" + dy + "px)" }, { transform: "none" }], opt);
      if (old.w !== bar.style.width) bar.animate([{ width: old.w }, { width: bar.style.width }], opt);
    });

    // every category ranked on its own, side by side
    const tiles = $("#lbTiles"); tiles.style.setProperty("--lb", S.color);
    tiles.innerHTML = S.cols.map((c, k) => k === 0 ? "" : "<section class='sheet tile'><h3>" + c[1] + " <small>%</small></h3><ol>" + order(k).map(r => {
      const sup = supplement(r), rk = rankOf(r, k);
      return "<li class='" + (sup ? "sup" : rk <= 3 ? "top" : "") + "' data-key='" + key(r) + "' style='--w:" + score(r, k) + "%'><span class='rk'>" + (sup ? "&dagger;" : rk) + "</span>" + EG.logo(r[0]) +
        "<span class='nm'>" + r[0] + "-" + r[1] + "</span><span class='mode m-" + r[2].replace("+", "p") + "'>" + MODE[r[2]] + "</span><b>" + fmt(score(r, k)) + "</b></li>";
    }).join("") + "</ol></section>").join("");
  }

  function segment(box, pick) {
    $$("button", box).forEach(b => b.addEventListener("click", () => {
      $$("button", box).forEach(q => { q.classList.toggle("on", q === b); q.setAttribute("aria-pressed", q === b); });
      pick(b); render();
    }));
  }

  document.addEventListener("DOMContentLoaded", () => {
    // leaderboard/#single opens the single-video board
    if (location.hash === "#single") {
      st.split = "single";
      $$("#lbSplit button").forEach(b => { const on = b.dataset.split === "single"; b.classList.toggle("on", on); b.setAttribute("aria-pressed", on); });
    }
    segment($("#lbSplit"), b => {
      st.split = b.dataset.split; st.by = 0;
      try { history.replaceState(null, "", st.split === "single" ? "#single" : location.pathname + location.search); } catch (e) { /* not allowed for some local files */ }
    });
    segment($("#lbMode"), b => { st.mode = b.dataset.mode; });
    render();
  });
})();
