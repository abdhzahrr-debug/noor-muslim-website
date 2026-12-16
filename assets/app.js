/* ===== إعدادات سهلة التعديل ===== */
const CONFIG = {
  version: "1.0",              // رقم الإصدار
  updated: "2026-12-16",       // تاريخ آخر تحديث (YYYY-MM-DD)
  apkUrl: "https://www.mediafire.com/file/8jjmsjhcru2ajtr/Noor_AlMuslim.apk/file",
  screenshots: ["screen-1.jpg","screen-2.jpg","screen-3.jpg","screen-4.jpg","screen-5.jpg","screen-6.jpg","screen-7.jpg","screen-8.jpg","screen-9.jpg"], // أسماء الصور داخل images/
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

// لقطات الشاشة (من images/)
const shots = $("#shots");
if (CONFIG.screenshots.length) {
  CONFIG.screenshots.forEach((f, i) => {
    const d = document.createElement("div"); d.className = "shot";
    const im = new Image(); im.src = "images/" + f; im.alt = "لقطة من تطبيق نور المسلم رقم " + (i + 1); im.loading = "lazy";
    im.onerror = () => d.remove();
    d.append(im); shots.append(d);
  });
} else {
  shots.innerHTML = '<p class="empty">ضع لقطات التطبيق في مجلد images/ ثم أضف أسماءها في CONFIG.screenshots داخل assets/app.js</p>';
}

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
