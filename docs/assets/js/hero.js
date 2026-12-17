/* EgoGears — hero: illustrative out-and-back route, walker, encounters, Fig. 3 read-out */
(function () {
  const EG = window.EG, $ = EG.$, $$ = EG.$$;
  const map = $("#heroMap"), route = $("#heroRoute"), walked = $("#heroWalked");
  const L = route.getTotalLength();
  const at = f => route.getPointAtLength(L * f);
  const place = (node, p) => node.setAttribute("transform", "translate(" + p.x.toFixed(1) + "," + p.y.toFixed(1) + ")");

  /* map furniture */
  place($("#heroStart"), at(0));
  place($("#heroTurn"), at(1));
  const JF = 0.5, junction = $("#heroJunction");
  place(junction, at(JF));
  const ticks = $("#heroTicks");
  for (let x = 120; x < 1440; x += 120) {
    EG.svg("line", { x1: x, y1: 60, x2: x, y2: 70 }, ticks);
  }
  for (let y = 180; y < 860; y += 120) EG.svg("line", { x1: 0, y1: y, x2: 10, y2: y }, ticks);

  /* responsive framing: on narrow screens the map is its own block, cropped to the route */
  function frame() {
    if (innerWidth <= 860) { map.setAttribute("viewBox", "560 70 860 760"); map.setAttribute("preserveAspectRatio", "xMidYMid meet"); }
    else { map.setAttribute("viewBox", "0 0 1440 860"); map.setAttribute("preserveAspectRatio", "xMaxYMid slice"); }
  }
  frame(); addEventListener("resize", frame);

  /* walker: out and back; the junction logs one encounter per direction and light */
  const dot = $("#heroDot");
  const PERIOD = { slow: 15000, fast: 9500, run: 5600 };      // ms for one out-and-back (illustrative)
  let speed = "slow", phase = 0, last = performance.now(), prevF = 0, prevDir = 1;
  walked.style.strokeDasharray = "0 " + L;
  const encNodes = {}; $$("[data-enc]", junction).forEach(n => encNodes[n.dataset.enc] = n);
  function hit(dir) {
    const key = (dir > 0 ? "out" : "back") + "-" + EG.theme();
    encNodes[key].classList.add("lit");
    junction.classList.remove("hit"); void junction.getBoundingClientRect(); junction.classList.add("hit");
  }
  function step(now) {
    const dt = Math.min(64, now - last); last = now;
    phase = (phase + dt / PERIOD[speed]) % 1;
    const dir = phase < 0.5 ? 1 : -1;
    const f = dir > 0 ? phase * 2 : 2 - phase * 2;
    const p = at(f); place(dot, p);
    walked.style.strokeDasharray = (L * f).toFixed(1) + " " + L;
    if (dir === prevDir && ((prevF < JF && f >= JF) || (prevF > JF && f <= JF))) hit(dir);
    prevF = f; prevDir = dir;
    requestAnimationFrame(step);
  }
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { place(dot, at(0.32)); walked.style.strokeDasharray = (L * .32) + " " + L; }
  else requestAnimationFrame(step);

  /* Fig. 3 read-out */
  const F = EG.fig3;
  function readout() {
    const light = EG.theme(), s = F.single[speed][light], m = F.multi[speed][light];
    $("#condS").style.width = (s / 60 * 100) + "%"; $("#condM").style.width = (m / 60 * 100) + "%";
    $("#condSv").textContent = EG.fmt(s) + "%"; $("#condMv").textContent = EG.fmt(m) + "%";
    $$("#conditions [data-light]").forEach(b => b.classList.toggle("on", b.dataset.light === light));
    $$("#conditions [data-speed]").forEach(b => b.classList.toggle("on", b.dataset.speed === speed));
  }
  $$("#conditions [data-light]").forEach(b => b.addEventListener("click", () => EG.setTheme(b.dataset.light)));
  $$("#conditions [data-speed]").forEach(b => b.addEventListener("click", () => { speed = b.dataset.speed; readout(); }));

  /* polaroids: real day frames (Fig. 4b) and real night frames from another route (Fig. 8b) */
  const POL = {
    day: { a: "c04b_2", b: "c04b_4", ca: "CLIP_B · 0:40", cb: "CLIP_D · 0:10 · opposite direction", src: "Frames from Fig. 4(b)" },
    night: { a: "c08b_1", b: "c08b_4", ca: "CLIP_A · 0:03", cb: "CLIP_D · 0:53 · shared landmarks", src: "Night frames from Fig. 8(b), a different question" }
  };
  function polaroids() {
    const p = POL[EG.theme()], i1 = $("#pol1"), i2 = $("#pol2");
    [i1, i2].forEach(i => i.style.opacity = 0);
    setTimeout(() => {
      i1.src = EG.frame(p.a); i2.src = EG.frame(p.b);
      $("#pol1c").textContent = p.ca; $("#pol2c").textContent = p.cb; $("#polSrc").textContent = p.src;
      i1.alt = "Egocentric frame, " + p.ca; i2.alt = "Egocentric frame, " + p.cb;
      [i1, i2].forEach(i => i.style.opacity = 1);
    }, 300);
  }
  document.addEventListener("eg:theme", () => { readout(); polaroids(); });
  $("#pol1").src = EG.frame(POL.day.a); $("#pol2").src = EG.frame(POL.day.b);
  readout();
})();
