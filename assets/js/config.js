/* ==========================================================================
   קובץ ההגדרות של האתר – זה הקובץ היחיד שצריך לערוך ברוב המקרים.
   שדה ריק ("") מוצג באתר כ"יעודכן בקרוב", או שאינו מוצג כלל.
   ========================================================================== */
window.SITE = {
  // הדגמה: מציג פרטים לדוגמה, ורישום ותרומה לא שולחים דבר. כשיש פרטים אמיתיים, למלא אותם ב־contact ולהחליף ל־false.
  demo: false,
  demoContact: { phone: "02-555-0123", fax: "02-555-0124", email: "office@example.org", whatsapp: "050-555-0123", address: "רחוב לדוגמה 1, בית שמש", hours: "ימים א׳ עד ה׳, 9:00 עד 14:00",
    fr: { address: "1, rue Exemple, Beit Shemesh", hours: "Du dimanche au jeudi, de 9 h à 14 h" },
    en: { address: "1 Example Street, Beit Shemesh", hours: "Sunday to Thursday, 9:00 to 14:00" } },
  // כל עוד true, מוצג בראש כל עמוד פס "טיוטה". אחרי אישור הישיבה לשנות ל־false.
  draft: true,

  // הפרטים מהפרוספקט של המוסדות. שדה ריק מוסתר בתחתית העמוד.
  contact: {
    phone: "+972 52-762-4446",
    email: "a0527624446@gmail.com",
    whatsapp: "",   // בלי וואטסאפ. בקשות הרישום נפתחות כהודעת דוא״ל
    address: "נהר הירדן 106, רמת בית שמש",
    fax: "",
    hours: "",
    fr: { address: "106, rue Nahar HaYarden, Ramat Beit Shemesh" },
    en: { address: "106 Nahar HaYarden Street, Ramat Beit Shemesh" }
  },

  donate: {
    // עמוד התרומות של המוסדות בנדרים פלוס. היעד, הסכום והוראת הקבע מצורפים לקישור.
    // אם השדה ריק, כפתור התרומה מוצג כדוגמה ואינו פעיל.
    url: "https://www.matara.pro/nedarimplus/online/?mosad=7013369",
    amounts: [100, 180, 360, 720, 1800],
    // שמות היעדים כפי שהם מופיעים בנדרים פלוס, לכפתורי תרומה ישירה
    groups: { yeshiva: "ישיבת מאור התורה לצעירים", shul: "בית כנסת נווה אשר", kollel: "כולל נווה אשר" },
    bank: { name: "", branch: "", account: "", owner: "" },
    taxNote: "מוכר לצרכי מס לפי סעיף 46",   // כפי שמופיע בעמוד נדרים פלוס של המוסדות
    fr: { taxNote: "Reçu reconnu fiscalement en Israël (article 46)" },
    en: { taxNote: "Tax-deductible in Israel (section 46)" }
  },

  // תמונות וסרטונים. שמים את הקבצים בתיקייה assets/gallery ומוסיפים כאן שורה:
  //   { type: "image",   src: "assets/gallery/01.jpg", caption: "היכל בית המדרש" },
  //   { type: "video",   src: "assets/gallery/kenes.mp4", caption: "כנס היסוד" },
  //   { type: "youtube", id: "XXXXXXXXXXX", caption: "שיעור כללי" },
  // caption הוא הכיתוב בעברית, fr בצרפתית, en באנגלית.
  // כל עוד הרשימה ריקה מוצגות מסגרות לדוגמה.
  gallery: [
    { type: "image", src: "assets/gallery/klali.jpg", caption: "שיעור כללי", fr: "Cours général", en: "General shiur" },
    { type: "image", src: "assets/gallery/shavuot.jpg", caption: "בהיכל הישיבה", fr: "Dans la salle d’étude", en: "In the study hall" },
    { type: "image", src: "assets/gallery/shiur.jpg", caption: "שיעור", fr: "Un cours", en: "A shiur" },
    { type: "image", src: "assets/gallery/salim.jpg", caption: "מרן הגר״א סלים בשיעור כללי", fr: "Le Rav Salim lors d’un cours général", en: "Rav Salim delivering a general shiur" },
    { type: "image", src: "assets/gallery/rabbis-dance.jpg", caption: "רבני הישיבה בריקוד", fr: "Les rabbanim de la yéchiva dansent", en: "The Yeshiva’s rabbanim dancing" },
    { type: "image", src: "assets/gallery/siyum.jpg", caption: "ריקוד לאחר סיום מסכת", fr: "Danse à l’occasion d’un siyoum", en: "Dancing after completing a tractate" },
    { type: "image", src: "assets/gallery/parents.jpg", caption: "כנס הורים", fr: "Réunion de parents", en: "Parents’ gathering" },
    { type: "image", src: "assets/gallery/chanuka.jpg", caption: "מסיבת חנוכה", fr: "Fête de Hanouka", en: "Chanukah party" },
    { type: "image", src: "assets/gallery/entrance.jpg", caption: "בכניסה לישיבה", fr: "À l’entrée de la yéchiva", en: "At the Yeshiva entrance" },
    { type: "image", src: "assets/gallery/midrash.jpg", caption: "בית המדרש", fr: "Le beit midrach", en: "The beit midrash" },
    { type: "image", src: "assets/gallery/dining.jpg", caption: "חדר האוכל", fr: "Le réfectoire", en: "The dining room" },
    { type: "image", src: "assets/gallery/dorm.jpg", caption: "הפנימייה", fr: "L’internat", en: "The dormitory" },
    { type: "image", src: "assets/gallery/kollel.jpg", caption: "הכולל", fr: "Le kollel", en: "The kollel" },
    { type: "image", src: "assets/gallery/evening.jpg", caption: "כולל ערב", fr: "Kollel du soir", en: "Evening kollel" },
    { type: "image", src: "assets/gallery/gathering.jpg", caption: "כינוס אברכים", fr: "Rassemblement des avrekhim", en: "Gathering of avreichim" },
    { type: "image", src: "assets/gallery/hakafot.jpg", caption: "הקפות בבית הכנסת", fr: "Hakafot à la synagogue", en: "Hakafot at the synagogue" },
    { type: "image", src: "assets/gallery/torah.jpg", caption: "הכנסת ספר תורה", fr: "Intronisation d’un Séfer Torah", en: "Welcoming a Torah scroll" },
    { type: "image", src: "assets/gallery/ramram.jpg", caption: "הרה״צ רבי עמרם אביטן זצ״ל", fr: "Rabbi Amram Abitan zatsal", en: "Rabbi Amram Avitan zt”l" },
    { type: "image", src: "assets/gallery/building.jpg", caption: "בניין המוסדות", fr: "Le bâtiment des institutions", en: "The institutions’ building" }
  ],
  galleryExamples: [
    "היכל בית המדרש", "שיעור כללי", "כנס היסוד, ניסן תשפ״ג",
    "ביקור גדולי ישראל", "חדרי השיעורים", "הפנימייה"
  ]
};
