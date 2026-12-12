/* 집사 화면 저장 조각 v1.00 (2026-12-12, mini.html v1.71) — mini.html 한 파일만 휴대폰에 저장해 두고,
   화면을 열 때는 저장본을 바로 보여 주면서 뒤에서 새 파일을 받아 저장본을 바꿔 둔다(다음에 열 때 새 판).
   새 판 알림(v1.61)이 쓰는 파일 받기는 저장본을 거치지 않고 늘 새로 받는다. 다른 파일·문지기 요청은 건드리지 않는다. */
const C = 'mini-html-v1', P = '/mini.html';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf('mini-html-') === 0 && k !== C).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  const r = e.request; if (r.method !== 'GET') return;
  const u = new URL(r.url); if (u.origin !== self.location.origin || u.pathname !== P) return;
  const net = () => fetch(P, { cache: 'no-store' }).then((res) => { if (res && res.ok) { const c = res.clone(); caches.open(C).then((cc) => cc.put(P, c)); } return res; });
  if (r.mode !== 'navigate') { e.respondWith(net().catch(() => caches.match(P))); return; }
  e.respondWith(caches.match(P).then((hit) => { const n = net(); if (hit) { e.waitUntil(n.catch(() => {})); return hit; } return n; }));
});
