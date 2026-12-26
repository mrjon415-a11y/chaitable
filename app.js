"use strict";
/* Mehfil app — i18n.js (dictionary) aur api.js (API base/helpers) ke baad load hota hai. */
const HOTELS = [
  {name:"Pak Continental Hotel & Restaurant", slug:"pak-continental-hotel-restaurant", city:"jauharabad", area:"DC Office ke qareeb", note:{roman:"Family hall, BBQ — group ke liye best",en:"Family hall, BBQ — best for groups",ur:"فیملی ہال، باربی کیو — گروپ کے لیے بہترین"}, lat:32.2935, lng:72.2760},
  {name:"Al Usmania Restaurant", slug:"al-usmania-restaurant", city:"jauharabad", area:"Mianwali Road, Punjab College ke qareeb", note:{roman:"Bara restaurant, family baith sakti hai",en:"Big restaurant, family seating",ur:"بڑا ریسٹورنٹ، فیملی بیٹھ سکتی ہے"}, lat:32.29468, lng:72.249742},
  {name:"Biryani House", slug:"biryani-house", city:"jauharabad", area:"Main Bazar Road", note:{roman:"Bazaar ke beech, sab ko mil jayega",en:"In the bazaar, easy to find",ur:"بازار کے بیچ، سب کو مل جائے گا"}, lat:32.287237, lng:72.280136},
  {name:"Niazi Hotel", slug:"niazi-hotel", city:"jauharabad", area:"Jauharabad", note:{roman:"Purana mashhoor hotel",en:"Old, well-known hotel",ur:"پرانا مشہور ہوٹل"}, lat:32.283327, lng:72.287539},
  {name:"UK Hotel", slug:"uk-hotel", city:"jauharabad", area:"Civil Lines", note:{roman:"Civil Lines side, sukoon wali jagah",en:"Civil Lines side, quiet place",ur:"سول لائنز سائیڈ، سکون والی جگہ"}, lat:32.2960, lng:72.2700},
  {name:"Style Restaurant", slug:"style-restaurant", city:"jauharabad", area:"Jauharabad", note:{roman:"Roghni naan mashhoor hai",en:"Famous for roghni naan",ur:"روغنی نان مشہور ہے"}, lat:32.2900, lng:72.2820},
  {name:"KBR Khushab", slug:"kbr-khushab", city:"khushab", area:"Jauharabad Road, Khushab", note:{roman:"Raat der tak khula, bara hall",en:"Open late, big hall",ur:"رات دیر تک کھلا، بڑا ہال"}, lat:32.2980, lng:72.3300},
  {name:"New Al-Shams Restaurant (Mianwali Road)", slug:"new-al-shams-restaurant", city:"khushab", area:"Khushab–Mianwali Road", note:{roman:"Road side mashhoor hotel, karak chai",en:"Well-known roadside hotel, strong chai",ur:"روڈ سائیڈ مشہور ہوٹل، کڑک چائے"}, lat:32.3000, lng:72.3400},
  {name:"Khan Hotel", slug:"khan-hotel", city:"khushab", area:"Sargodha–Mianwali Road, Khushab", note:{roman:"Main road par, asani se milega",en:"On the main road, easy to reach",ur:"مین روڈ پر، آسانی سے ملے گا"}, lat:32.2950, lng:72.3520},
  /* Khushab naye 7 (user demand 2026-12-25, search listing se): partner nahi,
     phone public nahi, hours listing ke mutabiq — jaane se pehle confirm.
     Al-Shamas ke coordinates diye gaye thay, baaki pin area ke qareebi hain. */
  {name:"Al-Shamas Hotel (Old Bus Stand)", slug:"al-shamas-hotel-old-bus-stand", city:"khushab", area:"Old Bus Stand ke samne, Khushab", note:{roman:"Family restaurant, continental khana (listing ke mutabiq)",en:"Family restaurant, continental food (per listing)",ur:"فیملی ریسٹورنٹ، کانٹی نینٹل کھانا (فہرست کے مطابق)"}, hours:{roman:"Listing ke mutabiq 11am–11pm, jaane se pehle confirm kar lo",en:"Per listing 11am–11pm — confirm before you go",ur:"فہرست کے مطابق 11am–11pm، جانے سے پہلے تصدیق کر لو"}, lat:32.297623, lng:72.349277},
  {name:"Khan Biryani House", slug:"khan-biryani-house", city:"khushab", area:"Kalma Chowk, Khushab", note:{roman:"Biryani mashhoor hai",en:"Known for biryani",ur:"بریانی مشہور ہے"}, hours:{roman:"Listing ke mutabiq 10am–10pm, jaane se pehle confirm kar lo",en:"Per listing 10am–10pm — confirm before you go",ur:"فہرست کے مطابق 10am–10pm، جانے سے پہلے تصدیق کر لو"}, lat:32.2965, lng:72.3465},
  {name:"Foodmine", slug:"foodmine", city:"khushab", area:"Karamabad CNG Station, Sargodha Road, Sabzi Mandi ke qareeb, Khushab", note:{roman:"Sargodha Road par khane ki jagah",en:"Eating place on Sargodha Road",ur:"سرگودھا روڈ پر کھانے کی جگہ"}, lat:32.2935, lng:72.3550},
  {name:"Amin Dhodha House", slug:"amin-dhodha-house", city:"khushab", area:"Old Bus Stand, Allied Bank ke samne, Khushab", note:{roman:"Dhodha mithaas, chai ke saath",en:"Dhodha sweet, good with chai",ur:"ڈھوڈا مٹھاس، چائے کے ساتھ"}, lat:32.2970, lng:72.3485},
  {name:"Jhal Chkiyan Taste", slug:"jhal-chkiyan-taste", city:"khushab", area:"78WW+949 area, Khushab", note:{roman:"Daal aur chicken broast",en:"Daal and chicken broast",ur:"دال اور چکن بروسٹ"}, hours:{roman:"Listing ke mutabiq 24 ghante khula, jaane se pehle confirm kar lo",en:"Per listing open 24 hours — confirm before you go",ur:"فہرست کے مطابق 24 گھنٹے کھلا، جانے سے پہلے تصدیق کر لو"}, lat:32.2920, lng:72.3380},
  {name:"Jhaal Chakian Ki Mashoor Daal", slug:"jhaal-chakian-ki-mashoor-daal", city:"khushab", area:"Sargodha–Mianwali Road, Khushab", note:{roman:"Mashoor daal, karak chai",en:"Famous daal, strong chai",ur:"مشہور دال، کڑک چائے"}, hours:{roman:"Listing ke mutabiq 9am–5pm, Jumma band — jaane se pehle confirm kar lo",en:"Per listing 9am–5pm, closed Friday — confirm before you go",ur:"فہرست کے مطابق 9am–5pm، جمعہ بند — جانے سے پہلے تصدیق کر لو"}, lat:32.2910, lng:72.3360},
  {name:"Haji Khurram Shahzad Lahori Dahi Bhally", slug:"haji-khurram-shahzad-lahori-dahi-bhally", city:"khushab", area:"Mianwali Road, Khushab", note:{roman:"Dahi bhallay aur chaat",en:"Dahi bhallay and chaat",ur:"دہی بھلے اور چاٹ"}, hours:{roman:"Listing ke mutabiq 9am–9pm, jaane se pehle confirm kar lo",en:"Per listing 9am–9pm — confirm before you go",ur:"فہرست کے مطابق 9am–9pm، جانے سے پہلے تصدیق کر لو"}, lat:32.2990, lng:72.3420},
  /* User ne khud bataye 2026-12-25: Quetta chai wale dono adday */
  {name:"Quetta Khushab Cafe (New Adda)", slug:"quetta-khushab-cafe-new-adda", city:"khushab", area:"New Adda, Khushab", note:{roman:"Quetta wali karak doodh patti chai, adda par baithne ki jagah",en:"Quetta-style strong doodh patti chai at the adda",ur:"کوئٹہ والی کڑک دودھ پتی چائے، اڈے پر بیٹھنے کی جگہ"}, lat:32.2960, lng:72.3440},
  {name:"Quetta Khushab Cafe (Purana Adda)", slug:"quetta-khushab-cafe-purana-adda", city:"khushab", area:"Purana Adda, Khushab", note:{roman:"Quetta wali karak doodh patti chai, purana adda",en:"Quetta-style strong doodh patti chai, old adda",ur:"کوئٹہ والی کڑک دودھ پتی چائے، پرانا اڈا"}, lat:32.2985, lng:72.3475},
];
const AREAS = {
  jauharabad:["Main Bazaar","Satellite Town","Civil Lines / Officers Colony","Model Town","Ghalla Mandi","Railway Station","DHQ Hospital Road","Khushab Road","Mianwali Road","Stadium Road","Bus Stand"],
  khushab:["Main Bazaar Khushab","Station Road","Jauharabad Road","Sargodha Road","Canal Road","THQ Hospital Road","Stadium Side","Purana Khushab","Bus Stand Khushab"],
};
const CITIES_PK = [
  ["karachi","Karachi",24.861,67.001],
  ["lahore","Lahore",31.55,74.344],
  ["islamabad","Islamabad",33.729,73.093],
  ["rawalpindi","Rawalpindi",33.598,73.044],
  ["faisalabad","Faisalabad",31.45,73.135],
  ["multan","Multan",30.158,71.524],
  ["peshawar","Peshawar",34.016,71.579],
  ["quetta","Quetta",30.18,66.975],
  ["gujranwala","Gujranwala",32.188,74.194],
  ["sialkot","Sialkot",32.494,74.522],
  ["hyderabad","Hyderabad",25.396,68.357],
  ["bahawalpur","Bahawalpur",29.395,71.684],
  ["sargodha","Sargodha",32.084,72.669],
  ["sukkur","Sukkur",27.705,68.858],
  ["larkana","Larkana",27.558,68.212],
  ["sheikhupura","Sheikhupura",31.713,73.978],
  ["jhang","Jhang",31.278,72.318],
  ["sahiwal","Sahiwal",30.668,73.111],
  ["okara","Okara",30.813,73.453],
  ["gujrat","Gujrat",32.574,74.078],
  ["kasur","Kasur",31.117,74.451],
  ["rahim-yar-khan","Rahim Yar Khan",28.421,70.298],
  ["wah-cantt","Wah Cantt",33.771,72.751],
  ["dera-ghazi-khan","Dera Ghazi Khan",30.056,70.64],
  ["mirpur","Mirpur (AJK)",33.148,73.751],
  ["abbottabad","Abbottabad",34.149,73.199],
  ["mardan","Mardan",34.198,72.044],
  ["mingora","Mingora / Swat",34.771,72.36],
  ["jauharabad","Jauharabad",32.291,72.279],
  ["khushab","Khushab",32.297,72.345],
];
const CITY_CENTER = Object.fromEntries(CITIES_PK.map(c => [c[0], [c[2], c[3]]]));
const CITY_NAME = Object.fromEntries(CITIES_PK.map(c => [c[0], c[1]]));
function cityName(slug) {
  if (!slug) return "";
  return CITY_NAME[slug] || String(slug).split("-").map(x => x ? x[0].toUpperCase() + x.slice(1) : x).join(" ");
}
function cityOptions(sel, allLabel) {
  return (allLabel ? `<option value="all">${allLabel}</option>` : "") +
    CITIES_PK.map(c => `<option value="${c[0]}" ${sel === c[0] ? "selected" : ""}>${c[1]}</option>`).join("");
}


const CATEGORIES = ["chai-coffee","study","business","professional","board-games","cricket","book","friendship","other"];
const REPORT_CATS = ["harassment","spam","fake-listing","misleading-venue","inappropriate","safety","other"];
const CAT_ICON = {
 "chai-coffee":'<path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2M7 5c0-1 1-1 1-2M11 5c0-1 1-1 1-2"/>',
 study:'<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2Z"/><path d="M4 19a2 2 0 0 1 2-2h13"/>',
 business:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V6a3 3 0 0 1 6 0v2M3 13h18"/>',
 professional:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>',
 "board-games":'<rect x="4" y="4" width="16" height="16" rx="3"/><circle cx="9" cy="9" r="1" fill="currentColor"/><circle cx="15" cy="15" r="1" fill="currentColor"/><circle cx="15" cy="9" r="1" fill="currentColor"/><circle cx="9" cy="15" r="1" fill="currentColor"/>',
 cricket:'<circle cx="12" cy="12" r="9"/><path d="M5 5c4 4 4 10 0 14M19 5c-4 4-4 10 0 14"/>',
 book:'<path d="M12 6c-2-2-5-2-8-2v14c3 0 6 0 8 2 2-2 5-2 8-2V4c-3 0-6 0-8 2Z"/><path d="M12 6v14"/>',
 friendship:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c1-3.5 3.5-5 6.5-5s5.5 1.5 6.5 5"/><circle cx="17.5" cy="9" r="2.5"/><path d="M16 15.2c2.8.2 4.8 1.7 5.5 4.8"/>',
 other:'<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'};
const VENUE_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16"/><path d="M16 9h3a1 1 0 0 1 1 1v11M2 21h20M8 7h2M8 11h2M8 15h2M12 7h0M12 11h0"/></svg>';


let lang = new URLSearchParams(location.search).get("lang") || safeStore.get("ct_lang") || "roman";
if (!I18N[lang]) lang = "roman";
let tables = [], tablesLoaded = false, tablesError = false, lastFetch = 0;
let cityFilter = "all", womenFilter = false, hotelCity = "all", placeTab = "hotel";
let heroCity = "all", partnerVenues = [], notifications = [], unreadCount = 0;
let accountUser = null; try { accountUser = JSON.parse(safeStore.get("ct_user") || "null"); } catch {}
let serverBlocked = [], adminData = null, adminTab = "tables", currentTab = "home";
let myPos = null, map = null, mapMarkers = [], adminKeyMem = "", rating = 0;
let createClientId = null;
/* Phase 4: site settings (maintenance/categories/capacity) — default purana
   behaviour hai; /api/settings na mile to site isi default par chalti hai. */
