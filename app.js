"use strict";
const API = "https://chaitable-api.qazifiaz704.workers.dev";
const SITE = "https://mrjon415-a11y.github.io/chaitable/";

const HOTELS = [
  {name:"Pak Continental Hotel & Restaurant", city:"jauharabad", area:"DC Office ke qareeb", note:{roman:"Family hall, BBQ — group ke liye best",en:"Family hall, BBQ — best for groups",ur:"فیملی ہال، باربی کیو — گروپ کے لیے بہترین"}, lat:32.2935, lng:72.2760},
  {name:"Al Usmania Restaurant", city:"jauharabad", area:"Mianwali Road, Punjab College ke qareeb", note:{roman:"Bara restaurant, family baith sakti hai",en:"Big restaurant, family seating",ur:"بڑا ریسٹورنٹ، فیملی بیٹھ سکتی ہے"}, lat:32.29468, lng:72.249742},
  {name:"Biryani House", city:"jauharabad", area:"Main Bazar Road", note:{roman:"Bazaar ke beech, sab ko mil jayega",en:"In the bazaar, easy to find",ur:"بازار کے بیچ، سب کو مل جائے گا"}, lat:32.287237, lng:72.280136},
  {name:"Niazi Hotel", city:"jauharabad", area:"Jauharabad", note:{roman:"Purana mashhoor hotel",en:"Old, well-known hotel",ur:"پرانا مشہور ہوٹل"}, lat:32.283327, lng:72.287539},
  {name:"UK Hotel", city:"jauharabad", area:"Civil Lines", note:{roman:"Civil Lines side, sukoon wali jagah",en:"Civil Lines side, quiet place",ur:"سول لائنز سائیڈ، سکون والی جگہ"}, lat:32.2960, lng:72.2700},
  {name:"Style Restaurant", city:"jauharabad", area:"Jauharabad", note:{roman:"Roghni naan mashhoor hai",en:"Famous for roghni naan",ur:"روغنی نان مشہور ہے"}, lat:32.2900, lng:72.2820},
  {name:"KBR Khushab", city:"khushab", area:"Jauharabad Road, Khushab", note:{roman:"Raat der tak khula, bara hall",en:"Open late, big hall",ur:"رات دیر تک کھلا، بڑا ہال"}, lat:32.2980, lng:72.3300},
  {name:"New Al-Shams Restaurant", city:"khushab", area:"Khushab–Mianwali Road", note:{roman:"Road side mashhoor hotel, karak chai",en:"Well-known roadside hotel, strong chai",ur:"روڈ سائیڈ مشہور ہوٹل، کڑک چائے"}, lat:32.3000, lng:72.3400},
  {name:"Khan Hotel", city:"khushab", area:"Sargodha–Mianwali Road, Khushab", note:{roman:"Main road par, asani se milega",en:"On the main road, easy to reach",ur:"مین روڈ پر، آسانی سے ملے گا"}, lat:32.2950, lng:72.3520},
];
const AREAS = {
  jauharabad:["Main Bazaar","Satellite Town","Civil Lines / Officers Colony","Model Town","Ghalla Mandi","Railway Station","DHQ Hospital Road","Khushab Road","Mianwali Road","Stadium Road","Bus Stand"],
  khushab:["Main Bazaar Khushab","Station Road","Jauharabad Road","Sargodha Road","Canal Road","THQ Hospital Road","Stadium Side","Purana Khushab","Bus Stand Khushab"],
};
const CITY_CENTER = {jauharabad:[32.291,72.279], khushab:[32.297,72.345]};
const CITY_NAME = {jauharabad:"Jauharabad", khushab:"Khushab"};

