(() => {
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  // תפריט בנייד
  const btn = $(".menu-btn"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); } });

  // פרטי קשר
  const c = S.contact, link = { phone: v => "tel:" + v.replace(/[^\d+]/g, ""), email: v => "mailto:" + v, whatsapp: v => "https://wa.me/" + v };
  $$("[data-contact]").forEach(n => {
    const k = n.dataset.contact, v = c[k];
    if (!v) { n.textContent = "יעודכן בקרוב"; n.classList.add("soon"); return; }
    if (!link[k]) { n.textContent = v; return; }
    const a = el("a", "", k === "whatsapp" ? "שליחת הודעה" : v); a.href = link[k](v); if (k !== "whatsapp") a.dir = "ltr"; n.replaceChildren(a);
  });

  // גלריה
  const grid = $("#gallery");
  if (grid) {
    const dlg = $("#lightbox"), stage = $("#stage");
    if (!S.gallery.length) {
      $("#gallery-note").hidden = false;
      S.galleryExamples.forEach(t => { const f = el("figure", "ph"); f.append(el("div", "ph-frame"), el("figcaption", "", t)); grid.append(f); });
    }
    S.gallery.forEach(g => {
      const f = el("figure"), b = el("button", "thumb"); b.type = "button"; b.setAttribute("aria-label", "פתיחה: " + g.caption);
      if (g.type === "image") { const i = el("img"); i.src = g.src; i.alt = g.caption; i.loading = "lazy"; b.append(i); }
      else b.append(el("span", "play", "▶"));
      b.addEventListener("click", () => {
        let m;
        if (g.type === "image") { m = el("img"); m.src = g.src; m.alt = g.caption; }
        else if (g.type === "video") { m = el("video"); m.src = g.src; m.controls = true; }
        else { m = el("iframe"); m.src = "https://www.youtube-nocookie.com/embed/" + encodeURIComponent(g.id); m.allow = "fullscreen"; m.title = g.caption; }
        stage.replaceChildren(m, el("p", "", g.caption)); dlg.showModal();
      });
      f.append(b, el("figcaption", "", g.caption)); grid.append(f);
    });
    dlg.addEventListener("close", () => stage.replaceChildren());
    dlg.addEventListener("click", e => { if (e.target === dlg) dlg.close(); });
  }

  // תרומות
  const form = $("#donate-form");
  if (form) {
    const d = S.donate, box = $("#amounts"), other = $("#other"), go = $("#donate-go"), sum = $("#donate-sum");
    d.amounts.forEach((a, i) => {
      const l = el("label", "chip"), r = el("input"); r.type = "radio"; r.name = "amount"; r.value = a; r.checked = i === 1;
      l.append(r, el("span", "", "₪" + a.toLocaleString("he-IL"))); box.append(l);
    });
    const upd = () => {
      const r = $("input[name=amount]:checked"), v = other.value || (r && r.value), m = $("input[name=freq]:checked").value;
      sum.textContent = v ? `₪${Number(v).toLocaleString("he-IL")} ${m === "monthly" ? "בכל חודש" : "בתרומה חד־פעמית"}` : "נא לבחור סכום";
    };
    other.addEventListener("input", () => { if (other.value) $$("input[name=amount]").forEach(r => r.checked = false); upd(); });
    form.addEventListener("change", e => { if (e.target.name === "amount") other.value = ""; upd(); });
    form.addEventListener("submit", e => { e.preventDefault(); if (d.url) window.open(d.url, "_blank", "noopener"); });
    upd();
    if (!d.url) { go.disabled = true; $("#demo-note").hidden = false; } else $("#pay-note").hidden = false;
    const b = d.bank;
    if (b.account) $("#bank").textContent = `${b.name}, סניף ${b.branch}, חשבון ${b.account}, על שם ${b.owner}`;
    if (d.taxNote) { $("#tax").textContent = d.taxNote; $("#tax").hidden = false; }
  }
})();
