/* Rumi Universe — offline-first service worker (in-house, no dependencies).
 * Version and precache list are injected after `ng build` by scripts/build-sw.mjs. */
const VERSION = '072d5b2239';
const PRECACHE = ["apple-touch-icon.png","icon.svg","pwa-192x192.png","pwa-512x512.png","pwa-maskable-512x512.png","gift_scroll_illumination_1796828548229.jpg","hero_persian_manuscript_1796828546660.jpg","masnavi_journey_backdrop_1796828547016.jpg","poem_of_day_medallion_1796828548474.jpg","rumi_cypress_ney_panel_1796828546605.jpg","chunk-2LDA4AQW.js","chunk-4XNHL2VL.js","chunk-AEOQ7CBE.js","chunk-BA2GZWJL.js","chunk-CIFG7PZ5.js","chunk-CIR74LEC.js","chunk-DBKNT5SS.js","chunk-HTS4GAWK.js","chunk-LKSBNXTE.js","chunk-N3BCSJBA.js","chunk-R6TD3H7P.js","chunk-RRGP5LJE.js","chunk-RWYTZHHW.js","chunk-SK7ALXJC.js","chunk-UOR3VWX4.js","chunk-XMJN3VYT.js","chunk-YEBKY2WQ.js","chunk-ZQQTPXAY.js","chunk-ZVAN5YXR.js","divan-shams.json","masnavi.json","other-works.json","favicon.ico","index.html","main-72TY3KIA.js","manifest.json","amiri-arabic-400-italic-DCVD2D3K.woff","amiri-arabic-400-italic-OVB543OT.woff2","amiri-arabic-400-normal-6OARO466.woff","amiri-arabic-400-normal-ETUA542I.woff2","amiri-arabic-700-normal-BNR74WON.woff","amiri-arabic-700-normal-OBKC6A47.woff2","amiri-latin-400-italic-3W3DCBM7.woff","amiri-latin-400-italic-CK2VKDYQ.woff2","amiri-latin-400-normal-2K77IUV6.woff2","amiri-latin-400-normal-MH74INXU.woff","amiri-latin-700-normal-HRECMCAM.woff2","amiri-latin-700-normal-LUZRYGZK.woff","cormorant-garamond-latin-400-italic-ENJUTWOD.woff2","cormorant-garamond-latin-400-italic-PNBKT3BJ.woff","cormorant-garamond-latin-400-normal-OU5A44G4.woff","cormorant-garamond-latin-400-normal-SL42OWPL.woff2","cormorant-garamond-latin-500-normal-G6U2RTNK.woff2","cormorant-garamond-latin-500-normal-LI3IVY5F.woff","cormorant-garamond-latin-600-normal-BZHIINSA.woff2","cormorant-garamond-latin-600-normal-PJZG5QJF.woff","cormorant-garamond-latin-700-normal-32L5V4ZF.woff","cormorant-garamond-latin-700-normal-ZXZMO3PP.woff2","jetbrains-mono-latin-400-normal-3OOWLGQ2.woff2","jetbrains-mono-latin-400-normal-WDD34GPP.woff","jetbrains-mono-latin-500-normal-ETEQEOVZ.woff","jetbrains-mono-latin-500-normal-V4XIP5OW.woff2","material-icons-JLIDJUWE.woff","material-icons-LEZCGFVT.woff2","material-icons-outlined-7BWLPMFK.woff2","material-icons-outlined-PCUTWIDZ.woff","material-icons-round-SLOHZIXU.woff","material-icons-round-WEHMTW23.woff2","material-icons-sharp-HCCYMPXE.woff2","material-icons-sharp-U4OLFP3G.woff","material-icons-two-tone-LCGWGE2N.woff","material-icons-two-tone-M5N5K6F5.woff2","noto-naskh-arabic-arabic-400-normal-KPJ7ZZ5Q.woff2","noto-naskh-arabic-arabic-400-normal-YZQCXTN7.woff","noto-naskh-arabic-arabic-500-normal-BNAJTEO3.woff","noto-naskh-arabic-arabic-500-normal-VNL4EH5X.woff2","noto-naskh-arabic-arabic-600-normal-ECDDS6Y4.woff","noto-naskh-arabic-arabic-600-normal-UZM3EV5Z.woff2","noto-naskh-arabic-arabic-700-normal-BPKTDK5Y.woff2","noto-naskh-arabic-arabic-700-normal-NLSZTXYS.woff","noto-naskh-arabic-latin-400-normal-72C5NKBJ.woff2","noto-naskh-arabic-latin-400-normal-Y3JKEQRK.woff","noto-naskh-arabic-latin-500-normal-JZGP5HQH.woff2","noto-naskh-arabic-latin-500-normal-KMAKM6HA.woff","noto-naskh-arabic-latin-600-normal-SXXLCT4T.woff2","noto-naskh-arabic-latin-600-normal-VVMAMC6H.woff","noto-naskh-arabic-latin-700-normal-4QHY5ZCW.woff","noto-naskh-arabic-latin-700-normal-4ZU4AJSH.woff2","noto-nastaliq-urdu-arabic-400-normal-EAER2MEQ.woff","noto-nastaliq-urdu-arabic-400-normal-EYIYW67T.woff2","noto-nastaliq-urdu-arabic-600-normal-BT4ZYUEC.woff","noto-nastaliq-urdu-arabic-600-normal-HKG75WMQ.woff2","noto-nastaliq-urdu-arabic-700-normal-3IKOT73I.woff","noto-nastaliq-urdu-arabic-700-normal-SL5PCSJ4.woff2","noto-nastaliq-urdu-latin-400-normal-76AF67BU.woff2","noto-nastaliq-urdu-latin-400-normal-AOPUTMLB.woff","noto-nastaliq-urdu-latin-600-normal-FKZCLCSO.woff2","noto-nastaliq-urdu-latin-600-normal-SM264ZAD.woff","noto-nastaliq-urdu-latin-700-normal-DQFLNPUF.woff2","noto-nastaliq-urdu-latin-700-normal-FSQMAD4M.woff","source-serif-4-latin-400-italic-QH2PBJT5.woff2","source-serif-4-latin-400-italic-RDN6LWEV.woff","source-serif-4-latin-400-normal-IDFWSPAZ.woff2","source-serif-4-latin-400-normal-RAOIVYKQ.woff","source-serif-4-latin-500-normal-FV4PUKAT.woff2","source-serif-4-latin-500-normal-QERAYNVA.woff","source-serif-4-latin-600-normal-6CNTK5AD.woff2","source-serif-4-latin-600-normal-O4DS55K7.woff","vazirmatn-arabic-400-normal-6N6AAYYJ.woff2","vazirmatn-arabic-400-normal-77ROWRWV.woff","vazirmatn-arabic-500-normal-MB2YKVVG.woff2","vazirmatn-arabic-500-normal-UIFG4BHL.woff","vazirmatn-arabic-600-normal-H6HZNLJ6.woff","vazirmatn-arabic-600-normal-ZOX5MUHX.woff2","vazirmatn-arabic-700-normal-4QDHGYPG.woff","vazirmatn-arabic-700-normal-O5H4PRXB.woff2","vazirmatn-latin-400-normal-GRDVT2X4.woff2","vazirmatn-latin-400-normal-KYPOMECP.woff","vazirmatn-latin-500-normal-PGXVIXKG.woff2","vazirmatn-latin-500-normal-WJH7DTII.woff","vazirmatn-latin-600-normal-6ECFLYG6.woff","vazirmatn-latin-600-normal-CZGRXGHL.woff2","vazirmatn-latin-700-normal-AUTH6J47.woff2","vazirmatn-latin-700-normal-VN4WFKOD.woff","styles-3EER74CF.css"];
const CACHE = `rumi-universe-${VERSION}`;
const scope = self.registration.scope;
const abs = (p) => new URL(p, scope).href;

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE).then(async (cache) => {
      // Core shell must succeed; large optional files are best-effort.
      const shell = ['./', 'index.html', 'manifest.json'].map(abs);
      await cache.addAll(shell);
      await Promise.all(
        PRECACHE.map((p) => cache.add(abs(p)).catch(() => undefined)),
      );
    }),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((k) => k.startsWith('rumi-universe-') && k !== CACHE).map((k) => caches.delete(k))),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || typeof data !== 'object') return;
  const port = event.ports && event.ports[0];
  if (data.type === 'SKIP_WAITING') self.skipWaiting();
  if (data.type === 'GET_CACHE_INFO' && port) {
    caches
      .open(CACHE)
      .then((c) => c.keys())
      .then((reqs) => port.postMessage({version: CACHE, cachedCount: reqs.length}));
  }
  if (data.type === 'REFRESH_CACHE' && port) {
    caches
      .open(CACHE)
      .then(async (cache) => {
        await Promise.all(
          PRECACHE.map((p) =>
            fetch(abs(p), {cache: 'reload'})
              .then((r) => (r.ok ? cache.put(abs(p), r) : undefined))
              .catch(() => undefined),
          ),
        );
        port.postMessage({refreshed: true, version: CACHE});
      })
      .catch(() => port.postMessage({refreshed: false, version: CACHE}));
  }
});

self.addEventListener('fetch', (event) => {
  const {request} = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // App shell: hash routing means every navigation is the same document.
  if (request.mode === 'navigate') {
    event.respondWith(
      caches.match(abs('index.html')).then((hit) => hit || fetch(request)),
    );
    return;
  }

  // Corpus JSON: stale-while-revalidate so content updates arrive on next launch.
  if (url.pathname.includes('/') && url.pathname.endsWith('.json')) {
    event.respondWith(
      caches.open(CACHE).then(async (cache) => {
        const hit = await cache.match(request);
        const net = fetch(request)
          .then((r) => {
            if (r && r.ok) cache.put(request, r.clone());
            return r;
          })
          .catch(() => hit);
        return hit || net;
      }),
    );
    return;
  }

  // Everything else (hashed JS/CSS, fonts, images): cache-first, fill on miss.
  event.respondWith(
    caches.match(request).then(
      (hit) =>
        hit ||
        fetch(request).then((r) => {
          if (r && r.ok) {
            const copy = r.clone();
            caches.open(CACHE).then((c) => c.put(request, copy));
          }
          return r;
        }),
    ),
  );
});