let siteSettings = {maintenance: {on: false, text: ""}, categories: null, maxCapacity: 8};
let adminSettings = null, tablePhoto = null, tablePhotoUploading = false;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.roman[k] || k;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => el.hidden = true, 3400);
}
function errMsg(status, code) {
  if (!navigator.onLine) return t("errOffline");
  if (status === 429) return t("errRate");
  if (code === "name_already_joined" || code === "host_already") return t("errDup");
  if (code === "time_past" || code === "time_too_far") return t("errPast");
  if (code === "bad_time_range") return t("errBadTime");
  if (code === "prohibited_content") return t("errProhibited");
  if (code === "contact_not_allowed") return t("errContact");
  if (code === "age_confirmation_required") return t("errAgeConfirm");
  if (code === "women_only_confirmation_required") return t("errWomenConfirm");
  if (code === "account_suspended") return t("errSuspended");
  if (code === "email_taken") return t("errEmailTaken");
  if (code === "under_18") return t("errUnder18");
  if (code === "weak_password") return t("errWeakPassword");
  if (code === "bad_credentials") return t("errBadCredentials");
  if (code === "offer_expired" || status === 410) return t("offerExpired");
  if (code === "code_not_found" || code === "table_not_found" || code === "bad_code_format") return t("errCode");
  return t("errGeneric");
}
function fmtWhen(ts) {
  const d = new Date(ts), now = new Date();
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(d) - day(now)) / 86400000);
  let dayWord = diff === 0 ? t("today") : diff === 1 ? t("tomorrow")
    : d.toLocaleDateString(lang === "en" ? "en-GB" : "ur-PK", {weekday: "short", day: "numeric", month: "short"});
  let h = d.getHours(), m = String(d.getMinutes()).padStart(2, "0");
  const ampm = lang === "ur" ? (h >= 12 ? "شام" : "صبح") : (h >= 12 ? "PM" : "AM");
  h = h % 12 || 12;
  const mins = Math.round((ts - Date.now()) / 60000);
  let rel = "";
  if (mins < -30) rel = t("started");
  else if (mins >= 0 && mins < 90) rel = " · " + Math.max(1, mins) + " " + t("inMins");
  else if (mins >= 90 && mins < 24 * 60) rel = " · " + Math.round(mins / 60) + " " + t("inHours");
  return `${dayWord} ${h}:${m} ${ampm}${rel}`;
}
function purposeLabel(p) { return t("purpose_" + p) !== "purpose_" + p ? t("purpose_" + p) : p; }
function drinkLabel(d) { return t("drink_" + d) !== "drink_" + d ? t("drink_" + d) : "☕ " + d; }
function catLabel(c) { const k = "cat_" + c; return t(k) !== k ? t(k) : c; }
function categoryOf(x) {
  if (x.category && CATEGORIES.includes(x.category)) return x.category;
  return {study:"study", karobar:"business", cricket:"cricket", dosti:"friendship", safar:"other"}[x.purpose] || "chai-coffee";
}
function venueOf(x) { return x.venueName || x.place || ""; }
function titleOf(x) { return x.title || (catLabel(categoryOf(x)) + " — " + venueOf(x)); }
function capacityOf(x) { return x.capacity || x.seats || 4; }
function seatsLeftOf(x) {
  if (typeof x.seatsLeft === "number") return x.seatsLeft;
  const joined = (x.joiners || []).filter(j => ["joined","confirmed","offered"].includes(j.status)).length;
  return Math.max(0, capacityOf(x) - joined);
}
function bookingStatusOf(x) {
  if (x.bookingStatus) return x.bookingStatus;
  if (x.hidden) return "hidden";
  if (x.ended) return "ended";
  return seatsLeftOf(x) > 0 ? "open" : "full";
}
function statusBadge(status) {
  const cls = {pending:"badgePending", joined:"badgeOpen", confirmed:"badgeOpen", waitlist:"badgePending",
    offered:"badgeOffered", rejected:"badgeRejected", cancelled:"badgeEnded", expired:"badgeEnded",
    open:"badgeOpen", full:"badgeFull", ended:"badgeEnded", hidden:"badgeEnded"}[status] || "badgeDemo";
  const k = "st_" + status;
  return `<span class="badge ${cls}">${esc(t(k) !== k ? t(k) : status)}</span>`;
}
function hostStatusLabel(x) { return x.hostStatus === "account" ? t("accountHost") : t("guestHost"); }
function fmtRange(x) {
  return fmtWhen(x.startsAt) + (x.endsAt ? " – " + fmtClock(x.endsAt) : "");
}
function fmtClock(ts) {
  const d = new Date(ts); let h = d.getHours();
  const ampm = lang === "ur" ? (h >= 12 ? "شام" : "صبح") : (h >= 12 ? "PM" : "AM");
  h = h % 12 || 12;
  return h + ":" + String(d.getMinutes()).padStart(2, "0") + " " + ampm;
}
function localBlocked() { try { return JSON.parse(safeStore.get("ct_blocked_hosts") || "[]"); } catch { return []; } }
function blockedSet() {
  return new Set([...localBlocked(), ...serverBlocked].map(n => String(n).trim().toLowerCase()));
}
function isBlocked(x) {
  const set = blockedSet();
  return (x.hostKey && set.has(String(x.hostKey).toLowerCase())) ||
    set.has(String(x.hostName || "").trim().toLowerCase());
}
function deviceHostId() {
  let id = safeStore.get("ct_host_id");
  if (!id) { id = (crypto.randomUUID ? crypto.randomUUID() : "h" + Date.now() + Math.random()); safeStore.set("ct_host_id", id); }
  return id;
}
function directionsUrl(table) {
  const hotel = HOTELS.find(h => h.name === venueOf(table) && h.city === table.city);
  const q = hotel ? `${hotel.name} ${cityName(table.city)}` : `${venueOf(table)} ${table.landmark || ""} ${cityName(table.city)}`;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function inviteText(table) {
  return `${t("shareText")}\n${titleOf(table)}\n${fmtRange(table)} — ${venueOf(table)}, ${cityName(table.city)}\n${t("codeWord")}: ${table.code}\n${API}/t/${table.code}\n${t("shareJoin")}`;
}
function mine() { try { return JSON.parse(safeStore.get("ct_mine") || "[]"); } catch { return []; } }
function saveMine(list) { safeStore.set("ct_mine", JSON.stringify(list.slice(0, 30))); }
function addMine(entry) {
  const list = mine().filter(x => !(x.kind === entry.kind && x.code === entry.code));
  list.unshift(entry); saveMine(list);
}


/* ---------- Phase 4: settings + photo helpers ---------- */
function enabledCategories() {
  if (!Array.isArray(siteSettings.categories)) return CATEGORIES.slice();
  const off = new Set(siteSettings.categories.filter(c => c && c.enabled === false).map(c => c.id));
  const list = CATEGORIES.filter(c => !off.has(c));
  return list.length ? list : CATEGORIES.slice();
}
function updateCapacityOptions() {
  const sel = $("#seatsSelect"); if (!sel) return;
  const max = Math.max(3, Math.min(30, Number(siteSettings.maxCapacity) || 8));
  const cur = Number(sel.value) || 4;
  sel.innerHTML = Array.from({length: max - 2}, (_, i) => i + 3)
    .map(n => `<option>${n}</option>`).join("");
  sel.value = String(Math.min(Math.max(cur, 3), max));
  const lab = $("#seatsLabel");
  if (lab) lab.textContent = t("capacityLabelBase") + " (3–" + max + ")";
}
function applySettingsUI() {
  const bar = $("#maintenanceBar");
  if (bar) {
    const m = siteSettings.maintenance || {};
    bar.hidden = !m.on;
    if (m.on) bar.textContent = m.text ? String(m.text) : t("maintDefault");
  }
  fillCategorySelects(); renderCategories(); updateCapacityOptions();
}
async function loadSettings() {
  try {
    const {status, data} = await api("/api/settings");
    if (status !== 200 || !data.ok) return;
    if (data.maintenance) siteSettings.maintenance =
      {on: !!data.maintenance.on, text: String(data.maintenance.text || "")};
    if (Array.isArray(data.categories)) siteSettings.categories = data.categories;
    if (Number(data.maxCapacity) > 0) siteSettings.maxCapacity = Number(data.maxCapacity);
    applySettingsUI();
  } catch { /* settings na mile to purana default chale, site na toote */ }
}
function photoErrText(e) {
  if (e && e.code === "type") return t("photoErrType");
  if (e && e.code === "big") return t("photoErrBig");
  return t("photoErrFail");
}
/* Client par resize/compress: max ~800px, decoded 200KB ke andar ki koshish.
   JPG/PNG/WebP sirf; bohat bari asal file (>15MB) pehle hi rok do. */
async function compressPhoto(file) {
  const bad = code => { const e = new Error(code); e.code = code; return e; };
  if (!file || !["image/jpeg", "image/png", "image/webp"].includes(file.type)) throw bad("type");
  if (file.size > 15 * 1024 * 1024) throw bad("big");
  let bmp = null, img = null, objUrl = "";
  try { bmp = await createImageBitmap(file); } catch {}
  if (!bmp) {
    objUrl = URL.createObjectURL(file);
    img = new Image();
    await new Promise((res, rej) => { img.onload = res; img.onerror = () => rej(bad("type")); img.src = objUrl; });
  }
  const srcW = bmp ? bmp.width : img.naturalWidth, srcH = bmp ? bmp.height : img.naturalHeight;
  if (!srcW || !srcH) { if (objUrl) URL.revokeObjectURL(objUrl); throw bad("type"); }
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  let maxDim = 800;
  try {
    while (maxDim >= 300) {
      const scale = Math.min(1, maxDim / Math.max(srcW, srcH));
      canvas.width = Math.max(1, Math.round(srcW * scale));
      canvas.height = Math.max(1, Math.round(srcH * scale));
      ctx.fillStyle = "#ffffff"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(bmp || img, 0, 0, canvas.width, canvas.height);
      for (const q of [0.82, 0.7, 0.58, 0.46, 0.36]) {
        const dataUrl = canvas.toDataURL("image/jpeg", q);
        const bytes = Math.ceil((dataUrl.length - dataUrl.indexOf(",") - 1) * 3 / 4);
        if (bytes <= 200 * 1024) return dataUrl;
      }
      maxDim = Math.round(maxDim * 0.72);
    }
  } finally {
    if (bmp && bmp.close) bmp.close();
    if (objUrl) URL.revokeObjectURL(objUrl);
  }
  throw bad("big");
}
async function uploadPhoto(file, purpose) {
  const dataUrl = await compressPhoto(file);
  const {status, data} = await api("/api/photo", {method: "POST", body: {dataUrl, purpose}});
  if (!data.ok || !data.photoId) {
    const e = new Error(data.error || ("http_" + status));
    e.code = /too_large|too_big|size/.test(String(data.error || "")) ? "big"
      : /type|format|image/.test(String(data.error || "")) ? "type" : "fail";
    throw e;
  }
  if (data.uploadToken) { try { sessionStorage.setItem("ct_photo_tok_" + data.photoId, data.uploadToken); } catch {} }
  return {photoId: data.photoId, uploadToken: data.uploadToken || "", url: data.url || "", dataUrl};
}
function deletePhotoQuiet(photoId) {
  if (!photoId) return;
  let tok = "";
  try { tok = sessionStorage.getItem("ct_photo_tok_" + photoId) || ""; } catch {}
  api("/api/photo/" + encodeURIComponent(photoId),
    {method: "DELETE", body: {}, headers: tok ? {"x-upload-token": tok} : {}})
    .then(({data}) => { if (data && data.ok) { try { sessionStorage.removeItem("ct_photo_tok_" + photoId); } catch {} } })
    .catch(() => {});
}
function initialsOf(name) {
  const parts = String(name || "?").trim().split(/\s+/).filter(Boolean);
  return ((parts[0] || "?")[0] + (parts[1] ? parts[1][0] : "")).toUpperCase();
}
function avatarHtml(u) {
  const url = photoUrl(u && u.photoUrl);
  if (url) return `<img class="avatar" src="${esc(url)}" alt="" width="96" height="96" loading="lazy">`;
  return `<div class="avatar avatarInitials" aria-hidden="true">${esc(initialsOf(u && u.displayName))}</div>`;
}
/* Card/detail media: photo ho to lazy image (aspect-ratio se CLS nahi),
   na ho to maujud category illustration. */
function tableMediaHtml(x) {
  const url = photoUrl(x.imageUrl);
  if (url) return `<img class="tcImg" src="${esc(url)}" alt="" width="800" height="350" loading="lazy">`;
  const c = categoryOf(x);
  return `<div class="tcIllustration" aria-hidden="true">
    <svg viewBox="0 0 24 24">${CAT_ICON[c] || CAT_ICON.other}</svg>
    <span>${esc(catLabel(c))}</span></div>`;
}

/* ---------- tables list ---------- */

async function loadTables(showSkeleton) {
  if (showSkeleton && !tablesLoaded) {
    const sk = `<div class="skeleton" aria-label="${esc(t("loading"))}"></div>`.repeat(2);
    if ($("#tablesList")) $("#tablesList").innerHTML = sk;
    if ($("#featuredList")) $("#featuredList").innerHTML = sk;
  }
  try {
    const {status, data} = await api("/api/tables");
    if (status !== 200 || !data.ok) throw new Error("bad");
    tables = data.tables || []; tablesLoaded = true; tablesError = false; lastFetch = Date.now();
    safeStore.set("ct_cache", JSON.stringify({at: lastFetch, tables}));
  } catch {
    tablesError = true;
    if (!tablesLoaded) {
      try {
        const c = JSON.parse(safeStore.get("ct_cache") || "null");
        if (c && c.tables) { tables = c.tables; tablesLoaded = true; }
      } catch {}
    }
  }
  renderTables(); renderFeatured(); renderMapPins();
  const ln = $("#liveNote");
  if (ln) ln.textContent = tablesLoaded ? "● " + t("updated") + " " +
    new Date(lastFetch || Date.now()).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}) : "";
}
function exploreFilterValues() {
  const v = id => { const el = $(id); return el ? el.value : "all"; };
  return {city: v("#fCity"), q: (v("#fSearch") || "").trim().toLowerCase(),
    category: v("#fCategory"), date: v("#fDate"), time: v("#fTime"), sort: v("#fSort"),
    seatsOnly: !!($("#fSeatsOnly") && $("#fSeatsOnly").checked),
    womenOnly: !!($("#fWomenOnly") && $("#fWomenOnly").checked)};
}
function filteredTables() {
  const f = exploreFilterValues();
  const dayStart = off => { const d = new Date(); d.setHours(0,0,0,0); return d.getTime() + off * 86400000; };
  let list = tables.filter(x => {
    if (isBlocked(x)) return false;
    if (bookingStatusOf(x) === "hidden") return false;
    if (f.city !== "all" && x.city !== f.city) return false;
    if (f.category !== "all" && categoryOf(x) !== f.category) return false;
    if (f.womenOnly && !x.womenOnly) return false;
    if (f.seatsOnly && seatsLeftOf(x) <= 0) return false;
    if (f.date === "today" && !(x.startsAt >= dayStart(0) && x.startsAt < dayStart(1))) return false;
    if (f.date === "tomorrow" && !(x.startsAt >= dayStart(1) && x.startsAt < dayStart(2))) return false;
    if (f.time !== "all") {
      const h = new Date(x.startsAt).getHours();
      const bucket = h >= 5 && h < 12 ? "morning" : h >= 12 && h < 17 ? "afternoon"
        : h >= 17 && h < 21 ? "evening" : "night";
      if (bucket !== f.time) return false;
    }
    if (f.q) {
      const hay = [titleOf(x), venueOf(x), x.area, x.landmark, x.description, x.hostName,
        cityName(x.city), catLabel(categoryOf(x))].join(" ").toLowerCase();
      if (!hay.includes(f.q)) return false;
    }
    return true;
  });
  if (f.sort === "recent") list.sort((a, b) => (b.createdAt || b.startsAt) - (a.createdAt || a.startsAt));
  else if (f.sort === "seats") list.sort((a, b) => seatsLeftOf(b) - seatsLeftOf(a) || a.startsAt - b.startsAt);
  else list.sort((a, b) => a.startsAt - b.startsAt);
  return list;
}
function tableCard(x, sample) {
  const seated = (x.joiners || []).filter(j => ["joined","confirmed","offered"].includes(j.status)).length;
  const cap = capacityOf(x), left = seatsLeftOf(x);
  const dots = "●".repeat(Math.min(cap, seated)) + "○".repeat(Math.max(0, cap - seated));
  const joiners = x.joiners && x.joiners.length
    ? `<p class="tcMeta"><strong>${esc(t("joinedPeople"))}:</strong> ${x.joiners.map(j =>
        esc(j.name) + (j.status === "confirmed" ? " ✓" : "")).join("، ")}</p>`
    : `<p class="tcMeta">${esc(t("nobodyYet"))}</p>`;
  const bs = bookingStatusOf(x);
  return `<article class="tableCard${sample ? " sample" : ""}">
    ${tableMediaHtml(x)}
    <div class="tcTop">
      <div>
        <h3 class="tcTitle">${esc(titleOf(x))}</h3>
        <div class="tcWhen">${esc(fmtRange(x))}</div>
        <p class="tcPlace">${esc(venueOf(x))}${x.landmark ? " — " + esc(x.landmark) : ""}</p>
        <p class="tcMeta">${esc(cityName(x.city))}${x.area ? " · " + esc(x.area) : ""} · ${esc(t("host"))}: ${esc(x.hostName)} · ${esc(hostStatusLabel(x))}</p>
        <p class="tcMeta">${esc(drinkLabel(x.drink || "chai"))} · ${cap} ${esc(t("capacityWord"))} · ${left} ${esc(t("seatsLeftWord"))}${x.waitlistCount ? " · " + x.waitlistCount + " " + esc(t("waitlist")) : ""}</p>
        ${x.description ? `<p class="tcDesc">${esc(x.description)}</p>` : ""}
        ${x.accessibility ? `<p class="tcMeta">${esc(t("accessLabel"))}: ${esc(x.accessibility)}</p>` : ""}
        ${x.venueInstructions ? `<p class="tcMeta">${esc(x.venueInstructions)}</p>` : ""}
      </div>
      <div class="badgeRow">
        ${sample ? `<span class="badge badgeDemo">${esc(t("sampleBadge"))}</span>` : ""}
        <span class="badge badgeCat">${esc(catLabel(categoryOf(x)))}</span>
        ${statusBadge(bs)}
        <span class="badge ${x.approvalMode === "approval" ? "badgePending" : "badgeOpen"}">${esc(x.approvalMode === "approval" ? t("approvalBadge") : t("instantBadge"))}</span>
        ${x.womenOnly ? `<span class="badge badgeWomen">${esc(t("womenBadge"))}</span>` : ""}
        ${x.hostPresent ? `<span class="badge badgeOpen">● ${esc(t("hostPresentBadge"))}</span>` : ""}
        ${x.isPublic === false ? `<span class="badge badgeDemo">${esc(t("privateBadge"))}</span>` : ""}
        <span class="badge ${left > 0 ? "badgeSeat" : "badgeFull"}">${left > 0
          ? left + " " + esc(t("seatsLeft")) : esc(t("seatFull"))}</span>
      </div>
    </div>
    <p class="tcMeta"><span class="seatDots" aria-hidden="true">${dots}</span>
      <span class="badge badgeCode">${esc(x.code)}</span></p>
    ${joiners}
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-join="${esc(x.code)}" ${sample ? 'data-sample="1"' : ""}>${esc(t("join"))}</button>
      <button type="button" class="btn btnSoft" data-invite="${esc(x.code)}" ${sample ? 'data-sample="1"' : ""}>${esc(t("invite"))}</button>
      <a class="btn btnSoft" href="${directionsUrl(x)}" target="_blank" rel="noopener">${esc(t("directions"))}</a>
      ${sample ? "" : `<button type="button" class="btn btnSoft" data-report="${esc(x.code)}">${esc(t("report"))}</button>
      <button type="button" class="btn btnSoft" data-block="${esc(x.code)}" data-block-host="${esc(x.hostName)}" data-block-key="${esc(x.hostKey || "")}">${esc(t("blockBtn"))}</button>`}
    </div>
  </article>`;
}
function sampleTables() {
  const now = Date.now(), h = 3600000;
  const mk = (code, city, place, placeType, hostName, off, joiners, womenOnly, category, title) => ({
    code, city, place, venueName: place, placeType, landmark: "", hostName,
    startsAt: now + off * h, endsAt: now + (off + 1) * h,
    drink: "chai", purpose: "dosti", category, title, description: "",
    seats: 4, capacity: 4, seatsLeft: 4 - joiners.length,
    isPublic: true, womenOnly: !!womenOnly, waitlistCount: 0,
    approvalMode: "instant", hostStatus: "guest", bookingStatus: "open",
    joiners: joiners.map(n => ({name: n, status: "joined"})),
  });
  return [
    mk("JBD-0001", "jauharabad", "Pak Continental Hotel & Restaurant", "hotel", "Ali", 3, ["Hassan", "Usman"], false, "chai-coffee", "Shaam ki chai"),
    mk("JBD-0002", "jauharabad", "Chai dhaba, Bus Stand ke samne", "custom", "Bilal", 5, ["Ahmed"], false, "friendship", "Doston ki gupshup"),
    mk("KHB-0003", "khushab", "KBR Khushab", "hotel", "Fatima", 4, ["Ayesha", "Maryam"], true, "study", "Study chai"),
  ];
}
function emptyTablesHtml() {
  return `<div class="empty"><p class="big" aria-hidden="true">☕</p>
    <h3>${esc(t("emptyTitle"))}</h3><p>${esc(t("emptyText"))}</p>
    <button type="button" class="btn btnAmber big" data-empty-create>${esc(t("emptyBtn"))}</button></div>`;
}
function bindEmptyCreate(root) {
  root.querySelectorAll("[data-empty-create]").forEach(b => b.addEventListener("click", goCreate));
}
function goCreate() {
  switchTab("home");
  setTimeout(() => {
    $("#createCard").scrollIntoView({behavior: "smooth"});
    const hn = $("#hostName"); if (hn && !hn.value) hn.focus({preventScroll: true});
  }, 60);
}
function renderFeatured() {
  const wrap = $("#featuredList"); if (!wrap) return;
  if (tablesError && !tablesLoaded) {
    wrap.innerHTML = `<div class="errorBox"><h3>${esc(t("errorTitle"))}</h3>
      <p>${esc(t("errorText"))}</p>
      <button type="button" class="btn btnGreen" data-retry>${esc(t("retry"))}</button></div>`;
    wrap.querySelector("[data-retry]").addEventListener("click", () => loadTables(true));
    $("#sampleWrap").hidden = true;
    return;
  }
  const featured = tables
    .filter(x => !isBlocked(x) && ["open","full"].includes(bookingStatusOf(x)) &&
      (heroCity === "all" || x.city === heroCity))
    .sort((a, b) => a.startsAt - b.startsAt).slice(0, 3);
  wrap.innerHTML = featured.length ? featured.map(x => tableCard(x, false)).join("") : emptyTablesHtml();
  bindCardButtons(wrap); bindEmptyCreate(wrap);
  renderKhaasJaghein();
  const showSample = tablesLoaded && tables.length === 0;
  $("#sampleWrap").hidden = !showSample;
  if (showSample) {
    $("#sampleList").innerHTML = sampleTables().map(x => tableCard(x, true)).join("");
    bindCardButtons($("#sampleList"));
  }
}
/* Khaas jaghein: shuruaat wale shehron ki mashhoor chai jaghein (user 2026-12-25) */
function renderKhaasJaghein() {
  const wrap = $("#khaasJaghein"); if (!wrap) return;
  const slugs = ["quetta-khushab-cafe-new-adda", "quetta-khushab-cafe-purana-adda",
                 "kbr-khushab", "pak-continental-hotel-restaurant"];
  const list = slugs.map(sl => HOTELS.find(h => h.slug === sl)).filter(Boolean);
  wrap.innerHTML = `<h3 class="secTitle">${esc(t("khaasJagheinTitle"))}</h3>
    <p class="hint">${esc(t("khaasJagheinHint"))}</p>
    <div class="venueGrid">${list.map(h => venueCard(h, true)).join("")}</div>`;
  bindVenueButtons(wrap);
}
function renderTables() {
  const wrap = $("#tablesList"); if (!wrap) return;
  if (tablesError && !tablesLoaded) {
    wrap.innerHTML = `<div class="errorBox"><h3>${esc(t("errorTitle"))}</h3>
      <p>${esc(t("errorText"))}</p>
      <button type="button" class="btn btnGreen" data-retry>${esc(t("retry"))}</button></div>`;
    wrap.querySelector("[data-retry]").addEventListener("click", () => loadTables(true));
    return;
  }
  const list = filteredTables();
  if (!list.length) {
    wrap.innerHTML = tables.length
      ? `<div class="empty"><h3>${esc(t("noFilterResults"))}</h3>
         <button type="button" class="btn btnAmber big" data-empty-create>${esc(t("emptyBtn"))}</button></div>`
      : emptyTablesHtml();
    bindEmptyCreate(wrap);
  } else {
    wrap.innerHTML = list.map(x => tableCard(x, false)).join("");
    bindCardButtons(wrap);
  }
}
function bindCardButtons(root) {
  if (!root) return;
  root.querySelectorAll("[data-join]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.sample) { toast(t("sampleJoin")); goCreate(); return; }
    const x = tables.find(y => y.code === b.dataset.join);
    if (x) openJoin(x);
  }));
  root.querySelectorAll("[data-invite]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.sample) { toast(t("sampleJoin")); return; }
    const x = tables.find(y => y.code === b.dataset.invite);
    if (x) openInvite(x);
  }));
  root.querySelectorAll("[data-report]").forEach(b => b.addEventListener("click", () =>
    openReport({targetType: "table", tableCode: b.dataset.report})));
  root.querySelectorAll("[data-block]").forEach(b => b.addEventListener("click", () =>
    blockHost(b.dataset.block, b.dataset.blockHost, b.dataset.blockKey)));
}
async function blockHost(tableCode, hostName, hostKey) {
  const key = hostKey || hostName;
  if (authToken()) {
    try {
      const {data} = await api("/api/block", {method: "POST", body: {tableCode}});
      if (!data.ok) { toast(t("errGeneric")); return; }
      if (key && !serverBlocked.includes(key)) serverBlocked.push(key);
      if (hostName && !serverBlocked.includes(hostName)) serverBlocked.push(hostName);
      toast(t("blockServerDone"));
    } catch { toast(errMsg(0)); return; }
  } else {
    const list = localBlocked();
    if (key && !list.includes(key)) { list.push(key); safeStore.set("ct_blocked_hosts", JSON.stringify(list)); }
    toast(t("blockDeviceDone"));
  }
  renderTables(); renderFeatured(); renderBlocked();
}

