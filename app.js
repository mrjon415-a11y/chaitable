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

let lang = localStorage.getItem("ct_lang") || "roman";
if (!I18N[lang]) lang = "roman";
let tables = [], tablesLoaded = false, tablesError = false, lastFetch = 0;
let cityFilter = "all", womenFilter = false, hotelCity = "jauharabad", placeTab = "hotel";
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
      headers: {"Content-Type": "application/json", ...(opts.headers || {})},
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
function directionsUrl(table) {
  const hotel = HOTELS.find(h => h.name === table.place && h.city === table.city);
  const q = hotel ? `${hotel.name} ${CITY_NAME[table.city]}` : `${table.place} ${table.landmark || ""} ${CITY_NAME[table.city]}`;
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(q);
}
function inviteText(table) {
  return `${t("shareText")}\n${fmtWhen(table.startsAt)} — ${table.place}, ${CITY_NAME[table.city]}\n${t("codeWord")}: ${table.code}\n${SITE}?code=${table.code}\n${t("shareJoin")}`;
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
    $("#tablesList").innerHTML = `<div class="skeleton" aria-label="${esc(t("loading"))}"></div>`.repeat(3);
  }
  try {
    const {status, data} = await api("/api/tables");
    if (status !== 200 || !data.ok) throw new Error("bad");
    tables = data.tables; tablesLoaded = true; tablesError = false; lastFetch = Date.now();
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
  renderTables(); renderMapPins();
  $("#liveNote").textContent = tablesLoaded ? "● " + t("updated") + " " +
    new Date(lastFetch || Date.now()).toLocaleTimeString([], {hour: "numeric", minute: "2-digit"}) : "";
}
function filteredTables() {
  return tables.filter(x =>
    (cityFilter === "all" || x.city === cityFilter) && (!womenFilter || x.womenOnly));
}
function tableCard(x, sample) {
  const seated = x.joiners ? x.joiners.length : 0;
  const dots = "●".repeat(seated) + "○".repeat(Math.max(0, x.seats - seated));
  const joiners = x.joiners && x.joiners.length
    ? `<p class="tcMeta"><strong>${esc(t("joinedPeople"))}:</strong> ${x.joiners.map(j =>
        esc(j.name) + (j.status === "confirmed" ? " ✓" : "")).join("، ")}</p>`
    : `<p class="tcMeta">${esc(t("nobodyYet"))}</p>`;
  return `<article class="tableCard${sample ? " sample" : ""}">
    <div class="tcTop">
      <div>
        <div class="tcWhen">${esc(fmtWhen(x.startsAt))}</div>
        <p class="tcPlace">${x.placeType === "hotel" ? "🏨 " : "📍 "}${esc(x.place)}${x.landmark ? " — " + esc(x.landmark) : ""}</p>
        <p class="tcMeta">${esc(CITY_NAME[x.city])} · ${esc(t("host"))}: ${esc(x.hostName)} · ${esc(drinkLabel(x.drink))} · ${esc(purposeLabel(x.purpose))}</p>
      </div>
      <div>
        ${sample ? `<span class="badge badgeDemo">${esc(t("sampleBadge"))}</span>` : ""}
        ${x.womenOnly ? `<span class="badge badgeWomen">${esc(t("womenBadge"))}</span>` : ""}
        ${x.isPublic === false ? `<span class="badge badgeDemo">${esc(t("privateBadge"))}</span>` : ""}
        <span class="badge ${x.seatsLeft > 0 ? "badgeSeat" : "badgeFull"}">${x.seatsLeft > 0
          ? x.seatsLeft + " " + esc(t("seatsLeft")) : esc(t("seatFull"))}</span>
      </div>
    </div>
    <p class="tcMeta"><span class="seatDots" aria-hidden="true">${dots}</span>
      <span class="badge badgeCode">${esc(x.code)}</span>
      ${x.waitlistCount ? " · " + x.waitlistCount + " " + esc(t("waitlist")) : ""}</p>
    ${joiners}
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-join="${esc(x.code)}" ${sample ? 'data-sample="1"' : ""}>${esc(t("join"))}</button>
      <button type="button" class="btn btnSoft" data-invite="${esc(x.code)}" ${sample ? 'data-sample="1"' : ""}>${esc(t("invite"))}</button>
      <a class="btn btnSoft" href="${directionsUrl(x)}" target="_blank" rel="noopener">${esc(t("directions"))}</a>
      ${sample ? "" : `<button type="button" class="btn btnSoft" data-report="${esc(x.code)}">${esc(t("report"))}</button>`}
    </div>
  </article>`;
}
function sampleTables() {
  const now = Date.now(), h = 3600000;
  const mk = (code, city, place, placeType, hostName, off, joiners, womenOnly) => ({
    code, city, place, placeType, landmark: "", hostName, startsAt: now + off * h,
    drink: "chai", purpose: "dosti", seats: 4, seatsLeft: 4 - joiners.length,
    isPublic: true, womenOnly: !!womenOnly, waitlistCount: 0,
    joiners: joiners.map(n => ({name: n, status: "joined"})),
  });
  return [
    mk("JBD-0001", "jauharabad", "Pak Continental Hotel & Restaurant", "hotel", "Ali", 3, ["Hassan", "Usman"]),
    mk("JBD-0002", "jauharabad", "Chai dhaba, Bus Stand ke samne", "custom", "Bilal", 5, ["Ahmed"]),
    mk("KHB-0003", "khushab", "KBR Khushab", "hotel", "Fatima", 4, ["Ayesha", "Maryam"], true),
    mk("KHB-0004", "khushab", "Main Bazaar Khushab", "area", "Hamza", 26, []),
  ];
}
function renderTables() {
  const wrap = $("#tablesList");
  if (tablesError && !tablesLoaded) {
    wrap.innerHTML = `<div class="errorBox"><h3>${esc(t("errorTitle"))}</h3>
      <p>${esc(t("errorText"))}</p>
      <button type="button" class="btn btnGreen" id="retryBtn">${esc(t("retry"))}</button></div>`;
    $("#retryBtn").addEventListener("click", () => loadTables(true));
    $("#sampleWrap").hidden = true;
    return;
  }
  const list = filteredTables();
  if (!list.length) {
    wrap.innerHTML = `<div class="empty"><p class="big" aria-hidden="true">☕</p>
      <h3>${esc(t("emptyTitle"))}</h3><p>${esc(t("emptyText"))}</p>
      <button type="button" class="btn btnAmber big" id="emptyCreate">${esc(t("emptyBtn"))}</button></div>`;
    $("#emptyCreate").addEventListener("click", () => {
      $("#createCard").scrollIntoView({behavior: "smooth"});
      $("#hostName").focus({preventScroll: true});
    });
  } else {
    wrap.innerHTML = list.map(x => tableCard(x, false)).join("");
  }
  const showSample = tablesLoaded && tables.length === 0;
  $("#sampleWrap").hidden = !showSample;
  if (showSample) $("#sampleList").innerHTML = sampleTables().map(x => tableCard(x, true)).join("");
  bindCardButtons(wrap); bindCardButtons($("#sampleList"));
}
function bindCardButtons(root) {
  if (!root) return;
  root.querySelectorAll("[data-join]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.sample) { toast(t("sampleJoin")); $("#createCard").scrollIntoView({behavior: "smooth"}); return; }
    const x = tables.find(y => y.code === b.dataset.join);
    if (x) openJoin(x);
  }));
  root.querySelectorAll("[data-invite]").forEach(b => b.addEventListener("click", () => {
    if (b.dataset.sample) { toast(t("sampleJoin")); return; }
    const x = tables.find(y => y.code === b.dataset.invite);
    if (x) openInvite(x);
  }));
  root.querySelectorAll("[data-report]").forEach(b => b.addEventListener("click", () => openReport(b.dataset.report)));
}

