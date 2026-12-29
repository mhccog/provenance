/* Provenance visuals: created line-art for desks and categories, drawn from each lead's own fields.
   Everything here is an illustration of a category, never a picture of the named lead. */
window.PV = (() => {
  const C = { revival: "#7d2f3b", import: "#2f5d50", closing: "#2c4a6e", twins: "#8a6a2f" };
  const INK = "#3a342b", GOLD = "#a8843a", PAPER = "#fbf7ef";
  const S = (d, extra = "") => '<path d="' + d + '" ' + extra + "/>";
  // glyph library, drawn in a 64x64 box, stroke-based
  const G = {
    seal: () => S("M32 8l5 4 6-1 2 6 6 3-2 6 3 6-5 4 0 7-7 0-4 5-5-4-5 4-4-5-7 0 0-7-5-4 3-6-2-6 6-3 2-6 6 1z") + '<circle cx="32" cy="30" r="11"/>' + S("M24 44l-4 14 12-6 12 6-4-14"),
    house: () => S("M10 30 32 12l22 18") + S("M15 28v26h34V28") + S("M27 54V40h10v14") + S("M20 34h6v6h-6zM38 34h6v6h-6z"),
    code: () => S("M8 14h48v36H8z") + S("M8 22h48") + '<circle cx="13" cy="18" r="1.3"/><circle cx="18" cy="18" r="1.3"/>' + S("M24 30l-6 6 6 6M40 30l6 6-6 6M35 28l-6 16"),
    flask: () => S("M26 8h12M28 8v16L14 50a4 4 0 0 0 4 6h28a4 4 0 0 0 4-6L36 24V8") + S("M21 40h22") + '<circle cx="28" cy="47" r="2"/><circle cx="36" cy="50" r="1.5"/>',
    ring: () => '<circle cx="32" cy="38" r="15"/>' + S("M25 23l7-11 7 11-7 6z") + S("M25 23h14"),
    hotel: () => S("M14 54V16h36v38") + S("M10 54h44") + S("M20 22h6v6h-6zM38 22h6v6h-6zM20 33h6v6h-6zM38 33h6v6h-6z") + S("M27 54V43h10v11") + S("M32 6v10M26 10h12"),
    cup: () => S("M14 24h30v14a15 15 0 0 1-30 0z") + S("M44 28h6a6 6 0 0 1 0 12h-6") + S("M10 56h40") + S("M24 16c-2-4 2-5 0-9M34 16c-2-4 2-5 0-9"),
    cloche: () => S("M8 46h48") + S("M12 44a20 20 0 0 1 40 0") + '<circle cx="32" cy="20" r="3"/>' + S("M6 52h52"),
    dress: () => S("M24 8c0 6 16 6 16 0") + S("M24 8l-6 8 6 6-10 32h36L40 22l6-6-6-8"),
    cake: () => S("M12 34h40v20H12z") + S("M12 42c6 4 8-2 13 1s8-3 13 0 9-3 14-1") + S("M32 34V22") + S("M32 22c-3-4 3-6 0-10"),
    bread: () => S("M10 40c0-14 10-22 22-22s22 8 22 22c0 6-4 8-8 8H18c-4 0-8-2-8-8z") + S("M22 26l6 8M32 24l6 8M42 26l5 7"),
    perfume: () => S("M20 26h24v28H20z") + S("M27 26v-8h10v8") + S("M29 18v-6h6v6") + S("M24 38h16v10H24z"),
    icecream: () => S("M20 28a12 12 0 0 1 24 0z") + S("M22 28l10 28 10-28") + S("M26 36l6 4M32 44l5-3"),
    store: () => S("M8 26l4-12h40l4 12") + S("M8 26c0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0 0 4 6 4 6 0") + S("M12 32v22h40V32") + S("M26 54V40h12v14"),
    shoe: () => S("M8 42V24h8c2 8 8 12 16 14l16 4c6 1 8 3 8 6H8z") + S("M8 48h48") + S("M22 30l4 3M26 27l4 3"),
    chocolate: () => S("M14 14h36v36H14z") + S("M26 14v36M38 14v36M14 26h36M14 38h36"),
    chair: () => S("M20 10h24v22H20z") + S("M16 32h32v6H16z") + S("M20 38v16M44 38v16") + S("M14 32v-6M50 32v-6"),
    teapot: () => S("M16 30h30v8a15 15 0 0 1-30 0z") + S("M46 32l10-6-2 12-8 2") + S("M16 34c-8 0-8 10 0 10") + S("M27 30c0-6 8-6 8 0") + S("M12 54h38"),
    candy: () => '<circle cx="32" cy="32" r="11"/>' + S("M21 32l-11-8v16zM43 32l11-8v16z"),
    wine: () => S("M22 8h20c0 14-4 20-10 20s-10-6-10-20z") + S("M32 28v20M22 52h20") + S("M23 16h18"),
    bottle: () => S("M28 6h8v12c6 3 8 7 8 12v24H20V30c0-5 2-9 8-12z") + S("M20 38h24v10H20z"),
    mirror: () => '<ellipse cx="32" cy="26" rx="14" ry="18"/>' + S("M32 44v12M24 56h16") + S("M26 18c2-4 6-6 9-6"),
    watch: () => '<circle cx="32" cy="32" r="14"/>' + S("M26 18l1-10h10l1 10M26 46l1 10h10l1-10") + S("M32 24v8l6 4"),
    bag: () => S("M14 24h36l-3 30H17z") + S("M24 24v-6a8 8 0 0 1 16 0v6"),
    flower: () => '<circle cx="32" cy="22" r="5"/>' + [0, 72, 144, 216, 288].map(a => '<ellipse cx="32" cy="12" rx="4.5" ry="7" transform="rotate(' + a + ' 32 22)"/>').join("") + S("M32 30v24M32 42c-6 0-10-4-10-8 6 0 10 3 10 8z"),
    cheese: () => S("M8 44 40 18l16 10v16z") + S("M8 44h48") + S("M40 18v26") + '<circle cx="24" cy="38" r="2.5"/><circle cx="47" cy="36" r="2"/>',
    violin: () => S("M32 14c-6 0-9 5-7 10 1 3 3 4 2 6-4 1-8 4-8 10 0 7 6 12 13 12s13-5 13-12c0-6-4-9-8-10-1-2 1-3 2-6 2-5-1-10-7-10z") + S("M32 6v8M29 52l-2 6M35 52l2 6"),
    linen: () => S("M10 18h44v10H10zM10 30h44v10H10zM10 42h44v8H10z") + S("M16 18v-6M48 50v6"),
    radio: () => S("M8 22h48v32H8z") + '<circle cx="22" cy="38" r="9"/>' + S("M38 32h12M38 38h12M38 44h12") + S("M40 22 52 8"),
    tools: () => S("M14 50 38 26") + S("M34 14a10 10 0 0 0 12 12l6-6-6-2-2-6-6 2z") + S("M46 34l8 8-4 4-8-8z"),
    microscope: () => S("M20 54h30") + S("M26 54c0-10 6-14 12-16") + S("M30 14l12 8-8 12-12-8z") + S("M40 26l6 4") + S("M22 40h18"),
    film: () => S("M10 20h32v28H10z") + S("M42 28l12-6v24l-12-6z") + '<circle cx="20" cy="14" r="5"/><circle cx="32" cy="14" r="5"/>',
    dumbbell: () => S("M20 32h24") + S("M14 22h6v20h-6zM44 22h6v20h-6zM8 26h6v12H8zM50 26h6v12h-6z"),
    barrel: () => S("M18 12c-4 12-4 28 0 40h28c4-12 4-28 0-40z") + S("M15 22h34M15 42h34") + S("M32 12v40"),
    boat: () => S("M8 40h48l-8 12H16z") + S("M32 40V8") + S("M32 12l16 24H32zM28 16 16 36h12z"),
    car: () => S("M8 40l4-10 8-8h22l8 8 6 4v8H8z") + '<circle cx="19" cy="43" r="5"/><circle cx="45" cy="43" r="5"/>' + S("M22 24v8h18v-8"),
    horse: () => S("M46 54V40c0-4-2-6-6-6H26c-4 0-6 3-6 7v13") + S("M40 36l2-12 4-10 3 3 7 3-2 4-6-1-2 5") + S("M26 40c-6 2-8 8-6 14") + S("M28 44v10M42 44v10") + S("M42 24l-3-7 5 4"),
    frame: () => S("M10 12h44v40H10z") + S("M15 17h34v30H15z") + S("M18 42l10-12 7 7 5-5 8 10"),
    scissors: () => '<circle cx="18" cy="46" r="6"/><circle cx="46" cy="46" r="6"/>' + S("M22 42 46 10M42 42 18 10"),
    spark: () => S("M32 8l4 18 18 6-18 6-4 18-4-18-18-6 18-6z"),
  };

  // category / kind -> glyph
  const MAP = [
    [/dormant trade mark/i, "seal"], [/dormant house/i, "house"], [/abandoned project/i, "code"], [/clinical|life sciences/i, "flask"],
    [/jewel|watch/i, "watch"], [/hotel/i, "hotel"], [/caf[eé]/i, "cup"], [/restaurant|dining/i, "cloche"], [/tailor|fashion|couture|leather|accessor/i, "dress"],
    [/p[aâ]tisserie|bakery/i, "cake"], [/perfume|cosmetic|beauty/i, "perfume"], [/gelato|ice cream|confection|chocolat/i, "chocolate"], [/department store/i, "store"],
    [/shoe/i, "shoe"], [/interior|homeware/i, "chair"], [/tea/i, "teapot"], [/wine|spirit|vineyard|distill|brew/i, "bottle"], [/bag/i, "bag"], [/florist/i, "flower"],
    [/cheese|fine food/i, "cheese"], [/instrument/i, "violin"], [/linen/i, "linen"], [/hi-fi/i, "radio"], [/workshop|making|print|craft/i, "tools"], [/lab|science/i, "microscope"],
    [/film|music|studio/i, "film"], [/gym|wellness/i, "dumbbell"], [/boat|yacht/i, "boat"], [/car|motor|coach/i, "car"], [/equestrian|rural/i, "horse"], [/gallery|art|antique/i, "frame"],
    [/cutlery|blade/i, "scissors"], [/porcelain|glass/i, "teapot"], [/software/i, "code"], [/heritage/i, "house"], [/embroidery|sewing|loom|weav|keyboard/i, "tools"],
  ];
  function glyphKey(l) {
    if (l.tab === "twins") return "twins";
    if (l.tab === "revival") { const k = MAP.find(([re]) => re.test(l.kind || "")); if (k && /dormant|abandoned|clinical/i.test(l.kind)) return k[1]; }
    const txt = (l.category || "") + " " + (l.kind || "");
    const m = MAP.find(([re]) => re.test(txt));
    return m ? m[1] : "spark";
  }
  const glyphName = (l) => l.tab === "twins" ? (l.category || "same rare thing") : (l.category || l.kind || "");

  function twinsGlyph(l, col) {
    return '<g fill="none" stroke="' + col + '" stroke-width="1.7"><circle cx="23" cy="32" r="11"/><circle cx="41" cy="32" r="11"/></g>' +
      S("M27 19 Q32 11 37 19", 'fill="none" stroke="' + GOLD + '" stroke-width="1.5" stroke-dasharray="2 2"');
  }
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // small tile art: 64x64 glyph on tinted paper with a desk-coloured wash
  function tile(l, cls = "pv-art") {
    const col = C[l.tab] || GOLD, key = glyphKey(l);
    const inner = key === "twins" ? twinsGlyph(l, col) : '<g transform="translate(0 -1)" fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + G[key]() + "</g>";
    return '<svg class="' + cls + '" viewBox="0 0 64 64" role="img" aria-label="Illustration: ' + esc(glyphName(l)) + '"><rect width="64" height="64" rx="8" fill="' + col + '" opacity=".07"/>' + inner + "</svg>";
  }
  function deskArt(tab) {
    const col = C[tab];
    const g = {
      revival: '<g fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + G.seal() + "</g>",
      import: '<g fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + S("M8 44h48l-6 10H14z") + S("M32 44V10") + S("M32 14l14 26H32zM28 18 16 40h12") + S("M4 58c6-3 10 3 16 0s10 3 16 0 10 3 16 0 8 1 8 1") + "</g>",
      closing: '<g fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">' + S("M10 28h44v26H10z") + S("M10 28l6-12h32l6 12") + S("M32 16v38") + S("M22 36h6v6h-6z") + '<circle cx="44" cy="40" r="4"/>' + S("M44 36v-4") + "</g>",
      twins: '<g fill="none" stroke="' + col + '" stroke-width="1.7" stroke-linecap="round"><circle cx="22" cy="34" r="10"/><circle cx="42" cy="34" r="10"/>' + S("M26 20 Q32 10 38 20", 'stroke="' + GOLD + '" stroke-dasharray="2 2"') + "</g>",
    }[tab];
    return '<svg class="pv-deskart" viewBox="0 0 64 64" aria-hidden="true"><rect width="64" height="64" rx="10" fill="' + col + '" opacity=".08"/>' + g + "</svg>";
  }

  /* ---------- charts, all drawn from the leads currently loaded ---------- */
  const DESKS = [["revival", "Revival broker"], ["import", "Import scout"], ["closing", "Treasure hunter"], ["twins", "Twin finder"]];
  const fmt = (x) => Number(x || 0).toLocaleString("en-GB");

  // stacked strip: how many leads sit in each desk
  function deskStrip(leads) {
    const total = leads.length || 1;
    const counts = DESKS.map(([k, name]) => [k, name, leads.filter((l) => l.tab === k).length]);
    return '<div class="pv-strip" role="img" aria-label="' + esc(counts.map((c) => c[1] + " " + c[2]).join(", ")) + '">' +
      counts.map(([k, name, c]) => c ? '<span style="flex:' + c + ";background:" + C[k] + '" title="' + esc(name + ": " + c) + '"></span>' : "").join("") + "</div>" +
      '<div class="pv-stripkey">' + counts.map(([k, name, c]) => '<span><i style="background:' + C[k] + '"></i>' + esc(name) + " <b>" + fmt(c) + "</b> <small>" + Math.round((c / total) * 100) + "%</small></span>").join("") + "</div>";
  }

  // horizontal bars of categories, clickable to filter
  function catBars(leads, active, maxN = 8) {
    const cnt = {};
    leads.forEach((l) => { if (l.category) cnt[l.category] = (cnt[l.category] || 0) + 1; });
    const rows = Object.entries(cnt).sort((a, b) => b[1] - a[1]).slice(0, maxN);
    if (!rows.length) return '<p class="hint">No categories to show.</p>';
    const max = rows[0][1];
    const colOf = (cat) => { const l = leads.find((x) => x.category === cat); return l ? C[l.tab] : GOLD; };
    return '<ul class="pv-bars">' + rows.map(([cat, c]) => '<li><button type="button" data-cat="' + esc(cat) + '" aria-pressed="' + (active === cat) + '" class="' + (active === cat ? "on" : "") + '"><span class="lbl">' + esc(cat) + '</span><span class="track"><span class="fill" style="width:' + Math.max(3, (c / max) * 100) + "%;background:" + colOf(cat) + '"></span></span><span class="n">' + fmt(c) + "</span></button></li>").join("") + "</ul>";
  }

  // timeline: leads by year of their own date, coloured by desk
  function timeline(leads) {
    const dated = leads.filter((l) => l.date && /^\d{4}/.test(l.date));
    if (dated.length < 3) return '<p class="hint">These leads carry no dates to place on a timeline.</p>';
    const years = dated.map((l) => +l.date.slice(0, 4));
    let y0 = Math.min(...years), y1 = Math.max(...years);
    // recent-only desks: show by month instead
    const span = y1 - y0;
    let bins = [], label = (b) => b.label;
    if (span <= 3) {
      const key = (d) => d.slice(0, 7);
      const ks = [...new Set(dated.map((l) => key(l.date)))].sort();
      const start = ks[0], end = ks[ks.length - 1];
      let [yy, mm] = start.split("-").map(Number); const [ey, em] = end.split("-").map(Number);
      while (yy < ey || (yy === ey && mm <= em)) { const k = yy + "-" + String(mm).padStart(2, "0"); bins.push({ k, label: new Date(k + "-15").toLocaleDateString("en-GB", { month: "short", year: "2-digit" }), test: (l) => key(l.date) === k }); mm++; if (mm > 12) { mm = 1; yy++; } }
    } else {
      const step = span > 120 ? 20 : span > 60 ? 10 : span > 24 ? 5 : span > 10 ? 2 : 1;
      y0 = Math.floor(y0 / step) * step;
      for (let y = y0; y <= y1; y += step) bins.push({ k: y, label: String(y), test: (l) => { const yy = +l.date.slice(0, 4); return yy >= y && yy < y + step; } });
    }
    const data = bins.map((b) => { const inb = dated.filter(b.test); const by = {}; DESKS.forEach(([k]) => (by[k] = inb.filter((l) => l.tab === k).length)); return { ...b, n: inb.length, by }; });
    const max = Math.max(...data.map((d) => d.n), 1);
    const W = 640, H = 170, padL = 8, padB = 34, padT = 14;
    const bw = (W - padL * 2) / data.length;
    const every = Math.ceil(data.length / 9);
    const bars = data.map((d, i) => {
      let y = H - padB; let out = "";
      DESKS.forEach(([k]) => { const h = (d.by[k] / max) * (H - padB - padT); if (h > 0) { y -= h; out += '<rect x="' + (padL + i * bw + bw * 0.15).toFixed(1) + '" y="' + y.toFixed(1) + '" width="' + (bw * 0.7).toFixed(1) + '" height="' + h.toFixed(1) + '" fill="' + C[k] + '" rx="1.5"><title>' + esc(d.label + ": " + d.n) + "</title></rect>"; } });
      if (d.n && (data.length <= 14)) out += '<text x="' + (padL + i * bw + bw / 2).toFixed(1) + '" y="' + (y - 4).toFixed(1) + '" text-anchor="middle" font-size="10" fill="' + INK + '">' + d.n + "</text>";
      if (i % every === 0 || i === data.length - 1) out += '<text x="' + (padL + i * bw + bw / 2).toFixed(1) + '" y="' + (H - padB + 16) + '" text-anchor="middle" font-size="10.5" fill="#7a7266">' + esc(d.label) + "</text>";
      return out;
    }).join("");
    return '<svg class="pv-time" viewBox="0 0 ' + W + " " + H + '" role="img" aria-label="Leads by date, ' + esc(data[0].label) + " to " + esc(data[data.length - 1].label) + '"><line x1="' + padL + '" x2="' + (W - padL) + '" y1="' + (H - padB) + '" y2="' + (H - padB) + '" stroke="#d6ccb9"/>' + bars + "</svg>";
  }

  // your pipeline: statuses saved in this browser
  function pipeline(leads, st, STATUSES) {
    const cols = { new: "#cfc5b2", contacted: "#2c4a6e", talks: "#a8843a", done: "#2f5d50", dropped: "#9a8f80" };
    const counts = STATUSES.map(([k, name]) => [k, name, leads.filter((l) => st(l.id) === k).length]);
    const touched = counts.filter((c) => c[0] !== "new").reduce((a, c) => a + c[2], 0);
    return '<div class="pv-pipe">' + counts.map(([k, name, c], i) => '<div class="pv-step' + (c ? "" : " zero") + '"><span class="dot" style="background:' + cols[k] + '"></span><b>' + fmt(c) + "</b><span>" + esc(name) + "</span></div>" + (i < counts.length - 2 ? '<span class="pv-arrow" aria-hidden="true">›</span>' : i === counts.length - 2 ? '<span class="pv-arrow sep" aria-hidden="true"></span>' : "")).join("") + "</div>" +
      (touched ? "" : '<p class="hint">Nothing marked yet. Open a lead and set its status; it shows here and stays in this browser.</p>');
  }

  // connection view for a pair of twins
  function twinView(l) {
    const [a, b] = l.sides || [];
    if (!a || !b) return "";
    const place = (s) => [(s.place || {}).city, (s.place || {}).countryName || s.locationText || (s.place || {}).country].filter(Boolean).join(", ") || "Place not public";
    const card = (s, x) => '<g transform="translate(' + x + ' 18)"><rect width="200" height="118" rx="10" fill="#fffdf9" stroke="#e4dccd"/>' +
      '<circle cx="24" cy="28" r="11" fill="' + C.twins + '" opacity=".15"/><circle cx="24" cy="28" r="5" fill="' + C.twins + '"/>' +
      '<text x="44" y="26" font-size="14" font-family="Fraunces, Georgia, serif" fill="#1f1d1a">' + esc(String(s.title).slice(0, 20)) + "</text>" +
      '<text x="44" y="41" font-size="10.5" fill="#7a7266">' + esc(String(s.by || "").slice(0, 24)) + "</text>" +
      '<text x="14" y="70" font-size="11.5" fill="#4a453d">' + esc(place(s).slice(0, 30)) + "</text>" +
      '<text x="14" y="90" font-size="11" fill="#7a7266">' + esc([s.source, s.created ? "started " + s.created : "", s.stars != null ? "★ " + fmt(s.stars) : ""].filter(Boolean).join(" · ").slice(0, 36)) + "</text></g>";
    const shared = (l.overlap || []).slice(0, 4);
    return '<figure class="pv-fig"><svg viewBox="0 0 600 200" role="img" aria-label="Two sides: ' + esc(a.title) + " in " + esc(place(a)) + ", and " + esc(b.title) + " in " + esc(place(b)) + '">' +
      card(a, 10) + card(b, 390) +
      '<path d="M212 77 C 260 30, 340 30, 388 77" fill="none" stroke="' + GOLD + '" stroke-width="1.8" stroke-dasharray="4 4"/>' +
      '<circle cx="300" cy="44" r="17" fill="#efe3c8" stroke="' + GOLD + '"/><text x="300" y="49" text-anchor="middle" font-size="13" fill="#6b5218">?</text>' +
      '<text x="300" y="150" text-anchor="middle" font-size="11.5" fill="#7a7266">no sign they know each other</text>' +
      (shared.length ? '<text x="300" y="172" text-anchor="middle" font-size="11.5" fill="#4a453d">shared words: ' + esc(shared.join(", ").slice(0, 60)) + "</text>" : "") +
      "</svg><figcaption>Illustration of the pair from the public records; the “?” marks that no link between them was found.</figcaption></figure>";
  }

  // a lead's key dates on a small line
  function dateLine(l) {
    const f = Object.fromEntries((l.facts || []).map(([k, v]) => [k, v]));
    const pts = [];
    const yr = (v) => (v && /\d{4}/.test(v) ? String(v).match(/\d{4}/)[0] : null);
    if (l.tab === "revival" && l.kind === "Dormant trade mark") { if (yr(f["First filed"])) pts.push(["First filed", yr(f["First filed"])]); if (yr(f["Lapsed / renewal date"])) pts.push(["Lapsed", yr(f["Lapsed / renewal date"])]); pts.push(["IPO snapshot", "2018"]); }
    else if (l.tab === "revival" && l.kind === "Dormant house") { if (yr(f["Founded"])) pts.push(["Founded", yr(f["Founded"])]); if (yr(f["Dissolved"])) pts.push(["Dissolved", yr(f["Dissolved"])]); }
    else if (l.tab === "closing" && l.date) pts.push(["Notice published", l.date]);
    else if (l.tab === "twins" && l.sides) l.sides.forEach((s) => { if (s.created) pts.push([String(s.title).slice(0, 18) + " started", s.created]); });
    else if (l.date && l.dateLabel) pts.push([l.dateLabel, l.date]);
    if (l.tab !== "revival" || pts.length < 2) { if (l.tab === "revival" && pts.length) pts.push(["Today", new Date().toISOString().slice(0, 10)]); }
    if (l.tab === "closing") pts.push(["Today", new Date().toISOString().slice(0, 10)]);
    if (pts.length < 2) return "";
    const t = (d) => new Date(d.length === 4 ? d + "-07-01" : d).getTime();
    const ts = pts.map((p) => t(p[1]));
    const lo = Math.min(...ts), hi = Math.max(...ts), span = Math.max(hi - lo, 1);
    const W = 560, x0 = 40, x1 = W - 40;
    const xs = ts.map((v) => x0 + ((v - lo) / span) * (x1 - x0));
    // avoid overlapping labels by alternating rows
    const col = C[l.tab] || GOLD;
    return '<figure class="pv-fig pv-dates"><svg viewBox="0 0 ' + W + ' 92" role="img" aria-label="' + esc(pts.map((p) => p[0] + " " + p[1]).join(", ")) + '"><line x1="' + x0 + '" x2="' + x1 + '" y1="46" y2="46" stroke="#d6ccb9" stroke-width="1.5"/>' +
      pts.map((p, i) => { const up = i % 2 === 0; const x = xs[i].toFixed(1); return '<circle cx="' + x + '" cy="46" r="5.5" fill="' + (p[0] === "Today" ? "#fffdf9" : col) + '" stroke="' + col + '" stroke-width="1.5"/>' +
        '<text x="' + x + '" y="' + (up ? 24 : 72) + '" text-anchor="middle" font-size="11.5" fill="#4a453d">' + esc(p[0]) + "</text>" +
        '<text x="' + x + '" y="' + (up ? 37 : 86) + '" text-anchor="middle" font-size="11" fill="#7a7266">' + esc(p[1].length > 4 ? new Date(p[1]).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" }) : p[1]) + "</text>"; }).join("") +
      "</svg></figure>";
  }

  // score dial
  function dial(score) {
    const r = 20, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, +score || 0)) / 100;
    return '<svg class="pv-dial" viewBox="0 0 48 48" role="img" aria-label="Score ' + esc(score) + '"><circle cx="24" cy="24" r="' + r + '" fill="none" stroke="#ece4d5" stroke-width="4"/><circle cx="24" cy="24" r="' + r + '" fill="none" stroke="' + GOLD + '" stroke-width="4" stroke-linecap="round" stroke-dasharray="' + (c * v).toFixed(1) + " " + c.toFixed(1) + '" transform="rotate(-90 24 24)"/><text x="24" y="28.5" text-anchor="middle" font-size="13" font-family="Fraunces, Georgia, serif" fill="#1f1d1a">' + esc(score) + "</text></svg>";
  }
  return { C, tile, deskArt, glyphKey, G, deskStrip, catBars, timeline, pipeline, twinView, dateLine, dial, DESKS };
})();