const I18N = {
roman:{
 skip:"Seedha tables par jao", offline:"Internet band hai — purani tables dikha rahe hain. Net aate hi nayi aa jayengi.",
 brandSub:"Jauharabad · Khushab", install:"App lagao",
 tabTables:"Tables", tabHotels:"Hotel", tabMap:"Map", tabMine:"Meri tables", tabSafety:"Safety",
 heroTitle:"Chai akelay kyun?", heroSub:"Jauharabad aur Khushab mein chai ki table join karo, naye dost banao. Login nahi, sirf code.",
 trust1:"✓ Login nahi", trust2:"✓ Free hai", trust3:"✓ Bill har koi apna", trust4:"✓ Sirf public jagah",
 heroJoin:"Table join karo", heroCreate:"Apni table banao",
 lookupLabel:"🔢 Code hai? Yahan likho",
 lookupHint:"Table code, host code, ya apna seat code — kab aur kahan jana hai sab dikh jayega.",
 lookupBtn:"Dekho", lookupHint2:"Apna code kisi ajnabi ko mat do.",
 cityAll:"Dono shehar", womenOnly:"Sirf larkiyan",
 todayTables:"Aanay wali tables", sampleTitle:"Sample tables",
 sampleHint:"Abhi asal table koi nahi hai. Ye sirf namuna hai — pehli asal table tum banao.",
 createTitle:"➕ Apni table banao",
 createHint:"Sirf 3 sawal — kahan, kab, tumhara naam. Table code foran milega, doston ko WhatsApp par bhej do.",
 qCity:"Shehar?", qWhere:"1. Kahan?", placeHotel:"🏨 Hotel chuno", placeArea:"📍 Area chuno", placeCustom:"✍️ Apni jagah likho",
 hotelLabel:"Hotel", areaLabel:"Area", customLabel:"Apni jagah (hotel, dhaba, bazaar…)",
 landmarkLabel:"Pehchan / nishani (chaaho to)",
 placeSafety:"Sirf public jagah likho — hotel, dhaba, bazaar, park. Ghar ka address kabhi mat likho.",
 qWhen:"2. Kab?", dateLabel:"Din", timeLabel:"Waqt", qName:"3. Tumhara naam?",
 moreSettings:"Aur setting (chai/coffee, seat, private…)", drinkLabel:"Kya piyoge?",
 chai:"Chai", coffee:"Coffee", both:"Chai ya coffee", purposeLabel:"Maqsad?",
 pDosti:"Dosti / gupshup", pStudy:"Study", pKarobar:"Karobar", pCricket:"Cricket / khel", pSafar:"Safar ki baatein",
 seatsLabel:"Kitni seat khali hain?", publicLabel:"Table kis ko dikhe?",
 publicAll:"Sab ko dikhe", publicPrivate:"Sirf code walon ko",
 womenTable:"Sirf larkiyon ke liye table (women-only)",
 ageCheck:"Main 18+ hoon. Public jagah par milunga/milungi, bill apna dunga/dungi.",
 createBtn:"Table banao, code lo", creating:"Table ban rahi hai…",
 hotelsTitle:"🏨 Hotel chuno, table banao",
 hotelsHint:"Jauharabad aur Khushab ke mashhoor hotel — jo pasand aaye, wahan apni chai table banao.",
 hotelNote:"Ye hotel sirf milne ki mashhoor jaghein hain, ChaiTable ke partner nahi hain. Table hotel ki booking nahi hai — wahan ja kar apni chai ka bill khud dena hai, jagah na mile to qareebi hotel chale jao.",
 hereTable:"Yahan table banao", directions:"Rasta dekho",
 mapTitle:"🗺 Map par tables aur hotel", myLoc:"📍 Meri location lagao",
 myLocHint:"Location sirf tumhare phone mein rehti hai, kahin bheji nahi jati.",
 nearTitle:"Qareeb wali jaghein", kmAway:"km door", locFail:"Location nahi mili — area chun kar table dekho.",
 mineTitle:"Meri tables",
 mineHint:"Jo table banayi ya join ki, us ka waqt aur code yahan hai. Code isi phone mein yaad rehte hain — screenshot bhi le lo.",
 mineEmpty:"Abhi koi table nahi hai. Upar se table join karo ya apni banao, code yahan aa jayega.",
 howTitle:"🤝 Kaise kaam karta hai? Sirf 3 steps",
 step1T:"Table chuno", step1:" List ya map se table dekho — waqt, jagah, khali seat saaf likhi hai. Dost ne code bheja ho to upar code walay khanay mein likho.",
 step2T:"Naam likho, code lo", step2:" Join dabao, sirf naam likho — number nahi, login nahi. Foran apna alag seat code milega.",
 step3T:"Hotel par code batao", step3:" Host ko apna code batao, woh confirm karega to seat pakki. Bill har koi apna.",
 safetyTitle:"🛡 Safety ke usool",
 safe1:"🤝 Ye dating app nahi hai. Maqsad dost, study aur karobar hai.",
 safe2:"🔞 Sirf 18 saal se baray log.",
 safe3:"📍 Sirf public jagah — hotel, dhaba, bazaar. Ghar ka address kabhi nahi.",
 safe4:"👥 Table group ki hoti hai, akela scene nahi.",
 safe5:"🧾 Bill har koi apna dega.",
 safe6:"👩 Larkiyon ke liye women-only table ka option hai. Family hall / public jagah chuno.",
 safe7:"🔢 Apna code kisi ajnabi ko mat do. Number kisi ko nahi dikhta, manga hi nahi jata.",
 safe8:"🚩 Ghalat table par Report dabao — 3 reports par table khud chhup jati hai.",
 faqTitle:"❓ Aam sawal", privacyTitle:"Privacy aur usool (Terms)",
 feedbackTitle:"⭐ Raaye do",
 feedbackHint:"ChaiTable naya hai. Kya acha laga, kya mushkil laga? Naam/number nahi manga jata.",
 ratingLabel:"Kitne star?", feedbackLabel:"Apni baat likho (chaaho to)",
 feedbackBtn:"Raaye bhejo", feedbackDone:"Shukriya! Raaye mil gayi.",
 footerLine:"Jauharabad · Khushab · Chai akelay kyun?",
 footerNote:"Free hai. Hotel partner nahi hain, sirf milne ki jaghein hain. Bill har koi apna.",
 iosHint:"iPhone par app lagana hai to Share → “Add to Home Screen” dabao.",
 join:"Join karo", details:"Tafseel", invite:"Doston ko bulao", poster:"Poster / QR",
 report:"Report", host:"Host", seatsLeft:"seat khali", seatFull:"Seat bhar gayi — waitlist",
 waitlist:"waitlist mein", joinedPeople:"Aa rahe hain", nobodyYet:"Abhi koi join nahi hua — pehle tum bano",
 today:"Aaj", tomorrow:"Kal", inHours:"ghante mein", inMins:"minute mein", started:"Waqt ho gaya",
 emptyTitle:"Abhi koi asal table nahi hai",
 emptyText:"Pehli table tum banao — hotel chuno, waqt rakho, code doston ko bhej do.",
 emptyBtn:"Pehli table banao",
 errorTitle:"Tables nahi aa sakin", errorText:"Internet check karo, phir dobara koshish karo.", retry:"Dobara koshish karo",
 loading:"Tables aa rahi hain…", updated:"Taaza", sampleBadge:"SAMPLE",
 sampleJoin:"Ye sample hai — asal table banao to log asal mein aayenge.",
 joinTitle:"Table join karo", yourName:"Tumhara naam", joinBtn:"Join karo, code lo", joining:"Join ho raha hai…",
 seatCodeIs:"Tumhara seat code", seatSave:"Screenshot le lo. Hotel par host ko ye code batana hai.",
 waitlistPos:"Waitlist mein tumhara number", waitlistNote:"Seat khali hui to tumhari bari — code se check karte raho.",
 tableCodeIs:"Table ka code — doston ko ye bhejo", hostCodeIs:"Tumhara host code — ye kisi ko mat do",
 hostNote:"Is code se tum dekhoge kin ne join kiya, aur hotel par seat confirm karoge.",
 createdTitle:"🎉 Table ban gayi!", kabKahan:"Kab aur kahan jana hai",
 calendar:"📅 Calendar mein lagao", whatsappInvite:"WhatsApp par doston ko bhejo",
 copyLink:"Link copy karo", copied:"Copy ho gaya ✓",
 confirmSeat:"Seat confirm karo", confirmHint:"Aane walay ka seat code likho:",
 confirmBtn:"Confirm karo", endTable:"Table khatam karo", endConfirm:"Table khatam kar dun? Phir koi join nahi kar sakega.",
 cancelSeat:"Meri seat cancel karo", cancelConfirm:"Seat cancel kar dun? Jagah waitlist walay ko mil jayegi.",
 statusJoined:"Seat mil gayi — waqt par pohanch jao", statusConfirmed:"✓ Seat confirm hai — host ne pakki kar di",
 statusWaitlist:"Waitlist mein ho — seat khali hui to mil jayegi",
 statusEnded:"Ye table khatam ho gayi", statusHidden:"Ye table reports ki wajah se chhupa di gayi hai",
 yourTable:"Tumhari table", youJoined:"Tum join ho", removeMine:"List se hatao",
 reportTitle:"Report karo", reportHint:"Kya ghalat hai? 3 reports par table chhup jati hai.",
 reportBtn:"Report bhejo", reportDone:"Report mil gayi, shukriya.",
 errGeneric:"Kuch ghalat ho gaya. Dobara koshish karo.",
 errCode:"Ye code nahi mila. Code check karke dobara likho.",
 errRate:"Bohat zyada koshish ho gayi. Ek minute ruk kar dobara karo.",
 errName:"Naam likho (kam az kam 2 harf).", errDup:"Is naam se pehle hi join hai is table par.",
 errPast:"Waqt guzar chuka hai — aanay wala waqt rakho.",
 errPlace:"Jagah likho (kam az kam 3 harf).", errAge:"18+ wala khana tick karo.",
 errOffline:"Internet band hai — net aane par dobara karo.",
 close:"Band karo", shareText:"ChaiTable par meri chai table hai ☕",
 shareJoin:"Join karna hai to link kholo, Join dabao, naam likho, apna code le lo. Login nahi hai, bill apna hoga.",
 codeWord:"Code", posterScan:"QR scan karo, table join karo",
 quickToday6:"Aaj shaam 6", quickToday7:"Aaj shaam 7", quickTom6:"Kal shaam 6", quickTom11:"Kal subah 11",
 womenBadge:"👩 Sirf larkiyan", privateBadge:"🔒 Sirf code walon ko",
 purpose_dosti:"Dosti", purpose_study:"Study", purpose_karobar:"Karobar", purpose_cricket:"Cricket", purpose_safar:"Safar",
 drink_chai:"☕ Chai", drink_coffee:"☕ Coffee", drink_both:"☕ Chai / Coffee",
 faq:[
  ["Login kyun nahi hai?","Account bilkul nahi banana. Sirf code hai: table ka code, join par tumhara seat code, banane walay ka host code. Na password, na number."],
  ["Bill kon dega?","Har koi apna. Ye usool pehle din se saaf hai — na host par bojh, na join karne walay par."],
  ["Larkiyon ke liye safe hai?","Women-only table ka option hai, table group ki hoti hai, milna sirf public jagah par hai, number kisi ko nahi dikhta. Phir bhi pehli dafa din ke waqt, bheed wali jagah chuno, ghar walon ko bata kar jao."],
  ["Code bhool gaya to?","“Meri tables” mein tumhare code isi phone par yaad rehte hain. Screenshot le lena sab se pakka hai."],
  ["Banda na aaye to?","Har join karne walay ka apna code hai. Host hotel par code confirm karta hai — jo confirm na ho, saaf pata chal jata hai woh aaya hi nahi."],
  ["Hotel ko pata hai?","Hotel hamare partner nahi hain. Table sirf milne ka plan hai, hotel ki booking nahi. Wahan ja kar apni chai order karo, bill apna do."],
 ],
 privacy:[
  "Kya save hota hai: tumhara likha naam, table ki jagah/waqt, aur code ka hash (asal code save nahi hota). Mobile number manga hi nahi jata.",
  "Table ka code aur join karne walon ke naam sab ko dikhte hain (private table sirf code walon ko). Seat code aur host code kisi ko nahi dikhte.",
  "Tables waqt guzarne ke 24 ghante baad khud saaf ho jati hain. Report ki gayi table 3 reports par chhup jati hai, admin dekh kar hata bhi sakta hai.",
  "Usool: 18+ sirf, public jagah, group table, bill apna, ye dating app nahi hai. Ghalat istemal par table hata di jayegi.",
  "Analytics sirf gin-ti hai (kitni tables bani, kitne join hue) — koi personal data ya IP save nahi hota.",
 ],
},
en:{
 skip:"Skip to tables", offline:"You are offline — showing saved tables. New ones will load when internet returns.",
 brandSub:"Jauharabad · Khushab", install:"Install app",
 tabTables:"Tables", tabHotels:"Hotels", tabMap:"Map", tabMine:"My tables", tabSafety:"Safety",
 heroTitle:"Why chai alone?", heroSub:"Join a chai table in Jauharabad and Khushab, make new friends. No login, just a code.",
 trust1:"✓ No login", trust2:"✓ Free", trust3:"✓ Everyone pays own bill", trust4:"✓ Public places only",
 heroJoin:"Join a table", heroCreate:"Create your table",
 lookupLabel:"🔢 Have a code? Enter it here",
 lookupHint:"Table code, host code, or your seat code — see when and where to go.",
 lookupBtn:"Show", lookupHint2:"Never share your own code with strangers.",
 cityAll:"Both cities", womenOnly:"Women only",
 todayTables:"Upcoming tables", sampleTitle:"Sample tables",
 sampleHint:"No real table yet. This is only a sample — create the first real table.",
 createTitle:"➕ Create your table",
 createHint:"Just 3 questions — where, when, your name. You get a table code instantly to send on WhatsApp.",
 qCity:"City?", qWhere:"1. Where?", placeHotel:"🏨 Choose hotel", placeArea:"📍 Choose area", placeCustom:"✍️ Write your place",
 hotelLabel:"Hotel", areaLabel:"Area", customLabel:"Your place (hotel, dhaba, bazaar…)",
 landmarkLabel:"Landmark (optional)",
 placeSafety:"Public places only — hotel, dhaba, bazaar, park. Never write a home address.",
 qWhen:"2. When?", dateLabel:"Day", timeLabel:"Time", qName:"3. Your name?",
 moreSettings:"More settings (chai/coffee, seats, private…)", drinkLabel:"What will you drink?",
 chai:"Chai", coffee:"Coffee", both:"Chai or coffee", purposeLabel:"Purpose?",
 pDosti:"Friendship / chat", pStudy:"Study", pKarobar:"Business", pCricket:"Cricket / sports", pSafar:"Travel talk",
 seatsLabel:"How many seats are open?", publicLabel:"Who can see this table?",
 publicAll:"Everyone", publicPrivate:"Only people with the code",
 womenTable:"Women-only table",
 ageCheck:"I am 18+. I will meet in a public place and pay my own bill.",
 createBtn:"Create table, get code", creating:"Creating table…",
 hotelsTitle:"🏨 Choose a hotel, create a table",
 hotelsHint:"Well-known hotels in Jauharabad and Khushab — pick one and create your chai table there.",
 hotelNote:"These hotels are only well-known meeting places, not ChaiTable partners. A table is not a hotel booking — order your own chai there and pay your own bill. If there is no space, go to a nearby hotel.",
 hereTable:"Create table here", directions:"Directions",
 mapTitle:"🗺 Tables and hotels on the map", myLoc:"📍 Use my location",
 myLocHint:"Location stays on your phone, it is never sent anywhere.",
 nearTitle:"Places near you", kmAway:"km away", locFail:"Location not found — choose an area to see tables.",
 mineTitle:"My tables",
 mineHint:"Tables you created or joined, with time and code. Codes are remembered on this phone — take a screenshot too.",
 mineEmpty:"No tables yet. Join or create one above and its code will appear here.",
 howTitle:"🤝 How it works — just 3 steps",
 step1T:"Choose a table", step1:" See time, place and open seats in the list or map. If a friend sent a code, enter it in the code box above.",
 step2T:"Write your name, get a code", step2:" Tap Join, write only your name — no number, no login. You instantly get your own seat code.",
 step3T:"Show your code at the hotel", step3:" Tell the host your code; when they confirm, your seat is fixed. Everyone pays their own bill.",
 safetyTitle:"🛡 Safety rules",
 safe1:"🤝 This is not a dating app. It is for friends, study and business.",
 safe2:"🔞 Adults 18+ only.",
 safe3:"📍 Public places only — hotel, dhaba, bazaar. Never a home address.",
 safe4:"👥 Tables are group tables, never one-to-one.",
 safe5:"🧾 Everyone pays their own bill.",
 safe6:"👩 Women-only table option available. Choose a family hall / public place.",
 safe7:"🔢 Never share your code with strangers. Phone numbers are never shown or asked.",
 safe8:"🚩 Report a bad table — 3 reports hide it automatically.",
 faqTitle:"❓ Common questions", privacyTitle:"Privacy and terms",
 feedbackTitle:"⭐ Give feedback",
 feedbackHint:"ChaiTable is new. What felt good, what felt hard? No name or number is asked.",
 ratingLabel:"How many stars?", feedbackLabel:"Write your thoughts (optional)",
 feedbackBtn:"Send feedback", feedbackDone:"Thank you! Feedback received.",
 footerLine:"Jauharabad · Khushab · Why chai alone?",
 footerNote:"Free. Hotels are not partners, only meeting places. Everyone pays their own bill.",
 iosHint:"On iPhone, tap Share → “Add to Home Screen” to install.",
 join:"Join", details:"Details", invite:"Invite friends", poster:"Poster / QR",
 report:"Report", host:"Host", seatsLeft:"seats open", seatFull:"Full — waitlist",
 waitlist:"on waitlist", joinedPeople:"Coming", nobodyYet:"Nobody joined yet — be the first",
 today:"Today", tomorrow:"Tomorrow", inHours:"hours to go", inMins:"minutes to go", started:"Time has come",
 emptyTitle:"No real table yet",
 emptyText:"Create the first table — choose a hotel, set a time, send the code to friends.",
 emptyBtn:"Create the first table",
 errorTitle:"Tables could not load", errorText:"Check your internet and try again.", retry:"Try again",
 loading:"Loading tables…", updated:"Updated", sampleBadge:"SAMPLE",
 sampleJoin:"This is a sample — create a real table and real people will come.",
 joinTitle:"Join this table", yourName:"Your name", joinBtn:"Join, get my code", joining:"Joining…",
 seatCodeIs:"Your seat code", seatSave:"Take a screenshot. Tell this code to the host at the hotel.",
 waitlistPos:"Your waitlist number", waitlistNote:"If a seat opens, it is yours — keep checking with your code.",
 tableCodeIs:"Table code — send this to friends", hostCodeIs:"Your host code — never share this",
 hostNote:"With this code you see who joined and confirm seats at the hotel.",
 createdTitle:"🎉 Table created!", kabKahan:"When and where to go",
 calendar:"📅 Add to calendar", whatsappInvite:"Send to friends on WhatsApp",
 copyLink:"Copy link", copied:"Copied ✓",
 confirmSeat:"Confirm a seat", confirmHint:"Enter the arriving person's seat code:",
 confirmBtn:"Confirm", endTable:"End this table", endConfirm:"End this table? Nobody will be able to join after that.",
 cancelSeat:"Cancel my seat", cancelConfirm:"Cancel your seat? The place will go to the waitlist.",
 statusJoined:"Seat booked — arrive on time", statusConfirmed:"✓ Seat confirmed by the host",
 statusWaitlist:"You are on the waitlist — a seat will be yours if one opens",
 statusEnded:"This table has ended", statusHidden:"This table was hidden after reports",
 yourTable:"Your table", youJoined:"You joined", removeMine:"Remove from list",
 reportTitle:"Report", reportHint:"What is wrong? 3 reports hide the table.",
 reportBtn:"Send report", reportDone:"Report received, thank you.",
 errGeneric:"Something went wrong. Please try again.",
 errCode:"Code not found. Check it and try again.",
 errRate:"Too many tries. Wait a minute and try again.",
 errName:"Write your name (at least 2 letters).", errDup:"This name has already joined this table.",
 errPast:"That time has passed — choose an upcoming time.",
 errPlace:"Write the place (at least 3 letters).", errAge:"Tick the 18+ box.",
 errOffline:"You are offline — try again when internet returns.",
 close:"Close", shareText:"My chai table is on ChaiTable ☕",
 shareJoin:"To join, open the link, tap Join, write your name and get your code. No login, everyone pays their own bill.",
 codeWord:"Code", posterScan:"Scan QR, join the table",
 quickToday6:"Today 6 PM", quickToday7:"Today 7 PM", quickTom6:"Tomorrow 6 PM", quickTom11:"Tomorrow 11 AM",
 womenBadge:"👩 Women only", privateBadge:"🔒 Code only",
 purpose_dosti:"Friendship", purpose_study:"Study", purpose_karobar:"Business", purpose_cricket:"Cricket", purpose_safar:"Travel",
 drink_chai:"☕ Chai", drink_coffee:"☕ Coffee", drink_both:"☕ Chai / Coffee",
 faq:[
  ["Why no login?","No account at all. Only codes: the table code, your seat code when you join, and the host code. No password, no number."],
  ["Who pays the bill?","Everyone pays their own. Clear from day one — no burden on host or guest."],
  ["Is it safe for women?","There is a women-only option, tables are group tables, meetings are in public places, and numbers are never shown. Still, first time choose daytime and a busy place, and tell family where you are going."],
  ["Forgot my code?","“My tables” remembers your codes on this phone. A screenshot is safest."],
  ["What if someone does not come?","Everyone has their own code. The host confirms codes at the hotel — unconfirmed means they never arrived."],
  ["Does the hotel know?","Hotels are not our partners. A table is only a meeting plan, not a booking. Order your chai there and pay your own bill."],
 ],
 privacy:[
  "What is saved: the name you write, the table place/time, and a hash of codes (never the real code). Phone numbers are never asked.",
  "Table codes and joiners' names are visible to everyone (private tables only with the code). Seat and host codes are never shown to others.",
  "Tables are deleted automatically 24 hours after their time. A table is hidden after 3 reports and an admin can remove it.",
  "Rules: 18+ only, public place, group table, own bill, not a dating app. Misuse gets the table removed.",
  "Analytics is only counting (how many tables, how many joins) — no personal data or IP is stored.",
 ],
},
ur:{
 skip:"سیدھا میزوں پر جاؤ", offline:"انٹرنیٹ بند ہے — پرانی میزیں دکھا رہے ہیں۔ نیٹ آتے ہی نئی آ جائیں گی۔",
 brandSub:"جوہرآباد · خوشاب", install:"ایپ لگاؤ",
 tabTables:"میزیں", tabHotels:"ہوٹل", tabMap:"نقشہ", tabMine:"میری میزیں", tabSafety:"حفاظت",
 heroTitle:"چائے اکیلے کیوں؟", heroSub:"جوہرآباد اور خوشاب میں چائے کی میز جوائن کرو، نئے دوست بناؤ۔ لاگ ان نہیں، صرف کوڈ۔",
 trust1:"✓ لاگ ان نہیں", trust2:"✓ مفت ہے", trust3:"✓ بل ہر کوئی اپنا", trust4:"✓ صرف عوامی جگہ",
 heroJoin:"میز جوائن کرو", heroCreate:"اپنی میز بناؤ",
 lookupLabel:"🔢 کوڈ ہے؟ یہاں لکھو",
 lookupHint:"میز کا کوڈ، میزبان کا کوڈ، یا اپنا سیٹ کوڈ — کب اور کہاں جانا ہے سب دکھ جائے گا۔",
 lookupBtn:"دیکھو", lookupHint2:"اپنا کوڈ کسی اجنبی کو مت دو۔",
 cityAll:"دونوں شہر", womenOnly:"صرف لڑکیاں",
 todayTables:"آنے والی میزیں", sampleTitle:"نمونہ میزیں",
 sampleHint:"ابھی اصل میز کوئی نہیں ہے۔ یہ صرف نمونہ ہے — پہلی اصل میز تم بناؤ۔",
 createTitle:"➕ اپنی میز بناؤ",
 createHint:"صرف تین سوال — کہاں، کب، تمہارا نام۔ میز کا کوڈ فوراً ملے گا، دوستوں کو واٹس ایپ پر بھیج دو۔",
 qCity:"شہر؟", qWhere:"1۔ کہاں؟", placeHotel:"🏨 ہوٹل چنو", placeArea:"📍 علاقہ چنو", placeCustom:"✍️ اپنی جگہ لکھو",
 hotelLabel:"ہوٹل", areaLabel:"علاقہ", customLabel:"اپنی جگہ (ہوٹل، ڈھابہ، بازار…)",
 landmarkLabel:"پہچان / نشانی (چاہو تو)",
 placeSafety:"صرف عوامی جگہ لکھو — ہوٹل، ڈھابہ، بازار، پارک۔ گھر کا پتہ کبھی مت لکھو۔",
 qWhen:"2۔ کب؟", dateLabel:"دن", timeLabel:"وقت", qName:"3۔ تمہارا نام؟",
 moreSettings:"مزید سیٹنگ (چائے/کافی، سیٹ، پرائیویٹ…)", drinkLabel:"کیا پیو گے؟",
 chai:"چائے", coffee:"کافی", both:"چائے یا کافی", purposeLabel:"مقصد؟",
 pDosti:"دوستی / گپ شپ", pStudy:"پڑھائی", pKarobar:"کاروبار", pCricket:"کرکٹ / کھیل", pSafar:"سفر کی باتیں",
 seatsLabel:"کتنی سیٹ خالی ہیں؟", publicLabel:"میز کس کو دکھے؟",
 publicAll:"سب کو دکھے", publicPrivate:"صرف کوڈ والوں کو",
 womenTable:"صرف لڑکیوں کے لیے میز",
 ageCheck:"میں 18 سال سے بڑا/بڑی ہوں۔ عوامی جگہ پر ملوں گا/گی، بل اپنا دوں گا/گی۔",
 createBtn:"میز بناؤ، کوڈ لو", creating:"میز بن رہی ہے…",
 hotelsTitle:"🏨 ہوٹل چنو، میز بناؤ",
 hotelsHint:"جوہرآباد اور خوشاب کے مشہور ہوٹل — جو پسند آئے، وہاں اپنی چائے کی میز بناؤ۔",
 hotelNote:"یہ ہوٹل صرف ملنے کی مشہور جگہیں ہیں، چائے ٹیبل کے شراکت دار نہیں ہیں۔ میز ہوٹل کی بکنگ نہیں ہے — وہاں جا کر اپنی چائے کا بل خود دینا ہے، جگہ نہ ملے تو قریبی ہوٹل چلے جاؤ۔",
 hereTable:"یہاں میز بناؤ", directions:"راستہ دیکھو",
 mapTitle:"🗺 نقشے پر میزیں اور ہوٹل", myLoc:"📍 میری لوکیشن لگاؤ",
 myLocHint:"لوکیشن صرف تمہارے فون میں رہتی ہے، کہیں بھیجی نہیں جاتی۔",
 nearTitle:"قریب والی جگہیں", kmAway:"کلومیٹر دور", locFail:"لوکیشن نہیں ملی — علاقہ چن کر میزیں دیکھو۔",
 mineTitle:"میری میزیں",
 mineHint:"جو میز بنائی یا جوائن کی، اس کا وقت اور کوڈ یہاں ہے۔ کوڈ اسی فون میں یاد رہتے ہیں — اسکرین شاٹ بھی لے لو۔",
 mineEmpty:"ابھی کوئی میز نہیں ہے۔ اوپر سے میز جوائن کرو یا اپنی بناؤ، کوڈ یہاں آ جائے گا۔",
 howTitle:"🤝 کیسے کام کرتا ہے؟ صرف تین قدم",
 step1T:"میز چنو", step1:" فہرست یا نقشے سے میز دیکھو — وقت، جگہ، خالی سیٹ صاف لکھی ہے۔ دوست نے کوڈ بھیجا ہو تو اوپر کوڈ والے خانے میں لکھو۔",
 step2T:"نام لکھو، کوڈ لو", step2:" جوائن دباؤ، صرف نام لکھو — نمبر نہیں، لاگ ان نہیں۔ فوراً اپنا الگ سیٹ کوڈ ملے گا۔",
 step3T:"ہوٹل پر کوڈ بتاؤ", step3:" میزبان کو اپنا کوڈ بتاؤ، وہ تصدیق کرے گا تو سیٹ پکی۔ بل ہر کوئی اپنا۔",
 safetyTitle:"🛡 حفاظت کے اصول",
 safe1:"🤝 یہ ڈیٹنگ ایپ نہیں ہے۔ مقصد دوست، پڑھائی اور کاروبار ہے۔",
 safe2:"🔞 صرف 18 سال سے بڑے لوگ۔",
 safe3:"📍 صرف عوامی جگہ — ہوٹل، ڈھابہ، بازار۔ گھر کا پتہ کبھی نہیں۔",
 safe4:"👥 میز گروپ کی ہوتی ہے، اکیلا سین نہیں۔",
 safe5:"🧾 بل ہر کوئی اپنا دے گا۔",
 safe6:"👩 لڑکیوں کے لیے صرف لڑکیوں والی میز کا اختیار ہے۔ فیملی ہال / عوامی جگہ چنو۔",
 safe7:"🔢 اپنا کوڈ کسی اجنبی کو مت دو۔ نمبر کسی کو نہیں دکھتا، مانگا ہی نہیں جاتا۔",
 safe8:"🚩 غلط میز پر رپورٹ دباؤ — تین رپورٹوں پر میز خود چھپ جاتی ہے۔",
 faqTitle:"❓ عام سوال", privacyTitle:"پرائیویسی اور اصول",
 feedbackTitle:"⭐ رائے دو",
 feedbackHint:"چائے ٹیبل نیا ہے۔ کیا اچھا لگا، کیا مشکل لگا؟ نام/نمبر نہیں مانگا جاتا۔",
 ratingLabel:"کتنے ستارے؟", feedbackLabel:"اپنی بات لکھو (چاہو تو)",
 feedbackBtn:"رائے بھیجو", feedbackDone:"شکریہ! رائے مل گئی۔",
 footerLine:"جوہرآباد · خوشاب · چائے اکیلے کیوں؟",
 footerNote:"مفت ہے۔ ہوٹل شراکت دار نہیں ہیں، صرف ملنے کی جگہیں ہیں۔ بل ہر کوئی اپنا۔",
 iosHint:"آئی فون پر ایپ لگانا ہے تو شیئر → ”ہوم اسکرین پر شامل کرو“ دباؤ۔",
 join:"جوائن کرو", details:"تفصیل", invite:"دوستوں کو بلاؤ", poster:"پوسٹر / کیو آر",
 report:"رپورٹ", host:"میزبان", seatsLeft:"سیٹ خالی", seatFull:"سیٹ بھر گئی — انتظار کی فہرست",
 waitlist:"انتظار میں", joinedPeople:"آ رہے ہیں", nobodyYet:"ابھی کوئی جوائن نہیں ہوا — پہلے تم بنو",
 today:"آج", tomorrow:"کل", inHours:"گھنٹے میں", inMins:"منٹ میں", started:"وقت ہو گیا",
 emptyTitle:"ابھی کوئی اصل میز نہیں ہے",
 emptyText:"پہلی میز تم بناؤ — ہوٹل چنو، وقت رکھو، کوڈ دوستوں کو بھیج دو۔",
 emptyBtn:"پہلی میز بناؤ",
 errorTitle:"میزیں نہیں آ سکیں", errorText:"انٹرنیٹ دیکھو، پھر دوبارہ کوشش کرو۔", retry:"دوبارہ کوشش کرو",
 loading:"میزیں آ رہی ہیں…", updated:"تازہ", sampleBadge:"نمونہ",
 sampleJoin:"یہ نمونہ ہے — اصل میز بناؤ تو لوگ اصل میں آئیں گے۔",
 joinTitle:"میز جوائن کرو", yourName:"تمہارا نام", joinBtn:"جوائن کرو، کوڈ لو", joining:"جوائن ہو رہا ہے…",
 seatCodeIs:"تمہارا سیٹ کوڈ", seatSave:"اسکرین شاٹ لے لو۔ ہوٹل پر میزبان کو یہ کوڈ بتانا ہے۔",
 waitlistPos:"انتظار کی فہرست میں تمہارا نمبر", waitlistNote:"سیٹ خالی ہوئی تو تمہاری باری — کوڈ سے دیکھتے رہو۔",
 tableCodeIs:"میز کا کوڈ — دوستوں کو یہ بھیجو", hostCodeIs:"تمہارا میزبان کوڈ — یہ کسی کو مت دو",
 hostNote:"اس کوڈ سے تم دیکھو گے کن نے جوائن کیا، اور ہوٹل پر سیٹ کی تصدیق کرو گے۔",
 createdTitle:"🎉 میز بن گئی!", kabKahan:"کب اور کہاں جانا ہے",
 calendar:"📅 کیلنڈر میں لگاؤ", whatsappInvite:"واٹس ایپ پر دوستوں کو بھیجو",
 copyLink:"لنک کاپی کرو", copied:"کاپی ہو گیا ✓",
 confirmSeat:"سیٹ کی تصدیق کرو", confirmHint:"آنے والے کا سیٹ کوڈ لکھو:",
 confirmBtn:"تصدیق کرو", endTable:"میز ختم کرو", endConfirm:"میز ختم کر دوں؟ پھر کوئی جوائن نہیں کر سکے گا۔",
 cancelSeat:"میری سیٹ منسوخ کرو", cancelConfirm:"سیٹ منسوخ کر دوں؟ جگہ انتظار والے کو مل جائے گی۔",
 statusJoined:"سیٹ مل گئی — وقت پر پہنچ جاؤ", statusConfirmed:"✓ سیٹ کی تصدیق ہو گئی — میزبان نے پکی کر دی",
 statusWaitlist:"انتظار میں ہو — سیٹ خالی ہوئی تو مل جائے گی",
 statusEnded:"یہ میز ختم ہو گئی", statusHidden:"یہ میز رپورٹوں کی وجہ سے چھپا دی گئی ہے",
 yourTable:"تمہاری میز", youJoined:"تم جوائن ہو", removeMine:"فہرست سے ہٹاؤ",
 reportTitle:"رپورٹ کرو", reportHint:"کیا غلط ہے؟ تین رپورٹوں پر میز چھپ جاتی ہے۔",
 reportBtn:"رپورٹ بھیجو", reportDone:"رپورٹ مل گئی، شکریہ۔",
 errGeneric:"کچھ غلط ہو گیا۔ دوبارہ کوشش کرو۔",
 errCode:"یہ کوڈ نہیں ملا۔ کوڈ دیکھ کر دوبارہ لکھو۔",
 errRate:"بہت زیادہ کوشش ہو گئی۔ ایک منٹ رک کر دوبارہ کرو۔",
 errName:"نام لکھو (کم از کم دو حرف)۔", errDup:"اس نام سے پہلے ہی جوائن ہے اس میز پر۔",
 errPast:"وقت گزر چکا ہے — آنے والا وقت رکھو۔",
 errPlace:"جگہ لکھو (کم از کم تین حرف)۔", errAge:"18 سال والا خانہ ٹک کرو۔",
 errOffline:"انٹرنیٹ بند ہے — نیٹ آنے پر دوبارہ کرو۔",
 close:"بند کرو", shareText:"چائے ٹیبل پر میری چائے کی میز ہے ☕",
 shareJoin:"جوائن کرنا ہے تو لنک کھولو، جوائن دباؤ، نام لکھو، اپنا کوڈ لے لو۔ لاگ ان نہیں ہے، بل اپنا ہوگا۔",
 codeWord:"کوڈ", posterScan:"کیو آر اسکین کرو، میز جوائن کرو",
 quickToday6:"آج شام 6", quickToday7:"آج شام 7", quickTom6:"کل شام 6", quickTom11:"کل صبح 11",
 womenBadge:"👩 صرف لڑکیاں", privateBadge:"🔒 صرف کوڈ والوں کو",
 purpose_dosti:"دوستی", purpose_study:"پڑھائی", purpose_karobar:"کاروبار", purpose_cricket:"کرکٹ", purpose_safar:"سفر",
 drink_chai:"☕ چائے", drink_coffee:"☕ کافی", drink_both:"☕ چائے / کافی",
 faq:[
  ["لاگ ان کیوں نہیں ہے؟","اکاؤنٹ بالکل نہیں بنانا۔ صرف کوڈ ہے: میز کا کوڈ، جوائن پر تمہارا سیٹ کوڈ، بنانے والے کا میزبان کوڈ۔ نہ پاس ورڈ، نہ نمبر۔"],
  ["بل کون دے گا؟","ہر کوئی اپنا۔ یہ اصول پہلے دن سے صاف ہے — نہ میزبان پر بوجھ، نہ جوائن کرنے والے پر۔"],
  ["لڑکیوں کے لیے محفوظ ہے؟","صرف لڑکیوں والی میز کا اختیار ہے، میز گروپ کی ہوتی ہے، ملنا صرف عوامی جگہ پر ہے، نمبر کسی کو نہیں دکھتا۔ پھر بھی پہلی دفعہ دن کے وقت، بھیڑ والی جگہ چنو، گھر والوں کو بتا کر جاؤ۔"],
  ["کوڈ بھول گیا تو؟","”میری میزیں“ میں تمہارے کوڈ اسی فون پر یاد رہتے ہیں۔ اسکرین شاٹ لے لینا سب سے پکا ہے۔"],
  ["بندہ نہ آئے تو؟","ہر جوائن کرنے والے کا اپنا کوڈ ہے۔ میزبان ہوٹل پر کوڈ کی تصدیق کرتا ہے — جو تصدیق نہ ہو، صاف پتا چل جاتا ہے وہ آیا ہی نہیں۔"],
  ["ہوٹل کو پتا ہے؟","ہوٹل ہمارے شراکت دار نہیں ہیں۔ میز صرف ملنے کا منصوبہ ہے، ہوٹل کی بکنگ نہیں۔ وہاں جا کر اپنی چائے منگواؤ، بل اپنا دو۔"],
 ],
 privacy:[
  "کیا محفوظ ہوتا ہے: تمہارا لکھا نام، میز کی جگہ/وقت، اور کوڈ کا ہیش (اصل کوڈ محفوظ نہیں ہوتا)۔ موبائل نمبر مانگا ہی نہیں جاتا۔",
  "میز کا کوڈ اور جوائن کرنے والوں کے نام سب کو دکھتے ہیں (پرائیویٹ میز صرف کوڈ والوں کو)۔ سیٹ کوڈ اور میزبان کوڈ کسی کو نہیں دکھتے۔",
  "میزیں وقت گزرنے کے 24 گھنٹے بعد خود صاف ہو جاتی ہیں۔ رپورٹ کی گئی میز تین رپورٹوں پر چھپ جاتی ہے، منتظم دیکھ کر ہٹا بھی سکتا ہے۔",
  "اصول: صرف 18 سال سے بڑے، عوامی جگہ، گروپ میز، بل اپنا، یہ ڈیٹنگ ایپ نہیں ہے۔ غلط استعمال پر میز ہٹا دی جائے گی۔",
  "تجزیہ صرف گنتی ہے (کتنی میزیں بنیں، کتنے جوائن ہوئے) — کوئی ذاتی معلومات یا آئی پی محفوظ نہیں ہوتا۔",
 ],
},
};

