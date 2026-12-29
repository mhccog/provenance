/* Provenance visuals: painted scenes for desks and category illustrations for leads, drawn from each lead's own fields.
   Everything here is an illustration of a category, never a picture of the named lead. */
window.PV = (() => {
  const C = { revival: "#7d2f3b", import: "#2f5d50", closing: "#2c4a6e", twins: "#8a6a2f" };
  const INK = "#3a342b", GOLD = "#a8843a", PAPER = "#fbf7ef";
  // Painted category illustrations (created, docs/img/cat-*.webp). Each lead's category or kind picks one.
  const ART = {
    jewellery: "jeweller's bench with a ring, pocket watch and loupe",
    fashion: "tailor's cloth, shears, leather shoes and a leather bag",
    bakery: "cakes, bread, chocolates and gelato",
    drink: "wine, spirits, tea and cheese",
    hospitality: "hotel bell, room key, serving cloche and coffee",
    perfume: "perfume bottles and dried flowers",
    interiors: "armchair, porcelain, crystal and flowers",
    workshop: "hand tools, a violin, a printing press and cutlery",
    motoring: "classic car, sailing yacht and riding saddle",
    studio: "film camera, gramophone and a painting on an easel",
    science: "laboratory flasks and a microscope",
    software: "designer's desk with a computer and rolled plans",
    heritage: "old ivy-covered townhouse behind an iron gate",
    wellness: "dumbbells, yoga mat and towels",
  };
  const MAP = [
    [/software/i, "software"],
    [/heritage (luxury house|marque)|dormant house/i, "heritage"],
    [/clinical|life sciences|lab|science|research twins/i, "science"],
    [/jewel|watch/i, "jewellery"],
    [/perfume|cosmetic|beauty/i, "perfume"],
    [/gym|wellness/i, "wellness"],
    [/p[aâ]tisserie|bakery|gelato|ice cream|confection|chocolat/i, "bakery"],
    [/tea|wine|spirit|vineyard|distill|brew|cheese|fine food/i, "drink"],
    [/hotel|caf[eé]|restaurant|dining|department store/i, "hospitality"],
    [/tailor|fashion|couture|leather|accessor|shoe|bag|linen|sewing|pattern/i, "fashion"],
    [/boat|yacht|car|motor|coach|equestrian|rural/i, "motoring"],
    [/film|music|studio|gallery|art|antique|hi-fi/i, "studio"],
    [/interior|homeware|porcelain|glass|florist/i, "interiors"],
    [/workshop|making|print|craft|cutlery|blade|instrument|embroidery|loom|weav|keyboard|espresso/i, "workshop"],
  ];
  function glyphKey(l) {
    if (l.tab === "revival" && /dormant house/i.test(l.kind || "")) return "heritage";
    const txt = (l.category || "") + " " + (l.kind || "");
    const m = MAP.find(([re]) => re.test(txt));
    if (m) return m[1];
    if (l.tab === "revival" && /abandoned project/i.test(l.kind || "")) return "software";
    return l.tab === "twins" ? "science" : "heritage";
  }
  const glyphName = (l) => (l.tab === "twins" ? (l.category || "same rare thing") : (l.category || l.kind || ""));
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // lead picture: the painted illustration for its category
  function tile(l, cls = "pv-art") {
    const key = glyphKey(l);
    return '<img class="' + cls + '" src="img/cat-' + key + '.webp" width="320" height="320" loading="lazy" decoding="async" alt="Illustration for ' + esc(glyphName(l)) + ": " + esc(ART[key]) + '">';
  }
  // desk picture: one painted scene per desk
  function deskArt(tab, cls = "pv-deskart") {
    return '<img class="' + cls + '" src="img/desk-' + tab + '.webp" width="480" height="360" decoding="async" alt="" aria-hidden="true">';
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
  return { C, tile, deskArt, glyphKey, deskStrip, catBars, timeline, pipeline, twinView, dateLine, dial, DESKS };
})();
