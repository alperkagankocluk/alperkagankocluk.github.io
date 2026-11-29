/* Alper Kağan Koçluk – uygulama hizmet çalışanı: veri saklamaz, sadece bağlantı yokken uyarı gösterir */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.mode !== 'navigate') return;
  e.respondWith(fetch(e.request).catch(() => new Response(
    '<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Bağlantı yok</title><body style="font-family:system-ui,sans-serif;padding:40px;color:#1d1b1a"><h2>İnternet bağlantısı yok</h2><p>Bağlantınız gelince sayfayı yenileyin.</p></body>',
    { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
