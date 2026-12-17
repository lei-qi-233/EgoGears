/* EgoGears — shared helpers, theme, contour background, trail spine */
(function () {
  const EG = window.EG;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  const NS = "http://www.w3.org/2000/svg";

  /* ---------- helpers shared with the other scripts ---------- */
  EG.$ = $; EG.$$ = $$;
  EG.svg = function (tag, attrs, parent, text) {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
    if (text != null) e.textContent = text;
    if (parent) parent.appendChild(e);
    return e;
  };
  EG.el = function (tag, cls, html, parent) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    if (parent) parent.appendChild(e);
    return e;
  };
  EG.fmt = (x, d) => Number(x).toFixed(d == null ? 1 : d);
  // In the single-file build the frames are inlined as data URIs in window.EG_FRAMES.
  EG.frame = name => (window.EG_FRAMES && window.EG_FRAMES[name]) || ("assets/img/frames/" + name + ".jpg");
  EG.famVar = f => "var(--fam-" + ({ "Gemini": "gemini", "GPT": "gpt", "Qwen3.5": "qwen35", "Qwen3-VL": "qwen3vl", "Qwen2.5-VL": "qwen25vl",
    "Gemma": "gemma", "InternVL3.5": "internvl", "GLM": "glm", "Kimi": "kimi" }[f] || "gemini") + ")";
  EG.modeLabel = m => ({ T: "Thinking", D: "Direct", API: "API", "API+": "API, temperature 1" }[m] || m);

  const tip = $("#tip");
  EG.tip = {
    show(html, ev) {
      tip.innerHTML = html; tip.classList.add("on");
      const pad = 14, w = tip.offsetWidth, h = tip.offsetHeight;
      let x = ev.clientX + pad, y = ev.clientY + pad;
      if (x + w > innerWidth - 8) x = ev.clientX - w - pad;
      if (y + h > innerHeight - 8) y = ev.clientY - h - pad;
      tip.style.left = Math.max(8, x) + "px"; tip.style.top = Math.max(8, y) + "px";
    },
    hide() { tip.classList.remove("on"); }
  };
  EG.bindTip = function (node, html) {
    node.addEventListener("pointermove", ev => EG.tip.show(typeof html === "function" ? html() : html, ev));
    node.addEventListener("pointerleave", EG.tip.hide);
  };

  /* ---------- theme ---------- */
  const root = document.documentElement;
  const sw = $("#themeSwitch");
  EG.theme = () => root.getAttribute("data-theme");
  EG.setTheme = function (t) {
    if (t === EG.theme()) return;
    root.setAttribute("data-theme", t);
    sw.setAttribute("aria-pressed", t === "night");
    document.dispatchEvent(new CustomEvent("eg:theme", { detail: t }));
  };
  sw.addEventListener("click", () => EG.setTheme(EG.theme() === "day" ? "night" : "day"));

  /* ---------- contour background ---------- */
  (function contours() {
    const g = $("#bgContours");
    const blob = (cx, cy, r, seed, sx) => {
      let d = "";
      for (let i = 0; i <= 90; i++) {
        const a = i / 90 * Math.PI * 2;
        const rr = r * (1 + .12 * Math.sin(3 * a + seed) + .07 * Math.sin(5 * a + seed * 2.1) + .045 * Math.cos(7 * a + seed * .7));
        d += (i ? "L" : "M") + (cx + rr * Math.cos(a) * sx).toFixed(1) + " " + (cy + rr * Math.sin(a)).toFixed(1);
      }
      return d + "Z";
    };
    [[1180, 300, 1.1, 1.35], [330, 760, 2.3, 1.5], [1500, 930, 4.0, 1.2], [120, 120, 5.2, 1.3]].forEach(([cx, cy, s, sx]) => {
      let k = 0;
      for (let r = 26; r < 520; r += 30) EG.svg("path", { d: blob(cx, cy, r, s + r / 95, sx), class: (k++ % 5 === 4) ? "idx" : null }, g);
    });
  })();

  /* ---------- trail spine ---------- */
  const trail = $("#trail"), marks = $("#trailMarks");
  const sections = trail ? [$("#trailhead")].concat($$("main > .wp")) : [];   // the leaderboard page has no trail
  let T = null;

  function buildTrail() {
    if (!trail) return;
    const gut = parseFloat(getComputedStyle(root).getPropertyValue("--gutter")) || 100;
    const docH = Math.max(document.body.scrollHeight, root.scrollHeight);
    const hero = sections[0];
    const y0 = hero.offsetTop + hero.offsetHeight - 26, y1 = docH - 70;
    const cx = gut / 2, A = gut * 0.15;
    const xAt = y => cx + A * Math.sin((y - y0) / 170) * Math.min(1, (y - y0) / 160);
    let d = "";
    for (let y = y0; y <= y1; y += 18) d += (y === y0 ? "M" : "L") + xAt(y).toFixed(1) + " " + y;
    trail.setAttribute("width", gut); trail.setAttribute("height", docH);
    trail.setAttribute("viewBox", "0 0 " + gut + " " + docH);
    trail.style.height = docH + "px";
    trail.innerHTML = "";
    const defs = EG.svg("defs", {}, trail);
    const clip = EG.svg("clipPath", { id: "walkClip" }, defs);
    const rect = EG.svg("rect", { x: 0, y: 0, width: gut, height: y0 }, clip);
    EG.svg("path", { d, class: "t-base" }, trail);
    EG.svg("path", { d, class: "t-walk", "clip-path": "url(#walkClip)" }, trail);
    const halo = EG.svg("circle", { r: 13, class: "t-halo" }, trail);
    const dot = EG.svg("circle", { r: 6.5, class: "t-dot" }, trail);

    marks.style.height = docH + "px";
    marks.innerHTML = "";
    const pts = sections.map((s, i) => {
      const y = i === 0 ? y0 : s.offsetTop + parseFloat(getComputedStyle(s).paddingTop) + 6;
      const li = EG.el("li", "", '<a href="#' + s.id + '" tabindex="-1">' + s.dataset.wp + "</a>", marks);
      li.style.left = xAt(y) + "px"; li.style.top = y + "px";
      return { y, li, id: s.id };
    });
    T = { y0, y1, xAt, rect, dot, halo, pts };
    onScroll();
  }

  const navLinks = $$(".nav a");
  function onScroll() {
    if (!T) return;
    const y = Math.min(T.y1, Math.max(T.y0, scrollY + innerHeight * 0.42));
    T.rect.setAttribute("height", y);
    const x = T.xAt(y);
    T.dot.setAttribute("cx", x); T.dot.setAttribute("cy", y);
    T.halo.setAttribute("cx", x); T.halo.setAttribute("cy", y);
    let here = 0;
    T.pts.forEach((p, i) => { if (p.y <= y + 2) here = i; });
    T.pts.forEach((p, i) => { p.li.classList.toggle("passed", i < here); p.li.classList.toggle("here", i === here); });
    const id = T.pts[here].id;
    navLinks.forEach(a => a.classList.toggle("on", a.getAttribute("href") === "#" + id));
  }
  let raf = 0;
  addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(() => { raf = 0; onScroll(); }); }, { passive: true });
  let rz = 0;
  const rebuild = () => { clearTimeout(rz); rz = setTimeout(buildTrail, 120); };
  addEventListener("resize", rebuild);
  addEventListener("load", buildTrail);
  if (window.ResizeObserver) new ResizeObserver(rebuild).observe($("main"));
  EG.rebuildTrail = rebuild;
  document.addEventListener("DOMContentLoaded", buildTrail);

  /* ---------- hero stat count-up ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    $$("[data-count]").forEach(n => {
      const target = EG.facts[n.dataset.count].v, num = parseFloat(target.replace(/,/g, ""));
      const dec = (target.split(".")[1] || "").length, t0 = performance.now(), dur = 1100;
      const tick = now => {
        const p = Math.min(1, (now - t0) / dur), v = num * (1 - Math.pow(1 - p, 3));
        n.textContent = p === 1 ? target : (dec ? v.toFixed(dec) : Math.round(v).toLocaleString("en-US"));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  });

  /* ---------- copy BibTeX ---------- */
  document.addEventListener("DOMContentLoaded", () => {
    const b = $("#copyBib");
    if (!b) return;
    b.addEventListener("click", () => {
      const txt = $("#bib").textContent;
      const done = () => { b.textContent = "Copied"; setTimeout(() => b.textContent = "Copy BibTeX", 1600); };
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, done);
      else { const r = document.createRange(); r.selectNodeContents($("#bib")); const s = getSelection(); s.removeAllRanges(); s.addRange(r); done(); }
    });
  });
})();
