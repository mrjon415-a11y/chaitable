# ChaiTable — Jauharabad · Khushab

Chai table join karo ya apni banao. Login lazmi nahi, sirf code — account optional hai.
Live: https://mrjon415-a11y.github.io/chaitable/

## Structure
- Static frontend (GitHub Pages): `index.html`, `app.js`, `api.js`, `i18n.js`, `app.css`, `sw.js`, `venues/` (16 hotel pages)
- Backend: Cloudflare Worker + Durable Object (SQLite), alag deploy hota hai — API: https://chaitable-api.qazifiaz704.workers.dev
- Share page: `https://chaitable-api.qazifiaz704.workers.dev/t/<TABLE-CODE>` (WhatsApp preview ke liye)

## Rules jo code mein enforce hain
- 18+ tasdeeq join par lazmi; women-only table par host approval hamesha
- Description/title mein phone number ya link block hai
- Seat code `SEAT-XXXXXXXX`, host code private, codes server par sirf hash mein
- Private data service-worker cache mein kabhi nahi jata (sirf public tables/settings)
- Hotel partner nahi hain jab tak ijazat na mile — har jagah saaf likha hai

## Security
Masla mile to GitHub issue kholo: https://github.com/mrjon415-a11y/chaitable/issues