/* ---------- hotels ---------- */

function isPartnerVenue(h) {
  return partnerVenues.some(v =>
    String(v.venueName || "").trim().toLowerCase() === h.name.trim().toLowerCase() &&
    (!v.city || v.city === h.city) && (v.status === "approved" || v.status === "partner" || !v.status));
}
function venueCard(h, small) {
  const partner = isPartnerVenue(h);
  const hours = h.hours ? (h.hours[lang] || h.hours.roman)
    : h.name.startsWith("KBR") ? t("hoursLate") : t("hoursUnknown");
  return `<article class="hotelCard">
    <div class="venueArt">${VENUE_SVG}<div>
      <h3>${esc(h.name)}</h3>
      <span class="badge ${partner ? "badgePartner" : "badgeNotPartner"}">${esc(partner ? t("partnerBadge") : t("notPartnerBadge"))}</span>
    </div></div>
    <p class="tcMeta">${esc(h.area)} · ${esc(cityName(h.city))}</p>
    <p class="tcMeta">${esc(h.note[lang] || h.note.roman)}</p>
    ${small ? "" : `<p class="tcMeta"><strong>${esc(t("hoursLabel"))}:</strong> ${esc(hours)}</p>
    <p class="tcMeta"><strong>${esc(t("facilitiesLabel"))}:</strong> ${esc(t("facilitiesUnknown"))}</p>`}
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-hotel="${esc(h.name)}">${esc(t("hereTable"))}</button>
      <a class="btn btnSoft" target="_blank" rel="noopener"
         href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + " " + cityName(h.city))}">${esc(t("directions"))}</a>
      <a class="btn btnSoft" href="venues/${esc(h.slug)}.html">${esc(t("venueDetails"))}</a>
      ${small ? "" : `<button type="button" class="btn btnSoft" data-venue-report="${esc(h.name)}">${esc(t("venueReport"))}</button>`}
    </div></article>`;
}
function bindVenueButtons(root) {
  if (!root) return;
  root.querySelectorAll("[data-hotel]").forEach(b => b.addEventListener("click", () => {
    const h = HOTELS.find(x => x.name === b.dataset.hotel);
    if (h) hotelTableGo(h);
  }));
  root.querySelectorAll("[data-venue-report]").forEach(b => b.addEventListener("click", () =>
    openReport({targetType: "venue", venueName: b.dataset.venueReport})));
}
function hotelTableGo(h) {
  switchTab("home");
  const cs = $("#citySelect"); if (cs) cs.value = h.city;
  fillPlaceSelects(); setPlaceTab("hotel");
  $("#hotelSelect").value = h.name;
  setTimeout(() => $("#createCard").scrollIntoView({behavior: "smooth"}), 60);
  toast(h.name);
}
function renderHotels() {
  const list = HOTELS.filter(h => hotelCity === "all" || h.city === hotelCity);
  $("#hotelList").innerHTML = list.map(h => venueCard(h, false)).join("");
  bindVenueButtons($("#hotelList"));
}
function renderNearby() {
  const wrap = $("#nearbyVenues"); if (!wrap) return;
  const list = HOTELS.filter(h => heroCity === "all" || h.city === heroCity).slice(0, 4);
  wrap.innerHTML = list.map(h => venueCard(h, true)).join("");
  bindVenueButtons(wrap);
}
function renderCategories() {
  const wrap = $("#categoryCards"); if (!wrap) return;
  wrap.innerHTML = enabledCategories().map(c =>
    `<button type="button" class="catCard" data-category-card="${esc(c)}">
       <svg viewBox="0 0 24 24" aria-hidden="true">${CAT_ICON[c] || CAT_ICON.other}</svg>
       <b>${esc(catLabel(c))}</b></button>`).join("");
  wrap.querySelectorAll("[data-category-card]").forEach(b => b.addEventListener("click", () => {
    switchTab("explore");
    const sel = $("#fCategory"); if (sel) sel.value = b.dataset.categoryCard;
    renderTables();
    $("#tablesList").scrollIntoView({behavior: "smooth"});
  }));
}
async function loadVenues() {
  try {
    const {status, data} = await api("/api/venues");
    if (status === 200 && data.ok && Array.isArray(data.venues)) partnerVenues = data.venues;
  } catch {}
  renderHotels(); renderNearby();
}

/* ---------- dialog ---------- */
let lastFocus = null;
function openSheet(title, html) {
  lastFocus = document.activeElement;
  $("#sheetTitle").textContent = title;
  $("#sheetBody").innerHTML = html;
  const d = $("#sheet");
  if (!d.open) d.showModal();
  const first = d.querySelector("#sheetBody input:not([type=checkbox]):not([type=hidden]):not([type=file]), #sheetBody textarea, #sheetBody select")
    || d.querySelector("#sheetBody button:not(#sheetClose)") || $("#sheetClose");
  setTimeout(() => first.focus({preventScroll:true}), 30);
}
function closeSheet() { const d = $("#sheet"); if (d.open) d.close(); }
$("#sheetClose").addEventListener("click", closeSheet);
$("#sheet").addEventListener("close", () => { if (lastFocus) lastFocus.focus(); });
$("#sheet").addEventListener("keydown", e => {
  if (e.key !== "Tab") return;
  const items = [...$("#sheet").querySelectorAll("button,a[href],input,select,textarea,[tabindex]")]
    .filter(el => !el.disabled && el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0], last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

function kabKahan(x) {
  return `<div class="kabKahan">
    ${tableMediaHtml(x)}
    <p class="hint" style="margin:0">${esc(t("kabKahan"))}</p>
    <h3 class="tcTitle">${esc(titleOf(x))}</h3>
    <div class="when">${esc(fmtRange(x))}</div>
    <div class="where">${esc(venueOf(x))}${x.landmark ? " — " + esc(x.landmark) : ""}, ${esc(cityName(x.city))}${x.area ? " · " + esc(x.area) : ""}</div>
    <p class="tcMeta">${esc(t("host"))}: ${esc(x.hostName)} · ${esc(hostStatusLabel(x))} · ${esc(catLabel(categoryOf(x)))} · ${esc(drinkLabel(x.drink || "chai"))} · ${capacityOf(x)} ${esc(t("capacityWord"))} · ${seatsLeftOf(x)} ${esc(t("seatsLeftWord"))} · <span class="badge badgeCode">${esc(x.code)}</span></p>
    ${x.description ? `<p class="tcDesc">${esc(x.description)}</p>` : ""}
    ${x.accessibility ? `<p class="tcMeta">${esc(t("accessLabel"))}: ${esc(x.accessibility)}</p>` : ""}
    ${x.venueInstructions ? `<p class="tcMeta">${esc(x.venueInstructions)}</p>` : ""}
    <p>${statusBadge(bookingStatusOf(x))}
       <span class="badge ${x.approvalMode === "approval" ? "badgePending" : "badgeOpen"}">${esc(x.approvalMode === "approval" ? t("approvalBadge") : t("instantBadge"))}</span>
       ${x.womenOnly ? `<span class="badge badgeWomen">${esc(t("womenBadge"))}</span>` : ""}
        ${x.hostPresent ? `<span class="badge badgeOpen">● ${esc(t("hostPresentBadge"))}</span>` : ""}</p>
    <div class="tcBtns">
      <a class="btn btnSoft" target="_blank" rel="noopener" href="${directionsUrl(x)}">${esc(t("directions"))}</a>
      <button type="button" class="btn btnSoft" data-cal="${esc(x.code)}">${esc(t("calendar"))}</button>
    </div></div>`;
}

function bindCal(root, x) {
  const b = root.querySelector("[data-cal]");
  if (b) b.addEventListener("click", () => downloadIcs(x));
}
function icsEscape(v) {
  return String(v ?? "").replace(/\\/g, "\\\\").replace(/\r\n|\n|\r/g, "\\n")
    .replace(/,/g, "\\,").replace(/;/g, "\\;");
}
function downloadIcs(x) {
  const dt = ts => new Date(ts).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Mehfil//EN", "BEGIN:VEVENT",
    "UID:" + x.code + "@chaitable", "DTSTAMP:" + dt(Date.now()),
    "DTSTART:" + dt(x.startsAt), "DTEND:" + dt(x.endsAt || x.startsAt + 3600000),
    "SUMMARY:" + icsEscape("Mehfil " + x.code + " — " + titleOf(x)),
    "LOCATION:" + icsEscape(venueOf(x) + ", " + (cityName(x.city))),
    "DESCRIPTION:" + SITE + "?code=" + x.code,
    "BEGIN:VALARM", "TRIGGER:-PT60M", "ACTION:DISPLAY", "DESCRIPTION:Mehfil", "END:VALARM",
    "END:VEVENT", "END:VCALENDAR"].join("\r\n");
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ics], {type: "text/calendar"}));
  a.download = "chaitable-" + x.code + ".ics"; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 4000);
}

/* ---------- join / invite / poster / report ---------- */

