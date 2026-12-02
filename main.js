(() => {
  const S = window.SITE;
  const $ = (s) => document.querySelector(s);
  const el = (tag, props = {}, kids = []) => {
    const n = Object.assign(document.createElement(tag), props);
    kids.forEach((k) => n.append(k));
    return n;
  };

  // Flatten all images into one catalogue with filename-style labels
  const all = [];
  S.projects.forEach((p, pi) => {
    p.images.forEach((img, i) => {
      const ext = img.src ? img.src.split(".").pop().toUpperCase() : "JPG";
      all.push({ ...img, project: p, pi, file: `${p.code}_${i + 1}.${ext}` });
    });
  });

  const media = (img) =>
    img.src
      ? el("img", { src: img.src, alt: `${img.project.title}, ${img.file}`, loading: "lazy" })
      : el("div", { className: "ph", style: `background:${img.tone || "#ddd"}` });

  // ── Header / static text
  document.title = `${S.name} — ${S.role}`;
  $("#site-name").textContent = `${S.name}, ${S.role}`;
  $("#bio").textContent = S.bio;
  S.contact.forEach((c) =>
    $("#contact").append(el("li", {}, [el("a", { href: c.href, target: "_blank", rel: "noopener", textContent: `${c.label}: ${c.text}` })]))
  );
  S.clients.forEach((c) => $("#clients").append(el("li", { textContent: c })));

  // ── Overview grid
  const grid = $("#view-grid");
  // Images flow continuously; the first image of each project carries its title above it.
  // Every item reserves the label line so images in a row stay top-aligned.
  all.forEach((img, i) => {
    const first = i === 0 || all[i - 1].pi !== img.pi;
    const label = el("div", { className: "label", textContent: first ? img.project.title : "" });
    const m = el("div", { className: "media", style: `aspect-ratio:${img.ratio || "4/5"}` }, [media(img)]);
    const fig = el("figure", { className: "item" + (first ? " is-first" : "") }, [label, m]);
    fig.dataset.pi = img.pi;
    fig.addEventListener("click", () => openLB(i));
    fig.addEventListener("mouseenter", () => highlight(img.pi));
    fig.addEventListener("mouseleave", () => highlight(null));
    grid.append(fig);
  });
  // Hovering an image highlights its project and fades the others
  function highlight(pi) {
    grid.classList.toggle("dim", pi !== null);
    grid.querySelectorAll(".item").forEach((f) => f.classList.toggle("hl", +f.dataset.pi === pi));
  }

  // ── Thumbnail size: one grid icon cycles through column presets.
  //    The icon itself redraws to show the current density.
  const zoom = $("#zoom");
  const bp = () => (innerWidth <= 600 ? "m" : innerWidth <= 1000 ? "t" : "d");
  const STEPS = { m: [1, 2, 3], t: [2, 4, 6], d: [4, 8, 12] };
  const store = {
    get: (k) => { try { return +localStorage.getItem("cols-" + k) || null; } catch { return null; } },
    set: (k, v) => { try { localStorage.setItem("cols-" + k, v); } catch {} },
  };
  const defaultCols = () => +getComputedStyle(grid).getPropertyValue("--cols") || 8;
  function drawIcon(level) {
    // level 0..2 → 2x2, 3x3, 4x4 squares
    const k = level + 2, gap = 1.5, size = (14 - gap * (k - 1)) / k;
    let r = "";
    for (let y = 0; y < k; y++) for (let x = 0; x < k; x++)
      r += `<rect x="${x * (size + gap)}" y="${y * (size + gap)}" width="${size}" height="${size}"/>`;
    zoom.innerHTML = `<svg viewBox="0 0 14 14" aria-hidden="true">${r}</svg>`;
  }
  function applyCols() {
    grid.style.removeProperty("--cols");
    const steps = STEPS[bp()];
    let n = store.get(bp()) || defaultCols();
    if (!steps.includes(n)) n = steps[1];
    grid.style.setProperty("--cols", n);
    drawIcon(steps.indexOf(n));
  }
  zoom.onclick = () => {
    const steps = STEPS[bp()];
    const n = steps[(steps.indexOf(+grid.style.getPropertyValue("--cols")) + 1) % steps.length];
    store.set(bp(), n);
    applyCols();
  };
  addEventListener("resize", applyCols);
  applyCols();

  // ── Index list
  const preview = $("#index-preview");
  S.projects.forEach((p, pi) => {
    const first = all.findIndex((a) => a.pi === pi);
    const row = el("div", { className: "index-row" }, [
      el("span", { textContent: String(pi + 1).padStart(2, "0") }),
      el("span", { textContent: p.title }),
      el("span", { textContent: p.type }),
      el("span", { textContent: p.year }),
      el("span", { textContent: p.images.length }),
    ]);
    row.addEventListener("click", () => openLB(first));
    row.addEventListener("mouseenter", () => {
      const img = all[first];
      preview.replaceChildren(el("div", { style: `aspect-ratio:${img.ratio || "4/5"}` }, [media(img)]));
      preview.classList.add("on");
    });
    row.addEventListener("mouseleave", () => preview.classList.remove("on"));
    $("#index-rows").append(row);
  });

  // ── View switching (hash-based so links are shareable)
  const views = ["grid", "index", "info"];
  function show(v) {
    if (!views.includes(v)) v = "grid";
    views.forEach((x) => $(`#view-${x}`).classList.toggle("is-active", x === v));
    document.querySelectorAll(".nav button").forEach((b) => b.classList.toggle("is-active", b.dataset.view === v));
    zoom.hidden = v !== "grid";
    window.scrollTo(0, 0);
  }
  document.querySelectorAll("[data-view]").forEach((b) =>
    b.addEventListener("click", (e) => {
      e.preventDefault();
      location.hash = b.dataset.view === "grid" ? "" : b.dataset.view;
      show(b.dataset.view);
    })
  );
  window.addEventListener("hashchange", () => show(location.hash.slice(1)));
  show(location.hash.slice(1));

  // ── Lightbox
  const lb = $("#lightbox"), more = $("#lb-more"), plus = $("#lb-plus");
  let cur = 0;
  function render() {
    const img = all[cur], p = img.project;
    $("#lb-title").textContent = `${p.title}, ${p.year}`;
    $("#lb-pos").textContent = `${cur + 1} / ${all.length}`;
    $("#lb-text").textContent = p.text || "";
    $("#lb-media").replaceChildren(el("div", { style: `aspect-ratio:${img.ratio || "4/5"}` }, [media(img)]));
    // "More" panel content
    const paras = [].concat(p.details || []);
    plus.hidden = !paras.length;
    $("#more-text").replaceChildren(...paras.map((t) => el("p", { textContent: t })));
    const meta = [["Year", p.year], ["Type", p.type], ["Role", p.role], ["Client", p.client]].filter((r) => r[1]);
    const dl = $("#more-meta");
    dl.replaceChildren();
    meta.forEach(([k, v]) => dl.append(el("dt", { textContent: k }), el("dd", { textContent: v })));
    if (p.link) dl.append(el("dt", { textContent: "Link" }), el("dd", {}, [el("a", { href: p.link, target: "_blank", rel: "noopener", textContent: "Visit ↗" })]));
  }
  function toggleMore(open = more.hidden) {
    more.hidden = !open;
    plus.setAttribute("aria-expanded", open);
    cursor.classList.toggle("on", false);
  }
  function openLB(i) { cur = i; toggleMore(false); render(); lb.hidden = false; document.body.style.overflow = "hidden"; }
  function closeLB() { lb.hidden = true; document.body.style.overflow = ""; }
  const step = (d) => {
    const prev = all[cur].pi;
    cur = (cur + d + all.length) % all.length;
    if (all[cur].pi !== prev) toggleMore(false);   // close the panel when the project changes
    render();
  };
  $("#lb-close").onclick = closeLB;
  $("#lb-prev").onclick = () => step(-1);
  $("#lb-next").onclick = () => step(1);
  plus.onclick = () => toggleMore();

  // Click left/right half to navigate; the arrow cursor shows which way
  const stage = $(".lb-stage"), cursor = $("#lb-cursor");
  const overMore = (e) => !more.hidden && more.contains(e.target);
  stage.addEventListener("click", (e) => { if (!overMore(e)) step(e.clientX < innerWidth / 2 ? -1 : 1); });
  stage.addEventListener("mousemove", (e) => {
    cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
    cursor.classList.toggle("left", e.clientX < innerWidth / 2);
    cursor.classList.toggle("on", !overMore(e));
  });
  stage.addEventListener("mouseleave", () => cursor.classList.remove("on"));

  document.addEventListener("keydown", (e) => {
    if (lb.hidden) return;
    if (e.key === "Escape") more.hidden ? closeLB() : toggleMore(false);
    if (e.key === "ArrowRight") step(1);
    if (e.key === "ArrowLeft") step(-1);
  });

  // ── Colour scheme: Light / Dark / Random (defaults to the system setting)
  const root = document.documentElement;
  const sysDark = matchMedia("(prefers-color-scheme: dark)");
  const current = () => root.dataset.theme || (sysDark.matches ? "dark" : "light");
  const save = (k, v) => { try { localStorage.setItem(k, v); } catch {} };

  // WCAG contrast helpers
  const hsl = (h, s, l) => {
    s /= 100; l /= 100;
    const f = (n) => { const k = (n + h / 30) % 12; return l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k - 3, 9 - k, 1)); };
    return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
  };
  const lum = (rgb) => {
    const [r, g, b] = rgb.map((v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  const hex = (rgb) => "#" + rgb.map((v) => v.toString(16).padStart(2, "0")).join("");
  const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
  const rnd = (a, b) => a + Math.random() * (b - a);

  function randomScheme() {
    for (let tries = 0; tries < 200; tries++) {
      const h = rnd(0, 360);
      const darkBg = Math.random() < 0.5;
      const bg = hsl(h, rnd(25, 95), darkBg ? rnd(8, 30) : rnd(72, 94));
      // text: same hue, complementary or neighbouring hue for some character
      const fh = (h + [0, 180, 30, -30][Math.floor(Math.random() * 4)] + 360) % 360;
      const fg = hsl(fh, rnd(40, 100), darkBg ? rnd(80, 97) : rnd(4, 25));
      if (contrast(bg, fg) < 7) continue;            // body text: WCAG AAA
      // secondary text: as close to the background as allowed while keeping 4.5:1 (AA)
      let t = 0;
      while (t < 0.9 && contrast(mix(fg, bg, t + 0.02), bg) >= 4.5) t += 0.02;
      return { bg: hex(bg), fg: hex(fg), mute: hex(mix(fg, bg, t)), line: hex(mix(fg, bg, 0.85)) };
    }
    return { bg: "#ffffff", fg: "#000000", mute: "#767676", line: "#e6e6e6" };
  }
  const VARS = ["bg", "fg", "mute", "line"];
  function setTheme(name) {
    VARS.forEach((k) => root.style.removeProperty("--" + k));
    if (name === "random") {
      const c = randomScheme();
      VARS.forEach((k) => root.style.setProperty("--" + k, c[k]));
      save("theme-colors", JSON.stringify(c));
    }
    root.dataset.theme = name;
    save("theme", name);
    syncTheme();
  }
  const syncTheme = () =>
    document.querySelectorAll("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.themeSet === current()));
  document.querySelectorAll("[data-theme-set]").forEach((b) =>
    b.addEventListener("click", () => setTheme(b.dataset.themeSet))   // Random again = new scheme
  );
  sysDark.addEventListener("change", syncTheme);
  syncTheme();

  // ── Local clock in footer
  const clock = $("#clock");
  const tick = () => (clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) + " Local time");
  tick(); setInterval(tick, 30000);

  // ── Loader: count up to 100, then slide away
  const loader = $("#loader"), n = $("#loader-n");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (reduce || new URLSearchParams(location.search).has("skip")) { loader.remove(); return; }
  const t0 = performance.now(), dur = 1400;
  (function frame(t) {
    const k = Math.min(1, (t - t0) / dur);
    n.textContent = Math.round(100 * (1 - Math.pow(1 - k, 3))) + "%";
    if (k < 1) requestAnimationFrame(frame);
    else setTimeout(() => { loader.classList.add("is-done"); setTimeout(() => loader.remove(), 1000); }, 250);
  })(t0);
})();
