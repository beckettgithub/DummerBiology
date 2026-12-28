const skins={
 classic:['Classic','#166b73','#eef4f8','#264559','#b5efdc'],
 square:['Square','#285b83','#edf1f4','#223c54','#d1e8f5'],
 aero:['Frutiger Aero','#056798','#d6f5ff','#007cc3','#9bdf48'],
 lab:['Laboratory','#155897','#e9f4fc','#133b59','#50e6e0'],
 floral:['Spring floral','#953862','#fff1f6','#853558','#f6b5cc'],
 jungle:['Jungle','#196344','#e2f3e4','#103d33','#abd775'],
 beach:['Tropical coast','#006c77','#e5f6f6','#037d98','#ffd78f'],
 sakura:['Kyoto dusk','#68468b','#f4eefb','#3f3369','#ffa897'],
 aurora:['Aurora','#3652a3','#ecf0ff','#1a2859','#7addbd']
};
let prefs={skin:'classic',motion:false,wallpaper:true,quality:'balanced',size:'normal',lighting:'studio'};
try{Object.assign(prefs,JSON.parse(localStorage.getItem('db-preferences-v7')||'{}'))}catch{}
function renderScale(){return Math.min(devicePixelRatio||1,({eco:.75,balanced:1.35,high:2})[prefs.quality]||1)}
function applyPrefs(){
 const root=document.documentElement,[name,accent,bg,deep,tint]=skins[prefs.skin]||skins.classic;
 root.dataset.skin=prefs.skin;root.dataset.motion=prefs.motion&&prefs.quality!=='eco'?'yes':'no';root.dataset.quality=prefs.quality;root.dataset.wallpaper=prefs.wallpaper!==false&&prefs.quality!=='eco'?'on':'off';root.dataset.size=prefs.size;
 for(const [k,v] of Object.entries({accent,bg,deep,tint}))root.style.setProperty('--skin-'+k,v);
 try{localStorage.setItem('db-preferences-v7',JSON.stringify(prefs))}catch{}
 if(window.dbRenderer){dbRenderer.setPixelRatio(renderScale());dbRenderer.domElement.dataset.w='';applyLighting();requestFrame()}
}
function changePref(k,v){prefs[k]=v;applyPrefs();if(k==='lighting')document.querySelectorAll('select[aria-label="3D lighting"]').forEach(el=>el.value=v);document.querySelectorAll('[data-swatch]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.swatch===prefs.skin)));const hint=document.getElementById('motionNote');if(hint)hint.hidden=prefs.quality!=='eco';const wall=document.getElementById('wallpaperNote');if(wall)wall.hidden=prefs.quality!=='eco'}
function settingsPanel(){
 let d=document.getElementById('dbSettings');if(!d){d=document.createElement('dialog');d.id='dbSettings';d.setAttribute('aria-label','Settings');document.body.appendChild(d)}
 const opts=(k,list)=>Object.entries(list).map(([x,label])=>'<option value="'+x+'" '+(prefs[k]===x?'selected':'')+'>'+label+'</option>').join('');
 d.innerHTML=`<div class="settingsTop"><h1>Settings</h1><button onclick="this.closest('dialog').close()">Done</button></div><h2>Appearance</h2><div class="swatches">${Object.entries(skins).map(([id,[name,a,b,c,e]])=>`<button data-swatch="${id}" aria-pressed="${id===prefs.skin}" onclick="changePref('skin','${id}')"><i style="background:linear-gradient(135deg,${c},${a} 54%,${e} 55%,${b})"></i>${name}</button>`).join('')}</div><label>Photographic wallpapers<input type="checkbox" ${prefs.wallpaper!==false?'checked':''} onchange="changePref('wallpaper',this.checked)"></label><p class="m" id="wallpaperNote" ${prefs.quality==='eco'?'':'hidden'}>Battery saver pauses photographic backgrounds.</p><label>Dark mode <input type="checkbox" ${theme==='dark'?'checked':''} onchange="toggleTheme()"></label><label>Text size<select onchange="changePref('size',this.value)">${opts('size',{normal:'Standard',large:'Large'})}</select></label><label>3D lighting<select aria-label="3D lighting" onchange="changePref('lighting',this.value)">${lightingOptions()}</select></label><h2>Performance</h2><label>3D rendering<select onchange="changePref('quality',this.value)">${opts('quality',{eco:'Battery saver · 24 fps',balanced:'Balanced · 40 fps',high:'High detail · 60 fps'})}</select></label><label>Button and page animations<input type="checkbox" ${prefs.motion?'checked':''} onchange="changePref('motion',this.checked)"></label><p class="m" id="motionNote" ${prefs.quality==='eco'?'':'hidden'}>Battery saver suppresses animations and reduces render resolution.</p><p class="m">Frame rates are caps. Motion follows the device’s reduced motion setting. Preferences are saved on this device.</p>`;
 d.insertAdjacentHTML('beforeend',`<button onclick="this.closest('dialog').close();go({v:'offline'})">Offline study</button>`);d.showModal()
}
const lightingPresets={studio:['Studio',0xe8f2ff,0x9daabc,.85,0xfff3e4,.8,0x85b9ff,.45],clinical:['Clinical',0xffffff,0xb7c5cf,.78,0xffffff,.61,0xdbeaff,.29],soft:['Soft',0xffe7d7,0xabb8ca,1.25,0xffe4d3,.35,0xcadfff,.28],contrast:['High contrast',0xbdd3ff,0x485569,.48,0xfff4df,1.35,0x84b9ff,.65]};
function lightingOptions(){return Object.entries(lightingPresets).map(([k,a])=>'<option value="'+k+'" '+(prefs.lighting===k?'selected':'')+'>'+a[0]+'</option>').join('')}
function applyLighting(){if(!window.dbRenderer||!hemi)return;const [,sky,ground,h,key,k,fill,f]=lightingPresets[prefs.lighting]||lightingPresets.studio;hemi.color.set(sky);hemi.groundColor.set(ground);hemi.intensity=h;keyLight.color.set(key);keyLight.intensity=k;fillLight.color.set(fill);fillLight.intensity=f;requestFrame()}
applyPrefs();
