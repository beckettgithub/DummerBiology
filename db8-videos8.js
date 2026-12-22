// Individual public educational video links, checked against their publisher's listing.
const VIDEOS=[
 ['bio','Classification','Amoeba Sisters','DVouQRAKxYo','Taxonomy and classification'],
 ['bio','Prokaryotic vs. eukaryotic cells','Amoeba Sisters','Pxujitlv8wc','Bacteria and cell types'],
 ['bio','Viruses','Amoeba Sisters','8FqlTslU22s','Virus structure and replication'],
 ['bio','Protists and fungi','Amoeba Sisters','zK7Ckmxxqds','Cell types, feeding and habitats'],
 ['gen','Mitosis (updated 2026)','Amoeba Sisters','ShEzlXZPpPM','Cell cycle and mitotic stages'],
 ['gen','Meiosis','Amoeba Sisters','VzDMG7ke69g','Homologous chromosomes and gametes'],
 ['gen','Genetics review','Amoeba Sisters','jLmoJPxihjA','Mendelian and non-Mendelian inheritance'],
 ['gen','Mutations','Amoeba Sisters','vl6Vlf2thvI','Gene and chromosome mutations'],
 ['ani','The heart, part 1','Crash Course','X9ZZ6tcxArI','Cardiac anatomy and blood flow'],
 ['ani','Blood vessels, part 1','Crash Course','v43ej5lCeBo','Vessel structure and capillary exchange'],
 ['ani','Respiratory system, part 1','Crash Course','bHZsvBdUC2I','Respiratory anatomy and ventilation'],
 ['ani','Digestive system, part 1','Crash Course','yIoTRGfcMqM','Digestive anatomy and function'],
 ['pla','Photosynthesis','Amoeba Sisters','CMiPYHNNg28','Light-dependent reactions and carbon fixation'],
 ['pla','Angiosperm reproduction','Amoeba Sisters','QMBGMUgAqCs','Flowering-plant life cycle'],
 ['evo','Natural selection','Amoeba Sisters','7VM9YxmULuo','Variation, selection and adaptation'],
 ['evo','Genetic drift','Amoeba Sisters','W0TM4LQmoZY','Random changes in allele frequencies']
];
let watchedVideos={};try{watchedVideos=JSON.parse(localStorage.getItem('db-video-watched')||'{}')}catch{}
function markVideo(id,val){if(val)watchedVideos[id]=true;else delete watchedVideos[id];try{localStorage.setItem('db-video-watched',JSON.stringify(watchedVideos))}catch{}document.getElementById('videoProgress').textContent=VIDEOS.filter(v=>watchedVideos[v[3]]).length+' / '+VIDEOS.length+' watched'}
function videoPage(){
 head('Video lessons',1);
 const units=Object.keys(U).filter(u=>!S.u||S.u===u),tab=(key,label)=>'<button class="'+((S.u||'')===key?'p':'')+'" data-unit="'+key+'" onclick="go({v:\'videos\',u:this.dataset.unit})">'+label+'</button>';
 const page=$.querySelector('.page');
 page.insertAdjacentHTML('beforeend','<div class="card video-intro"><p>Choose a published lesson, then return to practise. Videos open on YouTube and are not downloaded or embedded.</p><strong id="videoProgress">'+VIDEOS.filter(v=>watchedVideos[v[3]]).length+' / '+VIDEOS.length+' watched</strong></div><div class="unit-tabs">'+tab('','All units')+Object.entries(U).map(([u,n])=>tab(u,n)).join('')+'</div>');
 for(const u of units)page.insertAdjacentHTML('beforeend','<div class="section-title"><h2>'+U[u]+'</h2><button data-unit="'+u+'" onclick="go({v:\'unit\',u:this.dataset.unit})">Practise unit</button></div><div class="grid video-grid">'+VIDEOS.filter(v=>v[0]===u).map(([unit,title,creator,id,topic])=>'<article class="card video-card"><span class="m">'+creator+'</span><h2>'+title+'</h2><p class="m">'+topic+'</p><div class="video-actions"><a class="video-link" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer">▶ Watch on YouTube ↗</a><label><input type="checkbox" '+(watchedVideos[id]?'checked':'')+' onchange="markVideo(\''+id+'\',this.checked)"> Watched</label></div></article>').join('')+'</div>');
}
