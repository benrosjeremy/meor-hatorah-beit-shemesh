(() => {
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  if (S.draft) document.body.prepend(el("p", "draft", document.documentElement.lang === "fr" ? "Version provisoire, non approuvée" : "טיוטה לעיון, טרם אושרה על ידי הישיבה"));

  // סגירת בורר השפה בלחיצה מחוץ לו או ב־Escape
  const lang = $(".lang");
  if (lang) {
    document.addEventListener("click", e => { if (!lang.contains(e.target)) lang.open = false; });
    document.addEventListener("keydown", e => { if (e.key === "Escape" && lang.open) { lang.open = false; $("summary", lang).focus(); } });
  }

  // תפריט בנייד
  const btn = $(".menu-btn"), nav = $("#nav");
  const setMenu = open => { nav.classList.toggle("open", open); btn.setAttribute("aria-expanded", open); };
  if (btn) btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  document.addEventListener("keydown", e => { if (btn && e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); btn.focus(); } });

  // תאריך עברי ופרשת השבוע, לפי שעון ישראל (התאריך מתחלף בחצות ולא בשקיעה)
  const gem = n => {
    const L = [[400, "ת"], [300, "ש"], [200, "ר"], [100, "ק"], [90, "צ"], [80, "פ"], [70, "ע"], [60, "ס"], [50, "נ"], [40, "מ"], [30, "ל"], [20, "כ"], [10, "י"], [9, "ט"], [8, "ח"], [7, "ז"], [6, "ו"], [5, "ה"], [4, "ד"], [3, "ג"], [2, "ב"], [1, "א"]];
    let s = "";
    for (const [v, l] of L) while (n >= v) { if (n === 15) { s += "טו"; n = 0; break; } if (n === 16) { s += "טז"; n = 0; break; } s += l; n -= v; }
    return s.length > 1 ? s.slice(0, -1) + "״" + s.slice(-1) : s + "׳";
  };
  const luach = $("#luach");
  if (luach) try {
    const now = new Date(), tz = "Asia/Jerusalem";
    const part = (o, k) => new Intl.DateTimeFormat("he-IL-u-ca-hebrew-nu-latn", { timeZone: tz, day: "numeric", month: "long", year: "numeric", weekday: "long", ...o }).formatToParts(now).find(x => x.type === k).value;
    const iso = new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(now), d = new Date(iso + "T00:00:00Z");
    d.setUTCDate(d.getUTCDate() + 6 - d.getUTCDay());
    const par = (window.PARASHA || {})[d.toISOString().slice(0, 10)];
    luach.textContent = `${part({}, "weekday")}, ${gem(+part({}, "day"))} ב${part({}, "month").replace(/^ב/, "")} ${gem(+part({}, "year") % 1000)}${par ? " · " + par : ""}`;
  } catch { luach.textContent = ""; }

  const say = (f, text) => {
    let n = $(".demo-msg", f);
    if (!n) { n = el("p", "note demo-msg"); n.setAttribute("role", "status"); f.append(n); }
    n.textContent = text; n.scrollIntoView({ block: "nearest" });
  };

  // פרטי קשר
  const c = S.contact, link = { phone: v => "tel:" + v.replace(/[^\d+]/g, ""), email: v => "mailto:" + v, whatsapp: v => "https://wa.me/" + v };
  $$("[data-contact]").forEach(n => {
    const k = n.dataset.contact, v = c[k];
    if (S.demo) { n.textContent = `${S.demoContact[k]} (${document.documentElement.lang === "fr" ? "exemple" : "לדוגמה"})`; return; }
    if (!v) { n.textContent = document.documentElement.lang === "fr" ? "à venir" : "יעודכן בקרוב"; n.classList.add("soon"); return; }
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

  // רישום: האתר אינו שומר פרטים. הטופס פותח הודעה מוכנה בוואטסאפ או בדוא״ל של המזכירות.
  const reg = $("#reg-form");
  if (reg) {
    if (!S.demo && !c.whatsapp && !c.email) { $("#reg-go").disabled = true; $("#reg-note").hidden = false; }
    reg.addEventListener("submit", e => {
      e.preventDefault();
      if (S.demo) return say(reg, "הדגמה: הטופס מולא בהצלחה. באתר האמיתי הוא יישלח למזכירות, וכאן לא נשלח ולא נשמר דבר.");
      const text = "בקשת רישום לישיבה\n" + $$("[name]", reg).filter(f => f.value).map(f => `${$(`label[for=${f.id}]`).textContent}: ${f.value}`).join("\n");
      location.href = c.whatsapp ? link.whatsapp(c.whatsapp) + "?text=" + encodeURIComponent(text) : link.email(c.email) + "?subject=" + encodeURIComponent("רישום לישיבה") + "&body=" + encodeURIComponent(text);
    });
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
      sum.textContent = v ? `${Number(v).toLocaleString("he-IL")} ₪ ${m === "monthly" ? "בכל חודש" : "בתרומה חד־פעמית"}` : "נא לבחור סכום";
    };
    other.addEventListener("input", () => { if (other.value) $$("input[name=amount]").forEach(r => r.checked = false); upd(); });
    form.addEventListener("change", e => { if (e.target.name === "amount") other.value = ""; upd(); });
    form.addEventListener("submit", e => { e.preventDefault(); if (S.demo) return say(form, "הדגמה: כאן ייפתח עמוד התשלום המאובטח של הישיבה. לא בוצע חיוב ולא נשלח דבר."); if (d.url) window.open(d.url, "_blank", "noopener"); });
    upd();
    if (S.demo) $("#demo-note").hidden = false; else if (!d.url) { go.disabled = true; $("#demo-note").hidden = false; } else $("#pay-note").hidden = false;
    const b = d.bank;
    if (b.account) $("#bank").textContent = `${b.name}, סניף ${b.branch}, חשבון ${b.account}, על שם ${b.owner}`;
    if (d.taxNote) { $("#tax").textContent = d.taxNote; $("#tax").hidden = false; }
  }
})();
