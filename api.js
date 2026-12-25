"use strict";
/* ChaiTable API — base + fetch helpers. i18n.js ke baad, app.js se pehle (defer order).
   authToken yahan hai taake api() har jagah ek jaisa Authorization bheje. */
const API = "https://chaitable-api.qazifiaz704.workers.dev";
const SITE = "https://mrjon415-a11y.github.io/chaitable/";
/* safeStore: localStorage band/quota par bhi site na rukay (audit REL-01) */
const _memStore = new Map();
const safeStore = {
  get(k) { try { return localStorage.getItem(k); } catch { return _memStore.has(k) ? _memStore.get(k) : null; } },
  set(k, v) { try { localStorage.setItem(k, v); } catch { _memStore.set(k, v); } },
  remove(k) { try { localStorage.removeItem(k); } catch {} _memStore.delete(k); },
};
const authToken = () => safeStore.get("ct_token") || "";
/* Token localStorage mein hai (optional account). XSS risk kam karne ke liye
   har user/server string esc() se guzarti hai; token kabhi DOM mein nahi likha jata. */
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
/* Photo URL: server relative url deta hai ("/api/photo/..."), GET API base + url.
   Poora http(s) ya data: URL aaye to waisa hi rakho. */
function photoUrl(u) {
  if (!u) return "";
  const s = String(u);
  if (/^(https?:|data:|blob:)/i.test(s)) return s;
  return API + (s.startsWith("/") ? s : "/" + s);
}