/* ===== v2 i18n extension: nayi strings teeno zuban ===== */
Object.assign(I18N.roman,{
 navHome:"Home", navExplore:"Explore", navHelp:"Madad",
 heroTitle:"Apni Table Dhundo. Apne Logon Se Milo.",
 heroSub:"Jauharabad aur Khushab mein chai, study, karobar ya doston ke liye table join karo — ya apni banao. Login lazmi nahi, sirf code. Account optional hai.",
 trust1:"✓ Login lazmi nahi", heroCityLabel:"Shehar chuno:",
 exploreTables:"Tables dekho", howItWorks:"Kaise kaam karta hai",
 lookupLabel:"Code hai? Yahan likho", featuredTitle:"Khaas tables",
 categoriesTitle:"Kis liye milna hai?", nearbyVenues:"Qareebi hotel / jaghein",
 venueStatusNote:"Ye jaghein partner nahi hain — ijazat pending hai. Sirf milne ki mashhoor jaghein hain, hotel booking nahi.",
 allVenues:"Saari jaghein dekho", createTitle:"Apni table banao",
 createHint:"Kahan, kab, tumhara naam — table code foran milega, doston ko WhatsApp par bhej do. Login lazmi nahi.",
 titleLabel:"Table ka title (chaaho to)", titlePh:"Shaam ki chai, cricket gupshup",
 categoryLabel:"Category", descLabel:"Tafseel (chaaho to)", descPh:"Kis baat par milna hai, kon aa sakta hai…",
 placeHotel:"Hotel chuno", placeArea:"Area chuno", placeCustom:"Apni jagah likho",
 hotelLabel:"Hotel (partner nahi — ijazat pending)",
 startLabel:"Shuru waqt", endLabel:"Khatam waqt",
 approvalLabel:"Join ka tareeqa",
 approvalInstant:"Foran confirm (default) — join karne walay ko seat foran mil jaye",
 approvalApproval:"Pehle meri ijazat — request pending aayegi, main approve karun to seat pakki",
 capacityLabel:"Kul seat (3–8)", accessLabel:"Accessibility (chaaho to)", accessPh:"Seedhi nahi hai / ground floor",
 venueInstrLabel:"Jagah ki hidayat (chaaho to)", venueInstrPh:"Family hall mein, counter ke paas wali table",
 guidelinesCheck:"Main community usool manta/manti hoon: public jagah, group table, bill apna, kisi ko tang nahi karna, ye dating nahi hai.",
 whyTitle:"ChaiTable kyun?",
 why1T:"Login lazmi nahi", why1:"Code se sab chalta hai. Account sirf chaho to — history aur notifications ke liye.",
 why2T:"Apne shehar ke log", why2:"Jauharabad aur Khushab ki asal jaghein, asal waqt, chhota group.",
 why3T:"Bill saaf, pehle din se", why3:"Har koi apna bill. Na host par bojh, na mehmaan par.",
 why4T:"Public aur group", why4:"Sirf public jagah, group table, women-only option. Dating app nahi hai.",
 safetyMore:"Poori safety aur madad", faqTitle:"Aam sawal", safetyTitle:"Safety ke usool",
 exploreTitle:"Tables explore karo", fCity:"Shehar", fSearch:"Area / jagah / title dhundo",
 fSearchPh:"Main Bazaar, KBR, study…", fDate:"Din", fTime:"Waqt", fAll:"Sab",
 tMorning:"Subah", tAfternoon:"Dopahar", tEvening:"Shaam", tNight:"Raat",
 fSort:"Tartib", sortUpcoming:"Pehle aanay wali", sortRecent:"Sab se nayi", sortSeats:"Zyada seat khali",
 fSeatsOnly:"Sirf seat khali wali", fClear:"Filter saaf karo",
 noFilterResults:"Is filter par koi table nahi mili. Filter badal kar dekho, ya apni table banao.",
 venuesTitle:"Hotel / jaghein directory",
 hotelsTitle:"Hotel / jaghein directory",
 hotelsHint:"Jauharabad aur Khushab ke mashhoor hotel — jo pasand aaye, wahan apni chai table banao.",
 hotelNote:"Ye hotel sirf milne ki mashhoor jaghein hain, ChaiTable ke partner nahi hain — ijazat pending hai. Table hotel ki booking nahi hai — wahan ja kar apni chai ka bill khud dena hai, jagah na mile to qareebi hotel chale jao.",
 partnerBadge:"Partner (ijazat mili hui)", notPartnerBadge:"Partner nahi — ijazat pending",
 hoursLabel:"Waqt", hoursUnknown:"Hours confirm nahi", hoursLate:"Raat der tak khula (ja kar confirm karo)",
 facilitiesLabel:"Sahulat / accessibility", facilitiesUnknown:"Maloom nahi — ja kar confirm karo",
 venueReport:"Is jagah ki report",
 venuePartnerTitle:"Hotel malik hain? Partner banein",
 venuePartnerHint:"Ijazat milne par hi jagah “Partner” likhi jayegi. Us se pehle nahi.",
 vrName:"Hotel / jagah ka naam", vrContact:"Rabta naam", vrPhone:"Phone / WhatsApp",
 vrPhoneNote:"Ye number sirf admin ko dikhega, public nahi hoga.",
 vrMessage:"Paighaam (chaaho to)", vrSubmit:"Request bhejo",
 vrDone:"Shukriya! Request mil gayi. Ijazat pakki honay par hi Partner likha jayega.",
 mapTitle:"Map par tables aur hotel", myLoc:"Meri location lagao",
 helpTitle:"Madad aur safety", emergencyTitle:"Khatra mehsoos ho to",
 em1:"Foran wahan se niklo, bheed wali public jagah jao. Khatra ho to police 15 par call karo.",
 em2:"Ghar walon ya dost ko pehle batao kahan, kab, kis table par ja rahe ho.",
 em3:"Host ko sirf apna seat code do — number, ghar ka address, paisay kabhi mat do.",
 em4:"Koi tang kare to table chhor do, phir yahan report aur block karo.",
 reportTitle:"Report karo", reportTarget:"Kis ki report hai?",
 rtTable:"Table", rtHost:"Host / banda", rtVenue:"Hotel / jagah",
 reportCategory:"Wajah ki qisam", reportTableCode:"Table code (agar hai)",
 reportVenueName:"Hotel / jagah ka naam (agar hai)", reportReason:"Tafseel likho",
 reportCodeNote:"Report code ye hai — status dekhne ke liye ye code rakho:",
 reportStatusLabel:"Report ka status dekho — report code likho",
 reportStatusIs:"Report status", blockedTitle:"Block kiye hue host",
 blockedHint:"Account ho to block server par save hota hai. Baghair account block sirf is device par rehta hai.",
 blockedEmpty:"Koi host block nahi hai.", unblock:"Block hatao",
 blockBtn:"Host block karo", blockDeviceDone:"Host is device par block ho gaya — us ki tables ab nahi dikhengi.",
 blockServerDone:"Host block ho gaya — us ki tables ab nahi dikhengi.",
 guidelinesTitle:"Community usool",
 guidelinesBody:["Public jagah, group table, bill har koi apna.","18+ sirf. Ye dating app nahi hai — dost, study, karobar, khel.","Kisi ko tang karna, number/address mangna, ya jhooti jagah likhna mana hai — table hat sakti hai, account band ho sakta hai.","Host ka faisla seat ke liye aakhri hai, lekin badtameezi par report karo.","Hotel partner nahi hain jab tak ijazat na mile — wahan apna bill khud do."],
 feedbackTitle:"Raaye do",
 "cat_chai-coffee":"Chai / Coffee", "cat_study":"Study", "cat_business":"Karobar",
 "cat_professional":"Professional", "cat_board-games":"Board games", "cat_cricket":"Cricket",
 "cat_book":"Kitab / parhna", "cat_friendship":"Dosti", "cat_other":"Aur kuch",
 "catAll":"Sab categories",
 "rep_harassment":"Tang karna / harassment", "rep_spam":"Spam", "rep_fake-listing":"Jhooti table",
 "rep_misleading-venue":"Jagah ghalat batayi", "rep_inappropriate":"Na-munasib baat",
 "rep_safety":"Safety ka khatra", "rep_other":"Aur wajah",
 st_pending:"Request pending — host ki ijazat baaki", st_joined:"Seat mil gayi",
 st_confirmed:"Seat confirm hai", st_waitlist:"Waitlist mein ho",
 st_offered:"Seat offer hui hai — claim karo warna kisi aur ko mil jayegi",
 st_rejected:"Host ne request qabool nahi ki", st_cancelled:"Cancel ho gayi",
 st_expired:"Waqt guzar gaya / offer khatam", st_open:"Booking khuli hai",
 st_full:"Seat bhar gayi", st_ended:"Table khatam", st_hidden:"Table chhupa di gayi",
 guestHost:"Guest host", accountHost:"Account host — email verification pending",
 approvalBadge:"Host ki ijazat pehle", instantBadge:"Foran confirm",
 capacityWord:"kul seat", seatsLeftWord:"seat khali",
 joinApprovalNote:"Is table par pehle request jayegi. Host approve kare to seat pakki hogi — tab tak pending samjho.",
 joinPendingTitle:"Request bhej di",
 joinPendingNote:"Request bhej di, host approve kare to seat pakki. Apna code ye hai — isi se status check karte raho.",
 claimSeat:"Seat claim karo", claimDone:"Seat tumhari pakki ho gayi.",
 offerExpired:"Offer ka waqt guzar gaya — seat kisi aur ko chali gayi hogi. Code se status dekho.",
 pendingRequests:"Pending requests", approveBtn:"Approve karo", rejectBtn:"Reject karo",
 allJoiners:"Saaray join karne walay", revokeInvite:"Invite code badlo (purana code band)",
 revokeDone:"Naya table code ban gaya. Purana invite code ab kaam nahi karega.",
 revokeConfirm:"Invite code badal dun? Purana table code/link band ho jayega, doston ko naya bhejna hoga.",
 loginBtn:"Login", registerBtn:"Account banao", profileTitle:"Mera account",
 accountOptionalNote:"Account optional hai, baghair account code se sab chalta hai. Email verification abhi pending hai — email service lagne par hoga, is liye verified badge nahi hai.",
 emailLabel:"Email", passwordLabel:"Password", displayNameLabel:"Naam (jo dikhega)",
 cityLabel:"Shehar", dobLabel:"Paidaish ki tareekh",
 dobNote:"Umar tumhari batayi hui hai, ID verification abhi nahi hai. 18+ lazmi hai.",
 introLabel:"Apne baaray mein (chaaho to)", notifPrefLabel:"Notifications inbox mein aayein",
 notifEmailNote:"Email notification abhi nahi hai, sirf yahan inbox mein aayegi (bell wala button).",
 notifTitle:"Notifications", notifEmpty:"Abhi koi notification nahi hai.",
 notifPrefGuest:"Is device par notification badge dikhao",
 markRead:"Parha hua mark karo", openTable:"Table kholo",
 logoutBtn:"Logout", deleteAccount:"Account delete karo",
 deleteNote:"Account delete karne ke liye password likho. Ye wapas nahi hoga.",
 deleteConfirm:"Pakka? Account delete ho jayega, wapas nahi aayega.",
 saveBtn:"Save karo", savedDone:"Save ho gaya.",
 emailPendingBadge:"Email verification pending", myTablesTitle:"Meri tables (account)",
 bookingHistory:"Booking history", noBookings:"Abhi koi booking nahi hai.",
 errBadTime:"Khatam waqt shuru waqt se baad rakho.",
 errGuidelines:"Community usool wala khana tick karo.",
 errProhibited:"Title/tafseel mein mana ki gayi baat hai. Badal kar dobara likho.",
 errSuspended:"Ye account band hai. Madad walay hisse se report karo.",
 errEmailTaken:"Is email par account pehle se hai. Login karo.",
 errUnder18:"Account ke liye 18+ hona lazmi hai. Baghair account code se table join kar sakte ho agar 18+ ho.",
 errWeakPassword:"Password kamzor hai — lamba password rakho (kam az kam 8 harf).",
 errBadCredentials:"Email ya password ghalat hai.",
 errTitleLong:"Title bohat lamba hai.",
 createdTitle:"Table ban gayi!", tableDetails:"Table ki tafseel",
 footerLine:"Jauharabad · Khushab · Apni Table Dhundo. Apne Logon Se Milo.",
 footerNote:"Free hai. Hotel partner nahi hain (ijazat pending), sirf milne ki jaghein hain. Bill har koi apna. Login lazmi nahi.",
 safe1:"Ye dating app nahi hai. Maqsad dost, study aur karobar hai.",
 safe2:"Sirf 18 saal se baray log.",
 safe3:"Sirf public jagah — hotel, dhaba, bazaar. Ghar ka address kabhi nahi.",
 safe4:"Table group ki hoti hai, akela scene nahi.",
 safe5:"Bill har koi apna dega.",
 safe6:"Larkiyon ke liye women-only table ka option hai. Family hall / public jagah chuno.",
 safe7:"Apna code kisi ajnabi ko mat do. Number kisi ko nahi dikhta, manga hi nahi jata.",
 safe8:"Ghalat table par Report dabao — report code milega, us se status dekh sakte ho.",
 womenBadge:"Sirf larkiyan", privateBadge:"Sirf code walon ko",
 drink_chai:"Chai", drink_coffee:"Coffee", drink_both:"Chai / Coffee",
 calendar:"Calendar mein lagao", howTitle:"Kaise kaam karta hai? Sirf 3 steps",
 step2:" Join dabao, sirf naam likho — number nahi, login lazmi nahi. Apna alag seat code milega. Kuch tables par host ki ijazat pehle chahiye hogi.",
 mineHint:"Jo table banayi ya join ki, us ka waqt, status aur code yahan hai. Code isi phone mein yaad rehte hain — screenshot bhi le lo.",
});
Object.assign(I18N.en,{
 navHome:"Home", navExplore:"Explore", navHelp:"Help",
 heroTitle:"Find Your Table. Meet Your Community.",
 heroSub:"Join a table in Jauharabad and Khushab for chai, study, business or friendship — or create your own. No login required, just a code. An account is optional.",
 trust1:"✓ No login required", heroCityLabel:"Choose city:",
 exploreTables:"Explore Tables", howItWorks:"How It Works",
 lookupLabel:"Have a code? Enter it here", featuredTitle:"Featured tables",
 categoriesTitle:"What do you want to meet for?", nearbyVenues:"Nearby hotels / venues",
 venueStatusNote:"These venues are not partners — permission is pending. They are only well-known meeting places, not a hotel booking.",
 allVenues:"See all venues", createTitle:"Create your table",
 createHint:"Where, when, your name — you get a table code instantly to send on WhatsApp. No login required.",
 titleLabel:"Table title (optional)", titlePh:"Evening chai, cricket chat",
 categoryLabel:"Category", descLabel:"Description (optional)", descPh:"What is this meetup about, who can come…",
 placeHotel:"Choose hotel", placeArea:"Choose area", placeCustom:"Write your place",
 hotelLabel:"Hotel (not a partner — permission pending)",
 startLabel:"Start time", endLabel:"End time",
 approvalLabel:"How joining works",
 approvalInstant:"Instant confirm (default) — joiners get a seat right away",
 approvalApproval:"My approval first — requests stay pending until I approve",
 capacityLabel:"Total seats (3–8)", accessLabel:"Accessibility (optional)", accessPh:"No stairs / ground floor",
 venueInstrLabel:"Venue instructions (optional)", venueInstrPh:"In the family hall, table near the counter",
 guidelinesCheck:"I accept the community guidelines: public place, group table, own bill, no harassment, this is not dating.",
 whyTitle:"Why ChaiTable?",
 why1T:"No login required", why1:"Everything works with a code. An account is only if you want history and notifications.",
 why2T:"People from your city", why2:"Real places in Jauharabad and Khushab, real times, small groups.",
 why3T:"Clear bill, from day one", why3:"Everyone pays their own. No burden on host or guest.",
 why4T:"Public and group", why4:"Public places only, group tables, women-only option. Not a dating app.",
 safetyMore:"Full safety and help", faqTitle:"Common questions", safetyTitle:"Safety rules",
 exploreTitle:"Explore tables", fCity:"City", fSearch:"Search area / venue / title",
 fSearchPh:"Main Bazaar, KBR, study…", fDate:"Day", fTime:"Time", fAll:"All",
 tMorning:"Morning", tAfternoon:"Afternoon", tEvening:"Evening", tNight:"Night",
 fSort:"Sort", sortUpcoming:"Soonest first", sortRecent:"Newest first", sortSeats:"Most seats open",
 fSeatsOnly:"Only tables with seats open", fClear:"Clear filters",
 noFilterResults:"No table matches these filters. Change the filters, or create your own table.",
 venuesTitle:"Hotel / venue directory", hotelsTitle:"Hotel / venue directory",
 hotelsHint:"Well-known hotels in Jauharabad and Khushab — pick one and create your chai table there.",
 hotelNote:"These hotels are only well-known meeting places, not ChaiTable partners — permission is pending. A table is not a hotel booking — order your own chai there and pay your own bill. If there is no space, go to a nearby hotel.",
 partnerBadge:"Partner (permission given)", notPartnerBadge:"Not a partner — permission pending",
 hoursLabel:"Hours", hoursUnknown:"Hours not confirmed", hoursLate:"Open late (confirm when you go)",
 facilitiesLabel:"Facilities / accessibility", facilitiesUnknown:"Not known — confirm when you go",
 venueReport:"Report this venue",
 venuePartnerTitle:"Own a hotel? Become a partner",
 venuePartnerHint:"A venue is only labelled “Partner” after permission is given. Not before.",
 vrName:"Hotel / venue name", vrContact:"Contact name", vrPhone:"Phone / WhatsApp",
 vrPhoneNote:"This number is only shown to the admin, never public.",
 vrMessage:"Message (optional)", vrSubmit:"Send request",
 vrDone:"Thank you! Request received. “Partner” will only be shown once permission is confirmed.",
 mapTitle:"Tables and hotels on the map", myLoc:"Use my location",
 helpTitle:"Help and safety", emergencyTitle:"If you feel unsafe",
 em1:"Leave at once and go to a busy public place. In danger, call police on 15.",
 em2:"Tell family or a friend beforehand where, when and which table you are going to.",
 em3:"Give the host only your seat code — never your number, home address or money.",
 em4:"If someone harasses you, leave the table, then report and block here.",
 reportTitle:"Report", reportTarget:"What are you reporting?",
 rtTable:"Table", rtHost:"Host / person", rtVenue:"Hotel / venue",
 reportCategory:"Reason type", reportTableCode:"Table code (if any)",
 reportVenueName:"Hotel / venue name (if any)", reportReason:"Write the details",
 reportCodeNote:"Your report code is below — keep it to check the status:",
 reportStatusLabel:"Check report status — enter your report code",
 reportStatusIs:"Report status", blockedTitle:"Blocked hosts",
 blockedHint:"With an account, blocks are saved on the server. Without an account, a block stays only on this device.",
 blockedEmpty:"No host is blocked.", unblock:"Unblock",
 blockBtn:"Block host", blockDeviceDone:"Host blocked on this device — their tables will no longer show.",
 blockServerDone:"Host blocked — their tables will no longer show.",
 guidelinesTitle:"Community guidelines",
 guidelinesBody:["Public place, group table, everyone pays their own bill.","18+ only. This is not a dating app — friendship, study, business, games.","Harassment, asking for numbers/addresses, or fake venues are not allowed — the table can be removed and the account closed.","The host's decision on seats is final, but report any bad behaviour.","Hotels are not partners until permission is given — pay your own bill there."],
 feedbackTitle:"Give feedback",
 "cat_chai-coffee":"Chai / Coffee", "cat_study":"Study", "cat_business":"Business",
 "cat_professional":"Professional", "cat_board-games":"Board games", "cat_cricket":"Cricket",
 "cat_book":"Book / reading", "cat_friendship":"Friendship", "cat_other":"Other",
 "catAll":"All categories",
 "rep_harassment":"Harassment", "rep_spam":"Spam", "rep_fake-listing":"Fake table",
 "rep_misleading-venue":"Misleading venue", "rep_inappropriate":"Inappropriate",
 "rep_safety":"Safety danger", "rep_other":"Other reason",
 st_pending:"Request pending — waiting for host approval", st_joined:"Seat booked",
 st_confirmed:"Seat confirmed", st_waitlist:"You are on the waitlist",
 st_offered:"A seat was offered to you — claim it or it goes to someone else",
 st_rejected:"The host did not accept your request", st_cancelled:"Cancelled",
 st_expired:"Expired", st_open:"Booking open",
 st_full:"Full", st_ended:"Table ended", st_hidden:"Table hidden",
 guestHost:"Guest host", accountHost:"Account host — email verification pending",
 approvalBadge:"Host approval first", instantBadge:"Instant confirm",
 capacityWord:"total seats", seatsLeftWord:"seats open",
 joinApprovalNote:"This table takes a request first. Your seat is only fixed when the host approves — until then it is pending.",
 joinPendingTitle:"Request sent",
 joinPendingNote:"Request sent. Your seat is fixed only when the host approves. Your code is below — use it to check status.",
 claimSeat:"Claim this seat", claimDone:"Your seat is now confirmed.",
 offerExpired:"The offer has expired — the seat may have gone to someone else. Check status with your code.",
 pendingRequests:"Pending requests", approveBtn:"Approve", rejectBtn:"Reject",
 allJoiners:"Everyone who joined", revokeInvite:"Change invite code (old code stops working)",
 revokeDone:"New table code created. The old invite code no longer works.",
 revokeConfirm:"Change the invite code? The old table code/link will stop working and friends will need the new one.",
 loginBtn:"Login", registerBtn:"Create account", profileTitle:"My account",
 accountOptionalNote:"An account is optional; everything works with a code without one. Email verification is still pending — it will happen when an email service is connected, so there is no verified badge.",
 emailLabel:"Email", passwordLabel:"Password", displayNameLabel:"Name (shown to others)",
 cityLabel:"City", dobLabel:"Date of birth",
 dobNote:"Your age is self-declared; there is no ID verification yet. 18+ is required.",
 introLabel:"About you (optional)", notifPrefLabel:"Notifications arrive in my inbox",
 notifEmailNote:"There is no email notification yet; notifications only arrive in the inbox here (bell button).",
 notifTitle:"Notifications", notifEmpty:"No notifications yet.",
 notifPrefGuest:"Show the notification badge on this device",
 markRead:"Mark as read", openTable:"Open table",
 logoutBtn:"Logout", deleteAccount:"Delete account",
 deleteNote:"Enter your password to delete the account. This cannot be undone.",
 deleteConfirm:"Are you sure? The account will be deleted and cannot be restored.",
 saveBtn:"Save", savedDone:"Saved.",
 emailPendingBadge:"Email verification pending", myTablesTitle:"My tables (account)",
 bookingHistory:"Booking history", noBookings:"No bookings yet.",
 errBadTime:"End time must be after start time.",
 errGuidelines:"Tick the community guidelines box.",
 errProhibited:"The title/description contains prohibited content. Please change it.",
 errSuspended:"This account is suspended. Use the Help section to report.",
 errEmailTaken:"An account with this email already exists. Please log in.",
 errUnder18:"You must be 18+ for an account.",
 errWeakPassword:"Password is too weak — use a longer password (at least 8 characters).",
 errBadCredentials:"Email or password is wrong.",
 errTitleLong:"Title is too long.",
 createdTitle:"Table created!", tableDetails:"Table details",
 footerLine:"Jauharabad · Khushab · Find Your Table. Meet Your Community.",
 footerNote:"Free. Hotels are not partners (permission pending), only meeting places. Everyone pays their own bill. No login required.",
 safe1:"This is not a dating app. It is for friends, study and business.",
 safe2:"Adults 18+ only.",
 safe3:"Public places only — hotel, dhaba, bazaar. Never a home address.",
 safe4:"Tables are group tables, never one-to-one.",
 safe5:"Everyone pays their own bill.",
 safe6:"Women-only table option available. Choose a family hall / public place.",
 safe7:"Never share your code with strangers. Phone numbers are never shown or asked.",
 safe8:"Report a bad table — you will get a report code to check its status.",
 womenBadge:"Women only", privateBadge:"Code only",
 drink_chai:"Chai", drink_coffee:"Coffee", drink_both:"Chai / Coffee",
 calendar:"Add to calendar", howTitle:"How it works — just 3 steps",
 step2:" Tap Join, write only your name — no number, no login required. You get your own seat code. Some tables need host approval first.",
 mineHint:"Tables you created or joined, with time, status and code. Codes are remembered on this phone — take a screenshot too.",
});
Object.assign(I18N.ur,{
 navHome:"ہوم", navExplore:"تلاش کرو", navHelp:"مدد",
 heroTitle:"اپنی میز تلاش کرو۔ اپنے لوگوں سے ملو۔",
 heroSub:"جوہرآباد اور خوشاب میں چائے، پڑھائی، کاروبار یا دوستی کے لیے میز جوائن کرو — یا اپنی بناؤ۔ لاگ ان لازمی نہیں، صرف کوڈ۔ اکاؤنٹ اختیاری ہے۔",
 trust1:"✓ لاگ ان لازمی نہیں", heroCityLabel:"شہر چنو:",
 exploreTables:"میزیں دیکھو", howItWorks:"کیسے کام کرتا ہے",
 lookupLabel:"کوڈ ہے؟ یہاں لکھو", featuredTitle:"خاص میزیں",
 categoriesTitle:"کس لیے ملنا ہے؟", nearbyVenues:"قریبی ہوٹل / جگہیں",
 venueStatusNote:"یہ جگہیں شراکت دار نہیں ہیں — اجازت زیر التوا ہے۔ صرف ملنے کی مشہور جگہیں ہیں، ہوٹل بکنگ نہیں۔",
 allVenues:"ساری جگہیں دیکھو", createTitle:"اپنی میز بناؤ",
 createHint:"کہاں، کب، تمہارا نام — میز کا کوڈ فوراً ملے گا، دوستوں کو واٹس ایپ پر بھیج دو۔ لاگ ان لازمی نہیں۔",
 titleLabel:"میز کا عنوان (چاہو تو)", titlePh:"شام کی چائے، کرکٹ گپ شپ",
 categoryLabel:"قسم", descLabel:"تفصیل (چاہو تو)", descPh:"کس بات پر ملنا ہے، کون آ سکتا ہے…",
 placeHotel:"ہوٹل چنو", placeArea:"علاقہ چنو", placeCustom:"اپنی جگہ لکھو",
 hotelLabel:"ہوٹل (شراکت دار نہیں — اجازت زیر التوا)",
 startLabel:"شروع وقت", endLabel:"ختم وقت",
 approvalLabel:"جوائن کا طریقہ",
 approvalInstant:"فوراً تصدیق (طے شدہ) — جوائن کرنے والے کو سیٹ فوراً مل جائے",
 approvalApproval:"پہلے میری اجازت — درخواست زیر التوا آئے گی، میں منظور کروں تو سیٹ پکی",
 capacityLabel:"کل سیٹ (3–8)", accessLabel:"رسائی (چاہو تو)", accessPh:"سیڑھی نہیں ہے / گراؤنڈ فلور",
 venueInstrLabel:"جگہ کی ہدایت (چاہو تو)", venueInstrPh:"فیملی ہال میں، کاؤنٹر کے پاس والی میز",
 guidelinesCheck:"میں کمیونٹی اصول مانتا/مانتی ہوں: عوامی جگہ، گروپ میز، بل اپنا، کسی کو تنگ نہیں کرنا، یہ ڈیٹنگ نہیں ہے۔",
 whyTitle:"چائے ٹیبل کیوں؟",
 why1T:"لاگ ان لازمی نہیں", why1:"کوڈ سے سب چلتا ہے۔ اکاؤنٹ صرف چاہو تو — تاریخ اور اطلاعات کے لیے۔",
 why2T:"اپنے شہر کے لوگ", why2:"جوہرآباد اور خوشاب کی اصل جگہیں، اصل وقت، چھوٹا گروپ۔",
 why3T:"بل صاف، پہلے دن سے", why3:"ہر کوئی اپنا بل۔ نہ میزبان پر بوجھ، نہ مہمان پر۔",
 why4T:"عوامی اور گروپ", why4:"صرف عوامی جگہ، گروپ میز، صرف لڑکیوں کا اختیار۔ ڈیٹنگ ایپ نہیں ہے۔",
 safetyMore:"پوری حفاظت اور مدد", faqTitle:"عام سوال", safetyTitle:"حفاظت کے اصول",
 exploreTitle:"میزیں تلاش کرو", fCity:"شہر", fSearch:"علاقہ / جگہ / عنوان تلاش کرو",
 fSearchPh:"مین بازار، کے بی آر، پڑھائی…", fDate:"دن", fTime:"وقت", fAll:"سب",
 tMorning:"صبح", tAfternoon:"دوپہر", tEvening:"شام", tNight:"رات",
 fSort:"ترتیب", sortUpcoming:"پہلے آنے والی", sortRecent:"سب سے نئی", sortSeats:"زیادہ سیٹ خالی",
 fSeatsOnly:"صرف سیٹ خالی والی", fClear:"فلٹر صاف کرو",
 noFilterResults:"اس فلٹر پر کوئی میز نہیں ملی۔ فلٹر بدل کر دیکھو، یا اپنی میز بناؤ۔",
 venuesTitle:"ہوٹل / جگہوں کی فہرست", hotelsTitle:"ہوٹل / جگہوں کی فہرست",
 hotelsHint:"جوہرآباد اور خوشاب کے مشہور ہوٹل — جو پسند آئے، وہاں اپنی چائے کی میز بناؤ۔",
 hotelNote:"یہ ہوٹل صرف ملنے کی مشہور جگہیں ہیں، چائے ٹیبل کے شراکت دار نہیں ہیں — اجازت زیر التوا ہے۔ میز ہوٹل کی بکنگ نہیں ہے — وہاں جا کر اپنی چائے کا بل خود دینا ہے، جگہ نہ ملے تو قریبی ہوٹل چلے جاؤ۔",
 partnerBadge:"شراکت دار (اجازت مل گئی)", notPartnerBadge:"شراکت دار نہیں — اجازت زیر التوا",
 hoursLabel:"اوقات", hoursUnknown:"اوقات کی تصدیق نہیں", hoursLate:"رات دیر تک کھلا (جا کر تصدیق کرو)",
 facilitiesLabel:"سہولت / رسائی", facilitiesUnknown:"معلوم نہیں — جا کر تصدیق کرو",
 venueReport:"اس جگہ کی رپورٹ",
 venuePartnerTitle:"ہوٹل مالک ہیں؟ شراکت دار بنیں",
 venuePartnerHint:"اجازت ملنے پر ہی جگہ ”شراکت دار“ لکھی جائے گی۔ اس سے پہلے نہیں۔",
 vrName:"ہوٹل / جگہ کا نام", vrContact:"رابطہ نام", vrPhone:"فون / واٹس ایپ",
 vrPhoneNote:"یہ نمبر صرف منتظم کو دکھے گا، عوامی نہیں ہوگا۔",
 vrMessage:"پیغام (چاہو تو)", vrSubmit:"درخواست بھیجو",
 vrDone:"شکریہ! درخواست مل گئی۔ اجازت پکی ہونے پر ہی شراکت دار لکھا جائے گا۔",
 mapTitle:"نقشے پر میزیں اور ہوٹل", myLoc:"میری لوکیشن لگاؤ",
 helpTitle:"مدد اور حفاظت", emergencyTitle:"خطرہ محسوس ہو تو",
 em1:"فوراً وہاں سے نکلو، بھیڑ والی عوامی جگہ جاؤ۔ خطرہ ہو تو پولیس 15 پر کال کرو۔",
 em2:"گھر والوں یا دوست کو پہلے بتاؤ کہاں، کب، کس میز پر جا رہے ہو۔",
 em3:"میزبان کو صرف اپنا سیٹ کوڈ دو — نمبر، گھر کا پتہ، پیسے کبھی مت دو۔",
 em4:"کوئی تنگ کرے تو میز چھوڑ دو، پھر یہاں رپورٹ اور بلاک کرو۔",
 reportTitle:"رپورٹ کرو", reportTarget:"کس کی رپورٹ ہے؟",
 rtTable:"میز", rtHost:"میزبان / بندہ", rtVenue:"ہوٹل / جگہ",
 reportCategory:"وجہ کی قسم", reportTableCode:"میز کا کوڈ (اگر ہے)",
 reportVenueName:"ہوٹل / جگہ کا نام (اگر ہے)", reportReason:"تفصیل لکھو",
 reportCodeNote:"رپورٹ کوڈ یہ ہے — حالت دیکھنے کے لیے یہ کوڈ رکھو:",
 reportStatusLabel:"رپورٹ کی حالت دیکھو — رپورٹ کوڈ لکھو",
 reportStatusIs:"رپورٹ کی حالت", blockedTitle:"بلاک کیے ہوئے میزبان",
 blockedHint:"اکاؤنٹ ہو تو بلاک سرور پر محفوظ ہوتا ہے۔ بغیر اکاؤنٹ بلاک صرف اس آلے پر رہتا ہے۔",
 blockedEmpty:"کوئی میزبان بلاک نہیں ہے۔", unblock:"بلاک ہٹاؤ",
 blockBtn:"میزبان بلاک کرو", blockDeviceDone:"میزبان اس آلے پر بلاک ہو گیا — اس کی میزیں اب نہیں دکھیں گی۔",
 blockServerDone:"میزبان بلاک ہو گیا — اس کی میزیں اب نہیں دکھیں گی۔",
 guidelinesTitle:"کمیونٹی اصول",
 guidelinesBody:["عوامی جگہ، گروپ میز، بل ہر کوئی اپنا۔","صرف 18 سال سے بڑے۔ یہ ڈیٹنگ ایپ نہیں ہے — دوستی، پڑھائی، کاروبار، کھیل۔","کسی کو تنگ کرنا، نمبر/پتہ مانگنا، یا جھوٹی جگہ لکھنا منع ہے — میز ہٹ سکتی ہے، اکاؤنٹ بند ہو سکتا ہے۔","میزبان کا فیصلہ سیٹ کے لیے آخری ہے، لیکن بدتمیزی پر رپورٹ کرو۔","ہوٹل شراکت دار نہیں ہیں جب تک اجازت نہ ملے — وہاں اپنا بل خود دو۔"],
 feedbackTitle:"رائے دو",
 "cat_chai-coffee":"چائے / کافی", "cat_study":"پڑھائی", "cat_business":"کاروبار",
 "cat_professional":"پیشہ ورانہ", "cat_board-games":"بورڈ گیمز", "cat_cricket":"کرکٹ",
 "cat_book":"کتاب / پڑھنا", "cat_friendship":"دوستی", "cat_other":"اور کچھ",
 "catAll":"سب قسمیں",
 "rep_harassment":"تنگ کرنا", "rep_spam":"اسپام", "rep_fake-listing":"جھوٹی میز",
 "rep_misleading-venue":"جگہ غلط بتائی", "rep_inappropriate":"نامناسب بات",
 "rep_safety":"حفاظت کا خطرہ", "rep_other":"اور وجہ",
 st_pending:"درخواست زیر التوا — میزبان کی اجازت باقی", st_joined:"سیٹ مل گئی",
 st_confirmed:"سیٹ کی تصدیق ہو گئی", st_waitlist:"انتظار میں ہو",
 st_offered:"سیٹ کی پیشکش ہوئی ہے — دعویٰ کرو ورنہ کسی اور کو مل جائے گی",
 st_rejected:"میزبان نے درخواست قبول نہیں کی", st_cancelled:"منسوخ ہو گئی",
 st_expired:"وقت گزر گیا", st_open:"بکنگ کھلی ہے",
 st_full:"سیٹ بھر گئی", st_ended:"میز ختم", st_hidden:"میز چھپا دی گئی",
 guestHost:"مہمان میزبان", accountHost:"اکاؤنٹ میزبان — ای میل تصدیق زیر التوا",
 approvalBadge:"میزبان کی اجازت پہلے", instantBadge:"فوراً تصدیق",
 capacityWord:"کل سیٹ", seatsLeftWord:"سیٹ خالی",
 joinApprovalNote:"اس میز پر پہلے درخواست جائے گی۔ میزبان منظور کرے تو سیٹ پکی ہوگی — تب تک زیر التوا سمجھو۔",
 joinPendingTitle:"درخواست بھیج دی",
 joinPendingNote:"درخواست بھیج دی، میزبان منظور کرے تو سیٹ پکی۔ اپنا کوڈ یہ ہے — اسی سے حالت دیکھتے رہو۔",
 claimSeat:"سیٹ کا دعویٰ کرو", claimDone:"سیٹ تمہاری پکی ہو گئی۔",
 offerExpired:"پیشکش کا وقت گزر گیا — سیٹ کسی اور کو چلی گئی ہوگی۔ کوڈ سے حالت دیکھو۔",
 pendingRequests:"زیر التوا درخواستیں", approveBtn:"منظور کرو", rejectBtn:"رد کرو",
 allJoiners:"سارے جوائن کرنے والے", revokeInvite:"دعوت کوڈ بدلو (پرانا کوڈ بند)",
 revokeDone:"نیا میز کوڈ بن گیا۔ پرانا دعوت کوڈ اب کام نہیں کرے گا۔",
 revokeConfirm:"دعوت کوڈ بدل دوں؟ پرانا میز کوڈ/لنک بند ہو جائے گا، دوستوں کو نیا بھیجنا ہوگا۔",
 loginBtn:"لاگ ان", registerBtn:"اکاؤنٹ بناؤ", profileTitle:"میرا اکاؤنٹ",
 accountOptionalNote:"اکاؤنٹ اختیاری ہے، بغیر اکاؤنٹ کوڈ سے سب چلتا ہے۔ ای میل تصدیق ابھی زیر التوا ہے — ای میل سروس لگنے پر ہوگا، اس لیے تصدیق شدہ نشان نہیں ہے۔",
 emailLabel:"ای میل", passwordLabel:"پاس ورڈ", displayNameLabel:"نام (جو دکھے گا)",
 cityLabel:"شہر", dobLabel:"پیدائش کی تاریخ",
 dobNote:"عمر تمہاری بتائی ہوئی ہے، شناختی تصدیق ابھی نہیں ہے۔ 18 سال سے بڑا ہونا لازمی ہے۔",
 introLabel:"اپنے بارے میں (چاہو تو)", notifPrefLabel:"اطلاعات ان باکس میں آئیں",
 notifEmailNote:"ای میل اطلاع ابھی نہیں ہے، صرف یہاں ان باکس میں آئے گی (گھنٹی والا بٹن)۔",
 notifTitle:"اطلاعات", notifEmpty:"ابھی کوئی اطلاع نہیں ہے۔",
 notifPrefGuest:"اس آلے پر اطلاع کا نشان دکھاؤ",
 markRead:"پڑھا ہوا نشان لگاؤ", openTable:"میز کھولو",
 logoutBtn:"لاگ آؤٹ", deleteAccount:"اکاؤنٹ حذف کرو",
 deleteNote:"اکاؤنٹ حذف کرنے کے لیے پاس ورڈ لکھو۔ یہ واپس نہیں ہوگا۔",
 deleteConfirm:"پکا؟ اکاؤنٹ حذف ہو جائے گا، واپس نہیں آئے گا۔",
 saveBtn:"محفوظ کرو", savedDone:"محفوظ ہو گیا۔",
 emailPendingBadge:"ای میل تصدیق زیر التوا", myTablesTitle:"میری میزیں (اکاؤنٹ)",
 bookingHistory:"بکنگ کی تاریخ", noBookings:"ابھی کوئی بکنگ نہیں ہے۔",
 errBadTime:"ختم وقت شروع وقت سے بعد رکھو۔",
 errGuidelines:"کمیونٹی اصول والا خانہ ٹک کرو۔",
 errProhibited:"عنوان/تفصیل میں منع کی گئی بات ہے۔ بدل کر دوبارہ لکھو۔",
 errSuspended:"یہ اکاؤنٹ بند ہے۔ مدد والے حصے سے رپورٹ کرو۔",
 errEmailTaken:"اس ای میل پر اکاؤنٹ پہلے سے ہے۔ لاگ ان کرو۔",
 errUnder18:"اکاؤنٹ کے لیے 18 سال سے بڑا ہونا لازمی ہے۔",
 errWeakPassword:"پاس ورڈ کمزور ہے — لمبا پاس ورڈ رکھو (کم از کم 8 حرف)۔",
 errBadCredentials:"ای میل یا پاس ورڈ غلط ہے۔",
 errTitleLong:"عنوان بہت لمبا ہے۔",
 createdTitle:"میز بن گئی!", tableDetails:"میز کی تفصیل",
 footerLine:"جوہرآباد · خوشاب · اپنی میز تلاش کرو۔ اپنے لوگوں سے ملو۔",
 footerNote:"مفت ہے۔ ہوٹل شراکت دار نہیں ہیں (اجازت زیر التوا)، صرف ملنے کی جگہیں ہیں۔ بل ہر کوئی اپنا۔ لاگ ان لازمی نہیں۔",
 safe1:"یہ ڈیٹنگ ایپ نہیں ہے۔ مقصد دوست، پڑھائی اور کاروبار ہے۔",
 safe2:"صرف 18 سال سے بڑے لوگ۔",
 safe3:"صرف عوامی جگہ — ہوٹل، ڈھابہ، بازار۔ گھر کا پتہ کبھی نہیں۔",
 safe4:"میز گروپ کی ہوتی ہے، اکیلا سین نہیں۔",
 safe5:"بل ہر کوئی اپنا دے گا۔",
 safe6:"لڑکیوں کے لیے صرف لڑکیوں والی میز کا اختیار ہے۔ فیملی ہال / عوامی جگہ چنو۔",
 safe7:"اپنا کوڈ کسی اجنبی کو مت دو۔ نمبر کسی کو نہیں دکھتا، مانگا ہی نہیں جاتا۔",
 safe8:"غلط میز پر رپورٹ دباؤ — رپورٹ کوڈ ملے گا، اس سے حالت دیکھ سکتے ہو۔",
 womenBadge:"صرف لڑکیاں", privateBadge:"صرف کوڈ والوں کو",
 drink_chai:"چائے", drink_coffee:"کافی", drink_both:"چائے / کافی",
 calendar:"کیلنڈر میں لگاؤ", howTitle:"کیسے کام کرتا ہے؟ صرف تین قدم",
 step2:" جوائن دباؤ، صرف نام لکھو — نمبر نہیں، لاگ ان لازمی نہیں۔ اپنا الگ سیٹ کوڈ ملے گا۔ کچھ میزوں پر میزبان کی اجازت پہلے چاہیے ہوگی۔",
 mineHint:"جو میز بنائی یا جوائن کی، اس کا وقت، حالت اور کوڈ یہاں ہے۔ کوڈ اسی فون میں یاد رہتے ہیں — اسکرین شاٹ بھی لے لو۔",
});
/* FAQ barhao: account / pending / waitlist sawal */
I18N.roman.faq.push(
 ["Account lazmi hai?","Nahi. Login lazmi nahi — code se table banao, join karo, sab chalta hai. Account sirf chaho to hai, history aur notifications ke liye. Email verification abhi pending hai, is liye verified badge nahi hai."],
 ["Pending request kya hai?","Kuch tables par host pehle ijazat deta hai. Join karne par request pending jati hai, host approve kare to seat pakki. Apne seat code se status check karte raho."],
 ["Waitlist aur seat offer?","Seat bhar jaye to waitlist mein naam aata hai. Seat khali ho to offer milti hai — “Meri tables” ya apne code se claim karo, warna seat kisi aur ko chali jayegi."],
 ["Hotel partner hai?","Nahi, jab tak ijazat na mile hotel partner nahi likha jata. Directory mein saaf likha hai: Partner nahi — ijazat pending."]);
