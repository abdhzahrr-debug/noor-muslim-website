/* ===== إعدادات سهلة التعديل ===== */
const CONFIG = {
  version: "1.0",              // رقم الإصدار
  updated: "2026-12-16",       // تاريخ آخر تحديث (YYYY-MM-DD)
  apkUrl: "https://www.mediafire.com/file/azbklp1d57vht8y/Noor-Almuslim.apk/file",
  screenshots: [
    { file: "home.jpg", title: "الرئيسية", desc: "واجهة نور المسلم ومواقيت الصلاة" },
    { file: "prayer-alerts.jpg", title: "تنبيهات الصلاة", desc: "تحكم في تنبيهات الصلاة والتذكير" },
    { file: "services.jpg", title: "خدمات التطبيق", desc: "كل أدواتك الإيمانية في مكان واحد" },
    { file: "daily-goals.jpg", title: "خطواتك الإيمانية", desc: "تابع مهامك وإنجازك اليومي" },
    { file: "quran.jpg", title: "المصحف الشريف", desc: "قراءة القرآن الكريم بواجهة مريحة" },
    { file: "tasbeeh.jpg", title: "السبحة الإلكترونية", desc: "عداد ذكر بتصميم هادئ" },
    { file: "recitation.jpg", title: "مشغل التلاوة", desc: "استمع لتلاواتك وتحكم في التشغيل" },
    { file: "reciters.jpg", title: "اختيار القارئ", desc: "مجموعة من القراء للاختيار" },
    { file: "qibla.jpg", title: "اتجاه القبلة", desc: "بوصلة تساعدك على معرفة اتجاه القبلة" },
    { file: "hadith.jpg", title: "الحديث الشريف", desc: "اقرأ الأحاديث وشاركها" }
  ],
  links: [                     // روابط التواصل: أضف روابطك الحقيقية هنا
    // { label: "GitHub", url: "https://github.com/USERNAME" },
  ]
};

const $ = (s, r = document) => r.querySelector(s);
const toast = m => { const t = $("#toast"); t.textContent = m; t.classList.add("on"); setTimeout(() => t.classList.remove("on"), 2200); };

// الإصدار والتاريخ
const dateAr = new Date(CONFIG.updated + "T00:00:00").toLocaleDateString("ar-EG", { year: "numeric", month: "long", day: "numeric" });
document.querySelectorAll("[data-v=version]").forEach(e => e.textContent = CONFIG.version);
document.querySelectorAll("[data-v=date]").forEach(e => e.textContent = dateAr);

// أزرار التنزيل والتحديث
document.querySelectorAll("[data-apk]").forEach(a => {
  a.href = CONFIG.apkUrl; a.target = "_blank"; a.rel = "noopener";
  a.addEventListener("click", () => toast(a.textContent.includes("تحديث") ? "جارٍ فتح أحدث إصدار…" : "جارٍ فتح صفحة التنزيل…"));
});

// التاريخ اليوم (هجري وميلادي) من المتصفح
const now = new Date();
try {
  $("#hijri").textContent = now.toLocaleDateString("ar-SA-u-ca-islamic-umalqura", { day: "numeric", month: "long", year: "numeric" });
} catch { $("#hijri").textContent = "—"; }
$("#greg").textContent = now.toLocaleDateString("ar-EG", { day: "numeric", month: "long", year: "numeric" });

// معرض لقطات التطبيق
const shots = $("#shots");
CONFIG.screenshots.forEach((item, i) => {
  const d = document.createElement("article");
  d.className = "shot-card";
  const frame = document.createElement("div");
  frame.className = "phone-frame";
  const im = new Image();
  im.src = "images/" + item.file;
  im.alt = item.title + " — تطبيق نور المسلم";
  im.loading = "lazy";
  im.decoding = "async";
  im.onerror = () => d.remove();
  frame.append(im);
  const caption = document.createElement("div");
  caption.className = "shot-caption";
  const number = document.createElement("span");
  number.className = "shot-number";
  number.textContent = String(i + 1).padStart(2, "0");
  const text = document.createElement("div");
  const title = document.createElement("h3");
  title.textContent = item.title;
  const desc = document.createElement("p");
  desc.textContent = item.desc;
  text.append(title, desc);
  caption.append(number, text);
  d.append(frame, caption);
  shots.append(d);
});

// روابط التذييل
const links = $("#links");
CONFIG.links.forEach(l => { const a = document.createElement("a"); a.href = l.url; a.textContent = l.label; a.target = "_blank"; a.rel = "noopener"; links.append(a); });
if (!CONFIG.links.length) links.innerHTML = '<a href="#download">تنزيل التطبيق</a><a href="#about">عن المطوّر</a>';
$("#year").textContent = now.getFullYear();

// مشاركة الموقع
$("#share").addEventListener("click", async () => {
  const data = { title: "نور المسلم", text: "نور يرافق يومك — حمّل تطبيق نور المسلم", url: location.href };
  try {
    if (navigator.share) await navigator.share(data);
    else { await navigator.clipboard.writeText(location.href); toast("تم نسخ رابط الموقع"); }
  } catch (e) { if (e.name !== "AbortError") { prompt("انسخ الرابط:", location.href); } }
});

// شريط التنقل
const nav = $("#nav");
addEventListener("scroll", () => nav.classList.toggle("solid", scrollY > 40), { passive: true });
