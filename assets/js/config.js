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
    { type: "image", src: "assets/gallery/klali.jpg", caption: "שיעור כללי" },
    { type: "image", src: "assets/gallery/shavuot.jpg", caption: "בהיכל הישיבה" },
    { type: "image", src: "assets/gallery/shiur.jpg", caption: "שיעור" },
    { type: "image", src: "assets/gallery/salim.jpg", caption: "מרן הגר״א סלים בשיעור כללי" },
    { type: "image", src: "assets/gallery/rabbis-dance.jpg", caption: "רבני הישיבה בריקוד" },
    { type: "image", src: "assets/gallery/siyum.jpg", caption: "ריקוד לאחר סיום מסכת" },
    { type: "image", src: "assets/gallery/parents.jpg", caption: "כנס הורים" },
    { type: "image", src: "assets/gallery/chanuka.jpg", caption: "מסיבת חנוכה" },
    { type: "image", src: "assets/gallery/entrance.jpg", caption: "בכניסה לישיבה" },
    { type: "image", src: "assets/gallery/midrash.jpg", caption: "בית המדרש" },
    { type: "image", src: "assets/gallery/dining.jpg", caption: "חדר האוכל" },
    { type: "image", src: "assets/gallery/dorm.jpg", caption: "הפנימייה" },
    { type: "image", src: "assets/gallery/kollel.jpg", caption: "הכולל" },
    { type: "image", src: "assets/gallery/evening.jpg", caption: "כולל ערב" },
    { type: "image", src: "assets/gallery/gathering.jpg", caption: "כינוס אברכים" },
    { type: "image", src: "assets/gallery/hakafot.jpg", caption: "הקפות בבית הכנסת" },
    { type: "image", src: "assets/gallery/torah.jpg", caption: "הכנסת ספר תורה" },
    { type: "image", src: "assets/gallery/ramram.jpg", caption: "הרה״צ רבי עמרם אביטן זצ״ל" },
    { type: "image", src: "assets/gallery/building.jpg", caption: "בניין המוסדות" }
  ],
  galleryExamples: [
    "היכל בית המדרש", "שיעור כללי", "כנס היסוד, ניסן תשפ״ג",
    "ביקור גדולי ישראל", "חדרי השיעורים", "הפנימייה"
  ]
};
