const C='waraqa-v17',F=['./','index.html','style.css','app.js','icon.svg','manifest.json','fonts/ui.ttf','fonts/ui-bold.ttf','fonts/paper.ttf','fonts/amiri.ttf','fonts/amiri-bold.ttf','fonts/paper-bold.ttf'];
oninstall=e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))))};
onactivate=e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x=='w1'||x.startsWith('waraqa-')&&x!=C).map(x=>caches.delete(x)))));
onfetch=e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)));