function openJoin(x) {
  const prefill = accountUser ? accountUser.displayName || "" : "";
  openSheet(t("joinTitle"), `
    ${kabKahan(x)}
    ${x.approvalMode === "approval" ? `<p class="note">${esc(t("joinApprovalNote"))}</p>` : ""}
    <p class="tcMeta">${seatsLeftOf(x) > 0 ? seatsLeftOf(x) + " " + esc(t("seatsLeft"))
      : esc(t("seatFull"))} · ${esc(t("joinedPeople"))}: ${(x.joiners || []).length
      ? x.joiners.map(j => esc(j.name)).join("، ") : "—"}</p>
    <form id="joinForm">
      <label for="joinName">${esc(t("yourName"))}</label>
      <input id="joinName" maxlength="40" autocomplete="name" required value="${esc(prefill)}">
      ${x.womenOnly ? `<p class="note">${esc(t("womenJoinNote"))}</p>
      <label class="check"><input type="checkbox" id="joinWomenConfirm"> <span>${esc(t("womenConfirm"))}</span></label>` : ""}
      <label class="check"><input type="checkbox" id="joinAgeConfirm"> <span>${esc(t("ageConfirm"))}</span></label>
      <p class="formError" id="joinError" role="alert" aria-live="assertive" hidden></p>
      <button class="btn btnGreen big full" type="submit" id="joinBtn">${esc(t("joinBtn"))}</button>
    </form>
    <div class="tcBtns">
      <button type="button" class="btn btnSoft" id="joinReport">${esc(t("report"))}</button>
      <button type="button" class="btn btnSoft" id="joinBlock">${esc(t("blockBtn"))}</button>
    </div>`);
  bindCal($("#sheetBody"), x);
  $("#joinReport").addEventListener("click", () => openReport({targetType: "table", tableCode: x.code}));
  $("#joinBlock").addEventListener("click", async () => { await blockHost(x.code, x.hostName, x.hostKey); closeSheet(); });
  $("#joinForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#joinName").value.trim();
    const err = $("#joinError"), btn = $("#joinBtn");
    if (name.length < 2) { err.textContent = t("errName"); err.hidden = false; return; }
    if (!$("#joinAgeConfirm").checked) { err.textContent = t("errAgeConfirm"); err.hidden = false; return; }
    if (x.womenOnly && !$("#joinWomenConfirm").checked) { err.textContent = t("errWomenConfirm"); err.hidden = false; return; }
    btn.disabled = true; btn.textContent = t("joining");
    try {
      const {status, data} = await api("/api/tables/" + x.code + "/join", {method: "POST", body: {name, ageConfirmed: true, womenOnlyConfirmed: !!x.womenOnly}});
      if (!data.ok) { err.textContent = errMsg(status, data.error); err.hidden = false; btn.disabled = false; btn.textContent = t("joinBtn"); return; }
      const st = data.status || "joined";
      addMine({kind: "seat", code: data.seatCode, tableCode: x.code, name,
        place: venueOf(data.table || x), title: titleOf(data.table || x),
        startsAt: (data.table || x).startsAt, status: st});
      const heading = st === "pending" ? t("joinPendingTitle")
        : st === "waitlist" ? t("statusWaitlist") : t("seatCodeIs");
      const note = st === "pending" ? t("joinPendingNote")
        : st === "waitlist" ? t("waitlistPos") + ": " + (data.waitlistPosition ?? "—") + ". " + t("waitlistNote")
        : st === "offered" ? t("st_offered") : t("seatSave");
      openSheet(heading, `
        <p style="text-align:center;margin:0">${statusBadge(st)}</p>
        <p style="text-align:center;margin:8px 0 0">${esc(t("seatCodeIs"))}</p>
        <div class="bigCode" dir="ltr">${esc(data.seatCode)}</div>
        <p class="note">${esc(note)}</p>
        ${st === "offered" ? `<button type="button" class="btn btnGreen big full" id="claimAfter">${esc(t("claimSeat"))}</button>` : ""}
        ${kabKahan(data.table || x)}
        <div class="tcBtns">
          <button type="button" class="btn btnAmber" id="inviteAfter">${esc(t("invite"))}</button>
          <button type="button" class="btn btnSoft" id="mineAfter">${esc(t("tabMine"))}</button>
        </div>`);
      bindCal($("#sheetBody"), data.table || x);
      const ca = $("#claimAfter");
      if (ca) ca.addEventListener("click", () => claimSeat(data.seatCode));
      $("#inviteAfter").addEventListener("click", () => openInvite(data.table || x));
      $("#mineAfter").addEventListener("click", () => { closeSheet(); switchTab("mine"); });
      loadTables(false); refreshNotifications();
    } catch {
      err.textContent = errMsg(0); err.hidden = false;
      btn.disabled = false; btn.textContent = t("joinBtn");
    }
  });
}
async function claimSeat(seatCode) {
  try {
    const {status, data} = await api("/api/seat/claim", {method: "POST", body: {seatCode}});
    if (data.ok) {
      toast(t("claimDone"));
      const list = mine().map(m => m.code === seatCode ? {...m, status: "joined"} : m);
      saveMine(list);
      if (data.table) { openSheet(t("claimSeat"), `<p class="note">${esc(t("claimDone"))}</p>${kabKahan(data.table)}`); bindCal($("#sheetBody"), data.table); }
      else closeSheet();
      loadTables(false); renderMine();
    } else toast(errMsg(status, data.error));
  } catch { toast(errMsg(0)); }
}

function openInvite(x) {
  event("share_click");
  const text = inviteText(x);
  openSheet(t("invite"), `
    ${kabKahan(x)}
    <div class="tcBtns">
      <a class="btn btnGreen" target="_blank" rel="noopener"
         href="https://wa.me/?text=${encodeURIComponent(text)}">${esc(t("whatsappInvite"))}</a>
      <button type="button" class="btn btnSoft" id="copyInvite">${esc(t("copyLink"))}</button>
      ${navigator.share ? `<button type="button" class="btn btnSoft" id="shareInvite">${esc(t("shareBtn"))}</button>` : ""}
      <button type="button" class="btn btnAmber" id="posterBtn">${esc(t("poster"))}</button>
    </div>
    <p class="hint" dir="ltr" style="overflow-wrap:anywhere">${esc(API + "/t/" + x.code)}</p>`);
  bindCal($("#sheetBody"), x);
  $("#copyInvite").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(text); toast(t("copied")); }
    catch { toast(SITE + "?code=" + x.code); }
  });
  const sh = $("#shareInvite");
  if (sh) sh.addEventListener("click", () => navigator.share({title: "Mehfil", text}).catch(() => {}));
  $("#posterBtn").addEventListener("click", () => openPoster(x));
}
function openPoster(x) {
  openSheet(t("poster"), `
    <div class="poster">
      <p class="pTitle">Mehfil</p>
      <p>${esc(fmtWhen(x.startsAt))}<br>${esc(x.place)}, ${esc(CITY_NAME[x.city])}</p>
      <div id="qrBox" aria-label="QR"></div>
      <div class="pCode" dir="ltr">${esc(x.code)}</div>
      <p>${esc(t("posterScan"))}<br><span dir="ltr">${esc(SITE.replace("https://", ""))}</span></p>
      <p>${esc(t("trust1"))} · ${esc(t("trust3"))}</p>
    </div>
    <p class="hint">${esc(t("seatSave"))}</p>`);
  const drawQr = () => {
    const box = $("#qrBox"); if (!box) return;
    try {
      if (window.QRCode) new QRCode(box, {text: SITE + "?code=" + x.code, width: 180, height: 180});
      else box.textContent = x.code;
    } catch { box.textContent = x.code; }
  };
  if (window.QRCode) drawQr();
  else {
    const js = document.createElement("script");
    js.src = "https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js";
    js.integrity = "sha384-3zSEDfvllQohrq0PHL1fOXJuC/jSOO34H46t6UQfobFOmxE5BpjjaIJY5F2/bMnU";
    js.crossOrigin = "anonymous";
    js.onload = drawQr; js.onerror = drawQr;
    document.head.appendChild(js);
  }
}

function reportCategoryOptions(selected) {
  return REPORT_CATS.map(c =>
    `<option value="${esc(c)}" ${c === selected ? "selected" : ""}>${esc(t("rep_" + c))}</option>`).join("");
}
async function submitReport(payload) {
  const {status, data} = await api("/api/report", {method: "POST", body: payload});
  return {status, data};
}
function openReport(target) {
  const tg = typeof target === "string" ? {targetType: "table", tableCode: target} : (target || {});
  openSheet(t("reportTitle"), `
    <p class="hint">${esc(t("reportHint"))}</p>
    <form id="reportForm">
      <label for="reportTarget">${esc(t("reportTarget"))}</label>
      <select id="reportTarget">
        <option value="table" ${tg.targetType === "table" ? "selected" : ""}>${esc(t("rtTable"))}</option>
        <option value="host" ${tg.targetType === "host" ? "selected" : ""}>${esc(t("rtHost"))}</option>
        <option value="venue" ${tg.targetType === "venue" ? "selected" : ""}>${esc(t("rtVenue"))}</option>
      </select>
      <label for="reportCategory">${esc(t("reportCategory"))}</label>
      <select id="reportCategory">${reportCategoryOptions()}</select>
      <label for="reportTableCode">${esc(t("reportTableCode"))}</label>
      <input id="reportTableCode" maxlength="20" autocapitalize="characters" value="${esc(tg.tableCode || "")}">
      <label for="reportVenueName">${esc(t("reportVenueName"))}</label>
      <input id="reportVenueName" maxlength="90" value="${esc(tg.venueName || "")}">
      <label for="reportReason">${esc(t("reportReason"))}</label>
      <textarea id="reportReason" maxlength="400" rows="3" required></textarea>
      <p class="formError" id="reportError" role="alert" aria-live="assertive" hidden></p>
      <div id="reportResult"></div>
      <button class="btn btnDanger big full" type="submit">${esc(t("reportBtn"))}</button>
    </form>`);
  $("#reportForm").addEventListener("submit", async e => {
    e.preventDefault();
    const payload = {targetType: $("#reportTarget").value, category: $("#reportCategory").value,
      reason: $("#reportReason").value.trim()};
    const tc = $("#reportTableCode").value.trim().toUpperCase();
    const vn = $("#reportVenueName").value.trim();
    if (tc) payload.tableCode = tc;
    if (vn) payload.venueName = vn;
    try {
      const {status, data} = await submitReport(payload);
      if (data.ok) {
        $("#reportResult").innerHTML = data.reportCode
          ? `<p class="note">${esc(t("reportCodeNote"))}<br><span class="bigCode" dir="ltr" style="display:block;font-size:1.4rem">${esc(data.reportCode)}</span>${esc(t("reportStatusIs"))}: ${esc(data.status || "pending")}</p>`
          : `<p class="note">${esc(data.duplicate ? t("reportDuplicate") : t("reportDone"))}</p>`;
        toast(t("reportDone")); loadTables(false);
      } else {
        const er = $("#reportError"); er.textContent = errMsg(status, data.error); er.hidden = false;
      }
    } catch { toast(errMsg(0)); }
  });
}

/* ---------- lookup results ---------- */

async function doLookup(code) {
  const {status, data} = await api("/api/lookup", {method: "POST", body: {code}});
  if (!data.ok) { toast(errMsg(status, data.error)); return false; }
  const x = data.table;
  if (data.kind === "table") {
    openSheet(x.code, `${kabKahan(x)}
      <p class="tcMeta">${esc(t("joinedPeople"))}: ${(x.joiners || []).length
        ? x.joiners.map(j => esc(j.name) + (j.status === "confirmed" ? " ✓" : "")).join("، ")
        : esc(t("nobodyYet"))}</p>
      ${bookingStatusOf(x) === "ended" ? `<p class="note">${esc(t("statusEnded"))}</p>` : `
      <div class="tcBtns">
        <button type="button" class="btn btnGreen" id="lkJoin">${esc(t("join"))}</button>
        <button type="button" class="btn btnSoft" id="lkInvite">${esc(t("invite"))}</button>
        <button type="button" class="btn btnSoft" id="lkReport">${esc(t("report"))}</button>
        <button type="button" class="btn btnSoft" id="lkBlock">${esc(t("blockBtn"))}</button>
      </div>`}`);
    bindCal($("#sheetBody"), x);
    const j = $("#lkJoin"); if (j) j.addEventListener("click", () => openJoin(x));
    const i = $("#lkInvite"); if (i) i.addEventListener("click", () => openInvite(x));
    const r = $("#lkReport"); if (r) r.addEventListener("click", () => openReport({targetType: "table", tableCode: x.code}));
    const bl = $("#lkBlock"); if (bl) bl.addEventListener("click", async () => { await blockHost(x.code, x.hostName, x.hostKey); closeSheet(); });
  } else if (data.kind === "seat") {
    const st = data.myStatus || "joined";
    const ended = bookingStatusOf(x) === "ended";
    openSheet(t("kabKahan"), `
      <p class="note"><strong>${esc(data.myName || "")}</strong> — ${esc(ended ? t("statusEnded") : (t("st_" + st) !== "st_" + st ? t("st_" + st) : st))}</p>
      <p style="text-align:center;margin:0">${statusBadge(ended ? "ended" : st)}</p>
      <p style="text-align:center;margin:8px 0 0">${esc(t("seatCodeIs"))}</p>
      <div class="bigCode" dir="ltr">${esc(code)}</div>
      ${st === "pending" ? `<p class="note">${esc(t("joinPendingNote"))}</p>` : ""}
      ${st === "offered" && !ended ? `<button type="button" class="btn btnGreen big full" id="lkClaim">${esc(t("claimSeat"))}</button>` : ""}
      ${kabKahan(x)}
      <div class="tcBtns">
        <button type="button" class="btn btnSoft" id="lkInvite2">${esc(t("invite"))}</button>
        ${ended || ["cancelled","rejected","expired"].includes(st) ? "" : `<button type="button" class="btn btnDanger" id="lkCancel">${esc(t("cancelSeat"))}</button>`}
      </div>`);
    bindCal($("#sheetBody"), x);
    $("#lkInvite2").addEventListener("click", () => openInvite(x));
    const cl = $("#lkClaim"); if (cl) cl.addEventListener("click", () => claimSeat(code));
    const c = $("#lkCancel");
    if (c) c.addEventListener("click", async () => {
      if (!confirm(t("cancelConfirm"))) return;
      const r = await api("/api/seat/cancel", {method: "POST", body: {seatCode: code}});
      toast(r.data.ok ? t("cancelSeat") + " ✓" : errMsg(r.status, r.data.error));
      if (r.data.ok) {
        saveMine(mine().filter(m => !(m.kind === "seat" && m.code === code)));
        closeSheet(); loadTables(false); renderMine();
      }
    });
  } else if (data.kind === "host") {
    const detail = data.joinersDetail || [];
    const pending = detail.filter(j => j.status === "pending");
    const pendingHtml = pending.length ? `<h3>${esc(t("pendingRequests"))} (${pending.length})</h3>` +
      pending.map(j => `<div class="adminTable"><strong>${esc(j.name)}</strong> ${statusBadge("pending")}
        <div class="tcBtns">
          <button type="button" class="btn btnGreen" data-approve="${esc(j.id)}">${esc(t("approveBtn"))}</button>
          <button type="button" class="btn btnDanger" data-reject="${esc(j.id)}">${esc(t("rejectBtn"))}</button>
        </div></div>`).join("") : "";
    const rows = detail.length ? detail.map(j =>
      `<li>${esc(j.name)} — ${statusBadge(j.status || "joined")}</li>`).join("")
      : `<li>${esc(t("nobodyYet"))}</li>`;
    const ended = bookingStatusOf(x) === "ended";
    openSheet(t("yourTable") + " · " + x.code, `
      ${kabKahan(x)}
      ${pendingHtml}
      <h3>${esc(t("allJoiners"))} (${detail.length})</h3>
      <ul class="joiners">${rows}</ul>
      ${ended ? `<p class="note">${esc(t("statusEnded"))}</p>` : `
      <form id="confirmForm">
        <label for="confirmCode">${esc(t("confirmHint"))}</label>
        <div class="row">
          <input id="confirmCode" inputmode="numeric" maxlength="4" placeholder="1234" dir="ltr">
          <button class="btn btnGreen" type="submit">${esc(t("confirmBtn"))}</button>
        </div>
        <p class="formError" id="confirmError" role="alert" aria-live="assertive" hidden></p>
      </form>
      <div class="tcBtns">
        <button type="button" class="btn btnAmber" id="hostInvite">${esc(t("invite"))}</button>
        <button type="button" class="btn btnSoft" id="hostRevoke">${esc(t("revokeInvite"))}</button>
        <button type="button" class="btn btnDanger" id="hostEnd">${esc(t("endTable"))}</button>
      </div>`}`);
    bindCal($("#sheetBody"), x);
    $$("#sheetBody [data-approve]").forEach(b => b.addEventListener("click", async () => {
      const r = await api("/api/host/approve", {method: "POST", body: {hostCode: code, joinId: b.dataset.approve}});
      toast(r.data.ok ? t("approveBtn") + " ✓" : errMsg(r.status, r.data.error));
      if (r.data.ok) { loadTables(false); doLookup(code); refreshNotifications(); }
    }));
    $$("#sheetBody [data-reject]").forEach(b => b.addEventListener("click", async () => {
      const r = await api("/api/host/reject", {method: "POST", body: {hostCode: code, joinId: b.dataset.reject}});
      toast(r.data.ok ? t("rejectBtn") + " ✓" : errMsg(r.status, r.data.error));
      if (r.data.ok) { loadTables(false); doLookup(code); refreshNotifications(); }
    }));
    const hi = $("#hostInvite"); if (hi) hi.addEventListener("click", () => openInvite(x));
    const rv = $("#hostRevoke");
    if (rv) rv.addEventListener("click", async () => {
      if (!confirm(t("revokeConfirm"))) return;
      const r = await api("/api/host/revoke-invite", {method: "POST", body: {hostCode: code}});
      if (r.data.ok && r.data.table) {
        const nt = r.data.table;
        saveMine(mine().map(m => m.kind === "host" && m.code === code ? {...m, tableCode: nt.code} : m));
        openSheet(t("revokeInvite"), `<p class="note">${esc(t("revokeDone"))}</p>
          <p style="text-align:center;margin:0">${esc(t("tableCodeIs"))}</p>
          <div class="bigCode" dir="ltr">${esc(nt.code)}</div>${kabKahan(nt)}
          <div class="tcBtns"><button type="button" class="btn btnAmber" id="revokeInviteBtn">${esc(t("invite"))}</button></div>`);
        bindCal($("#sheetBody"), nt);
        $("#revokeInviteBtn").addEventListener("click", () => openInvite(nt));
        loadTables(false);
      } else toast(errMsg(r.status, r.data.error));
    });
    const he = $("#hostEnd");
    if (he) he.addEventListener("click", async () => {
      if (!confirm(t("endConfirm"))) return;
      const r = await api("/api/host/end", {method: "POST", body: {hostCode: code}});
      toast(r.data.ok ? t("statusEnded") : errMsg(r.status, r.data.error));
      if (r.data.ok) { closeSheet(); loadTables(false); }
    });
    const cf = $("#confirmForm");
    if (cf) cf.addEventListener("submit", async e => {
      e.preventDefault();
      const seat = $("#confirmCode").value.trim();
      const r = await api("/api/host/confirm", {method: "POST", body: {hostCode: code, seatCode: seat}});
      if (r.data.ok) { toast("✓ " + (r.data.confirmedName || "")); loadTables(false); doLookup(code); }
      else { const er = $("#confirmError"); er.textContent = errMsg(r.status, r.data.error); er.hidden = false; }
    });
  }
  return true;
}

