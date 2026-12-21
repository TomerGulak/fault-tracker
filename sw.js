// Network-first: always try the newest version, fall back to the saved copy when offline.
const C='fault-tracker-v4',FILES=['./','index.html','i18n.js','manifest.json','apple-touch-icon.png','icon-512.png','html2pdf.bundle.min.js'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
// plate-scan files are large: fetch them quietly after install so scanning also works without reception
const OCR=['ocr/tesseract.min.js','ocr/worker.min.js','ocr/tesseract-core-simd-lstm.wasm.js','ocr/tesseract-core-lstm.wasm.js','ocr/eng.traineddata.gz','ocr/heb.traineddata.gz'];
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim());caches.open(C).then(c=>Promise.all(OCR.map(u=>c.match(u).then(h=>h||c.add(u).catch(()=>{})))))});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
 e.respondWith(fetch(e.request,{cache:'no-store'}).then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))))});
