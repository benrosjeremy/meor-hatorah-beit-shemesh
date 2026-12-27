/* ==========================================================================
   קובץ ההגדרות של האתר – זה הקובץ היחיד שצריך לערוך ברוב המקרים.
   שדה ריק ("") מוצג באתר כ"יעודכן בקרוב", או שאינו מוצג כלל.
   ========================================================================== */
window.SITE = {
  // הדגמה: מציג פרטים לדוגמה, ורישום ותרומה לא שולחים דבר. כשיש פרטים אמיתיים, למלא אותם ב־contact ולהחליף ל־false.
  demo: true,
  demoContact: { phone: "02-555-0123", fax: "02-555-0124", email: "office@example.org", whatsapp: "050-555-0123", address: "רחוב לדוגמה 1, בית שמש", hours: "ימים א׳ עד ה׳, 9:00 עד 14:00" },
  // כל עוד true, מוצג בראש כל עמוד פס "טיוטה". אחרי אישור הישיבה לשנות ל־false.
  draft: true,

  contact: {
    phone: "",      // לדוגמה: "02-0000000"
    fax: "",
    email: "",
    whatsapp: "",   // מספר בינלאומי בלי + ובלי מקפים, לדוגמה: "972500000000"
    address: "",    // רחוב ומספר, בית שמש
    hours: ""       // שעות מענה במזכירות
  },

  donate: {
    // הקישור לעמוד הסליקה של הישיבה (נדרים פלוס, קהילות וכדומה).
    // כל עוד השדה ריק, כפתור התרומה מוצג כדוגמה ואינו פעיל.
    url: "",
    amounts: [100, 180, 360, 720, 1800],
    bank: { name: "", branch: "", account: "", owner: "" },
    taxNote: ""     // לדוגמה: נוסח אישור סעיף 46, רק אם קיים לעמותה
  },

  // תמונות וסרטונים. שמים את הקבצים בתיקייה assets/gallery ומוסיפים כאן שורה:
  //   { type: "image",   src: "assets/gallery/01.jpg", caption: "היכל בית המדרש" },
  //   { type: "video",   src: "assets/gallery/kenes.mp4", caption: "כנס היסוד" },
  //   { type: "youtube", id: "XXXXXXXXXXX", caption: "שיעור כללי" },
  // כל עוד הרשימה ריקה מוצגות מסגרות לדוגמה.
  gallery: [
    { type: "image", src: "assets/gallery/v1.jpg", caption: "היכל בית המדרש, אלול תשפ״ו" },
    { type: "image", src: "assets/gallery/v2.jpg", caption: "ביקור הגר״ד כהן, אלול תשפ״ו" },
    { type: "image", src: "assets/gallery/e28.jpg", caption: "כנס היסוד, ניסן תשפ״ג" },
    { type: "image", src: "assets/gallery/e04.jpg", caption: "במעונו של מרן הגרי״ג אדלשטיין זצוק״ל" },
    { type: "image", src: "assets/gallery/e39.jpg", caption: "ריקודים בכנס היסוד" },
    { type: "image", src: "assets/gallery/e38.jpg", caption: "נושאים דברים בכנס היסוד" },
    { type: "image", src: "assets/gallery/e26.jpg", caption: "הקהל בכנס היסוד" },
    { type: "image", src: "assets/gallery/e30.jpg", caption: "שולחן הכבוד בכנס היסוד" },
    { type: "image", src: "assets/gallery/e01.jpg", caption: "שמחה של תורה" }
  ],
  galleryExamples: [
    "היכל בית המדרש", "שיעור כללי", "כנס היסוד, ניסן תשפ״ג",
    "ביקור גדולי ישראל", "חדרי השיעורים", "הפנימייה"
  ]
};
