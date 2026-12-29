(() => {
  "use strict";
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const RTL = document.documentElement.dir === "rtl";
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  document.documentElement.classList.remove("no-js");

  /* ---------- NAV: solid on scroll, light over light sections ---------- */
  const nav = $("#nav"), mnav = $("#mnav"), burger = $("#burger"), hero = $("#accueil");
  const darkZones = $$(".hero, .band, footer");
  const navState = () => {
    const y = scrollY;
    const probe = 36;
    const overDark = darkZones.some(z => { const r = z.getBoundingClientRect(); return r.top <= probe && r.bottom > probe; });
    nav.classList.toggle("solid", (y > 20 && overDark) || mnav.classList.contains("show"));
    nav.classList.toggle("light", !overDark && !mnav.classList.contains("show"));
  };
  addEventListener("scroll", navState, { passive: true });
  addEventListener("resize", navState);
  navState();

  const setMenu = open => {
    mnav.classList.toggle("show", open);
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? burger.dataset.close : burger.dataset.open);
    burger.querySelector("use").setAttribute("href", open ? "#i-x" : "#i-menu");
    document.body.style.overflow = open ? "hidden" : "";
    navState();
  };
  burger.addEventListener("click", () => setMenu(!mnav.classList.contains("show")));
  mnav.addEventListener("click", e => { if (e.target.closest("a")) setMenu(false); });
  addEventListener("keydown", e => { if (e.key === "Escape" && mnav.classList.contains("show")) { setMenu(false); burger.focus(); } });
  addEventListener("resize", () => { if (innerWidth > 1100 && mnav.classList.contains("show")) setMenu(false); });

  /* keep the current section when switching language */
  $$(".lang a").forEach(a => a.addEventListener("click", () => { if (location.hash) a.href = a.getAttribute("href").split("#")[0] + location.hash; }));

  /* active nav link */
  const spy = $$(".menu a[data-spy]");
  const sections = spy.map(a => document.getElementById(a.dataset.spy)).filter(Boolean);
  const onSpy = () => {
    let cur = sections[0] && sections[0].id, best = -Infinity;
    sections.forEach(s => { const t = s.getBoundingClientRect().top; if (t < innerHeight * 0.4 && t > best) { best = t; cur = s.id; } });
    spy.forEach(a => { const on = a.dataset.spy === cur; a.classList.toggle("on", on); on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"); });
  };
  addEventListener("scroll", onSpy, { passive: true }); onSpy();

  /* ---------- reveal on scroll ---------- */
  const rv = $$(".rv");
  if (RM || !("IntersectionObserver" in window)) rv.forEach(e => e.classList.add("in"));
  else {
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { rootMargin: "0px 0px -8% 0px" });
    rv.forEach(e => io.observe(e));
  }

  /* ---------- HERO : étapes + anneau de traits (composition Dash0) ---------- */
  const tabs = $$(".stg"), scenes = $$(".scene"), pause = $("#pause"), ring = $("#ring"), h1 = $("#hero-title");
  const NS = "http://www.w3.org/2000/svg";
  let G = null, ticks = [], P = 0, cur = 0, t0 = performance.now(), paused = RM, raf = 0, heroVisible = true, last = 0;

  const geometry = () => {
    const W = hero.clientWidth, H = hero.clientHeight, hr = hero.getBoundingClientRect();
    const toL = x => (RTL ? W - x : x); /* calcul en coordonnées LTR, miroir au dessin */
    const ic = tabs.map(t => { const b = t.querySelector(".ico").getBoundingClientRect(); return { x: toL(b.left + b.width / 2 - hr.left), y: b.top + b.height / 2 - hr.top }; });
    const top0 = (h1.parentElement.querySelector(".eyebrow") || h1).getBoundingClientRect().top - hr.top;
    const by = ic[0].y, ty = Math.max(92, top0 - 100), r = (by - ty) / 2, m = 32;
    if (innerWidth >= 900 && W - 2 * m - 2 * r > 240) {
      const cy = ty + r, cxl = m + r, cxr = W - m - r, sx = cxl + (cxr - cxl) * 0.38;
      const L1 = sx - cxl, A = Math.PI * r, L3 = cxr - cxl, L5 = cxr - sx;
      const pt = s => {
        if (s < L1) return [sx - s, ty, 0, -1]; s -= L1;
        if (s < A) { const a = -Math.PI / 2 - s / r; return [cxl + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]; } s -= A;
        if (s < L3) return [cxl + s, by, 0, 1]; s -= L3;
        if (s < A) { const a = Math.PI / 2 - s / r; return [cxr + r * Math.cos(a), cy + r * Math.sin(a), Math.cos(a), Math.sin(a)]; } s -= A;
        return [cxr - s, ty, 0, -1];
      };
      return { W, H, pt, total: L1 + A + L3 + A + L5, marks: ic.map(i => L1 + A + (i.x - cxl)), end: L1 + A + L3 };
    }
    const x0 = 12, x1 = W - 12; /* petit écran : seulement la ligne des étapes */
    return { W, H, pt: s => [x0 + s, by, 0, 1], total: x1 - x0, marks: ic.map(i => i.x - x0), end: x1 - x0 };
  };

  const buildRing = () => {
    G = geometry();
    ring.setAttribute("viewBox", `0 0 ${G.W} ${G.H}`);
    ring.textContent = "";
    let sd = 31; const rnd = () => (sd = (sd * 16807) % 2147483647) / 2147483647;
    const frag = document.createDocumentFragment(); ticks = [];
    let n = 0;
    for (let s = 0; s < G.total; s += 3.4, n++) {
      const dense = rnd() < 0.62, sparse = n % 5 === 0, c = rnd();
      const col = c < 0.8 ? "#8AC6B4" : c < 0.97 ? "#EDD2F1" : "#F4733F";
      const w = [1, 1.5, 1.5, 2, 2, 2.6, 3.2][Math.floor(rnd() * 7)];
      if (!dense && !sparse) continue;
      let [x, y, nx, ny] = G.pt(s);
      if (RTL) { x = G.W - x; nx = -nx; }
      const l = document.createElementNS(NS, "line");
      l.setAttribute("x1", (x - nx * 7.5).toFixed(1)); l.setAttribute("y1", (y - ny * 7.5).toFixed(1));
      l.setAttribute("x2", (x + nx * 7.5).toFixed(1)); l.setAttribute("y2", (y + ny * 7.5).toFixed(1));
      l.setAttribute("stroke-width", w); l.setAttribute("stroke-opacity", "0");
      if (!nx) l.setAttribute("shape-rendering", "crispEdges");
      frag.appendChild(l);
      ticks.push({ s, l, dense, sparse, col, w, st: "" });
    }
    ring.appendChild(frag);
    P = target(performance.now()); paint();
  };

  const paint = () => {
    for (const t of ticks) {
      const st = t.s < P ? (t.dense ? "d" : "n") : (t.sparse ? "s" : "n");
      if (st === t.st) continue;
      t.st = st;
      if (st === "d") { t.l.setAttribute("stroke", t.col); t.l.setAttribute("stroke-width", t.w); t.l.setAttribute("stroke-opacity", ".85"); }
      else if (st === "s") { t.l.setAttribute("stroke", "#EDD2F1"); t.l.setAttribute("stroke-width", "1"); t.l.setAttribute("stroke-opacity", ".16"); }
      else t.l.setAttribute("stroke-opacity", "0");
    }
  };

  const target = now => {
    if (!G) return 0;
    const base = G.marks[cur], next = cur < G.marks.length - 1 ? G.marks[cur + 1] : G.end;
    return paused ? base : base + Math.min(1, (now - t0) / 6000) * 0.85 * (next - base);
  };

  const fitShots = () => {
    $$(".mini").forEach(m => { const f = m.querySelector(".fit"), v = m.parentElement; if (f && v.clientWidth) m.style.setProperty("--k", ((v.clientWidth - 24) / f.offsetWidth).toFixed(4)); });
    const vis = scenes.find(s => !s.hidden), shot = vis && vis.querySelector(".shot");
    if (!shot || !shot.clientWidth) return;
    $$(".shot").forEach(s => { const f = s.querySelector(".fit"); if (f) s.style.setProperty("--k", (shot.clientWidth / f.offsetWidth).toFixed(4)); });
  };

  const show = i => {
    cur = i; t0 = performance.now();
    tabs.forEach((t, j) => { t.setAttribute("aria-selected", String(j === i)); t.tabIndex = j === i ? 0 : -1; });
    scenes.forEach((s, j) => { s.classList.toggle("on", j === i); s.hidden = j !== i; });
    fitShots();
    if (RM) { P = target(t0); paint(); }
    kick();
  };

  const loop = now => {
    raf = 0;
    const dt = Math.min(0.1, (now - (last || now)) / 1000); last = now;
    if (!paused && now - t0 > 6000) show((cur + 1) % tabs.length);
    const T = target(now);
    P += (T - P) * (1 - Math.exp(-dt / 0.22));
    if (Math.abs(T - P) < 0.5) P = T;
    paint();
    if (heroVisible && (!paused || P !== T)) raf = requestAnimationFrame(loop);
  };
  const kick = () => { if (!RM && !raf && heroVisible) { last = 0; raf = requestAnimationFrame(loop); } };

  tabs.forEach((t, i) => t.addEventListener("click", () => show(i)));
  $("#steps").addEventListener("keydown", e => {
    const fwd = RTL ? "ArrowLeft" : "ArrowRight", back = RTL ? "ArrowRight" : "ArrowLeft";
    if (e.key !== fwd && e.key !== back) return;
    e.preventDefault();
    const n = (cur + (e.key === fwd ? 1 : tabs.length - 1)) % tabs.length;
    show(n); tabs[n].focus();
  });
  const setPause = p => {
    paused = p; t0 = performance.now();
    pause.querySelector("use").setAttribute("href", p ? "#i-play" : "#i-pause");
    const lbl = p ? pause.dataset.play : pause.dataset.pause;
    pause.setAttribute("aria-label", lbl); pause.querySelector("span").textContent = lbl;
    kick();
  };
  pause.addEventListener("click", () => setPause(!paused));
  if ("IntersectionObserver" in window) new IntersectionObserver(([en]) => { heroVisible = en.isIntersecting; if (heroVisible) { t0 = performance.now(); kick(); } }).observe(hero);
  buildRing(); show(0); setPause(paused);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { buildRing(); fitShots(); });
  let rr; addEventListener("resize", () => { clearTimeout(rr); rr = setTimeout(() => { buildRing(); fitShots(); }, 120); });

  /* ---------- products carousel ---------- */
  const track = $("#track"), prev = $("#prev"), next = $("#next");
  const pos = () => Math.abs(track.scrollLeft); /* RTL scrollLeft is negative */
  const upd = () => { prev.disabled = pos() < 4; next.disabled = pos() + track.clientWidth >= track.scrollWidth - 4; };
  const cards = [...track.children];
  const curIdx = () => {
    const tr = track.getBoundingClientRect(), pad = parseFloat(getComputedStyle(track).paddingInlineStart) || 0;
    let best = 0, bd = Infinity;
    cards.forEach((c, i) => { const r = c.getBoundingClientRect(); const d = Math.abs(RTL ? (tr.right - pad - r.right) : (r.left - tr.left - pad)); if (d < bd) { bd = d; best = i; } });
    return best;
  };
  /* scroll to a card explicitly (scrollBy + snap is unreliable in RTL) */
  const go = d => { const i = Math.max(0, Math.min(cards.length - 1, curIdx() + d)); cards[i].scrollIntoView({ inline: "start", block: "nearest", behavior: RM ? "auto" : "smooth" }); };
  prev.addEventListener("click", () => go(-1));
  next.addEventListener("click", () => go(1));
  track.addEventListener("scroll", upd, { passive: true });
  addEventListener("resize", upd); upd();
  track.addEventListener("keydown", e => {
    if (e.target !== track) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(RTL ? -1 : 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(RTL ? 1 : -1); }
  });
  /* mouse drag (touch uses native swipe) */
  let down = false, sx = 0, sl = 0, moved = false;
  track.addEventListener("pointerdown", e => { if (e.pointerType !== "mouse" || e.button !== 0) return; down = true; moved = false; sx = e.clientX; sl = track.scrollLeft; });
  addEventListener("pointermove", e => {
    if (!down) return;
    const dx = e.clientX - sx;
    if (!moved && Math.abs(dx) > 6) { moved = true; track.classList.add("drag"); }
    if (moved) track.scrollLeft = sl - dx;
  });
  addEventListener("pointerup", () => {
    if (!down) return; down = false;
    if (moved) {
      track.classList.remove("drag");
      cards[curIdx()].scrollIntoView({ inline: "start", block: "nearest", behavior: RM ? "auto" : "smooth" });
      const block = ev => { ev.preventDefault(); ev.stopPropagation(); };
      track.addEventListener("click", block, { capture: true, once: true });
      setTimeout(() => track.removeEventListener("click", block, { capture: true }), 50);
    }
  });

  /* ---------- timeline progress ---------- */
  const tl = $("#timeline");
  if (tl) {
    const items = $$("li", tl);
    const lit = () => {
      const r = tl.getBoundingClientRect(), vh = innerHeight;
      let p = (vh * 0.75 - r.top) / (r.height + vh * 0.2);
      p = Math.max(0, Math.min(1, p));
      if (RM) p = r.top < vh ? 1 : 0;
      tl.style.setProperty("--p", p.toFixed(3));
      items.forEach((li, i) => li.classList.toggle("lit", p >= i / items.length + 0.02 || p === 1));
    };
    addEventListener("scroll", lit, { passive: true }); addEventListener("resize", lit); lit();
  }

  /* ---------- canvases (seeded, identical on every load) ---------- */
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const fit = c => { const b = c.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2); c.width = Math.max(1, b.width * d); c.height = Math.max(1, b.height * d); const x = c.getContext("2d"); x.setTransform(d, 0, 0, d, 0, 0); return [x, b.width, b.height]; };
  const band = () => {
    const c = $("#bandDots"); if (!c) return; const [x, w, h] = fit(c); seed = 11;
    for (let i = 0; i < 1400; i++) {
      const px = rnd() * w, py = rnd() * h, edge = Math.min(px, w - px) / w;
      if (rnd() > 0.08 + (0.5 - edge) * 1.25) continue;
      x.fillStyle = rnd() < 0.78 ? "#38ddaa" : "#5c5c66"; x.globalAlpha = 0.35 + rnd() * 0.55;
      x.fillRect(Math.round(px), Math.round(py), 4, 4);
    }
  };
  const scatter = () => {
    const c = $("#scatter"); if (!c) return; const [x, w, h] = fit(c); seed = 23;
    for (let i = 0; i < 2600; i++) {
      const t = rnd(), px = t * w, wave = Math.sin(t * 9 + 1) * 0.22 + Math.sin(t * 23) * 0.08;
      const py = h * (0.5 + wave) + (rnd() - 0.5) * h * 0.55 * (0.4 + rnd());
      if (py < 0 || py > h) continue;
      x.fillStyle = t > 0.8 ? "#9aa0a6" : (rnd() < 0.85 ? "#28c99a" : "#111114"); x.globalAlpha = 0.3 + rnd() * 0.6;
      const s = rnd() < 0.7 ? 3 : 5; x.fillRect(Math.round(px), Math.round(py), s, s);
    }
  };
  const draw = () => { band(); scatter(); };
  draw();
  let rt; addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(draw, 150); });
})();