/* ---------- hotels ---------- */
function renderHotels() {
  const list = HOTELS.filter(h => h.city === hotelCity);
  $("#hotelList").innerHTML = list.map(h => `<article class="hotelCard">
    <h3>🏨 ${esc(h.name)}</h3>
    <p class="tcMeta">${esc(h.area)} · ${esc(CITY_NAME[h.city])}</p>
    <p class="tcMeta">${esc(h.note[lang] || h.note.roman)}</p>
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-hotel="${esc(h.name)}">${esc(t("hereTable"))}</button>
      <a class="btn btnSoft" target="_blank" rel="noopener"
         href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.name + " " + CITY_NAME[h.city])}">${esc(t("directions"))}</a>
    </div></article>`).join("");
  $$("#hotelList [data-hotel]").forEach(b => b.addEventListener("click", () => {
    const h = HOTELS.find(x => x.name === b.dataset.hotel);
    switchTab("tables");
    document.querySelector(`input[name="city"][value="${h.city}"]`).checked = true;
    fillPlaceSelects(); setPlaceTab("hotel");
    $("#hotelSelect").value = h.name;
    $("#createCard").scrollIntoView({behavior: "smooth"});
    toast("🏨 " + h.name);
  }));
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
  setTimeout(() => first.focus(), 30);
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
    <div class="when">${esc(fmtWhen(x.startsAt))}</div>
    <div class="where">${x.placeType === "hotel" ? "🏨 " : "📍 "}${esc(x.place)}${x.landmark ? " — " + esc(x.landmark) : ""}, ${esc(CITY_NAME[x.city])}</div>
    <p class="tcMeta">${esc(t("host"))}: ${esc(x.hostName)} · ${esc(drinkLabel(x.drink))} · ${esc(purposeLabel(x.purpose))} · <span class="badge badgeCode">${esc(x.code)}</span></p>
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
    "DTSTART:" + dt(x.startsAt), "DTEND:" + dt(x.startsAt + 3600000),
    "SUMMARY:ChaiTable " + x.code + " — " + x.place,
    "LOCATION:" + x.place + ", " + CITY_NAME[x.city],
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
  openSheet(t("joinTitle"), `
    ${kabKahan(x)}
    <p class="tcMeta">${x.seatsLeft > 0 ? x.seatsLeft + " " + esc(t("seatsLeft"))
      : esc(t("seatFull"))} · ${esc(t("joinedPeople"))}: ${x.joiners.length
      ? x.joiners.map(j => esc(j.name)).join("، ") : "—"}</p>
    <form id="joinForm">
      <label for="joinName">${esc(t("yourName"))}</label>
      <input id="joinName" maxlength="40" autocomplete="name" required>
      <p class="formError" id="joinError" role="alert" hidden></p>
      <button class="btn btnGreen big full" type="submit" id="joinBtn">${esc(t("joinBtn"))}</button>
    </form>`);
  bindCal($("#sheetBody"), x);
  $("#joinForm").addEventListener("submit", async e => {
    e.preventDefault();
    const name = $("#joinName").value.trim();
    const err = $("#joinError"), btn = $("#joinBtn");
    if (name.length < 2) { err.textContent = t("errName"); err.hidden = false; return; }
    btn.disabled = true; btn.textContent = t("joining");
    try {
      const {status, data} = await api("/api/tables/" + x.code + "/join", {method: "POST", body: {name}});
      if (!data.ok) { err.textContent = errMsg(status, data.error); err.hidden = false; btn.disabled = false; btn.textContent = t("joinBtn"); return; }
      addMine({kind: "seat", code: data.seatCode, tableCode: x.code, name, place: x.place, startsAt: x.startsAt});
      openSheet(t("seatCodeIs"), `
        <p style="text-align:center;margin:0">${esc(t("seatCodeIs"))}</p>
        <div class="bigCode" dir="ltr">${esc(data.seatCode)}</div>
        <p class="note">${data.status === "waitlist"
          ? esc(t("waitlistPos")) + ": " + data.waitlistPosition + ". " + esc(t("waitlistNote"))
          : esc(t("seatSave"))}</p>
        ${kabKahan(data.table)}
        <div class="tcBtns">
          <button type="button" class="btn btnAmber" id="inviteAfter">${esc(t("invite"))}</button>
          <button type="button" class="btn btnSoft" id="mineAfter">${esc(t("tabMine"))}</button>
        </div>`);
      bindCal($("#sheetBody"), data.table);
      $("#inviteAfter").addEventListener("click", () => openInvite(data.table));
      $("#mineAfter").addEventListener("click", () => { closeSheet(); switchTab("mine"); });
      loadTables(false);
    } catch {
      err.textContent = errMsg(0); err.hidden = false;
      btn.disabled = false; btn.textContent = t("joinBtn");
    }
  });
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
      <p class="pTitle">☕ ChaiTable</p>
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
function openReport(code) {
  openSheet(t("reportTitle"), `
    <p class="hint">${esc(t("reportHint"))}</p>
    <form id="reportForm">
      <label for="reportReason">${esc(t("reportTitle"))} — ${esc(code)}</label>
      <textarea id="reportReason" maxlength="200" rows="3"></textarea>
      <button class="btn btnDanger big full" type="submit">${esc(t("reportBtn"))}</button>
    </form>`);
  $("#reportForm").addEventListener("submit", async e => {
    e.preventDefault();
    try {
      const {data} = await api("/api/report", {method: "POST",
        body: {tableCode: code, reason: $("#reportReason").value.trim()}});
      toast(data.ok ? t("reportDone") : t("errGeneric"));
      if (data.ok) { closeSheet(); loadTables(false); }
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
      <p class="tcMeta">${esc(t("joinedPeople"))}: ${x.joiners.length
        ? x.joiners.map(j => esc(j.name) + (j.status === "confirmed" ? " ✓" : "")).join("، ")
        : esc(t("nobodyYet"))}</p>
      ${x.ended ? `<p class="note">${esc(t("statusEnded"))}</p>` : `
      <div class="tcBtns">
        <button type="button" class="btn btnGreen" id="lkJoin">${esc(t("join"))}</button>
        <button type="button" class="btn btnSoft" id="lkInvite">${esc(t("invite"))}</button>
        <button type="button" class="btn btnSoft" id="lkReport">${esc(t("report"))}</button>
      </div>`}`);
    bindCal($("#sheetBody"), x);
    const j = $("#lkJoin"); if (j) j.addEventListener("click", () => openJoin(x));
    const i = $("#lkInvite"); if (i) i.addEventListener("click", () => openInvite(x));
    const r = $("#lkReport"); if (r) r.addEventListener("click", () => openReport(x.code));
  } else if (data.kind === "seat") {
    const st = data.myStatus === "confirmed" ? t("statusConfirmed")
      : data.myStatus === "waitlist" ? t("statusWaitlist") : t("statusJoined");
    openSheet(t("kabKahan"), `
      <p class="note"><strong>${esc(data.myName)}</strong> — ${esc(x.ended ? t("statusEnded") : st)}</p>
      <p style="text-align:center;margin:0">${esc(t("seatCodeIs"))}</p>
      <div class="bigCode" dir="ltr">${esc(code)}</div>
      ${kabKahan(x)}
      <div class="tcBtns">
        <button type="button" class="btn btnSoft" id="lkInvite2">${esc(t("invite"))}</button>
        ${x.ended ? "" : `<button type="button" class="btn btnDanger" id="lkCancel">${esc(t("cancelSeat"))}</button>`}
      </div>`);
    bindCal($("#sheetBody"), x);
    $("#lkInvite2").addEventListener("click", () => openInvite(x));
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
    const rows = data.joinersDetail.length ? data.joinersDetail.map(j =>
      `<li>${esc(j.name)} — ${j.status === "confirmed" ? "✓ " + esc(t("statusConfirmed"))
        : j.status === "waitlist" ? esc(t("waitlist")) : esc(t("joinedPeople"))}</li>`).join("")
      : `<li>${esc(t("nobodyYet"))}</li>`;
    openSheet(t("yourTable") + " · " + x.code, `
      ${kabKahan(x)}
      <h3>${esc(t("joinedPeople"))} (${data.joinersDetail.length})</h3>
      <ul class="joiners">${rows}</ul>
      ${x.ended ? `<p class="note">${esc(t("statusEnded"))}</p>` : `
      <form id="confirmForm">
        <label for="confirmCode">${esc(t("confirmHint"))}</label>
        <div class="row">
          <input id="confirmCode" inputmode="numeric" maxlength="4" placeholder="1234" dir="ltr">
          <button class="btn btnGreen" type="submit">${esc(t("confirmBtn"))}</button>
        </div>
        <p class="formError" id="confirmError" role="alert" hidden></p>
      </form>
      <div class="tcBtns">
        <button type="button" class="btn btnAmber" id="hostInvite">${esc(t("invite"))}</button>
        <button type="button" class="btn btnDanger" id="hostEnd">${esc(t("endTable"))}</button>
      </div>`}`);
    bindCal($("#sheetBody"), x);
    const hi = $("#hostInvite"); if (hi) hi.addEventListener("click", () => openInvite(x));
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
      if (r.data.ok) { toast("✓ " + r.data.confirmedName); loadTables(false); doLookup(code); }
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
  const show = m => { err.textContent = m; err.hidden = false; };
  err.hidden = true;
  const city = currentCity();
  let place = "", landmark = "";
  if (placeTab === "hotel") {
    place = $("#hotelSelect").value;
    const h = HOTELS.find(x => x.name === place);
    landmark = h ? h.area : "";
  } else if (placeTab === "area") place = $("#areaSelect").value;
  else { place = $("#customPlace").value.trim(); landmark = $("#customLandmark").value.trim(); }
  const hostName = $("#hostName").value.trim();
  if (place.length < 3) return show(t("errPlace"));
  if (hostName.length < 2) return show(t("errName"));
  if (!$("#ageCheck").checked) return show(t("errAge"));
  const startsAt = new Date($("#dateInput").value + "T" + $("#timeInput").value).getTime();
  if (!Number.isFinite(startsAt) || startsAt < Date.now() - 5 * 60000) return show(t("errPast"));
  if (!createClientId) createClientId = (crypto.randomUUID ? crypto.randomUUID() : "c" + Date.now() + Math.random());
  btn.disabled = true; btn.textContent = t("creating");
  try {
    const {status, data} = await api("/api/tables", {method: "POST", body: {
      city, placeType: placeTab, place, landmark, startsAt, hostName,
      drink: $("#drinkSelect").value, purpose: $("#purposeSelect").value,
      seats: Number($("#seatsSelect").value),
      isPublic: $("#publicSelect").value === "public",
      womenOnly: $("#womenOnlyInput").checked, clientId: createClientId,
    }});
    if (!data.ok) { show(errMsg(status, data.error)); return; }
    const x = data.table;
    if (data.hostCode) addMine({kind: "host", code: data.hostCode, tableCode: x.code,
      name: hostName, place: x.place, startsAt: x.startsAt});
    createClientId = null;
    openSheet(t("createdTitle"), `
      <p style="text-align:center;margin:0">${esc(t("tableCodeIs"))}</p>
      <div class="bigCode" dir="ltr">${esc(x.code)}</div>
      ${data.hostCode ? `<p class="note"><strong>${esc(t("hostCodeIs"))}:</strong>
        <span dir="ltr" style="font-family:monospace;font-weight:800">${esc(data.hostCode)}</span><br>${esc(t("hostNote"))}</p>` : ""}
      ${kabKahan(x)}
      <div class="tcBtns">
        <a class="btn btnGreen" target="_blank" rel="noopener"
           href="https://wa.me/?text=${encodeURIComponent(inviteText(x))}">${esc(t("whatsappInvite"))}</a>
        <button type="button" class="btn btnAmber" id="createdPoster">${esc(t("poster"))}</button>
      </div>`);
    bindCal($("#sheetBody"), x);
    $("#createdPoster").addEventListener("click", () => openPoster(x));
    event("share_click");
    loadTables(false);
  } catch { show(errMsg(0)); }
  finally { btn.disabled = false; btn.textContent = t("createBtn"); }
}

/* ---------- mine ---------- */
async function renderMine() {
  const list = mine(), wrap = $("#mineList");
  if (!list.length) {
    wrap.innerHTML = `<div class="empty"><p class="big" aria-hidden="true">☕</p><p>${esc(t("mineEmpty"))}</p></div>`;
    return;
  }
  wrap.innerHTML = list.map((m, i) => `<article class="tableCard">
    <div class="tcTop"><div>
      <div class="tcWhen">${esc(fmtWhen(m.startsAt))}</div>
      <p class="tcPlace">${esc(m.place)}</p>
      <p class="tcMeta">${m.kind === "host" ? esc(t("yourTable")) : esc(t("youJoined"))} ·
        <span class="badge badgeCode">${esc(m.tableCode)}</span></p>
      <p class="tcMeta" id="mineStatus${i}">…</p>
    </div></div>
    <div class="tcBtns">
      <button type="button" class="btn btnGreen" data-mine-open="${i}">${esc(t("details"))}</button>
      <button type="button" class="btn btnSoft" data-mine-remove="${i}">${esc(t("removeMine"))}</button>
    </div></article>`).join("");
  $$("#mineList [data-mine-open]").forEach(b => b.addEventListener("click", () =>
    doLookup(mine()[Number(b.dataset.mineOpen)].code)));
  $$("#mineList [data-mine-remove]").forEach(b => b.addEventListener("click", () => {
    const l = mine(); l.splice(Number(b.dataset.mineRemove), 1); saveMine(l); renderMine();
  }));
  // taaza status (host: kitne aaye, seat: confirm hua?)
  list.forEach(async (m, i) => {
    try {
      const {data} = await api("/api/lookup", {method: "POST", body: {code: m.code}});
      const el = document.getElementById("mineStatus" + i);
      if (!el) return;
      if (!data.ok) { el.textContent = t("statusEnded"); return; }
      el.textContent = data.kind === "host"
        ? t("joinedPeople") + ": " + data.joinersDetail.length +
          (data.table.ended ? " · " + t("statusEnded") : "")
        : (data.myStatus === "confirmed" ? t("statusConfirmed")
          : data.myStatus === "waitlist" ? t("statusWaitlist") : t("statusJoined"));
    } catch {}
  });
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
  const hotelIcon = L.divIcon({className: "", html: '<div class="hotelPin">🏨</div>', iconSize: [34, 34]});
  const tableIcon = L.divIcon({className: "", html: '<div class="tablePin">☕</div>', iconSize: [34, 34]});
  HOTELS.forEach(h => {
    const m = L.marker([h.lat, h.lng], {icon: hotelIcon}).addTo(map)
      .bindPopup(`<strong>${esc(h.name)}</strong><br>${esc(h.area)}<br>
        <button type="button" onclick="window.__hotelTable('${esc(h.name)}')">${esc(t("hereTable"))}</button>`);
    mapMarkers.push(m);
  });
  tables.forEach(x => {
    const hotel = HOTELS.find(h => h.name === x.place && h.city === x.city);
    const c = hotel ? [hotel.lat, hotel.lng] : CITY_CENTER[x.city];
    const jitter = hotel ? [0, 0] : [(x.code.charCodeAt(4) % 10 - 5) * 0.0012, (x.code.charCodeAt(5) % 10 - 5) * 0.0012];
    const m = L.marker([c[0] + jitter[0], c[1] + jitter[1]], {icon: tableIcon}).addTo(map)
      .bindPopup(`<strong>${esc(fmtWhen(x.startsAt))}</strong><br>${esc(x.place)}<br>${esc(x.code)} ·
        ${x.seatsLeft} ${esc(t("seatsLeft"))}<br>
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
  switchTab("tables");
  document.querySelector(`input[name="city"][value="${h.city}"]`).checked = true;
  fillPlaceSelects(); setPlaceTab("hotel"); $("#hotelSelect").value = h.name;
  $("#createCard").scrollIntoView({behavior: "smooth"});
};
function renderNear() {
  const items = HOTELS.map(h => ({h, d: myPos ? distKm(myPos, [h.lat, h.lng]) : null}))
    .sort((a, b) => (a.d ?? 999) - (b.d ?? 999));
  $("#nearList").innerHTML = items.map(({h, d}) => `<article class="hotelCard">
    <h3>🏨 ${esc(h.name)}</h3>
    <p class="tcMeta">${esc(h.area)} · ${esc(CITY_NAME[h.city])}${d !== null ? " · " + d.toFixed(1) + " " + esc(t("kmAway")) : ""}</p>
    <div class="tcBtns"><button type="button" class="btn btnGreen" data-near-hotel="${esc(h.name)}">${esc(t("hereTable"))}</button></div>
  </article>`).join("");
  $$("#nearList [data-near-hotel]").forEach(b =>
    b.addEventListener("click", () => window.__hotelTable(b.dataset.nearHotel)));
}

/* ---------- tabs / language ---------- */
function switchTab(name) {
  $$(".tabs [role=tab]").forEach(b => {
    const on = b.dataset.tab === name;
    b.setAttribute("aria-selected", on); b.tabIndex = on ? 0 : -1;
    $("#tab-" + b.dataset.tab).hidden = !on;
  });
  if (name === "map") initMap();
  if (name === "mine") renderMine();
  if (name === "tables") loadTables(false);
}
function applyLang() {
  document.documentElement.lang = lang === "ur" ? "ur" : lang === "en" ? "en" : "ur-Latn";
  document.documentElement.dir = lang === "ur" ? "rtl" : "ltr";
  $$("[data-i18n]").forEach(el => { el.textContent = t(el.dataset.i18n); });
  $$(".langSwitch button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
  $("#sheetClose").setAttribute("aria-label", t("close"));
  $("#faqBody").innerHTML = I18N[lang].faq.map(([q, a]) =>
    `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("");
  $("#privacyBody").innerHTML = I18N[lang].privacy.map(p => `<p>${esc(p)}</p>`).join("");
  renderQuickTimes(); renderTables(); renderHotels(); renderNear();
  if (!$("#tab-mine").hidden) renderMine();
  if (map) renderMapPins();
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
    ({status, data} = await api("/api/admin/overview", {headers: {"x-admin-key": adminKeyMem}}));
  } catch {
    body.innerHTML = `<p class="formError">${esc(errMsg(0))}</p>`;
    return;
  }
  if (!data.ok) { body.innerHTML = `<p class="formError">Admin key ghalat hai (${status}).</p>`; return; }
  const c = data.counts;
  const box = (n, label) => `<div class="countBox"><b>${n}</b>${label}</div>`;
  body.innerHTML = `
    <div class="countGrid">
      ${box(c.tablesToday, "Tables aaj")}${box(c.tablesTotal, "Tables kul")}
      ${box(c.joinsTotal, "Joins")}${box(c.confirmed, "Confirm aaye")}
      ${box(c.reports, "Reports")}${box(c.hidden, "Chhupi tables")}${box(c.feedback, "Feedback")}
    </div>
    <h3>Analytics (roz)</h3>
    <p class="tcMeta">${data.events.map(e => `${esc(e.day)} ${esc(e.type)}: ${e.count}`).join(" · ") || "—"}</p>
    <h3>Tables</h3>
    ${data.tables.map(x => `<div class="adminTable">
      <strong>${esc(x.code)}</strong> ${esc(fmtWhen(x.startsAt))} — ${esc(x.place)}, ${esc(CITY_NAME[x.city])}
      · Host ${esc(x.hostName)} · Join ${x.joiners.length}/${x.seats}
      ${x.hidden ? "· <b>CHHUPI</b>" : ""}${x.ended ? "· khatam" : ""}${x.isPublic ? "" : "· private"}
      · Reports ${x.reportCount}
      <div class="tcBtns">
        ${x.hidden ? `<button type="button" class="btn btnSoft" data-admin="restore" data-code="${esc(x.code)}">Restore</button>`
                   : `<button type="button" class="btn btnSoft" data-admin="hide" data-code="${esc(x.code)}">Hide</button>`}
        <button type="button" class="btn btnDanger" data-admin="delete" data-code="${esc(x.code)}">Delete</button>
      </div></div>`).join("") || "<p>Koi table nahi.</p>"}
    <h3>Reports</h3>
    ${data.reports.map(r => `<p class="tcMeta">${esc(r.code)} — ${esc(r.reason || "(wajah nahi likhi)")} · ${new Date(r.created_at).toLocaleString()}</p>`).join("") || "<p>—</p>"}
    <h3>Feedback</h3>
    ${data.feedback.map(f => `<p class="tcMeta">${"★".repeat(f.rating)} ${esc(f.text)} <em>${esc(f.city || "")}</em> · ${new Date(f.created_at).toLocaleString()}</p>`).join("") || "<p>—</p>"}`;
  $$("#adminBody [data-admin]").forEach(b => b.addEventListener("click", async () => {
    if (b.dataset.admin === "delete" && !confirm(b.dataset.code + " delete kar dun?")) return;
    await api("/api/admin/" + b.dataset.admin, {method: "POST",
      headers: {"x-admin-key": adminKeyMem}, body: {tableCode: b.dataset.code}});
    loadAdmin(); loadTables(false);
  }));
}

/* ---------- init ---------- */
function init() {
  $$(".tabs [role=tab]").forEach((b, i, all) => {
    b.addEventListener("click", () => switchTab(b.dataset.tab));
    b.addEventListener("keydown", e => {
      let n = null;
      if (e.key === "ArrowRight") n = all[(i + 1) % all.length];
      if (e.key === "ArrowLeft") n = all[(i - 1 + all.length) % all.length];
      if (n) { switchTab(n.dataset.tab); n.focus(); }
    });
  });
  $$(".langSwitch button").forEach(b => b.addEventListener("click", () => {
    lang = b.dataset.lang; localStorage.setItem("ct_lang", lang); applyLang();
  }));
  $$("[data-city]").forEach(b => b.addEventListener("click", () => {
    cityFilter = b.dataset.city;
    $$("[data-city]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderTables();
  }));
  $("#womenFilter").addEventListener("click", e => {
    womenFilter = !womenFilter;
    e.currentTarget.setAttribute("aria-pressed", womenFilter); renderTables();
  });
  $$("[data-hotel-city]").forEach(b => b.addEventListener("click", () => {
    hotelCity = b.dataset.hotelCity;
    $$("[data-hotel-city]").forEach(x => x.setAttribute("aria-pressed", x === b));
    renderHotels();
  }));
  $$("[data-place-tab]").forEach(b => b.addEventListener("click", () => setPlaceTab(b.dataset.placeTab)));
  $$('input[name="city"]').forEach(r => r.addEventListener("change", fillPlaceSelects));
  $("#heroCreate").addEventListener("click", () => {
    $("#createCard").scrollIntoView({behavior: "smooth"});
    $("#hostName").focus({preventScroll: true});
  });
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
  $("#myLocBtn").addEventListener("click", () => {
    if (!navigator.geolocation) { toast(t("locFail")); return; }
    navigator.geolocation.getCurrentPosition(p => {
      myPos = [p.coords.latitude, p.coords.longitude];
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
        city: cityFilter === "all" ? "" : cityFilter}});
      if (data.ok) { $("#feedbackDone").hidden = false; $("#feedbackText").value = ""; }
      else toast(t("errGeneric"));
    } catch { toast(errMsg(0)); }
  });
  $("#adminForm").addEventListener("submit", e => {
    e.preventDefault(); adminKeyMem = $("#adminKey").value.trim(); loadAdmin();
  });
  if (location.hash === "#admin") $("#adminPanel").hidden = false;
  window.addEventListener("hashchange", () => {
    if (location.hash === "#admin") { $("#adminPanel").hidden = false; $("#adminPanel").scrollIntoView(); }
  });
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
  applyLang();
  loadTables(true);
  event("pageview");
  setInterval(() => { if (!document.hidden && !$("#tab-tables").hidden) loadTables(false); }, 12000);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden && Date.now() - lastFetch > 10000) loadTables(false);
  });
  const codeParam = new URLSearchParams(location.search).get("code");
  if (codeParam) { $("#lookupCode").value = codeParam.toUpperCase(); doLookup(codeParam.toUpperCase()).catch(() => {}); }
}
document.addEventListener("DOMContentLoaded", init);
