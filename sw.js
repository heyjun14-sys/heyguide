const CACHE = 'paris-news-3d21094227';
const CORE = ["./", "index.html", "manifest.webmanifest", "icon-192.png", "icon-512.png", "img/cover.jpg", "img/ex_cezanne.jpg", "img/ex_monet_pond.jpg", "img/logo.png", "img/w00.jpg", "img/w01.jpg", "img/w02.jpg", "img/w03.jpg", "img/w04.jpg", "img/w05.jpg", "img/w06.jpg", "img/w07.jpg", "img/w08.jpg", "img/w09.jpg", "img/w10.jpg", "img/w100.jpg", "img/w101.jpg", "img/w102.jpg", "img/w103.jpg", "img/w104.jpg", "img/w105.jpg", "img/w106.jpg", "img/w107.jpg", "img/w108.jpg", "img/w109.jpg", "img/w11.jpg", "img/w110.jpg", "img/w111.jpg", "img/w112.jpg", "img/w113.jpg", "img/w114.jpg", "img/w115.jpg", "img/w116.jpg", "img/w117.jpg", "img/w118.jpg", "img/w119.jpg", "img/w12.jpg", "img/w120.jpg", "img/w13.jpg", "img/w14.jpg", "img/w15.jpg", "img/w16.jpg", "img/w17.jpg", "img/w18.jpg", "img/w19.jpg", "img/w20.jpg", "img/w21.jpg", "img/w22.jpg", "img/w23.jpg", "img/w24.jpg", "img/w25.jpg", "img/w26.jpg", "img/w30.jpg", "img/w31.jpg", "img/w32.jpg", "img/w33.jpg", "img/w34.jpg", "img/w40.jpg", "img/w41.jpg", "img/w42.jpg", "img/w43.jpg", "img/w44.jpg", "img/w45.jpg", "img/w46.jpg", "img/w47.jpg", "img/w48.jpg", "img/w49.jpg", "img/w50.jpg", "img/w51.jpg", "img/w52.jpg", "img/w53.jpg", "img/w54.jpg", "img/w55.jpg", "img/w56.jpg", "img/w57.jpg", "img/w58.jpg", "img/w59.jpg", "img/w60.jpg", "img/w61.jpg", "img/w62.jpg", "img/w63.jpg", "img/w64.jpg", "img/w65.jpg", "img/w66.jpg", "img/w67.jpg", "img/w68.jpg", "img/w69.jpg", "img/w70.jpg", "img/w71.jpg", "img/w72.jpg", "img/w74.jpg", "img/w78.jpg", "img/w79.jpg", "img/w85.jpg", "img/w86.jpg", "img/w88.jpg", "img/w90.jpg", "img/w94.jpg", "img/w97.jpg"];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  // 방문 집계(GoatCounter)는 저장하지 않고 그대로 보냄
  if (/(^|\.)goatcounter\.com$|(^|\.)zgo\.at$/.test(url.hostname)) return;
  // 페이지·데이터: 온라인이면 최신, 오프라인이면 저장본
  if (req.mode === 'navigate' || url.pathname.endsWith('.html')) {
    e.respondWith(fetch(req, { cache: 'no-store' }).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); return r; })
      .catch(() => caches.match(req).then(r => r || caches.match('index.html'))));
    return;
  }
  // 이미지·글꼴: 저장본 우선, 없으면 받아서 저장
  e.respondWith(caches.match(req).then(hit => hit || fetch(req).then(r => {
    if (r.ok || r.type === 'opaque') { const c = r.clone(); caches.open(CACHE).then(x => x.put(req, c)); }
    return r;
  })));
});
