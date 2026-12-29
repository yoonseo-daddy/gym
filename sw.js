const CACHE = 'gymlog-v1';
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'manifest.json'])));
  self.skipWaiting();
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith(
    fetch(e.request).then(res => {
      if (res.ok) {
        const copy = res.clone();
        e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy)));
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});

const VIDEO = {
  '스쿼트':'ovlkehevVMs', '벤치프레스':'iOmKiK0OQrc', '시티드 로우':'vrjU9T9V86k',
  '레그컬':'y9mGy5RFwe4', '사레레':'ClPSGBqVrTM', '플랭크':'RHNAzOvLJ9c',
  '루마니안 데드리프트':'OEX3YefwaoU', '랫풀다운':'cgACKoSbrJU', '덤벨 숄더프레스':'QV9Z4EJ4rBQ',
  '레그 익스텐션':'16HkemvVS_U', '덤벨 컬':'0Vl5X_Qa6aE', '트라이셉스 푸시다운':'mw2c2jOh2ak',
  '레그프레스':'C7BtVzmU_8w', '인클라인덤벨프레스':'xdMNTDExqXQ', '원암 덤벨로우':'ih42ZvvSxZg',
  '힙쓰러스트':'OclBmyd-5h0', '페이스풀':'BGpqQbnb3kM', '행잉 레그레이즈':'jWqNCqxuFEo'
};
function videoLink(name) {
  const url = VIDEO[name] ? 'https://www.youtube.com/watch?v=' + VIDEO[name]
    : 'https://www.youtube.com/results?search_query=' + encodeURIComponent(name + ' 자세');
  return `<a href="${url}" target="_blank" rel="noopener" style="display:block;text-align:center;background:#2d343f;color:#5dd39e;border-radius:10px;padding:12px;font-weight:700;text-decoration:none">▶ 자세 영상 보기</a>`;
}
