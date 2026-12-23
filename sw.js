// Bütün dosyaları telefona kaydeder; uygulama internetsiz de açılır.
// Dosyalar değişince V de değişmeli: telefon yeni sürümü o zaman indirir.
const ON="ozel-guvenlik-",V=ON+"709a3f9f0b";
const FILES=[
 "./",
 "f/barlow-latin-400-normal.woff2",
 "f/barlow-latin-500-normal.woff2",
 "f/barlow-latin-600-normal.woff2",
 "f/barlow-latin-700-normal.woff2",
 "f/barlow-latin-ext-400-normal.woff2",
 "f/barlow-latin-ext-500-normal.woff2",
 "f/barlow-latin-ext-600-normal.woff2",
 "f/barlow-latin-ext-700-normal.woff2",
 "f/barlow-semi-condensed-latin-600-normal.woff2",
 "f/barlow-semi-condensed-latin-700-normal.woff2",
 "f/barlow-semi-condensed-latin-ext-600-normal.woff2",
 "f/barlow-semi-condensed-latin-ext-700-normal.woff2",
 "g/anaemniyet.png",
 "g/asama.png",
 "g/atesleme.png",
 "g/bakim.png",
 "g/balistik.png",
 "g/bes.png",
 "g/bulgu.png",
 "g/cop.png",
 "g/devriye.png",
 "g/duzen.png",
 "g/eldedek.png",
 "g/emniyet.png",
 "g/eskal.png",
 "g/fisek.png",
 "g/halka.png",
 "g/icten.png",
 "g/kanama.png",
 "g/kbk.png",
 "g/konvoy.png",
 "g/kural.png",
 "g/mesafe.png",
 "g/namlu.png",
 "g/nisan.png",
 "g/parmak.png",
 "g/pozisyon.png",
 "g/puko.png",
 "g/ruhsat.png",
 "g/safha.png",
 "g/sarjor.png",
 "g/silahli.png",
 "g/siniflar.png",
 "g/siralar.png",
 "g/surec.png",
 "g/tabanca.png",
 "g/tepki.png",
 "g/tutukluk.png",
 "g/ucgen.png",
 "g/xray.png",
 "g/yanasama.png",
 "g/yanik.png",
 "g/ysinif.png",
 "g/zor.png",
 "gorseller.json",
 "icon-180.png",
 "icon-192.png",
 "icon-512.png",
 "icon-m512.png",
 "manifest.webmanifest",
 "sorular.json"
];
const doldur=async()=>{const c=await caches.open(V);const var_=new Set((await c.keys()).map(r=>r.url));await Promise.all(FILES.filter(f=>!var_.has(new URL(f,registration.scope).href)).map(async f=>{const r=await fetch(new Request(f,{cache:"no-cache"}));if(!r.ok)throw new Error(f);await c.put(new URL(f,registration.scope).href,r)}))};
self.addEventListener("install",e=>e.waitUntil(doldur().then(()=>self.skipWaiting())));
// Aynı adreste başka uygulamalar da var: yalnız kendi eski kayıtlarımızı sil.
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith(ON)&&x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener("fetch",e=>{
  const r=e.request,u=new URL(r.url);if(r.method!=="GET"||!u.href.startsWith(registration.scope))return;
  if(r.mode==="navigate")e.waitUntil(doldur().catch(()=>{}));
  const k=r.mode==="navigate"?new URL("./",registration.scope).href:u.origin+u.pathname;
  e.respondWith(caches.open(V).then(c=>c.match(k)).then(x=>x||fetch(r)));
});
