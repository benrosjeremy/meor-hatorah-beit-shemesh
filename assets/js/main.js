(() => {
  const S = window.SITE, $ = (q, r = document) => r.querySelector(q), $$ = (q, r = document) => [...r.querySelectorAll(q)];
  const L = document.documentElement.lang, BASE = document.documentElement.dataset.base || "";
  const T = {
    he: { draft: "טיוטה לעיון, טרם אושרה על ידי הישיבה", loc: "he-IL", ex: "לדוגמה", soon: "יעודכן בקרוב", send: "שליחת הודעה", open: "פתיחה: ", required: "נא למלא שדה זה",
      regDemo: "הדגמה: הטופס מולא בהצלחה. באתר האמיתי הוא יישלח למזכירות, וכאן לא נשלח ולא נשמר דבר.", regText: "בקשת רישום לישיבה", regSubject: "רישום לישיבה",
      donDemo: "הדגמה: כאן ייפתח עמוד התשלום המאובטח של הישיבה. לא בוצע חיוב ולא נשלח דבר.", monthly: "בכל חודש", once: "בתרומה חד־פעמית", choose: "נא לבחור סכום",
      bank: b => `${b.name}, סניף ${b.branch}, חשבון ${b.account}, על שם ${b.owner}` },
    fr: { draft: "Version provisoire, non approuvée", loc: "fr-FR", ex: "exemple", soon: "à venir", send: "Envoyer un message", open: "Agrandir : ", required: "Veuillez remplir ce champ",
      regDemo: "Démonstration : le formulaire est bien rempli. Sur le site définitif il sera envoyé au secrétariat ; ici, rien n’est envoyé ni conservé.", regText: "Demande d’inscription à la yéchiva", regSubject: "Inscription à la yéchiva",
      donDemo: "Démonstration : la page de paiement sécurisée s’ouvrira ici. Aucun montant n’a été prélevé et rien n’a été envoyé.", monthly: "par mois", once: "en don unique", choose: "Veuillez choisir un montant",
      bank: b => `${b.name}, agence ${b.branch}, compte ${b.account}, au nom de ${b.owner}` },
    en: { draft: "Draft for review, not yet approved", loc: "en-GB", ex: "sample", soon: "coming soon", send: "Send a message", open: "Enlarge: ", required: "Please fill in this field",
      regDemo: "Demonstration: the form is complete. On the live site it will be sent to the office; here nothing is sent or stored.", regText: "Application to the Yeshiva", regSubject: "Yeshiva application",
      donDemo: "Demonstration: the secure payment page will open here. No charge was made and nothing was sent.", monthly: "every month", once: "one-time", choose: "Please choose an amount",
      bank: b => `${b.name}, branch ${b.branch}, account ${b.account}, in the name of ${b.owner}` }
  }[L];
  const tr = (o, k) => (o[L] && o[L][k]) || o[k];
  const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text) n.textContent = text; return n; };

  if (S.draft) document.body.prepend(el("p", "draft", T.draft));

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
    const part = (loc, k) => new Intl.DateTimeFormat(loc + "-u-ca-hebrew-nu-latn", { timeZone: tz, day: "numeric", month: "long", year: "numeric", weekday: "long" }).formatToParts(now).find(x => x.type === k).value;
    if (L === "he") {
      const iso = new Intl.DateTimeFormat("en-CA", { timeZone: tz }).format(now), d = new Date(iso + "T00:00:00Z");
      d.setUTCDate(d.getUTCDate() + 6 - d.getUTCDay());
      const par = (window.PARASHA || {})[d.toISOString().slice(0, 10)];
      luach.textContent = `${part("he-IL", "weekday")}, ${gem(+part("he-IL", "day"))} ב${part("he-IL", "month").replace(/^ב/, "")} ${gem(+part("he-IL", "year") % 1000)}${par ? " · " + par : ""}`;
    } else {
      // שם החודש העברי בתעתיק אנגלי; ביום בשבוע בשפת העמוד
      luach.textContent = `${part(T.loc, "weekday")} · ${part("en-GB", "day")} ${part("en-GB", "month")} ${part("en-GB", "year")}`;
    }
  } catch { luach.textContent = ""; }

  const say = (f, text) => {
    let n = $(".demo-msg", f);
    if (!n) { n = el("p", "note demo-msg"); n.setAttribute("role", "status"); f.append(n); }
    n.textContent = text; n.scrollIntoView({ block: "nearest" });
  };

  // פרטי קשר
  const c = S.contact, link = { phone: v => "tel:" + v.replace(/[^\d+]/g, ""), email: v => "mailto:" + v, whatsapp: v => "https://wa.me/" + v };
  $$("[data-contact]").forEach(n => {
    const k = n.dataset.contact, v = tr(c, k);
    if (S.demo) { n.replaceChildren(el("bdi", "", tr(S.demoContact, k)), ` (${T.ex})`); return; }
    if (!v) { n.textContent = T.soon; n.classList.add("soon"); return; }
    if (!link[k]) { n.textContent = v; return; }
    const a = el("a", "", k === "whatsapp" ? T.send : v); a.href = link[k](v); if (k !== "whatsapp") a.dir = "ltr"; n.replaceChildren(a);
  });

  // תרומה ישירה למוסד, וחיוג למזכירות
  $$("[data-give]").forEach(a => {
    if (!S.donate.url) return;
    const u = new URL(S.donate.url);
    u.searchParams.set("groupe", S.donate.groups[a.dataset.give]);
    if (L !== "he") u.searchParams.set("Language", "en");
    a.href = u.href.replace(/\+/g, "%20");
  });
  $$("[data-call]").forEach(a => { if (c.phone) a.href = link.phone(c.phone); });

  // הגדלת תמונה בדף הישיבה
  $$(".yph").forEach(b => b.addEventListener("click", () => {
    const i = el("img"), dlg = $("#lightbox"); i.src = BASE + b.dataset.full; i.alt = b.getAttribute("aria-label");
    $("#stage").replaceChildren(i, el("p", "", i.alt)); dlg.showModal();
  }));
  if ($(".yph")) $("#lightbox").addEventListener("click", e => { if (e.target.id === "lightbox") e.target.close(); });

  // סימון הפרק הנוכחי
  const toc = $$(".ytoc a");
  if (toc.length) {
    const mark = () => {
      let on = 0; $$(".ych").forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * .4) on = i; });
      toc.forEach((a, i) => i === on ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    };
    addEventListener("scroll", mark, { passive: true }); mark();
  }

  // גלריה
  const grid = $("#gallery");
  if (grid) {
    const dlg = $("#lightbox"), stage = $("#stage");
    if (!S.gallery.length) {
      $("#gallery-note").hidden = false;
      (S.galleryExamples[L] || S.galleryExamples).forEach(t => { const f = el("figure", "ph"); f.append(el("div", "ph-frame"), el("figcaption", "", t)); grid.append(f); });
    }
    S.gallery.forEach(item => {
      const g = { ...item, caption: item[L] || item.caption, src: item.src && BASE + item.src };
      const f = el("figure"), b = el("button", "thumb"); b.type = "button"; b.setAttribute("aria-label", T.open + g.caption);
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
    $$("[required]", reg).forEach(f => {
      f.addEventListener("invalid", () => f.setCustomValidity(f.value ? "" : T.required));
      f.addEventListener("input", () => f.setCustomValidity(""));
    });
    reg.addEventListener("submit", e => {
      e.preventDefault();
      if (S.demo) return say(reg, T.regDemo);
      const text = T.regText + "\n" + $$("[name]", reg).filter(f => f.value).map(f => `${$(`label[for=${f.id}]`).textContent}: ${f.value}`).join("\n");
      location.href = c.whatsapp ? link.whatsapp(c.whatsapp) + "?text=" + encodeURIComponent(text) : link.email(c.email) + "?subject=" + encodeURIComponent(T.regSubject) + "&body=" + encodeURIComponent(text);
    });
  }

  // תרומות
  const form = $("#donate-form");
  if (form) {
    const d = S.donate, box = $("#amounts"), other = $("#other"), go = $("#donate-go"), sum = $("#donate-sum");
    d.amounts.forEach((a, i) => {
      const l = el("label", "chip"), r = el("input"); r.type = "radio"; r.name = "amount"; r.value = a; r.checked = i === 1;
      l.append(r, el("span", "", "₪" + a.toLocaleString(T.loc))); box.append(l);
    });
    const upd = () => {
      const r = $("input[name=amount]:checked"), v = other.value || (r && r.value), m = $("input[name=freq]:checked").value;
      sum.textContent = v ? `${Number(v).toLocaleString(T.loc)} ₪ ${m === "monthly" ? T.monthly : T.once}` : T.choose;
    };
    other.addEventListener("input", () => { if (other.value) $$("input[name=amount]").forEach(r => r.checked = false); upd(); });
    form.addEventListener("change", e => { if (e.target.name === "amount") other.value = ""; upd(); });
    form.addEventListener("submit", e => { e.preventDefault(); if (!d.url) return say(form, T.donDemo);
      const u = new URL(d.url), v = other.value || $("input[name=amount]:checked")?.value, g = $("#target").value;
      if (g) u.searchParams.set("groupe", g);
      if (v) u.searchParams.set("Amount", v);
      u.searchParams.set($("input[name=freq]:checked").value === "monthly" ? "KevaDefault" : "NormalDefault", "1");
      if (L !== "he") u.searchParams.set("Language", "en");
      // נדרים פלוס קורא רווח רק כ־%20
      location.href = u.href.replace(/\+/g, "%20");
    });
    upd();
    if (d.url) $("#pay-note").hidden = false; else { $("#demo-note").hidden = false; go.disabled = !S.demo; }
    const b = d.bank;
    if (b.account) $("#bank").textContent = T.bank(b);
    if (d.taxNote) { $("#tax").textContent = tr(d, "taxNote"); $("#tax").hidden = false; }
  }
})();