/* ---------- create ---------- */
function currentCity() {
  const sel = $("#citySelect");
  if (sel && sel.value === "other") {
    const txt = ($("#customCity").value || "").trim().toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "").replace(/\s+/g, "-").replace(/-+/g, "-");
    return txt || "pakistan";
  }
  return sel ? sel.value : "lahore";
}
function fillPlaceSelects() {
  const city = currentCity();
  const hotels = HOTELS.filter(h => h.city === city);
  $("#hotelSelect").innerHTML = hotels.length
    ? hotels.map(h => `<option value="${esc(h.name)}">${esc(h.name)} — ${esc(h.area)}</option>`).join("")
    : `<option value="">${esc(t("noHotelsCity"))}</option>`;
  const areas = AREAS[city] || ["Main Bazaar","Station Road","Bus Stand","Cantt / Civil Lines","University Road","Model Town","Old City","New City"];
  $("#areaSelect").innerHTML = areas.map(a => `<option>${esc(a)}</option>`).join("");
  const cc = $("#customCityWrap"); if (cc) cc.hidden = !($("#citySelect") && $("#citySelect").value === "other");
  renderHotelChips();
  if (placeTab === "hotel") renderHotelMap();
}
let hotelMap = null, hotelMapMarkers = [];
function renderHotelChips() {
  const wrap = $("#hotelChips"); if (!wrap) return;
  const city = currentCity();
  const hotels = HOTELS.filter(h => h.city === city);
  const sel = $("#hotelSelect") ? $("#hotelSelect").value : "";
  wrap.innerHTML = hotels.map(h =>
    `<button type="button" class="chip" data-hotel-chip="${esc(h.name)}" aria-pressed="${h.name === sel}">${esc(h.name)}</button>`).join("");
  wrap.querySelectorAll("[data-hotel-chip]").forEach(b => b.addEventListener("click", () => pickHotel(b.dataset.hotelChip, true)));
  const picked = $("#hotelPicked");
  if (picked) picked.textContent = sel ? t("hotelPicked").replace("{hotel}", sel) : "";
}
function pickHotel(name, announce) {
  const sel = $("#hotelSelect"); if (!sel) return;
  if ([...sel.options].some(o => o.value === name)) sel.value = name;
  renderHotelChips();
  if (announce) toast(name);
}
async function renderHotelMap() {
  const el = $("#hotelMap"); if (!el) return;
  try { await ensureLeaflet(); } catch { el.textContent = t("mapLoadFail"); return; }
  const city = currentCity();
  const hotels = HOTELS.filter(h => h.city === city);
  const center = hotels.length ? [hotels[0].lat, hotels[0].lng]
    : (CITY_CENTER[city] || [30.375, 69.345]);
  if (!hotelMap) {
    hotelMap = L.map("hotelMap").setView(center, 13);
    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
      {attribution: "© OpenStreetMap", maxZoom: 18}).addTo(hotelMap);
  }
  hotelMapMarkers.forEach(m => m.remove()); hotelMapMarkers = [];
  const icon = L.divIcon({className: "", html: '<div class="hotelPin"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20"/></svg></div>', iconSize: [34, 34]});
  const pts = [];
  hotels.forEach(h => {
    const m = L.marker([h.lat, h.lng], {icon, title: h.name + " — " + h.area, alt: h.name, keyboard: true})
      .addTo(hotelMap)
      .bindPopup(`<strong>${esc(h.name)}</strong><br>${esc(h.area)}`)
      .on("click", () => pickHotel(h.name, true));
    const mel = m.getElement(); if (mel) mel.setAttribute("aria-label", h.name + " — " + h.area);
    hotelMapMarkers.push(m); pts.push([h.lat, h.lng]);
  });
  if (pts.length > 1) hotelMap.fitBounds(pts, {padding: [30, 30]});
  else hotelMap.setView(center, hotels.length ? 14 : 12);
  setTimeout(() => hotelMap && hotelMap.invalidateSize(), 200);
}
function setPlaceTab(tab) {
  placeTab = tab;
  $$("[data-place-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.placeTab === tab));
  $("#placeHotelWrap").hidden = tab !== "hotel";
  $("#placeAreaWrap").hidden = tab !== "area";
  $("#placeCustomWrap").hidden = tab !== "custom";
  if (tab === "hotel") renderHotelMap();
}
function setDateTime(d) {
  const pad = n => String(n).padStart(2, "0");
  $("#dateInput").value = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  $("#timeInput").value = `${pad(d.getHours())}:${pad(d.getMinutes())}`;
  const e = new Date(d.getTime() + 3600000);
  const endEl = $("#endTimeInput");
  if (endEl) endEl.value = `${pad(e.getHours())}:${pad(e.getMinutes())}`;
}
function renderQuickTimes() {
  const mk = (label, dayOff, hour) => {
    const d = new Date(); d.setDate(d.getDate() + dayOff); d.setHours(hour, 0, 0, 0);
    if (d.getTime() < Date.now() + 30 * 60000) return "";
    return `<button type="button" class="chip" data-quick="${d.getTime()}">${esc(label)}</button>`;
  };
  $("#quickTimes").innerHTML =
    mk(t("quickToday6"), 0, 18) + mk(t("quickToday7"), 0, 19) +
    mk(t("quickTom11"), 1, 11) + mk(t("quickTom6"), 1, 18);
  $$("#quickTimes [data-quick]").forEach(b => b.addEventListener("click", () =>
    setDateTime(new Date(Number(b.dataset.quick)))));
}


function resetTablePhotoUI() {
  tablePhoto = null;
  const input = $("#tablePhotoInput"), wrap = $("#tablePhotoPreviewWrap"),
    img = $("#tablePhotoPreview"), st = $("#tablePhotoStatus"), err = $("#tablePhotoError");
  if (input) input.value = "";
  if (wrap) wrap.hidden = true;
  if (img) img.removeAttribute("src");
  if (st) st.textContent = "";
  if (err) err.hidden = true;
}
function setupTablePhoto() {
  const input = $("#tablePhotoInput"); if (!input) return;
  const err = $("#tablePhotoError"), st = $("#tablePhotoStatus"),
    wrap = $("#tablePhotoPreviewWrap"), img = $("#tablePhotoPreview");
  input.addEventListener("change", async () => {
    const file = input.files && input.files[0];
    err.hidden = true;
    if (!file) return;
    tablePhotoUploading = true; input.disabled = true;
    st.textContent = t("photoUploading");
    try {
      const up = await uploadPhoto(file, "table");
      if (tablePhoto && tablePhoto.photoId !== up.photoId) deletePhotoQuiet(tablePhoto.photoId);
      tablePhoto = up;
      img.src = photoUrl(up.url) || up.dataUrl;
      wrap.hidden = false;
      st.textContent = t("photoSaved");
    } catch (e) {
      err.textContent = photoErrText(e); err.hidden = false;
      st.textContent = ""; input.value = "";
    } finally { tablePhotoUploading = false; input.disabled = false; }
  });
  const rm = $("#tablePhotoRemove");
  if (rm) rm.addEventListener("click", () => {
    if (tablePhoto) deletePhotoQuiet(tablePhoto.photoId);
    resetTablePhotoUI();
  });
}

async function submitCreate(e) {
  e.preventDefault();
  const err = $("#createError"), btn = $("#createBtn");
  const show = m => { err.textContent = m; err.hidden = false; err.scrollIntoView({block: "nearest"}); };
  err.hidden = true;
  const city = currentCity();
  let place = "", landmark = "", area = "";
  if (placeTab === "hotel") {
    place = $("#hotelSelect").value;
    const h = HOTELS.find(x => x.name === place);
    landmark = h ? h.area : ""; area = h ? h.area : "";
  } else if (placeTab === "area") { place = $("#areaSelect").value; area = place; }
  else { place = $("#customPlace").value.trim(); landmark = $("#customLandmark").value.trim(); }
  const hostName = $("#hostName").value.trim();
  const title = $("#titleInput").value.trim();
  const category = $("#categorySelect").value || "chai-coffee";
  if (place.length < 3) return show(t("errPlace"));
  if (hostName.length < 2) return show(t("errName"));
  if (title.length > 80) return show(t("errTitleLong"));
  if (tablePhotoUploading) return show(t("photoUploading"));
  if (!$("#guidelinesCheck").checked) return show(t("errGuidelines"));
  if (!$("#ageCheck").checked) return show(t("errAge"));
  const startsAt = new Date($("#dateInput").value + "T" + $("#timeInput").value).getTime();
  let endsAt = new Date($("#dateInput").value + "T" + $("#endTimeInput").value).getTime();
  if (Number.isFinite(endsAt) && endsAt <= startsAt) endsAt += 24 * 3600 * 1000; // raat 11 -> 1 baje (agla din)
  if (!Number.isFinite(startsAt) || startsAt < Date.now() - 5 * 60000) return show(t("errPast"));
  if (!Number.isFinite(endsAt) || endsAt <= startsAt) return show(t("errBadTime"));
  const approvalMode = (document.querySelector('input[name="approvalMode"]:checked') || {}).value || "instant";
  const purposeMap = {study:"study", business:"karobar", cricket:"cricket", friendship:"dosti"};
  if (!createClientId) createClientId = (crypto.randomUUID ? crypto.randomUUID() : "c" + Date.now() + Math.random());
  btn.disabled = true; btn.textContent = t("creating");
  try {
    const {status, data} = await api("/api/tables", {method: "POST", body: {
      city, placeType: placeTab, place, venueName: place, area, landmark, startsAt, endsAt, hostName,
      title, description: $("#descInput").value.trim(), category,
      approvalMode, accessibility: $("#accessInput").value.trim(),
      venueInstructions: $("#venueInstrInput").value.trim(),
      guidelinesAgreed: true,
      drink: $("#drinkSelect").value, purpose: purposeMap[category] || "dosti",
      seats: Number($("#seatsSelect").value), capacity: Number($("#seatsSelect").value),
      isPublic: $("#publicSelect").value === "public",
      womenOnly: $("#womenOnlyInput").checked, hostPresent: $("#hostPresentInput").checked, clientId: createClientId, hostKey: deviceHostId(),
      ...(tablePhoto ? {imageId: tablePhoto.photoId, imageUploadToken: tablePhoto.uploadToken || ""} : {}),
    }});
    if (!data.ok) { show(errMsg(status, data.error)); return; }
    const x = data.table;
    if (x && !x.imageUrl && tablePhoto) x.imageUrl = tablePhoto.url;
    resetTablePhotoUI();
    if (data.hostCode) addMine({kind: "host", code: data.hostCode, tableCode: x.code,
      name: hostName, place: venueOf(x), title: titleOf(x), startsAt: x.startsAt, status: "open"});
    createClientId = null;
    openSheet(t("createdTitle"), `
      <p style="text-align:center;margin:0">${esc(t("tableCodeIs"))}</p>
      <div class="bigCode" dir="ltr">${esc(x.code)}</div>
      ${data.hostCode ? `<p class="note"><strong>${esc(t("hostCodeIs"))}:</strong>
        <span dir="ltr" style="font-family:monospace;font-weight:800">${esc(data.hostCode)}</span><br>${esc(t("hostNote"))}</p>` : ""}
      <h3>${esc(t("tableDetails"))}</h3>
      ${kabKahan(x)}
      <div class="tcBtns">
        <a class="btn btnGreen" target="_blank" rel="noopener"
           href="https://wa.me/?text=${encodeURIComponent(inviteText(x))}">${esc(t("whatsappInvite"))}</a>
        <button type="button" class="btn btnSoft" id="createdInvite">${esc(t("invite"))}</button>
        <button type="button" class="btn btnAmber" id="createdPoster">${esc(t("poster"))}</button>
        ${data.hostCode ? `<button type="button" class="btn btnSoft" id="createdRevoke">${esc(t("revokeInvite"))}</button>` : ""}
      </div>`);
    bindCal($("#sheetBody"), x);
    $("#createdPoster").addEventListener("click", () => openPoster(x));
    $("#createdInvite").addEventListener("click", () => openInvite(x));
    const cr = $("#createdRevoke");
    if (cr) cr.addEventListener("click", () => doLookup(data.hostCode));
    event("share_click");
    loadTables(false); refreshNotifications();
  } catch { show(errMsg(0)); }
  finally { btn.disabled = false; btn.textContent = t("createBtn"); }
}

/* ---------- mine ---------- */

async function renderMine() {
  const list = mine(), wrap = $("#mineList"); if (!wrap) return;
  if (!list.length) {
    wrap.innerHTML = `<div class="empty"><p class="big" aria-hidden="true">☕</p><p>${esc(t("mineEmpty"))}</p>
      <button type="button" class="btn btnAmber big" data-empty-create>${esc(t("emptyBtn"))}</button></div>`;
    bindEmptyCreate(wrap);
    return;
  }
  wrap.innerHTML = list.map((m, i) => `<article class="tableCard">
    <div class="tcTop"><div>
      <h3 class="tcTitle">${esc(m.title || m.place || m.tableCode)}</h3>
      <div class="tcWhen">${esc(fmtWhen(m.startsAt))}</div>
      <p class="tcPlace">${esc(m.place || "")}</p>
      <p class="tcMeta">${m.kind === "host" ? esc(t("yourTable")) : esc(t("youJoined"))} ·
        <span class="badge badgeCode">${esc(m.tableCode)}</span></p>
      <p class="tcMeta" id="mineStatus${i}">${m.status ? statusBadge(m.status) : "…"}</p>
    </div></div>
    <div class="tcBtns" id="mineBtns${i}">
      <button type="button" class="btn btnGreen" data-mine-open="${i}">${esc(t("details"))}</button>
      <button type="button" class="btn btnSoft" data-mine-remove="${i}">${esc(t("removeMine"))}</button>
    </div></article>`).join("");
  $$("#mineList [data-mine-open]").forEach(b => b.addEventListener("click", () =>
    doLookup(mine()[Number(b.dataset.mineOpen)].code)));
  $$("#mineList [data-mine-remove]").forEach(b => b.addEventListener("click", () => {
    const l = mine(); l.splice(Number(b.dataset.mineRemove), 1); saveMine(l); renderMine();
  }));
  list.forEach(async (m, i) => {
    try {
      const {data} = await api("/api/lookup", {method: "POST", body: {code: m.code}});
      const el = document.getElementById("mineStatus" + i);
      const btns = document.getElementById("mineBtns" + i);
      if (!el) return;
      if (!data.ok) { el.innerHTML = statusBadge("expired"); return; }
      if (data.kind === "host") {
        const pending = (data.joinersDetail || []).filter(j => j.status === "pending").length;
        el.innerHTML = statusBadge(bookingStatusOf(data.table)) +
          ` <span>${esc(t("joinedPeople"))}: ${data.joinersDetail.length}` +
          (pending ? ` · ${pending} ${esc(t("st_pending"))}` : "") + `</span>`;
      } else {
        const st = data.myStatus || "joined";
        el.innerHTML = statusBadge(bookingStatusOf(data.table) === "ended" ? "ended" : st);
        if (btns && st === "offered") {
          const b = document.createElement("button");
          b.type = "button"; b.className = "btn btnGreen"; b.textContent = t("claimSeat");
          b.addEventListener("click", () => claimSeat(m.code));
          btns.prepend(b);
        }
        if (btns && !["cancelled","rejected","expired"].includes(st) &&
            bookingStatusOf(data.table) !== "ended") {
          const b = document.createElement("button");
          b.type = "button"; b.className = "btn btnDanger"; b.textContent = t("cancelSeat");
          b.addEventListener("click", async () => {
            if (!confirm(t("cancelConfirm"))) return;
            const r = await api("/api/seat/cancel", {method: "POST", body: {seatCode: m.code}});
            toast(r.data.ok ? t("cancelSeat") + " ✓" : errMsg(r.status, r.data.error));
            if (r.data.ok) { saveMine(mine().filter(x => x.code !== m.code)); renderMine(); loadTables(false); }
          });
          btns.appendChild(b);
        }
      }
    } catch {}
  });
}
function renderBlocked() {
  const wrap = $("#blockedList"); if (!wrap) return;
  const names = [...new Set([...localBlocked(), ...serverBlocked])];
  wrap.innerHTML = names.length ? names.map(n =>
    `<div class="adminTable"><strong>${esc(n)}</strong>
     <div class="tcBtns"><button type="button" class="btn btnSoft" data-unblock="${esc(n)}">${esc(t("unblock"))}</button></div></div>`).join("")
    : `<p class="hint">${esc(t("blockedEmpty"))}</p>`;
  wrap.querySelectorAll("[data-unblock]").forEach(b => b.addEventListener("click", async () => {
    const name = b.dataset.unblock;
    safeStore.set("ct_blocked_hosts", JSON.stringify(localBlocked().filter(x => x !== name)));
    if (authToken() && serverBlocked.includes(name)) {
      try { await api("/api/unblock", {method: "POST", body: {hostName: name}}); } catch {}
      serverBlocked = serverBlocked.filter(x => x !== name);
    }
    renderBlocked(); renderTables(); renderFeatured();
  }));
}

/* ---------- map ---------- */
/* Leaflet sirf Map tab khulne par load hota hai (page load halka rahe). */
let leafletPromise = null;
function ensureLeaflet() {
  if (window.L) return Promise.resolve();
  if (leafletPromise) return leafletPromise;
  leafletPromise = new Promise((resolve, reject) => {
    const css = document.createElement("link");
    css.rel = "stylesheet";
    css.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    css.integrity = "sha384-sHL9NAb7lN7rfvG5lfHpm643Xkcjzp4jFvuavGOndn6pjVqS6ny56CAt3nsEVT4H";
    css.crossOrigin = "anonymous";
    document.head.appendChild(css);
    const js = document.createElement("script");
    js.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    js.integrity = "sha384-cxOPjt7s7Iz04uaHJceBmS+qpjv2JkIHNVcuOrM+YHwZOmJGBXI00mdUXEq65HTH";
    js.crossOrigin = "anonymous";
    js.onload = () => resolve();
    js.onerror = () => { leafletPromise = null; reject(new Error("leaflet")); };
    document.head.appendChild(js);
  });
  return leafletPromise;
}
async function initMap() {
  renderNear();
  if (map) { setTimeout(() => map.invalidateSize(), 200); renderMapPins(); return; }
  try { await ensureLeaflet(); } catch {
    const el = $("#map"); if (el) el.textContent = t("mapLoadFail");
    return;
  }
  if (map) return;
  map = L.map("map").setView([32.294, 72.31], 12);
  L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",
    {attribution: "© OpenStreetMap", maxZoom: 18}).addTo(map);
  renderMapPins(); renderNear();
  setTimeout(() => map.invalidateSize(), 200);
}
function distKm(a, b) {
  const R = 6371, dLa = (b[0] - a[0]) * Math.PI / 180, dLo = (b[1] - a[1]) * Math.PI / 180;
  const s = Math.sin(dLa / 2) ** 2 + Math.cos(a[0] * Math.PI / 180) * Math.cos(b[0] * Math.PI / 180) * Math.sin(dLo / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(s), Math.sqrt(1 - s));
}
function renderMapPins() {
  if (!map || !window.L) return;
  mapMarkers.forEach(m => m.remove()); mapMarkers = [];
  const hotelIcon = L.divIcon({className: "", html: '<div class="hotelPin"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16M2 21h20"/></svg></div>', iconSize: [34, 34]});
  const tableIcon = L.divIcon({className: "", html: '<div class="tablePin"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 9h13v6a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5Z"/><path d="M17 10h2a3 3 0 0 1 0 6h-2"/></svg></div>', iconSize: [34, 34]});
  const popupBtn = (html, label, fn) => {
    const div = document.createElement("div");
    div.innerHTML = html;
    const b = document.createElement("button");
    b.type = "button"; b.textContent = label;
    b.addEventListener("click", fn);
    div.appendChild(document.createElement("br")); div.appendChild(b);
    return div;
  };
  HOTELS.forEach(h => {
    const m = L.marker([h.lat, h.lng], {icon: hotelIcon, title: h.name + " — " + h.area, alt: h.name, keyboard: true})
      .addTo(map)
      .bindPopup(popupBtn(`<strong>${esc(h.name)}</strong><br>${esc(h.area)}`, t("hereTable"), () => hotelTableGo(h)));
    const el = m.getElement(); if (el) el.setAttribute("aria-label", h.name + " — " + h.area);
    mapMarkers.push(m);
  });
  tables.forEach(x => {
    const hotel = HOTELS.find(h => h.name === venueOf(x) && h.city === x.city);
    const c = hotel ? [hotel.lat, hotel.lng] : (CITY_CENTER[x.city] || [30.375, 69.345]);
    const jitter = hotel ? [0, 0] : [(x.code.charCodeAt(4) % 10 - 5) * 0.0012, (x.code.charCodeAt(5) % 10 - 5) * 0.0012];
    const m = L.marker([c[0] + jitter[0], c[1] + jitter[1]],
      {icon: tableIcon, title: titleOf(x) + " — " + venueOf(x), alt: titleOf(x), keyboard: true}).addTo(map)
      .bindPopup(popupBtn(`<strong>${esc(titleOf(x))}</strong><br>${esc(fmtRange(x))}<br>${esc(venueOf(x))}<br>${esc(x.code)} ·
        ${seatsLeftOf(x)} ${esc(t("seatsLeft"))}${hotel ? "" : "<br>" + esc(t("mapApproxPin"))}`,
        t("join"), () => openJoin(x)));
    const el = m.getElement(); if (el) el.setAttribute("aria-label", titleOf(x) + " — " + venueOf(x));
    mapMarkers.push(m);
  });
  if (myPos) {
    const m = L.circleMarker(myPos, {radius: 9, color: "#14532d", fillColor: "#f59e0b", fillOpacity: 1}).addTo(map);
    mapMarkers.push(m);
  }
}
window.__joinCode = code => { const x = tables.find(y => y.code === code); if (x) openJoin(x); };