I18N.en.faq.push(
 ["Is an account required?","No. No login is required — create and join tables with a code. An account is optional, for history and notifications. Email verification is still pending, so there is no verified badge."],
 ["What is a pending request?","On some tables the host approves first. Your request stays pending until the host approves; only then is the seat fixed. Check status with your seat code."],
 ["Waitlist and seat offers?","When a table is full you join the waitlist. If a seat opens you get an offer — claim it from “My tables” or with your code, or it goes to someone else."],
 ["Are hotels partners?","No. Until permission is given, a hotel is never labelled a partner. The directory clearly says: Not a partner — permission pending."]);
I18N.ur.faq.push(
 ["اکاؤنٹ لازمی ہے؟","نہیں۔ لاگ ان لازمی نہیں — کوڈ سے میز بناؤ، جوائن کرو، سب چلتا ہے۔ اکاؤنٹ صرف چاہو تو ہے۔ ای میل تصدیق ابھی زیر التوا ہے، اس لیے تصدیق شدہ نشان نہیں ہے۔"],
 ["زیر التوا درخواست کیا ہے؟","کچھ میزوں پر میزبان پہلے اجازت دیتا ہے۔ درخواست زیر التوا جاتی ہے، میزبان منظور کرے تو سیٹ پکی۔ اپنے سیٹ کوڈ سے حالت دیکھتے رہو۔"],
 ["انتظار اور سیٹ کی پیشکش؟","سیٹ بھر جائے تو انتظار میں نام آتا ہے۔ سیٹ خالی ہو تو پیشکش ملتی ہے — ”میری میزیں“ یا اپنے کوڈ سے دعویٰ کرو، ورنہ سیٹ کسی اور کو چلی جائے گی۔"],
 ["ہوٹل شراکت دار ہے؟","نہیں، جب تک اجازت نہ ملے ہوٹل شراکت دار نہیں لکھا جاتا۔ فہرست میں صاف لکھا ہے: شراکت دار نہیں — اجازت زیر التوا۔"]);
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


