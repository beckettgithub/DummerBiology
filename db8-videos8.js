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
// Official section links, keyed by video ID so filtering and watched state stay stable.
const OPENSTAX_BASE='https://openstax.org/books/biology-2e/pages/';
const VIDEO_READINGS={
 DVouQRAKxYo:[['20.1 Classification','20-1-organizing-life-on-earth']],
 Pxujitlv8wc:[['4.2 Prokaryotic cells','4-2-prokaryotic-cells'],['4.3 Eukaryotic cells','4-3-eukaryotic-cells']],
 '8FqlTslU22s':[['21.1 Virus structure','21-1-viral-evolution-morphology-and-classification'],['21.2 Viral replication','21-2-virus-infections-and-hosts']],
 zK7Ckmxxqds:[['23.3 Protists','23-3-groups-of-protists'],['24.1 Fungi','24-1-characteristics-of-fungi']],
 ShEzlXZPpPM:[['10.2 The cell cycle','10-2-the-cell-cycle']],
 VzDMG7ke69g:[['11.1 Meiosis','11-1-the-process-of-meiosis']],
 jLmoJPxihjA:[['12.3 Inheritance','12-3-laws-of-inheritance'],['13.1 Genetic linkage','13-1-chromosomal-theory-and-genetic-linkage']],
 vl6Vlf2thvI:[['14.6 Mutations and DNA repair','14-6-dna-repair']],
 X9ZZ6tcxArI:[['40.3 Heart and vessels','40-3-mammalian-heart-and-blood-vessels']],
 v43ej5lCeBo:[['40.3 Heart and vessels','40-3-mammalian-heart-and-blood-vessels'],['40.4 Blood flow','40-4-blood-flow-and-blood-pressure-regulation']],
 bHZsvBdUC2I:[['39.1 Gas exchange','39-1-systems-of-gas-exchange'],['39.3 Breathing','39-3-breathing']],
 yIoTRGfcMqM:[['34.1 Digestive systems','34-1-digestive-systems']],
 CMiPYHNNg28:[['8.1 Photosynthesis','8-1-overview-of-photosynthesis']],
 QMBGMUgAqCs:[['32.1 Flower structures','32-1-reproductive-development-and-structure'],['32.2 Pollination and fertilization','32-2-pollination-and-fertilization']],
 '7VM9YxmULuo':[['19.3 Adaptive evolution','19-3-adaptive-evolution']],
 W0TM4LQmoZY:[['19.2 Population genetics','19-2-population-genetics']]
};
function textbookLinks(entries){return '<div class="video-readings"><strong>OpenStax · Biology 2e</strong>'+entries.map(([title,slug])=>'<a href="'+OPENSTAX_BASE+slug+'" target="_blank" rel="noopener noreferrer">'+esc(title)+' ↗</a>').join('')+'</div>'}
let watchedVideos={};try{watchedVideos=JSON.parse(localStorage.getItem('db-video-watched')||'{}')}catch{}
function markVideo(id,val){if(val)watchedVideos[id]=true;else delete watchedVideos[id];try{localStorage.setItem('db-video-watched',JSON.stringify(watchedVideos))}catch{}document.getElementById('videoProgress').textContent=VIDEOS.filter(v=>watchedVideos[v[3]]).length+' / '+VIDEOS.length+' watched'}
function videoPage(){
 head('Video lessons',1);
 const units=Object.keys(U).filter(u=>!S.u||S.u===u),tab=(key,label)=>'<button class="'+((S.u||'')===key?'p':'')+'" data-unit="'+key+'" onclick="go({v:\'videos\',u:this.dataset.unit})">'+label+'</button>';
 const page=$.querySelector('.page');
 page.insertAdjacentHTML('beforeend','<div class="card video-intro"><p>Watch a lesson or read its matching free textbook section, then return to practise.</p><strong id="videoProgress">'+VIDEOS.filter(v=>watchedVideos[v[3]]).length+' / '+VIDEOS.length+' watched</strong></div><div class="unit-tabs">'+tab('','All units')+Object.entries(U).map(([u,n])=>tab(u,n)).join('')+'</div>');
 for(const u of units)page.insertAdjacentHTML('beforeend','<div class="section-title"><h2>'+U[u]+'</h2><button data-unit="'+u+'" onclick="go({v:\'unit\',u:this.dataset.unit})">Practise unit</button></div><div class="grid video-grid">'+VIDEOS.filter(v=>v[0]===u).map(([unit,title,creator,id,topic])=>'<article class="card video-card"><span class="m">'+creator+'</span><h2>'+title+'</h2><p class="m">'+topic+'</p>'+textbookLinks(VIDEO_READINGS[id]||[])+'<div class="video-actions"><a class="video-link" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer">▶ Watch on YouTube ↗</a><label><input type="checkbox" '+(watchedVideos[id]?'checked':'')+' onchange="markVideo(\''+id+'\',this.checked)"> Watched</label></div></article>').join('')+'</div>');
 if(units.includes('pla'))page.insertAdjacentHTML('beforeend','<article class="card video-card"><h2>Plant anatomy and transport</h2><p class="m">Reading companion for the new 3D atlas models.</p>'+textbookLinks([['30.1 Plant tissues','30-1-the-plant-body'],['30.3 Roots','30-3-roots'],['30.4 Leaves','30-4-leaves'],['30.5 Water and sugar transport','30-5-transport-of-water-and-solutes-in-plants']])+'<button onclick="openUnitModel(MODS.findIndex(m=>m.category===&quot;plant&quot;))">Explore plant models</button></article>');

}