window.__hotelTable = name => {
  const h = HOTELS.find(x => x.name === name); if (!h) return;
  hotelTableGo(h);
};


function renderNear() {
  const wrap = $("#nearList"); if (!wrap) return;
  const items = HOTELS.map(h => ({h, d: myPos ? distKm(myPos, [h.lat, h.lng]) : null}))
    .sort((a, b) => (a.d ?? 999) - (b.d ?? 999));
  wrap.innerHTML = `<div class="venueGrid">` + items.map(({h, d}) =>
    venueCard(h, true).replace("</article>",
      (d !== null ? `<p class="tcMeta">${d.toFixed(1)} ${esc(t("kmAway"))}</p>` : "") + "</article>")).join("") + `</div>`;
  bindVenueButtons(wrap);
}

/* ---------- tabs / language ---------- */

function switchTab(name) {
  currentTab = name;
  $$(".tabs [role=tab]").forEach(b => {
    const on = b.dataset.tab === name;
    b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
    const panel = $("#tab-" + b.dataset.tab);
    if (panel) panel.hidden = !on;
  });
  const profile = $("#tab-profile");
  if (profile) profile.hidden = name !== "profile";
  if (name === "map") initMap();
  if (name === "mine") renderMine();
  if (name === "explore" || name === "home") loadTables(false);
  if (name === "profile") renderProfile();
  if (name === "help") renderBlocked();
  window.scrollTo({top: 0});
}
function fillCategorySelects() {
  const enabled = enabledCategories();
  const cat = $("#categorySelect");
  if (cat) {
    const cur = cat.value || "chai-coffee";
    cat.innerHTML = enabled.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join("");
    cat.value = enabled.includes(cur) ? cur : enabled[0];
  }
  const f = $("#fCategory");
  if (f) {
    const cur = f.value || "all";
    f.innerHTML = `<option value="all">${esc(t("catAll"))}</option>` +
      enabled.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join("");
    f.value = cur === "all" || enabled.includes(cur) ? cur : "all";
  }
  const hr = $("#hrCategory");
  if (hr) { const cur = hr.value; hr.innerHTML = reportCategoryOptions(cur); }
}
function updateAccountBtn() {
  const b = $("#accountBtn"); if (!b) return;
  b.textContent = accountUser ? (accountUser.displayName || t("profileTitle")) : t("loginBtn");
  b.removeAttribute("data-i18n");
}
function applyLang() {
  document.documentElement.lang = lang === "ur" ? "ur" : lang === "en" ? "en" : "ur-Latn";
  document.title = t("pageTitle");
  const md = document.querySelector('meta[name="description"]');
  if (md) md.setAttribute("content", t("pageDesc"));
  try {
    const u = new URL(location.href);
    if (lang === "roman") u.searchParams.delete("lang"); else u.searchParams.set("lang", lang);
    history.replaceState(null, "", u);
  } catch {}
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-ph]").forEach(el => { el.placeholder = t(el.dataset.i18nPh); });
  $$(".langSwitch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#sheetClose").setAttribute("aria-label", t("close"));
  const bell = $("#bellBtn"); if (bell) bell.setAttribute("aria-label", t("notifTitle"));
  $$(".faqBody").forEach(el => {
    el.innerHTML = I18N[lang].faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
  });
  const gb = $("#guidelinesBody");
  if (gb) gb.innerHTML = (I18N[lang].guidelinesBody || []).map(x => `<p>${esc(x)}</p>`).join("");
  $("#privacyBody").innerHTML = I18N[lang].privacy.map(x => `<p>${esc(x)}</p>`).join("");
  [["#citySelect","lahore",false],["#fCity","all",true],["#heroCitySelect","all",true],["#vrCity","lahore",false]]
    .forEach(([sel, def, all]) => {
      const el = $(sel); if (!el) return;
      const cur = el.value || def;
      el.innerHTML = cityOptions(cur, all ? t("cityAll") : "") +
        (sel === "#citySelect" ? `<option value="other" ${cur === "other" ? "selected" : ""}>${esc(t("otherCity"))}</option>` : "");
      el.value = [...el.options].some(o => o.value === cur) ? cur : def;
    });
  fillPlaceSelects();
  fillCategorySelects(); updateAccountBtn(); updateCapacityOptions();
  renderQuickTimes(); renderCategories(); renderFeatured(); renderTables();
  renderHotels(); renderNearby(); renderNear(); renderBlocked();
  if (!$("#tab-mine").hidden) renderMine();
  if (!$("#tab-profile").hidden) renderProfile();
  if (map) renderMapPins();
}


/* ---------- account (optional) + notifications ---------- */
function setAccount(token, user) {
  if (token) safeStore.set("ct_token", token);
  accountUser = user || null;
  if (user) safeStore.set("ct_user", JSON.stringify(user));
  else safeStore.remove("ct_user");
  updateAccountBtn();
  const hn = $("#hostName");
  if (hn && user && !hn.value) hn.value = user.displayName || "";
}
async function loadBlocks() {
  if (!authToken()) { serverBlocked = []; return; }
  try {
    const {data} = await api("/api/blocks");
    if (data.ok) {
      const arr = data.blocks || data.blocked || [];
      serverBlocked = arr.map(b => typeof b === "string" ? b : (b.hostName || b.name || "")).filter(Boolean);
    }
  } catch {}
  renderBlocked(); renderTables(); renderFeatured();
}
function openAccount(mode) {
  if (accountUser && authToken() && !mode) { switchTab("profile"); return; }
  const isReg = mode === "register";
  openSheet(isReg ? t("registerBtn") : t("loginBtn"), `
    <p class="note">${esc(t("accountOptionalNote"))}</p>
    <div class="authTabs">
      <button type="button" class="chip" id="authLoginTab" aria-pressed="${!isReg}">${esc(t("loginBtn"))}</button>
      <button type="button" class="chip" id="authRegTab" aria-pressed="${isReg}">${esc(t("registerBtn"))}</button>
    </div>
    <form id="authForm">
      ${isReg ? `<label for="authName">${esc(t("displayNameLabel"))}</label>
      <input id="authName" maxlength="40" autocomplete="name" required>` : ""}
      <label for="authEmail">${esc(t("emailLabel"))}</label>
      <input id="authEmail" type="email" autocomplete="email" required>
      <label for="authPassword">${esc(t("passwordLabel"))}</label>
      <input id="authPassword" type="password" autocomplete="${isReg ? "new-password" : "current-password"}" required>
      ${isReg ? `<div class="grid2">
        <div><label for="authCity">${esc(t("cityLabel"))}</label>
          <select id="authCity">${cityOptions("lahore")}</select></div>
        <div><label for="authDob">${esc(t("dobLabel"))}</label>
          <input id="authDob" type="date" required></div>
      </div>
      <p class="hint">${esc(t("dobNote"))}</p>` : ""}
      <p class="formError" id="authError" role="alert" aria-live="assertive" hidden></p>
      <button class="btn btnGreen big full" type="submit">${esc(isReg ? t("registerBtn") : t("loginBtn"))}</button>
    </form>`);
  $("#authLoginTab").addEventListener("click", () => openAccount("login"));
  $("#authRegTab").addEventListener("click", () => openAccount("register"));
  $("#authForm").addEventListener("submit", async e => {
    e.preventDefault();
    const err = $("#authError");
    const body = {email: $("#authEmail").value.trim(), password: $("#authPassword").value};
    if (isReg) {
      body.displayName = $("#authName").value.trim();
      body.city = $("#authCity").value;
      body.dob = $("#authDob").value;
      const dob = new Date(body.dob);
      const age = (Date.now() - dob.getTime()) / (365.25 * 86400000);
      if (!body.dob || age < 18) { err.textContent = t("errUnder18"); err.hidden = false; return; }
      if (body.password.length < 12) { err.textContent = t("errWeakPassword"); err.hidden = false; return; }
    }
    try {
      const {status, data} = await api(isReg ? "/api/auth/register" : "/api/auth/login",
        {method: "POST", body, noAuth: true});
      if (!data.ok || !data.token) {
        err.textContent = errMsg(status, data.error); err.hidden = false; return;
      }
      setAccount(data.token, data.user);
      closeSheet(); switchTab("profile");
      loadBlocks(); refreshNotifications();
    } catch { err.textContent = errMsg(0); err.hidden = false; }
  });
}
async function renderProfile() {
  const wrap = $("#profileBody"); if (!wrap) return;
  if (!authToken() || !accountUser) {
    wrap.innerHTML = `<div class="empty"><p>${esc(t("accountOptionalNote"))}</p>
      <button type="button" class="btn btnGreen big" id="profileLogin">${esc(t("loginBtn"))}</button>
      <button type="button" class="btn btnAmber big" id="profileRegister">${esc(t("registerBtn"))}</button></div>`;
    $("#profileLogin").addEventListener("click", () => openAccount("login"));
    $("#profileRegister").addEventListener("click", () => openAccount("register"));
    return;
  }
  let me = null;
  try {
    const {status, data} = await api("/api/me");
    if (status === 401) { setAccount("", null); safeStore.remove("ct_token"); renderProfile(); return; }
    if (data.ok) { me = data; if (data.user) setAccount(null, data.user); }
  } catch {}
  const u = (me && me.user) || accountUser;
  const myTables = (me && me.myTables) || [];
  const bookings = (me && me.myBookings) || [];
  const tableLine = x => `<div class="adminTable"><strong>${esc(titleOf(x))}</strong>
    <p class="tcMeta">${esc(fmtRange(x))} · ${esc(venueOf(x))}, ${esc(cityName(x.city))} ·
    <span class="badge badgeCode">${esc(x.code)}</span> ${statusBadge(bookingStatusOf(x))}</p>
    <div class="tcBtns"><button type="button" class="btn btnSoft" data-profile-table="${esc(x.code)}">${esc(t("openTable"))}</button></div></div>`;
  wrap.innerHTML = `
    <section class="card">
      <div class="profileHead">${avatarHtml(u)}
        <div><h3>${esc(u.displayName || "")}</h3>
        <p class="tcMeta">${esc(u.email || "")} · ${esc(cityName(u.city))}</p></div>
      </div>
      <label for="pfPhotoInput">${esc(t("profilePhotoLabel"))}</label>
      <p class="hint">${esc(t("photoPublicNote"))}</p>
      <input type="file" id="pfPhotoInput" accept="image/jpeg,image/png,image/webp">
      <p class="hint" id="pfPhotoStatus" role="status"></p>
      <p class="formError" id="pfPhotoError" role="alert" aria-live="assertive" hidden></p>
      ${u.photoUrl ? `<button type="button" class="btn btnSoft" id="pfPhotoRemove">${esc(t("photoRemove"))}</button>` : ""}
      <p><span class="badge badgePending">${esc(u.emailVerified ? "Email verified" : t("emailPendingBadge"))}</span></p>
      <p class="hint">${esc(t("accountOptionalNote"))}</p>
      <form id="profileForm">
        <div class="grid2">
          <div><label for="pfName">${esc(t("displayNameLabel"))}</label>
            <input id="pfName" maxlength="40" value="${esc(u.displayName || "")}"></div>
          <div><label for="pfCity">${esc(t("cityLabel"))}</label>
            <select id="pfCity">${cityOptions(u.city || "lahore")}</select></div>
        </div>
        <label for="pfIntro">${esc(t("introLabel"))}</label>
        <textarea id="pfIntro" maxlength="200" rows="2">${esc(u.intro || "")}</textarea>
        <label class="check"><input type="checkbox" id="pfNotif" ${u.notifPref === false ? "" : "checked"}>
          <span>${esc(t("notifPrefLabel"))}</span></label>
        <p class="hint">${esc(t("notifEmailNote"))}</p>
        <p class="formError" id="pfError" role="alert" aria-live="assertive" hidden></p>
        <div class="tcBtns">
          <button class="btn btnGreen" type="submit">${esc(t("saveBtn"))}</button>
          <button type="button" class="btn btnSoft" id="pfLogout">${esc(t("logoutBtn"))}</button>
        </div>
      </form>
    </section>
    <section class="card"><h3>${esc(t("myTablesTitle"))}</h3>
      ${myTables.length ? myTables.map(tableLine).join("") : `<p class="hint">${esc(t("noBookings"))}</p>`}</section>
    <section class="card"><h3>${esc(t("bookingHistory"))}</h3>
      ${bookings.length ? bookings.map(b => {
        const x = b.table || b;
        return `<div class="adminTable"><strong>${esc(titleOf(x))}</strong>
          <p class="tcMeta">${esc(b.myName || "")} · ${esc(fmtRange(x))} · ${esc(venueOf(x))} ·
          <span class="badge badgeCode">${esc(x.code)}</span> ${statusBadge(b.myStatus || "joined")}</p>
          <div class="tcBtns"><button type="button" class="btn btnSoft" data-profile-table="${esc(x.code)}">${esc(t("openTable"))}</button></div></div>`;
      }).join("") : `<p class="hint">${esc(t("noBookings"))}</p>`}</section>
    <section class="card"><h3>${esc(t("deleteAccount"))}</h3>
      <p class="hint">${esc(t("deleteNote"))}</p>
      <form id="deleteForm">
        <label for="delPassword">${esc(t("passwordLabel"))}</label>
        <input id="delPassword" type="password" autocomplete="current-password" required>
        <p class="formError" id="delError" role="alert" aria-live="assertive" hidden></p>
        <button class="btn btnDanger" type="submit">${esc(t("deleteAccount"))}</button>
      </form></section>`;
  wrap.querySelectorAll("[data-profile-table]").forEach(b =>
    b.addEventListener("click", () => doLookup(b.dataset.profileTable)));
  const pfPhoto = $("#pfPhotoInput");
  if (pfPhoto) pfPhoto.addEventListener("change", async () => {
    const file = pfPhoto.files && pfPhoto.files[0];
    const er = $("#pfPhotoError"), st = $("#pfPhotoStatus");
    er.hidden = true;
    if (!file) return;
    pfPhoto.disabled = true; st.textContent = t("photoUploading");
    let up = null;
    try {
      up = await uploadPhoto(file, "profile");
      const {status, data} = await api("/api/me", {method: "PATCH", body: {photoId: up.photoId}});
      if (!data.ok) throw Object.assign(new Error(data.error || status), {code: "fail"});
      setAccount(null, data.user || {...u, photoId: up.photoId, photoUrl: up.url});
      toast(t("photoSaved")); renderProfile();
    } catch (e) {
      if (up) deletePhotoQuiet(up.photoId);
      er.textContent = photoErrText(e); er.hidden = false; st.textContent = "";
      pfPhoto.value = ""; pfPhoto.disabled = false;
    }
  });
  const pfRemove = $("#pfPhotoRemove");
  if (pfRemove) pfRemove.addEventListener("click", async () => {
    pfRemove.disabled = true;
    try {
      const {status, data} = await api("/api/me", {method: "PATCH", body: {photoId: null}});
      if (!data.ok) throw new Error(data.error || status);
      if (u.photoId) deletePhotoQuiet(u.photoId);
      setAccount(null, data.user || {...u, photoId: null, photoUrl: null});
      toast(t("photoRemoved")); renderProfile();
    } catch {
      const er = $("#pfPhotoError");
      er.textContent = t("photoErrFail"); er.hidden = false; pfRemove.disabled = false;
    }
  });
  $("#profileForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const {status, data} = await api("/api/me", {method: "PATCH", body: {
        displayName: $("#pfName").value.trim(), city: $("#pfCity").value,
        intro: $("#pfIntro").value.trim(), notifPref: $("#pfNotif").checked}});
      if (data.ok) { if (data.user) setAccount(null, data.user); toast(t("savedDone")); renderProfile(); }
      else { const er = $("#pfError"); er.textContent = errMsg(status, data.error); er.hidden = false; }
    } catch { toast(errMsg(0)); }
  });
  $("#pfLogout").addEventListener("click", async () => {
    try { await api("/api/auth/logout", {method: "POST", body: {}}); } catch {}
    safeStore.remove("ct_token"); setAccount("", null);
    serverBlocked = []; switchTab("home"); refreshNotifications(); renderTables(); renderFeatured();
  });
  $("#deleteForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!confirm(t("deleteConfirm"))) return;
    try {
      const {status, data} = await api("/api/auth/delete",
        {method: "POST", body: {password: $("#delPassword").value}});
      if (data.ok) {
        safeStore.remove("ct_token"); setAccount("", null);
        toast(t("deleteAccount") + " ✓"); switchTab("home"); refreshNotifications();
      } else { const er = $("#delError"); er.textContent = errMsg(status, data.error); er.hidden = false; }
    } catch { toast(errMsg(0)); }
  });
}
function notifPrefOn() { return safeStore.get("ct_notif_pref") !== "off"; }
function updateBell() {
  const badge = $("#bellBadge"); if (!badge) return;
  const show = notifPrefOn() && unreadCount > 0;
  badge.hidden = !show;
  badge.textContent = unreadCount > 99 ? "99+" : String(unreadCount);
}
async function refreshNotifications() {
  const codes = [...new Set(mine().map(m => m.code).filter(Boolean))].slice(0, 10);
  const seen = new Map();
  const jobs = [];
  if (authToken()) jobs.push(api("/api/notifications", {method: "POST", body: {}})
    .then(r => ({r, code: null})).catch(() => null));
  codes.forEach(code => jobs.push(api("/api/notifications", {method: "POST", body: {code}})
    .then(r => ({r, code})).catch(() => null)));
  const results = await Promise.all(jobs);
  results.forEach(item => {
    if (!item || !item.r.data || !item.r.data.ok) return;
    (item.r.data.notifications || []).forEach(n => {
      const key = String(n.id ?? (n.type + n.tableCode + n.createdAt));
      if (!seen.has(key)) seen.set(key, {...n, _code: item.code});
    });
  });
  notifications = [...seen.values()].sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
  unreadCount = notifications.filter(n => !n.read).length;
  updateBell();
  return notifications;
}
const NOTIF_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M18 8a6 6 0 1 0-12 0c0 7-3 8-3 8h18s-3-1-3-8"/><path d="M13.7 20a2 2 0 0 1-3.4 0"/></svg>';
async function openNotifications() {
  openSheet(t("notifTitle"), `<p class="hint">${esc(t("loading"))}</p>`);
  await refreshNotifications();
  openSheet(t("notifTitle"), `
    <p class="hint">${esc(t("notifEmailNote"))}</p>
    ${notifications.length ? notifications.map((n, i) => `
      <button type="button" class="notifItem ${n.read ? "" : "unread"}" data-notif="${i}">
        ${NOTIF_ICON}<span>
          <b>${esc(n.title || n.type || t("notifTitle"))}</b>
          <span class="tcMeta">${esc(n.body || "")}</span>
          <span class="tcMeta">${n.tableCode ? `<span class="badge badgeCode">${esc(n.tableCode)}</span> ` : ""}${n.createdAt ? esc(new Date(n.createdAt).toLocaleString()) : ""}${n.read ? "" : " · ●"}</span>
        </span></button>`).join("")
      : `<div class="empty"><p>${esc(t("notifEmpty"))}</p></div>`}
    ${notifications.some(n => !n.read) ? `<button type="button" class="btn btnSoft full" id="notifReadAll">${esc(t("markRead"))}</button>` : ""}`);
  $$("#sheetBody [data-notif]").forEach(b => b.addEventListener("click", async () => {
    const n = notifications[Number(b.dataset.notif)];
    if (!n) return;
    try {
      await api("/api/notifications/read", {method: "POST",
        body: {...(n._code ? {code: n._code} : {}), ...(n.id != null ? {id: n.id} : {})}});
    } catch {}
    n.read = true; unreadCount = notifications.filter(x => !x.read).length; updateBell();
    if (n.tableCode) doLookup(n.tableCode);
    else openNotifications();
  }));
  const ra = $("#notifReadAll");
  if (ra) ra.addEventListener("click", async () => {
    const codes = [...new Set(notifications.map(n => n._code).filter(Boolean))];
    try {
      if (authToken()) await api("/api/notifications/read", {method: "POST", body: {}});
      for (const code of codes) await api("/api/notifications/read", {method: "POST", body: {code}});
    } catch {}
    notifications.forEach(n => n.read = true); unreadCount = 0; updateBell();
    openNotifications();
  });
}

