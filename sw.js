// Raiz: funciona offline guardando os arquivos do app no aparelho
const CACHE = "raiz-v2";
const SHELL = ["./", "index.html", "logo.svg", "apple-touch-icon.png", "icon-192.png", "icon-512.png", "manifest.webmanifest",
  "lib/jspdf.umd.min.js", "lib/html2canvas.min.js", "lib/pdf.min.js", "lib/pdf.worker.min.js", "lib/mammoth.browser.min.js", "lib/zxing.min.js",
  "modelo/modelo-dieta-raiz.txt", "modelo/modelo-docx.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin === location.origin) {
    // arquivos do app: rede primeiro (para pegar atualizações), cache se estiver offline
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
  } else if (u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com") {
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => { const cp = res.clone(); caches.open(CACHE).then(c => c.put(e.request, cp)); return res; })));
  }
});
