const root10=typeof location==="undefined"?"":new URL('./',location.href).href,cache10='db10:'+root10;
let install10,offlineBusy10=false;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();install10=e;const btn=document.querySelector('#install10');if(btn)btn.hidden=false});
async function installApp10(){if(install10){await install10.prompt();install10=null;document.querySelector('#install10').hidden=true}}
function offlineSupported10(){return window.isSecureContext&&location.protocol!=='file:'&&'serviceWorker' in navigator&&'caches' in window&&typeof PACK10!=='undefined'}
if(offlineSupported10())navigator.serviceWorker.register('offline-worker.js',{scope:'./'}).catch(()=>{});
async function readActive10(){
 const m=await caches.open(cache10+'meta'),r=await m.match(root10+'active');return r?await r.json():null
}
async function offlineStatus10(){
 const el=document.getElementById('status10');if(!el)return;
 const say=s=>el.textContent=s;
 if(!offlineSupported10()){say('Offline installation requires the built website on HTTPS or localhost. Unit downloads below also work from a local file.');return}
 try{const a=await readActive10();if(!a){say('No offline copy saved yet.');return}
 const c=await caches.open(a.name),count=(await c.keys()).length;
 say(count===a.count?'Saved '+a.label+' · '+count+' files · '+new Date(a.date).toLocaleDateString()+'. Refresh the download online for the latest version.':'Some files were removed by your browser. Download again online.');
 }catch{say('Browser storage unavailable. Check site storage permissions.')}
}
async function cachePack10(mode){
 if(offlineBusy10||!offlineSupported10())return;
 const el=document.getElementById('status10'),bar=document.getElementById('packProgress10'),say=s=>el.textContent=s;
 offlineBusy10=true;const name=cache10+Date.now();let committed=false;
 try{
 const meta=await caches.open(cache10+'meta'),old=await readActive10();
 if(mode==='clear'){
  await meta.delete(root10+'active');await Promise.all((await caches.keys()).filter(k=>k.startsWith(cache10)&&k!==cache10+'meta').map(k=>caches.delete(k)));say('Offline files removed. Study progress is unchanged.');return
 }
 if(!navigator.onLine)throw Error('Reconnect before saving a new copy.');
 const reg=await navigator.serviceWorker.register('offline-worker.js',{scope:'./'});await navigator.serviceWorker.ready;
 if(!reg.active)throw Error('Reload and try again once installation is complete.');
 const manifest=await (await fetch('offline-files.json',{cache:'no-store'})).json();
 const files=manifest.files.filter(f=>mode==='full'||!f.extra),cache=await caches.open(name);
 bar.hidden=false;bar.max=files.length;bar.value=0;
 let pos=0,finished=0,failed;
 async function worker(){
  while(pos<files.length&&!failed){
   const f=files[pos++];try{
    const r=await fetch(f.path+'?download='+Date.now(),{cache:'no-store'});
    if(!r.ok)throw Error(f.path+' unavailable');
    const data=await r.arrayBuffer();
    if(data.byteLength!==f.size)throw Error('Incomplete file '+f.path);
    const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',data)),n=>n.toString(16).padStart(2,'0')).join('');
    if(hash!==f.sha)throw Error('File changed during download. Retry after deployment.');
    await cache.put(root10+f.path,new Response(data,{headers:{'Content-Type':f.mime}}));
    bar.value=++finished;say('Saving '+finished+' of '+files.length+' files…')
   }catch(e){failed=e}
  }
 }
 await Promise.all(Array.from({length:4},worker));if(failed)throw failed;
 await meta.put(root10+'active',new Response(JSON.stringify({name,label:mode==='full'?'all models and units':'course essentials',date:Date.now(),count:files.length})));committed=true;
 if(old?.name)await caches.delete(old.name);await offlineStatus10()
 }catch(e){if(!committed)await caches.delete(name).catch(()=>{});say('Download failed. '+e.message+' The previous copy is preserved.')}
 finally{bar.hidden=true;offlineBusy10=false}
}
function offlinePage10(){
 head('Offline study',1);
 const ready=offlineSupported10(),mb=n=>(n/1e6).toFixed(1);
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="card ten"><h2>Save this device’s copy</h2><p>Essentials includes every unit, the question bank, labs, slides, diagrams and built-in teaching models. Choose all models for the additional reference atlas, body and botany files. Videos and online readings require internet.</p><p class="m">Keep this tab open until saving finishes. Your browser may reclaim storage. Use Progress to back up your work separately.</p><div class="study-actions">${ready?`<button class="p" onclick="cachePack10('core')">Save essentials · ${mb(PACK10.core)} MB</button><button onclick="cachePack10('full')">Save all models · ${mb(PACK10.full)} MB</button><button onclick="cachePack10('clear')">Remove offline copy</button>`:''}<button id="install10" ${install10?'':'hidden'} onclick="installApp10()">Install app</button></div><progress id="packProgress10" hidden></progress><p id="status10" role="status"></p><p class="m">On iPad, open the hosted app in Safari and use Share → Add to Home Screen. Launch the saved app online first and save your copy there.</p></div><section class="card ten"><h2>Download a unit</h2><p>Standalone HTML study sheets include searchable definitions and self-check flashcards. Open them in a browser. They work independently of your saved progress.</p><div class="study-actions">${Object.keys(U).map(k=>`<button onclick="unitFile10('${k}')">${U[k]} ↓</button>`).join('')}</div></section>`);offlineStatus10()
}
function saveFile10(name,content,type){
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([content],{type}));a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000)
}
function unitFile10(k){
 const entries=terms10().filter(t=>t.u===k),cards=RECALL.filter(q=>q.u===k);
 saveFile10('Dummer-'+k+'.html',`<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${U[k]} · Dummer Biology</title><style>body{font:17px/1.6 system-ui;margin:auto;max-width:750px;padding:20px;color:#183542;background:#f1f7f5}summary{cursor:pointer;font-weight:600}details,input{background:white;padding:14px;border-radius:10px;margin:8px 0}input{width:90%;font:inherit}</style><h1>${U[k]}</h1><p>Dummer Biology · SBI3U · v1.0</p><input type="search" aria-label="Filter" placeholder="Find a topic…" oninput="document.querySelectorAll('details').forEach(d=>d.hidden=!d.textContent.toLowerCase().includes(this.value.toLowerCase()))"><h2>Recall · ${cards.length}</h2>${cards.map(q=>'<details><summary>'+esc(q.q)+'</summary>'+esc(q.c.join(' / '))+'</details>').join('')}<h2>Reference · ${entries.length}</h2>${entries.map(t=>'<details><summary>'+esc(t.name)+'</summary>'+esc(t.desc)+'</details>').join('')}</html>`,'text/html;charset=utf-8')
}