/* ---------- feedback / admin ---------- */
function renderStars(focusStar) {
  $("#starRow").innerHTML = [1, 2, 3, 4, 5].map(n =>
    `<button type="button" class="starBtn" role="radio" aria-checked="${rating === n}"
       tabindex="${(rating || 1) === n ? 0 : -1}"
       aria-label="${n}" data-star="${n}">${rating >= n ? "★" : "☆"}</button>`).join("");
  $$("#starRow [data-star]").forEach(b => {
    b.addEventListener("click", () => { rating = Number(b.dataset.star); renderStars(); });
    b.addEventListener("keydown", e => {
      const cur = Number(b.dataset.star);
      let next = null;
      if (e.key === "ArrowRight" || e.key === "ArrowDown") next = Math.min(5, cur + 1);
      else if (e.key === "ArrowLeft" || e.key === "ArrowUp") next = Math.max(1, cur - 1);
      else if (e.key === "Home") next = 1;
      else if (e.key === "End") next = 5;
      if (next !== null) { e.preventDefault(); rating = next; renderStars(next); }
    });
  });
  if (focusStar) { const el = $(`#starRow [data-star="${focusStar}"]`); if (el) el.focus(); }
}

async function loadAdmin() {
  const body = $("#adminBody");
  let status, data;
  try {
    ({status, data} = await api("/api/admin/overview", {headers: {"x-admin-key": adminKeyMem}, noAuth: true}));
  } catch {
    body.innerHTML = `<p class="formError">${esc(errMsg(0))}</p>`;
    return;
  }
  if (!data.ok) { body.innerHTML = `<p class="formError">Admin key ghalat hai (${status}).</p>`; return; }
  adminData = data;
  adminSettings = null;
  try {
    const st = await api("/api/admin/settings",
      {headers: {"x-admin-key": adminKeyMem}, noAuth: true});
    if (st.data && st.data.ok) adminSettings = normalizeAdminSettings(st.data);
  } catch { /* purana backend: settings section note dikhayega, baaki panel chalega */ }
  renderAdmin();
}

function normalizeAdminSettings(d) {
  const m = d.maintenance || {};
  return {
    maintenanceOn: !!(m.on ?? d.maintenanceOn),
    maintenanceText: String(m.text ?? d.maintenanceText ?? ""),
    reportThreshold: Number(d.reportThreshold) || 3,
    maxCapacity: Number(d.maxCapacity) || 8,
    categories: Array.isArray(d.categories) && d.categories.length
      ? d.categories
      : CATEGORIES.map(id => ({id, enabled: true})),
  };
}
function adminSettingsHtml() {
  const backup = `<section class="card"><h3>Backup</h3>
    <p class="hint">Saara data ek JSON file mein download karo. File mehfooz jagah rakho —
    is mein users/tables ka data ho sakta hai, kisi ko mat bhejo.</p>
    <button type="button" class="btn btnGreen" id="adminBackupBtn">Backup download karo (JSON)</button>
    <p class="note">Restore yahan se nahi hota — restore DEPLOY doc ke tareeqay se karo,
    taake galti se live data kharab na ho.</p></section>`;
  if (!adminSettings) {
    return `<section class="card"><h3>Settings</h3>
      <p class="note">Settings endpoint abhi live nahi hai (backend deploy baaki hai).
      Live honay par yahan categories on/off, maintenance, report threshold aur max capacity aayega.</p>
      </section>` + backup;
  }
  const a = adminSettings;
  const catRows = a.categories.map(c => `
    <label class="check adminCatRow">
      <input type="checkbox" data-admin-cat="${esc(c.id)}" ${c.enabled === false ? "" : "checked"}>
      <span>${esc(catLabel(c.id))} <span class="tcMeta">(${esc(c.id)})</span></span>
    </label>`).join("");
  return `<section class="card"><h3>Categories on/off</h3>
    <p class="hint">Off category create form aur explore filter se gayab ho jayegi.
    Purani tables par category ka naam phir bhi dikhega.</p>
    ${catRows}</section>
  <section class="card"><h3>Site settings</h3>
    <form id="adminSettingsForm">
      <label class="check"><input type="checkbox" id="admMaintOn" ${a.maintenanceOn ? "checked" : ""}>
        <span>Maintenance banner on karo</span></label>
      <label for="admMaintText">Maintenance text (jaisa likhoge waisa site par dikhega)</label>
      <input id="admMaintText" maxlength="200" value="${esc(a.maintenanceText)}"
        placeholder="Mehfil thodi der band hai — jald wapas aayega">
      <div class="grid2">
        <div><label for="admThreshold">Report threshold (itni reports par table chhupe)</label>
          <input id="admThreshold" type="number" min="1" max="50" value="${esc(a.reportThreshold)}"></div>
        <div><label for="admMaxCap">Max capacity (kul seat zyada se zyada)</label>
          <input id="admMaxCap" type="number" min="3" max="30" value="${esc(a.maxCapacity)}"></div>
      </div>
      <p class="formError" id="admSettingsError" role="alert" hidden></p>
      <button class="btn btnGreen" type="submit">Settings save karo</button>
    </form></section>` + backup;
}
async function downloadAdminBackup() {
  const btn = $("#adminBackupBtn");
  if (btn) btn.disabled = true;
  try {
    const res = await fetch(API + "/api/admin/backup",
      {headers: {"x-admin-key": adminKeyMem}});
    if (!res.ok) throw new Error("http_" + res.status);
    const blob = await res.blob();
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "chaitable-backup-" + new Date().toISOString().slice(0, 10) + ".json";
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 4000);
    toast("Backup download ho gaya.");
  } catch { toast("Backup nahi hua — admin key / backend check karo."); }
  finally { if (btn) btn.disabled = false; }
}
function bindAdminSettings() {
  $$("#adminBody [data-admin-cat]").forEach(cb => cb.addEventListener("change", async () => {
    const id = cb.dataset.adminCat, enabled = cb.checked;
    cb.disabled = true;
    try {
      const r = await api("/api/admin/categories", {method: "POST",
        headers: {"x-admin-key": adminKeyMem}, noAuth: true, body: {id, enabled}});
      if (!r.data.ok) throw new Error(r.data.error || r.status);
      const row = adminSettings.categories.find(c => c.id === id);
      if (row) row.enabled = enabled;
      toast(catLabel(id) + (enabled ? " on ho gayi." : " off ho gayi."));
      loadSettings();
    } catch { cb.checked = !enabled; toast(errMsg(0)); }
    finally { cb.disabled = false; }
  }));
  const form = $("#adminSettingsForm");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const payload = {
      maintenanceOn: $("#admMaintOn").checked,
      maintenanceText: $("#admMaintText").value.trim(),
      reportThreshold: Number($("#admThreshold").value),
      maxCapacity: Number($("#admMaxCap").value),
    };
    const er = $("#admSettingsError"); er.hidden = true;
    if (!(payload.reportThreshold >= 1) || !(payload.maxCapacity >= 3)) {
      er.textContent = "Report threshold kam az kam 1 aur max capacity kam az kam 3 rakho.";
      er.hidden = false; return;
    }
    try {
      const r = await api("/api/admin/settings", {method: "POST",
        headers: {"x-admin-key": adminKeyMem}, noAuth: true, body: payload});
      if (!r.data.ok) throw new Error(r.data.error || r.status);
      adminSettings = {...adminSettings, ...payload};
      toast("Settings save ho gayi.");
      loadSettings();
    } catch { er.textContent = errMsg(0); er.hidden = false; }
  });
  const bb = $("#adminBackupBtn");
  if (bb) bb.addEventListener("click", downloadAdminBackup);
}