let lang = localStorage.getItem("ct_lang") || "roman";
if (!I18N[lang]) lang = "roman";
let tables = [], tablesLoaded = false, tablesError = false, lastFetch = 0;
let cityFilter = "all", womenFilter = false, hotelCity = "all", placeTab = "hotel";
let heroCity = "all", partnerVenues = [], notifications = [], unreadCount = 0;
let accountUser = null; try { accountUser = JSON.parse(localStorage.getItem("ct_user") || "null"); } catch {}
let serverBlocked = [], adminData = null, adminTab = "tables", currentTab = "home";
const authToken = () => localStorage.getItem("ct_token") || "";
/* Token localStorage mein hai (optional account). XSS risk kam karne ke liye
   har user/server string esc() se guzarti hai; token kabhi DOM mein nahi likha jata. */
let myPos = null, map = null, mapMarkers = [], adminKeyMem = "", rating = 0;
let createClientId = null;
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const t = k => (I18N[lang] && I18N[lang][k]) || I18N.roman[k] || k;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));

function toast(msg) {
  const el = $("#toast"); el.textContent = msg; el.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => el.hidden = true, 3400);
}
async function api(path, opts = {}) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 15000);
  try {
    const res = await fetch(API + path, {
      method: opts.method || "GET",
      headers: {"Content-Type": "application/json",
        ...(authToken() && !opts.noAuth ? {Authorization: "Bearer " + authToken()} : {}),
        ...(opts.headers || {})},
      body: opts.body ? JSON.stringify(opts.body) : undefined,
      signal: ctrl.signal,
    });
    const data = await res.json().catch(() => ({}));
    return {status: res.status, data};
  } finally { clearTimeout(timer); }
}
function event(type) {
  try { fetch(API + "/api/event", {method: "POST", headers: {"Content-Type": "application/json"},
    body: JSON.stringify({type}), keepalive: true}).catch(() => {}); } catch {}
}
function errMsg(status, code) {
  if (!navigator.onLine) return t("errOffline");
  if (status === 429) return t("errRate");
  if (code === "name_already_joined" || code === "host_already") return t("errDup");
  if (code === "time_past" || code === "time_too_far") return t("errPast");
  if (code === "bad_time_range") return t("errBadTime");
  if (code === "prohibited_content") return t("errProhibited");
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
function localBlocked() { try { return JSON.parse(localStorage.getItem("ct_blocked_hosts") || "[]"); } catch { return []; } }
function blockedSet() {
  return new Set([...localBlocked(), ...serverBlocked].map(n => String(n).trim().toLowerCase()));
}
function isBlocked(x) { return blockedSet().has(String(x.hostName || "").trim().toLowerCase()); }
function directionsUrl(table) {
  const hotel = HOTELS.find(h => h.name === venueOf(table) && h.city === table.city);
  const q = hotel ? `${hotel.name} ${CITY_NAME[table.city]}` : `${venueOf(table)} ${table.landmark || ""} ${CITY_NAME[table.city]}`;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function inviteText(table) {
  return `${t("shareText")}\n${titleOf(table)}\n${fmtRange(table)} — ${venueOf(table)}, ${CITY_NAME[table.city]}\n${t("codeWord")}: ${table.code}\n${SITE}?code=${table.code}\n${t("shareJoin")}`;
}
function mine() { try { return JSON.parse(localStorage.getItem("ct_mine") || "[]"); } catch { return []; } }
function saveMine(list) { localStorage.setItem("ct_mine", JSON.stringify(list.slice(0, 30))); }
function addMine(entry) {
  const list = mine().filter(x => !(x.kind === entry.kind && x.code === entry.code));
  list.unshift(entry); saveMine(list);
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
    localStorage.setItem("ct_cache", JSON.stringify({at: lastFetch, tables}));
  } catch {
    tablesError = true;
    if (!tablesLoaded) {
      try {
        const c = JSON.parse(localStorage.getItem("ct_cache") || "null");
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
        CITY_NAME[x.city], catLabel(categoryOf(x))].join(" ").toLowerCase();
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
    <div class="tcTop">
      <div>
        <h3 class="tcTitle">${esc(titleOf(x))}</h3>
        <div class="tcWhen">${esc(fmtRange(x))}</div>
        <p class="tcPlace">${esc(venueOf(x))}${x.landmark ? " — " + esc(x.landmark) : ""}</p>
        <p class="tcMeta">${esc(CITY_NAME[x.city] || x.city)}${x.area ? " · " + esc(x.area) : ""} · ${esc(t("host"))}: ${esc(x.hostName)} · ${esc(hostStatusLabel(x))}</p>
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
      <button type="button" class="btn btnSoft" data-block="${esc(x.code)}" data-block-host="${esc(x.hostName)}">${esc(t("blockBtn"))}</button>`}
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
  const showSample = tablesLoaded && tables.length === 0;
  $("#sampleWrap").hidden = !showSample;
  if (showSample) {
    $("#sampleList").innerHTML = sampleTables().map(x => tableCard(x, true)).join("");
    bindCardButtons($("#sampleList"));
  }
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
    blockHost(b.dataset.block, b.dataset.blockHost)));
}
async function blockHost(tableCode, hostName) {
  if (authToken()) {
    try {
      const {data} = await api("/api/block", {method: "POST", body: {tableCode}});
      if (!data.ok) { toast(t("errGeneric")); return; }
      if (hostName && !serverBlocked.includes(hostName)) serverBlocked.push(hostName);
      toast(t("blockServerDone"));
    } catch { toast(errMsg(0)); return; }
  } else {
    const list = localBlocked();
    if (hostName && !list.includes(hostName)) { list.push(hostName); localStorage.setItem("ct_blocked_hosts", JSON.stringify(list)); }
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
  const hours = h.name.startsWith("KBR") ? t("hoursLate") : t("hoursUnknown");
  return `<article class="hotelCard">
    <div class="venueArt">${VENUE_SVG}<div>
      <h3>${esc(h.name)}</h3>
      <span class="badge ${partner ? "badgePartner" : "badgeNotPartner"}">${esc(partner ? t("partnerBadge") : t("notPartnerBadge"))}</span>
    </div></div>
    <p class="tcMeta">${esc(h.area)} · ${esc(CITY_NAME[h.city])}</p>
    <p class="tcMeta">${esc(h.note[lang] || h.note.roman)}</p>
    ${small ? "" : `<p class="tcMeta"><strong>${esc(t("hoursLabel"))}:</strong> ${esc(hours)}</p>
    <p class="tcMeta"><strong>${esc(t("facilitiesLabel"))}:</strong> ${esc(t("facilitiesUnknown"))}</p>`}
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-hotel="${esc(h.name)}">${esc(t("hereTable"))}</button>
      <a class="btn btnSoft" target="_blank" rel="noopener"
         href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + " " + CITY_NAME[h.city])}">${esc(t("directions"))}</a>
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
  const radio = document.querySelector(`input[name="city"][value="${h.city}"]`);
  if (radio) radio.checked = true;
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
  wrap.innerHTML = CATEGORIES.map(c =>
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
  const first = d.querySelector("input,button:not(#sheetClose),a.btn") || $("#sheetClose");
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
    <p class="hint" style="margin:0">${esc(t("kabKahan"))}</p>
    <h3 class="tcTitle">${esc(titleOf(x))}</h3>
    <div class="when">${esc(fmtRange(x))}</div>
    <div class="where">${esc(venueOf(x))}${x.landmark ? " — " + esc(x.landmark) : ""}, ${esc(CITY_NAME[x.city] || x.city)}${x.area ? " · " + esc(x.area) : ""}</div>
    <p class="tcMeta">${esc(t("host"))}: ${esc(x.hostName)} · ${esc(hostStatusLabel(x))} · ${esc(catLabel(categoryOf(x)))} · ${esc(drinkLabel(x.drink || "chai"))} · ${capacityOf(x)} ${esc(t("capacityWord"))} · ${seatsLeftOf(x)} ${esc(t("seatsLeftWord"))} · <span class="badge badgeCode">${esc(x.code)}</span></p>
    ${x.description ? `<p class="tcDesc">${esc(x.description)}</p>` : ""}
    ${x.accessibility ? `<p class="tcMeta">${esc(t("accessLabel"))}: ${esc(x.accessibility)}</p>` : ""}
    ${x.venueInstructions ? `<p class="tcMeta">${esc(x.venueInstructions)}</p>` : ""}
    <p>${statusBadge(bookingStatusOf(x))}
       <span class="badge ${x.approvalMode === "approval" ? "badgePending" : "badgeOpen"}">${esc(x.approvalMode === "approval" ? t("approvalBadge") : t("instantBadge"))}</span>
       ${x.womenOnly ? `<span class="badge badgeWomen">${esc(t("womenBadge"))}</span>` : ""}</p>
    <div class="tcBtns">
      <a class="btn btnSoft" target="_blank" rel="noopener" href="${directionsUrl(x)}">${esc(t("directions"))}</a>
      <button type="button" class="btn btnSoft" data-cal="${esc(x.code)}">${esc(t("calendar"))}</button>
    </div></div>`;
}

function bindCal(root, x) {
  const b = root.querySelector("[data-cal]");
  if (b) b.addEventListener("click", () => downloadIcs(x));
}
function downloadIcs(x) {
  const dt = ts => new Date(ts).toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";
  const ics = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//ChaiTable//EN", "BEGIN:VEVENT",
    "UID:" + x.code + "@chaitable", "DTSTAMP:" + dt(Date.now()),
    "DTSTART:" + dt(x.startsAt), "DTEND:" + dt(x.endsAt || x.startsAt + 3600000),
    "SUMMARY:ChaiTable " + x.code + " — " + titleOf(x),
    "LOCATION:" + venueOf(x) + ", " + (CITY_NAME[x.city] || x.city),
    "DESCRIPTION:" + SITE + "?code=" + x.code,
    "BEGIN:VALARM", "TRIGGER:-PT60M", "ACTION:DISPLAY", "DESCRIPTION:ChaiTable", "END:VALARM",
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
      <p class="formError" id="joinError" role="alert" aria-live="assertive" hidden></p>
      <button class="btn btnGreen big full" type="submit" id="joinBtn">${esc(t("joinBtn"))}</button>
    </form>
    <div class="tcBtns">
      <button type="button" class="btn btnSoft" id="joinReport">${esc(t("report"))}</button>
      <button type="button" class="btn btnSoft" id="joinBlock">${esc(t("blockBtn"))}</button>
    </div>`);
  bindCal($("#sheetBody"), x);
  $("#joinReport").addEventListener("click", () => openReport({targetType: "table", tableCode: x.code}));
  $("#joinBlock").addEventListener("click", async () => { await blockHost(x.code, x.hostName); closeSheet(); });
  $("#joinForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#joinName").value.trim();
    const err = $("#joinError"), btn = $("#joinBtn");
    if (name.length < 2) { err.textContent = t("errName"); err.hidden = false; return; }
    btn.disabled = true; btn.textContent = t("joining");
    try {
      const {status, data} = await api("/api/tables/" + x.code + "/join", {method: "POST", body: {name}});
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
      <button type="button" class="btn btnAmber" id="posterBtn">${esc(t("poster"))}</button>
    </div>
    <p class="hint" dir="ltr" style="overflow-wrap:anywhere">${esc(SITE + "?code=" + x.code)}</p>`);
  bindCal($("#sheetBody"), x);
  $("#copyInvite").addEventListener("click", async () => {
    try { await navigator.clipboard.writeText(text); toast(t("copied")); }
    catch { toast(SITE + "?code=" + x.code); }
  });
  $("#posterBtn").addEventListener("click", () => openPoster(x));
}
function openPoster(x) {
  openSheet(t("poster"), `
    <div class="poster">
      <p class="pTitle">ChaiTable</p>
      <p>${esc(fmtWhen(x.startsAt))}<br>${esc(x.place)}, ${esc(CITY_NAME[x.city])}</p>
      <div id="qrBox" aria-label="QR"></div>
      <div class="pCode" dir="ltr">${esc(x.code)}</div>
      <p>${esc(t("posterScan"))}<br><span dir="ltr">${esc(SITE.replace("https://", ""))}</span></p>
      <p>${esc(t("trust1"))} · ${esc(t("trust3"))}</p>
    </div>
    <p class="hint">${esc(t("seatSave"))}</p>`);
  try {
    if (window.QRCode) new QRCode($("#qrBox"), {text: SITE + "?code=" + x.code, width: 180, height: 180});
    else $("#qrBox").textContent = x.code;
  } catch { $("#qrBox").textContent = x.code; }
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
          : `<p class="note">${esc(t("reportDone"))}</p>`;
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
    const bl = $("#lkBlock"); if (bl) bl.addEventListener("click", async () => { await blockHost(x.code, x.hostName); closeSheet(); });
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
function currentCity() { return document.querySelector('input[name="city"]:checked').value; }
function fillPlaceSelects() {
  const city = currentCity();
  $("#hotelSelect").innerHTML = HOTELS.filter(h => h.city === city)
    .map(h => `<option value="${esc(h.name)}">${esc(h.name)} — ${esc(h.area)}</option>`).join("");
  $("#areaSelect").innerHTML = AREAS[city].map(a => `<option>${esc(a)}</option>`).join("");
}
function setPlaceTab(tab) {
  placeTab = tab;
  $$("[data-place-tab]").forEach(b => b.setAttribute("aria-pressed", b.dataset.placeTab === tab));
  $("#placeHotelWrap").hidden = tab !== "hotel";
  $("#placeAreaWrap").hidden = tab !== "area";
  $("#placeCustomWrap").hidden = tab !== "custom";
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
  if (!$("#guidelinesCheck").checked) return show(t("errGuidelines"));
  if (!$("#ageCheck").checked) return show(t("errAge"));
  const startsAt = new Date($("#dateInput").value + "T" + $("#timeInput").value).getTime();
  const endsAt = new Date($("#dateInput").value + "T" + $("#endTimeInput").value).getTime();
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
      womenOnly: $("#womenOnlyInput").checked, clientId: createClientId,
    }});
    if (!data.ok) { show(errMsg(status, data.error)); return; }
    const x = data.table;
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
        el.innerHTML = statusBadge(bookingStatusOf(data.table) === "ended" ? "ended" : st) +
          ` <span>${esc(t("st_" + st) !== "st_" + st ? t("st_" + st) : st)}</span>`;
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
    localStorage.setItem("ct_blocked_hosts", JSON.stringify(localBlocked().filter(x => x !== name)));
    if (authToken() && serverBlocked.includes(name)) {
      try { await api("/api/unblock", {method: "POST", body: {hostName: name}}); } catch {}
      serverBlocked = serverBlocked.filter(x => x !== name);
    }
    renderBlocked(); renderTables(); renderFeatured();
  }));
}

/* ---------- map ---------- */
function initMap() {
  if (map || !window.L) { renderNear(); return; }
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
  HOTELS.forEach(h => {
    const m = L.marker([h.lat, h.lng], {icon: hotelIcon}).addTo(map)
      .bindPopup(`<strong>${esc(h.name)}</strong><br>${esc(h.area)}<br>
        <button type="button" onclick="window.__hotelTable('${esc(h.name)}')">${esc(t("hereTable"))}</button>`);
    mapMarkers.push(m);
  });
  tables.forEach(x => {
    const hotel = HOTELS.find(h => h.name === venueOf(x) && h.city === x.city);
    const c = hotel ? [hotel.lat, hotel.lng] : CITY_CENTER[x.city];
    const jitter = hotel ? [0, 0] : [(x.code.charCodeAt(4) % 10 - 5) * 0.0012, (x.code.charCodeAt(5) % 10 - 5) * 0.0012];
    const m = L.marker([c[0] + jitter[0], c[1] + jitter[1]], {icon: tableIcon}).addTo(map)
      .bindPopup(`<strong>${esc(titleOf(x))}</strong><br>${esc(fmtRange(x))}<br>${esc(venueOf(x))}<br>${esc(x.code)} ·
        ${seatsLeftOf(x)} ${esc(t("seatsLeft"))}<br>
        <button type="button" onclick="window.__joinCode('${esc(x.code)}')">${esc(t("join"))}</button>`);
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
  const cat = $("#categorySelect");
  if (cat) {
    const cur = cat.value || "chai-coffee";
    cat.innerHTML = CATEGORIES.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join("");
    cat.value = CATEGORIES.includes(cur) ? cur : "chai-coffee";
  }
  const f = $("#fCategory");
  if (f) {
    const cur = f.value || "all";
    f.innerHTML = `<option value="all">${esc(t("catAll"))}</option>` +
      CATEGORIES.map(c => `<option value="${esc(c)}">${esc(catLabel(c))}</option>`).join("");
    f.value = cur === "all" || CATEGORIES.includes(cur) ? cur : "all";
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
  fillCategorySelects(); updateAccountBtn();
  renderQuickTimes(); renderCategories(); renderFeatured(); renderTables();
  renderHotels(); renderNearby(); renderNear(); renderBlocked();
  if (!$("#tab-mine").hidden) renderMine();
  if (!$("#tab-profile").hidden) renderProfile();
  if (map) renderMapPins();
}


/* ---------- account (optional) + notifications ---------- */
function setAccount(token, user) {
  if (token) localStorage.setItem("ct_token", token);
  accountUser = user || null;
  if (user) localStorage.setItem("ct_user", JSON.stringify(user));
  else localStorage.removeItem("ct_user");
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
          <select id="authCity"><option value="jauharabad">Jauharabad</option><option value="khushab">Khushab</option></select></div>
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
      if (body.password.length < 8) { err.textContent = t("errWeakPassword"); err.hidden = false; return; }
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
    if (status === 401) { setAccount("", null); localStorage.removeItem("ct_token"); renderProfile(); return; }
    if (data.ok) { me = data; if (data.user) setAccount(null, data.user); }
  } catch {}
  const u = (me && me.user) || accountUser;
  const myTables = (me && me.myTables) || [];
  const bookings = (me && me.myBookings) || [];
  const tableLine = x => `<div class="adminTable"><strong>${esc(titleOf(x))}</strong>
    <p class="tcMeta">${esc(fmtRange(x))} · ${esc(venueOf(x))}, ${esc(CITY_NAME[x.city] || x.city)} ·
    <span class="badge badgeCode">${esc(x.code)}</span> ${statusBadge(bookingStatusOf(x))}</p>
    <div class="tcBtns"><button type="button" class="btn btnSoft" data-profile-table="${esc(x.code)}">${esc(t("openTable"))}</button></div></div>`;
  wrap.innerHTML = `
    <section class="card">
      <h3>${esc(u.displayName || "")}</h3>
      <p class="tcMeta">${esc(u.email || "")} · ${esc(CITY_NAME[u.city] || u.city || "")}</p>
      <p><span class="badge badgePending">${esc(u.emailVerified ? "Email verified" : t("emailPendingBadge"))}</span></p>
      <p class="hint">${esc(t("accountOptionalNote"))}</p>
      <form id="profileForm">
        <div class="grid2">
          <div><label for="pfName">${esc(t("displayNameLabel"))}</label>
            <input id="pfName" maxlength="40" value="${esc(u.displayName || "")}"></div>
          <div><label for="pfCity">${esc(t("cityLabel"))}</label>
            <select id="pfCity">
              <option value="jauharabad" ${u.city === "jauharabad" ? "selected" : ""}>Jauharabad</option>
              <option value="khushab" ${u.city === "khushab" ? "selected" : ""}>Khushab</option>
            </select></div>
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
    localStorage.removeItem("ct_token"); setAccount("", null);
    serverBlocked = []; switchTab("home"); refreshNotifications(); renderTables(); renderFeatured();
  });
  $("#deleteForm").addEventListener("submit", async e => {
    e.preventDefault();
    if (!confirm(t("deleteConfirm"))) return;
    try {
      const {status, data} = await api("/api/auth/delete",
        {method: "POST", body: {password: $("#delPassword").value}});
      if (data.ok) {
        localStorage.removeItem("ct_token"); setAccount("", null);
        toast(t("deleteAccount") + " ✓"); switchTab("home"); refreshNotifications();
      } else { const er = $("#delError"); er.textContent = errMsg(status, data.error); er.hidden = false; }
    } catch { toast(errMsg(0)); }
  });
}
function notifPrefOn() { return localStorage.getItem("ct_notif_pref") !== "off"; }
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
function renderStars() {
  $("#starRow").innerHTML = [1, 2, 3, 4, 5].map(n =>
    `<button type="button" class="starBtn" role="radio" aria-checked="${rating >= n}"
       aria-label="${n}" data-star="${n}">${rating >= n ? "★" : "☆"}</button>`).join("");
  $$("#starRow [data-star]").forEach(b => b.addEventListener("click", () => {
    rating = Number(b.dataset.star); renderStars();
  }));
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
  renderAdmin();
}
function renderAdmin() {
  const body = $("#adminBody"); const data = adminData; if (!data) return;
  const c = data.counts || {};
  const byStatus = c.bookingsByStatus || {};
  const box = (n, label) => `<div class="countBox"><b>${esc(n ?? 0)}</b>${esc(label)}</div>`;
  const tabs = [["tables","Tables"],["users","Users"],["bookings","Bookings"],
    ["venues","Venue requests"],["reports","Reports"],["feedback","Feedback"],["audit","Audit log"]];
  let section = "";
  if (adminTab === "tables") {
    section = (data.tables || []).map(x => `<div class="adminTable">
      <strong>${esc(titleOf(x))}</strong><br>
      <span class="badge badgeCode">${esc(x.code)}</span> ${esc(fmtRange(x))} — ${esc(venueOf(x))}, ${esc(CITY_NAME[x.city] || x.city)}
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
      <strong>${esc(u.displayName || "")}</strong> · ${esc(u.email || "")} · ${esc(CITY_NAME[u.city] || u.city || "")}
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
      <strong>${esc(v.venueName || "")}</strong> · ${esc(CITY_NAME[v.city] || v.city || "")} · ${esc(v.status || "pending")}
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
    lang = b.dataset.lang; localStorage.setItem("ct_lang", lang); applyLang();
  }));
  $$("[data-hero-city]").forEach(b => b.addEventListener("click", () => {
    heroCity = b.dataset.heroCity;
    $$("[data-hero-city]").forEach(x => x.setAttribute("aria-pressed", x === b));
    const f = $("#fCity"); if (f) f.value = heroCity;
    if (heroCity !== "all") {
      const radio = document.querySelector(`input[name="city"][value="${heroCity}"]`);
      if (radio) { radio.checked = true; fillPlaceSelects(); }
    }
    renderFeatured(); renderNearby(); renderTables();
  }));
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
  $$('input[name="city"]').forEach(r => r.addEventListener("change", fillPlaceSelects));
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
          : esc(t("reportDone"));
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
    localStorage.setItem("ct_notif_pref", guestPref.checked ? "on" : "off");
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
  const codeParam = new URLSearchParams(location.search).get("code");
  if (codeParam) { $("#lookupCode").value = codeParam.toUpperCase(); doLookup(codeParam.toUpperCase()).catch(() => {}); }
}
document.addEventListener("DOMContentLoaded", init);