function renderAdmin() {
  const body = $("#adminBody"); const data = adminData; if (!data) return;
  const c = data.counts || {};
  const byStatus = c.bookingsByStatus || {};
  const box = (n, label) => `<div class="countBox"><b>${esc(n ?? 0)}</b>${esc(label)}</div>`;
  const tabs = [["tables","Tables"],["users","Users"],["bookings","Bookings"],
    ["venues","Venue requests"],["reports","Reports"],["feedback","Feedback"],
    ["settings","Settings / Backup"],["audit","Audit log"]];
  let section = "";
  if (adminTab === "tables") {
    section = (data.tables || []).map(x => `<div class="adminTable">
      <strong>${esc(titleOf(x))}</strong><br>
      <span class="badge badgeCode">${esc(x.code)}</span> ${esc(fmtRange(x))} — ${esc(venueOf(x))}, ${esc(cityName(x.city))}
      · Host ${esc(x.hostName)} (${esc(hostStatusLabel(x))}) · Join ${(x.joiners || []).length}/${capacityOf(x)}
      ${bookingStatusOf(x) === "hidden" ? "· <b>CHHUPI</b>" : ""}${bookingStatusOf(x) === "ended" ? "· khatam" : ""}
      ${x.isPublic ? "" : "· private"} · Reports ${x.reportCount ?? 0} ${statusBadge(bookingStatusOf(x))}
      <div class="tcBtns">
        ${bookingStatusOf(x) === "hidden"
          ? `<button type="button" class="btn btnSoft" data-admin="restore" data-code="${esc(x.code)}">Restore</button>`
          : `<button type="button" class="btn btnSoft" data-admin="hide" data-code="${esc(x.code)}">Hide</button>`}
        <button type="button" class="btn btnDanger" data-admin="delete" data-code="${esc(x.code)}">Delete</button>
      </div></div>`).join("") || "<p>Koi table nahi.</p>";
  } else if (adminTab === "users") {
    section = (data.users || []).map(u => `<div class="adminTable">
      <strong>${esc(u.displayName || "")}</strong> · ${esc(u.email || "")} · ${esc(cityName(u.city))}
      ${u.suspended ? "· <b>SUSPENDED</b>" : ""} ${u.emailVerified ? "· email verified" : "· email verification pending"}
      <div class="tcBtns">
        <button type="button" class="btn ${u.suspended ? "btnSoft" : "btnDanger"}"
          data-user-suspend="${esc(u.id)}" data-suspend="${u.suspended ? "0" : "1"}">
          ${u.suspended ? "Restore user" : "Suspend user"}</button>
      </div></div>`).join("") || "<p>Koi user nahi (ya purana backend).</p>";
  } else if (adminTab === "bookings") {
    section = (data.bookings || []).map(b => {
      const x = b.table || {};
      return `<div class="adminTable"><strong>${esc(b.myName || b.name || "")}</strong>
        ${statusBadge(b.myStatus || b.status || "joined")}
        <p class="tcMeta">${esc(x.code || b.tableCode || "")} · ${esc(titleOf(x))} · ${x.startsAt ? esc(fmtRange(x)) : ""} · ${esc(venueOf(x))}</p></div>`;
    }).join("") || "<p>Koi booking nahi (ya purana backend).</p>";
  } else if (adminTab === "venues") {
    section = (data.venueRequests || []).map(v => `<div class="adminTable">
      <strong>${esc(v.venueName || "")}</strong> · ${esc(cityName(v.city))} · ${esc(v.status || "pending")}
      <p class="tcMeta">Rabta: ${esc(v.contactName || "")} · Phone (sirf admin): ${esc(v.phone || "")}</p>
      <p class="tcMeta">${esc(v.message || "")}</p>
      <div class="tcBtns">
        <button type="button" class="btn btnGreen" data-venue-decide="${esc(v.id)}" data-approve="1">Approve partner</button>
        <button type="button" class="btn btnDanger" data-venue-decide="${esc(v.id)}" data-approve="0">Reject</button>
      </div></div>`).join("") || "<p>Koi venue request nahi.</p>";
  } else if (adminTab === "reports") {
    section = (data.reports || []).map(r => `<div class="adminTable">
      <strong>${esc(r.category || "report")}</strong> · ${esc(r.targetType || "")} · ${esc(r.targetRef || r.code || r.tableCode || "")}
      · ${esc(r.status || "pending")}
      <p class="tcMeta">${esc(r.reason || "(wajah nahi likhi)")} · ${r.created_at || r.createdAt ? esc(new Date(r.created_at || r.createdAt).toLocaleString()) : ""}</p>
      ${r.id != null ? `<div class="row wrap">
        <label for="repStatus${esc(r.id)}">Status</label>
        <select id="repStatus${esc(r.id)}" style="max-width:220px">
          ${["pending","reviewing","resolved","dismissed"].map(st =>
            `<option value="${st}" ${r.status === st ? "selected" : ""}>${st}</option>`).join("")}
        </select>
        <button type="button" class="btn btnSoft" data-report-status="${esc(r.id)}">Save</button>
      </div>` : ""}
    </div>`).join("") || "<p>Koi report nahi.</p>";
  } else if (adminTab === "feedback") {
    section = (data.feedback || []).map(f =>
      `<p class="tcMeta">${"★".repeat(Math.min(5, f.rating || 0))} ${esc(f.text || "")} <em>${esc(f.city || "")}</em> · ${f.created_at ? esc(new Date(f.created_at).toLocaleString()) : ""}</p>`).join("") || "<p>—</p>";
  } else if (adminTab === "settings") {
    section = adminSettingsHtml();
  } else if (adminTab === "audit") {
    section = (data.auditLog || []).map(a =>
      `<p class="tcMeta">${esc(a.createdAt || a.created_at ? new Date(a.createdAt || a.created_at).toLocaleString() : "")} ·
       ${esc(a.action || a.type || "")} · ${esc(a.detail || a.targetRef || a.actor || "")}</p>`).join("")
      || "<p>Audit log khali hai (ya purana backend).</p>";
  }
  body.innerHTML = `
    <div class="countGrid">
      ${box(c.users, "Users")}${box(c.tablesTotal, "Tables kul")}
      ${box(c.tablesToday ?? c.upcoming, "Tables aaj / aanay wali")}
      ${box(c.joinsTotal, "Joins")}${box(c.confirmed, "Confirm aaye")}
      ${box(byStatus.pending, "Bookings pending")}${box(byStatus.joined, "Bookings joined")}
      ${box(byStatus.waitlist, "Waitlist")}${box(byStatus.offered, "Offered")}
      ${box(c.venueRequestsPending, "Venue requests pending")}
      ${box(c.reportsPending ?? c.reports, "Reports pending")}
      ${box(c.hidden, "Chhupi tables")}${box(c.feedback, "Feedback")}
    </div>
    <h3>Analytics (roz)</h3>
    <p class="tcMeta">${(data.events || []).map(e => `${esc(e.day)} ${esc(e.type)}: ${e.count}`).join(" · ") || "—"}</p>
    <div class="adminTabs" role="group" aria-label="Admin sections">
      ${tabs.map(([id, label]) =>
        `<button type="button" class="chip" data-admin-tab="${id}" aria-pressed="${adminTab === id}">${label}</button>`).join("")}
    </div>
    ${section}`;
  $$("#adminBody [data-admin-tab]").forEach(b => b.addEventListener("click", () => {
    adminTab = b.dataset.adminTab; renderAdmin();
  }));
  const adminPost = async (path, payload) => {
    const r = await api(path, {method: "POST", headers: {"x-admin-key": adminKeyMem}, noAuth: true, body: payload});
    if (!r.data.ok) toast(errMsg(r.status, r.data.error));
    loadAdmin(); loadTables(false);
  };
  $$("#adminBody [data-admin]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.admin === "delete" && !confirm(b.dataset.code + " delete kar dun?")) return;
    adminPost("/api/admin/" + b.dataset.admin, {tableCode: b.dataset.code});
  }));
  $$("#adminBody [data-user-suspend]").forEach(b => b.addEventListener("click", () =>
    adminPost("/api/admin/user-suspend", {userId: b.dataset.userSuspend, suspend: b.dataset.suspend === "1"})));
  $$("#adminBody [data-venue-decide]").forEach(b => b.addEventListener("click", () =>
    adminPost("/api/admin/venue-decide", {requestId: b.dataset.venueDecide, approve: b.dataset.approve === "1"})));
  $$("#adminBody [data-report-status]").forEach(b => b.addEventListener("click", () => {
    const sel = document.getElementById("repStatus" + b.dataset.reportStatus);
    adminPost("/api/admin/report-status", {reportId: b.dataset.reportStatus, status: sel ? sel.value : "reviewing"});
  }));
  bindAdminSettings();
}

/* ---------- init ---------- */

function init() {
  $$(".tabs [role=tab]").forEach((b, idx, all) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
    b.addEventListener("keydown", e => {
      let n = null;
      const rtl = document.documentElement.dir === "rtl";
      if (e.key === "ArrowRight") n = all[(idx + (rtl ? -1 : 1) + all.length) % all.length];
      if (e.key === "ArrowLeft") n = all[(idx + (rtl ? 1 : -1) + all.length) % all.length];
      if (n) { switchTab(n.dataset.tab); n.focus(); }
    });
  });
  $$(".langSwitch button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; safeStore.set("ct_lang", lang); applyLang();
  }));
  const heroSel = $("#heroCitySelect");
  if (heroSel) heroSel.addEventListener("change", () => {
    heroCity = heroSel.value; safeStore.set("ct_city", heroCity);
    const f = $("#fCity"); if (f) f.value = heroCity;
    if (heroCity !== "all") {
      const cs = $("#citySelect");
      if (cs && [...cs.options].some(o => o.value === heroCity)) { cs.value = heroCity; fillPlaceSelects(); }
    }
    renderFeatured(); renderNearby(); renderTables();
  });
  const locateBtn = $("#heroLocate");
  if (locateBtn) locateBtn.addEventListener("click", () => detectMyCity(true));
  const savedCity = safeStore.get("ct_city");
  if (savedCity && heroSel && [...heroSel.options].some(o => o.value === savedCity)) {
    heroSel.value = savedCity; heroCity = savedCity;
    const f2 = $("#fCity"); if (f2) f2.value = savedCity;
    const cs2 = $("#citySelect");
    if (cs2 && [...cs2.options].some(o => o.value === savedCity)) { cs2.value = savedCity; fillPlaceSelects(); }
    renderFeatured(); renderNearby(); renderTables();
  } else if (navigator.permissions && navigator.geolocation) {
    navigator.permissions.query({name: "geolocation"}).then(p => {
      if (p.state === "granted") detectMyCity(false);
    }).catch(() => {});
  }
  const hs = $("#hotelSelect");
  if (hs) hs.addEventListener("change", () => renderHotelChips());
  $("#heroExplore").addEventListener("click", () => switchTab("explore"));
  $("#heroHow").addEventListener("click", () =>
    $("#howSection").scrollIntoView({behavior: "smooth"}));
  $("#heroCreate").addEventListener("click", goCreate);
  $("#exploreCreate").addEventListener("click", goCreate);
  $("#allVenuesBtn").addEventListener("click", () => {
    switchTab("explore");
    setTimeout(() => $("#venueDirectory").scrollIntoView({behavior: "smooth"}), 60);
  });
  $("#safetyMoreBtn").addEventListener("click", () => switchTab("help"));
  $("#accountBtn").addEventListener("click", () => openAccount());
  $("#bellBtn").addEventListener("click", openNotifications);
  ["#fCity","#fCategory","#fDate","#fTime","#fSort"].forEach(sel =>
    $(sel).addEventListener("change", renderTables));
  $("#fSearch").addEventListener("input", renderTables);
  ["#fSeatsOnly","#fWomenOnly"].forEach(sel => $(sel).addEventListener("change", renderTables));
  $("#fClear").addEventListener("click", () => {
    $("#fCity").value = "all"; $("#fSearch").value = ""; $("#fCategory").value = "all";
    $("#fDate").value = "all"; $("#fTime").value = "all"; $("#fSort").value = "upcoming";
    $("#fSeatsOnly").checked = false; $("#fWomenOnly").checked = false;
    renderTables();
  });
  $$("[data-hotel-city]").forEach(b => b.addEventListener("click", () => {
    hotelCity = b.dataset.hotelCity;
    $$("[data-hotel-city]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderHotels();
  }));
  $$("[data-place-tab]").forEach(b => b.addEventListener("click", () => setPlaceTab(b.dataset.placeTab)));
  const csEl = $("#citySelect");
  if (csEl) csEl.addEventListener("change", fillPlaceSelects);
  const ccEl = $("#customCity");
  if (ccEl) ccEl.addEventListener("input", fillPlaceSelects);
  $("#createForm").addEventListener("submit", submitCreate);
  $("#lookupForm").addEventListener("submit", async e => {
    e.preventDefault();
    const code = $("#lookupCode").value.trim().toUpperCase().replace(/\s+/g, "");
    if (!code) return;
    const btn = e.target.querySelector("button[type=submit]");
    btn.disabled = true;
    try { await doLookup(code); } catch { toast(errMsg(0)); }
    btn.disabled = false;
  });
  $("#venueRequestForm").addEventListener("submit", async e => {
    e.preventDefault();
    const err = $("#vrError"); err.hidden = true;
    try {
      const {status, data} = await api("/api/venue-request", {method: "POST", body: {
        venueName: $("#vrName").value.trim(), city: $("#vrCity").value,
        contactName: $("#vrContact").value.trim(), phone: $("#vrPhone").value.trim(),
        message: $("#vrMessage").value.trim()}});
      if (data.ok) { $("#vrDone").hidden = false; e.target.reset(); }
      else { err.textContent = errMsg(status, data.error); err.hidden = false; }
    } catch { err.textContent = errMsg(0); err.hidden = false; }
  });
  $("#helpReportForm").addEventListener("submit", async e => {
    e.preventDefault();
    const err = $("#hrError"), done = $("#hrDone");
    err.hidden = true; done.hidden = true;
    const payload = {targetType: $("#hrTarget").value, category: $("#hrCategory").value,
      reason: $("#hrReason").value.trim()};
    const tc = $("#hrTableCode").value.trim().toUpperCase();
    const vn = $("#hrVenue").value.trim();
    if (tc) payload.tableCode = tc;
    if (vn) payload.venueName = vn;
    try {
      const {status, data} = await submitReport(payload);
      if (data.ok) {
        done.innerHTML = data.reportCode
          ? `${esc(t("reportCodeNote"))} <strong dir="ltr">${esc(data.reportCode)}</strong> · ${esc(t("reportStatusIs"))}: ${esc(data.status || "pending")}`
          : esc(data.duplicate ? t("reportDuplicate") : t("reportDone"));
        done.hidden = false; e.target.reset(); fillCategorySelects();
      } else { err.textContent = errMsg(status, data.error); err.hidden = false; }
    } catch { err.textContent = errMsg(0); err.hidden = false; }
  });
  $("#reportStatusForm").addEventListener("submit", async e => {
    e.preventDefault();
    const code = $("#rsCode").value.trim().toUpperCase();
    const out = $("#rsResult");
    if (!code) return;
    try {
      const {status, data} = await api("/api/report/status", {method: "POST", body: {reportCode: code}});
      out.textContent = data.ok
        ? `${t("reportStatusIs")}: ${data.status || "—"} · ${data.category ? t("rep_" + data.category) : ""}` +
          (data.createdAt ? " · " + new Date(data.createdAt).toLocaleString() : "")
        : errMsg(status, data.error);
    } catch { out.textContent = errMsg(0); }
  });
  const guestPref = $("#guestNotifPref");
  guestPref.checked = notifPrefOn();
  guestPref.addEventListener("change", () => {
    safeStore.set("ct_notif_pref", guestPref.checked ? "on" : "off");
    updateBell();
  });
  $("#myLocBtn").addEventListener("click", () => {
    if (!navigator.geolocation) { toast(t("locFail")); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      myPos = [pos.coords.latitude, pos.coords.longitude];
      if (map) { map.setView(myPos, 13); renderMapPins(); }
      renderNear();
    }, () => toast(t("locFail")), {timeout: 8000});
  });
  renderStars();
  $("#feedbackForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!rating) { toast(t("ratingLabel")); return; }
    try {
      const {data} = await api("/api/feedback", {method: "POST", body: {
        rating, text: $("#feedbackText").value.trim(),
        city: heroCity === "all" ? "" : heroCity}});
      if (data.ok) { $("#feedbackDone").hidden = false; $("#feedbackText").value = ""; }
      else toast(t("errGeneric"));
    } catch { toast(errMsg(0)); }
  });
  $("#adminForm").addEventListener("submit", e => {
    e.preventDefault(); adminKeyMem = $("#adminKey").value.trim(); loadAdmin();
  });
  const showAdmin = () => {
    if (location.hash === "#admin") {
      $("#adminPanel").hidden = false;
      $("#adminPanel").scrollIntoView();
    }
  };
  showAdmin();
  window.addEventListener("hashchange", showAdmin);
  const setOffline = () => { $("#offlineBar").hidden = navigator.onLine; };
  window.addEventListener("online", () => { setOffline(); loadTables(false); });
  window.addEventListener("offline", setOffline); setOffline();
  if (/iPhone|iPad/.test(navigator.userAgent)) $("#iosHint").hidden = false;
  let deferredInstall = null;
  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault(); deferredInstall = e; $("#installBtn").hidden = false;
  });
  $("#installBtn").addEventListener("click", async () => {
    if (!deferredInstall) return;
    deferredInstall.prompt(); await deferredInstall.userChoice;
    deferredInstall = null; $("#installBtn").hidden = true;
  });
  if ("serviceWorker" in navigator) navigator.serviceWorker.register("sw.js").catch(() => {});

  fillPlaceSelects(); setPlaceTab("hotel");
  const d = new Date(Date.now() + 2 * 3600000); d.setMinutes(0);
  setDateTime(d);
  if (accountUser) $("#hostName").value = accountUser.displayName || "";
  applyLang();
  loadSettings();
  setupTablePhoto();
  loadTables(true);
  loadVenues();
  loadBlocks();
  refreshNotifications();
  event("pageview");
  setInterval(() => {
    if (!document.hidden && (currentTab === "home" || currentTab === "explore")) loadTables(false);
  }, 12000);
  setInterval(() => { if (!document.hidden) refreshNotifications(); }, 60000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastFetch > 10000) loadTables(false);
  });
  const params = new URLSearchParams(location.search);
  const codeParam = params.get("code");
  if (codeParam) { $("#lookupCode").value = codeParam.toUpperCase(); doLookup(codeParam.toUpperCase()).catch(() => {}); }
  const venueParam = params.get("venue");
  if (venueParam) {
    const h = HOTELS.find(x => x.slug === venueParam);
    if (h) hotelTableGo(h);
  }
}
function detectMyCity(ask) {
  const status = $("#heroLocateStatus");
  if (!navigator.geolocation) { if (status) status.textContent = t("locateFail"); return; }
  if (status) status.textContent = t("locateFinding");
  navigator.geolocation.getCurrentPosition(pos => {
    const la = pos.coords.latitude, lo = pos.coords.longitude;
    let best = null, bestKm = 1e9;
    for (const [slug, name, cla, clo] of CITIES_PK) {
      const dLa = (la - cla) * 111, dLo = (lo - clo) * 96;
      const km = Math.sqrt(dLa * dLa + dLo * dLo);
      if (km < bestKm) { bestKm = km; best = [slug, name]; }
    }
    if (!best) { if (status) status.textContent = t("locateFail"); return; }
    const heroSel = $("#heroCitySelect");
    if (heroSel) { heroSel.value = best[0]; heroSel.dispatchEvent(new Event("change")); }
    if (status) status.textContent = t("locateDone").replace("{city}", best[1]);
    toast(best[1]);
  }, () => { if (status) status.textContent = t("locateFail"); },
  {timeout: 10000, maximumAge: 600000});
}
document.addEventListener("click", e => {
  const g = e.target.closest("[data-goto-tab]");
  if (g) { switchTab(g.dataset.gotoTab); window.scrollTo({top: 0, behavior: "smooth"}); }
  if (e.target.closest("[data-goto-feedback]")) {
    switchTab("help");
    setTimeout(() => { const f = $("#feedbackTitle"); if (f) f.scrollIntoView({behavior: "smooth"}); }, 80);
  }
});
document.addEventListener("DOMContentLoaded", init);
