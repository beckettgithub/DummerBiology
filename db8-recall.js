// Independent free-recall prompts. The first answer is the display label.
// Alternatives after | are also accepted. Each sentence doubles as a cloze.
const recallSource=`
@intro
The smallest unit of biological classification in the standard school hierarchy is the [species].
The two parts of a scientific name are commonly taught as the genus and the [species|specific epithet|species epithet|specific name].
The three domains are Bacteria, Archaea and [Eukarya|Eukaryota].
A branching diagram showing hypotheses about evolutionary relationships is a [phylogenetic tree|cladogram].
The protein coat enclosing a virus's genome is its [capsid].
A virus that infects bacteria is a [bacteriophage|phage].
@bacteria
Most bacterial cell walls contain a polymer called [peptidoglycan|murein].
The usual process by which a bacterial cell splits into two cells is [binary fission].
Small circular DNA molecules separate from the bacterial chromosome are [plasmids].
Spherical bacteria are called [cocci].
@archaea
The prokaryotic domain containing methanogens is [Archaea].
Organisms adapted to high salt concentrations are called [halophiles].
@protists
Amoebas extend temporary projections of cytoplasm called [pseudopodia|pseudopods].
The light-sensitive orientation apparatus of Euglena includes a pigmented [eyespot|stigma].
@protozoans
The short hairlike structures that propel a Paramecium are [cilia].
In a freshwater ciliate, excess water is expelled by the [contractile vacuole].
The larger nucleus controlling routine cell activity in Paramecium is the [macronucleus].
The ciliate nucleus responsible for transmitting genetic information during conjugation is the [micronucleus].
@fungi
The main structural polysaccharide in fungal cell walls is [chitin].
The network of fungal filaments making up the feeding body is the [mycelium].
An individual filament in a fungus is a [hypha].
The fusion of fungal cytoplasm before nuclear fusion is [plasmogamy].
The fusion of two haploid nuclei in a fungal life cycle is [karyogamy].
The sac in which ascospores develop is the [ascus].
@plantae
Seed plants that produce exposed seeds instead of fruits are [gymnosperms].
@animalia
Animals with a vertebral column are called [vertebrates].
The animal phylum characterized by jointed appendages and a chitinous exoskeleton is [Arthropoda].
@mitosis
DNA replication takes place during the [S phase|S|synthesis phase] of interphase.
The stage of mitosis when chromosomes align at the cell equator is [metaphase].
Sister chromatids move apart during mitotic [anaphase].
The division of the cytoplasm is called [cytokinesis].
A cell with two complete sets of chromosomes is [diploid|2n].
A cell with one complete set of chromosomes is [haploid|n].
Homologous chromosomes exchange DNA segments during [prophase I|prophase 1] of meiosis.
Homologous chromosomes separate during [anaphase I|anaphase 1] of meiosis.
Sister chromatids separate in the second meiotic division during [anaphase II|anaphase 2].
A paired set of homologous chromosomes containing four chromatids is a [tetrad|bivalent].
@mendel
An alternative form of a gene is an [allele].
The allele combination carried by an individual is its [genotype].
An organism's observable traits make up its [phenotype].
An individual with two different alleles at a locus is [heterozygous].
The separation of allele pairs during gamete formation is Mendel's law of [segregation].
The grid used to predict possible offspring genotypes is a [Punnett square].
@nonmendel
When both alleles are fully expressed in a heterozygote, the inheritance pattern is [codominance].
An intermediate heterozygous phenotype is characteristic of [incomplete dominance].
A gene located on the X chromosome is described as [X-linked].
@mutations
In double-stranded DNA, adenine pairs with [thymine|T].
In double-stranded DNA, cytosine pairs with [guanine|G].
A mutation that replaces a single nucleotide with another is a [substitution|base substitution].
An insertion of one nucleotide in a coding region usually causes a [frameshift|frameshift mutation].
Failure of chromosomes to separate properly during division is [nondisjunction].
An organized image of an individual's chromosomes is a [karyotype|karyogram].
@overview
The repeating subunits of DNA are [nucleotides].
A section of DNA coding for a functional product is a [gene].
@organization
The maintenance of relatively stable internal conditions is [homeostasis].
A mechanism that counteracts an initial change is [negative feedback].
A group of similar cells performing a shared function is a [tissue].
The tissue that lines body cavities and covers surfaces is [epithelial tissue|epithelium].
@respiratory
The tiny air sacs where pulmonary gas exchange occurs are [alveoli].
The primary muscle of quiet inspiration is the [diaphragm].
The windpipe leading from the larynx to the bronchi is the [trachea].
The volume of air moved during one ordinary resting breath is [tidal volume].
The process moving oxygen across the alveolar membrane down its concentration gradient is [diffusion].
@circulatory
The chamber pumping oxygenated blood into the aorta is the [left ventricle].
The chamber receiving blood from the venae cavae is the [right atrium].
The valve between the left atrium and left ventricle is the [mitral valve|bicuspid valve].
The vessels returning oxygenated blood from the lungs are the [pulmonary veins].
Microscopic vessels where exchange with tissues occurs are [capillaries].
The oxygen-binding protein in red blood cells is [hemoglobin|haemoglobin].
The largest artery leaving the left ventricle is the [aorta].
@digestive
The wave of muscle contractions moving food through the digestive tract is [peristalsis].
The enzyme in saliva that begins starch digestion is [salivary amylase|amylase].
The organ that produces bile is the [liver].
The organ that stores and concentrates bile is the [gallbladder|gall bladder].
The first segment of the small intestine is the [duodenum].
The fingerlike projections enlarging the absorptive surface of the small intestine are [villi|intestinal villi].
The protein-digesting enzyme active in the stomach is [pepsin].
The final segment of the small intestine is the [ileum].
@integration
The system that carries absorbed oxygen from the lungs to body tissues is the [circulatory system|cardiovascular system].
@disorders_technology
The recording of electrical activity in the heart is an [electrocardiogram|ECG|EKG].
@plantsys
Plant vascular tissue that transports water and dissolved minerals is [xylem].
Plant vascular tissue that distributes sugars is [phloem].
Water vapour loss from aerial plant surfaces is called [transpiration].
Tiny pores regulating gas exchange in leaves are [stomata].
The cells controlling stomatal opening are [guard cells].
The tissue responsible for much secondary growth in stem girth is the [vascular cambium].
The region of dividing cells at a root or shoot tip is the [apical meristem].
Growth towards a light source is [positive phototropism|phototropism].
The pollen-producing tip of a stamen is the [anther].
The stalk supporting an anther is the [filament].
The pollen-receiving surface of a carpel is the [stigma].
The flower structure that usually develops into the fruit after fertilization is the [ovary].
After fertilization, the structure that develops into a seed is the [ovule].
The nutritive tissue usually formed by a sperm fusing with two polar nuclei is the [endosperm].
The diploid spore-producing generation of plants is the [sporophyte].
The haploid gamete-producing generation of plants is the [gametophyte].
The dominant generation in mosses is the [gametophyte].
The dominant generation in ferns is the [sporophyte].
The transfer of pollen from anther to stigma is [pollination].
Flowering plants are also called [angiosperms].
@evidence
Structures inherited from a common ancestor despite different functions are [homologous structures].
Structures with similar functions that evolved independently are [analogous structures].
Reduced inherited features that have lost much of their ancestral function are [vestigial structures].
The study of the geographic distribution of species is [biogeography].
@selection
Differential reproductive success caused by heritable differences in a particular environment is [natural selection].
Selection by humans for desired heritable traits is [artificial selection].
Selection favouring one extreme phenotype is [directional selection].
Selection favouring intermediate phenotypes over both extremes is [stabilizing selection].
Selection favouring both extremes over intermediate phenotypes is [disruptive selection].
Relative reproductive success in a particular environment is evolutionary [fitness].
@population
Random change in allele frequencies, especially in small populations, is [genetic drift].
Movement of alleles between populations through migration and breeding is [gene flow].
A sharp population decline that randomly reduces genetic diversity causes the [bottleneck effect|population bottleneck].
Genetic drift when a few individuals establish a new population is the [founder effect].
The entire collection of alleles in a population is its [gene pool].
@speciation
Speciation involving geographic separation is [allopatric speciation].
Speciation without geographic separation is [sympatric speciation].
The rapid diversification of one ancestral lineage into multiple ecological niches is [adaptive radiation].
The independent evolution of similar traits in unrelated lineages is [convergent evolution].
@evolution_inquiry
The variable deliberately changed by the investigator is the [independent variable].
The response measured in an experiment is the [dependent variable].
@evolution_society
Conservation of organisms within their natural habitats is [in situ conservation].
@pedigrees
In a standard pedigree, a square represents a [male|man|boy].
In a standard pedigree, a circle represents a [female|woman|girl].
A fully shaded symbol usually marks an individual who is [affected|affected by the trait|expressing the trait].
An unaffected person known to possess one copy of a recessive disease allele is a [carrier|heterozygous carrier].
For Aa × Aa with recessive inheritance, an unaffected child has a carrier probability of [2/3|two thirds|two-thirds|66.7%].
@segregation
The loss of a chromosome segment is a [deletion].
An extra copy of a chromosome segment is a [duplication].
A segment reversed within its original chromosome is an [inversion].
An exchange between two nonhomologous chromosomes is a [reciprocal translocation|translocation].
Failure of homologues or sister chromatids to separate is [nondisjunction|non-disjunction].
Failure to separate homologues occurs during [anaphase I|anaphase 1] of meiosis.
Failure to separate sister chromatids in meiosis occurs during [anaphase II|anaphase 2].
A diploid cell with one extra copy of a particular chromosome shows [trisomy].
A diploid cell missing one member of a homologous pair shows [monosomy].
@cellfate
The regulated death that removes tissue between developing fingers is [apoptosis].
Swelling and early membrane rupture after severe injury are typical of [necrosis].
Membrane-bound fragments produced during apoptosis are [apoptotic bodies|apoptotic bodies of cells].
A family of protein-cleaving enzymes that carries out apoptosis is the [caspases|caspase].
@oxygen
An organism requiring oxygen for growth is an [obligate aerobe|strict aerobe].
An organism unable to grow in oxygen is an [obligate anaerobe|strict anaerobe].
An organism that respires with oxygen but can switch to fermentation is a [facultative anaerobe].
An oxygen-tolerant organism that relies on fermentation even in air is an [aerotolerant anaerobe|aerotolerant fermenter].
An organism requiring oxygen below atmospheric levels is a [microaerophile].
Respiration with nitrate instead of oxygen as final electron acceptor is [anaerobic respiration].
The final electron acceptor in aerobic respiration is [oxygen|O2|molecular oxygen].
@extremes
A microorganism that thrives at high salinity is a [halophile].
An organism that thrives in acidic surroundings is an [acidophile].
An organism adapted to high pH is an [alkaliphile|alkalophile].
An organism adapted to high hydrostatic pressure is a [piezophile|barophile].
An organism whose optimum temperature is very low is a [psychrophile|cryophile].
An organism that thrives at elevated temperatures is a [thermophile].
An organism with a temperature optimum above 80 °C is a [hyperthermophile].
An archaeon that produces methane in energy metabolism is a [methanogen].
A microorganism that thrives in hot acidic conditions is a [thermoacidophile].
An organism that thrives in dry conditions is a [xerophile].
A microorganism adapted to high osmotic pressure from dissolved sugars is an [osmophile].
An organism that thrives under several simultaneous extremes is a [polyextremophile].
@classification
The rank between class and family is [order].
The rank between kingdom and class is [phylum|division].
In the traditional six-kingdom scheme the true bacteria form the kingdom [Eubacteria|Bacteria].
The traditional six-kingdom name for the archaeal kingdom is [Archaebacteria|Archaea].
@bodyplans
A clam belongs to phylum [Mollusca|Mollusks|Molluscs].
A clam belongs to class [Bivalvia|Bivalves].
A sea star has bilateral larvae and typically shows adult [pentaradial symmetry|five-fold radial symmetry|radial symmetry].
Concentration of sensory organs and nervous tissue at the anterior end is [cephalization|cephalisation].
The embryonic layer giving rise to the epidermis is the [ectoderm].
The embryonic layer giving rise to skeletal muscle is the [mesoderm].
The embryonic layer forming much of the gut lining is the [endoderm].
An animal with two primary germ layers is [diploblastic].
An animal with three primary germ layers is [triploblastic].
A body cavity fully lined by mesoderm is a [coelom|true coelom].
The incompletely lined body cavity of a nematode is a [pseudocoelom|pseudocoel].
A flatworm has no separate body cavity around its gut and is called an [acoelomate].
Asexual reproduction in which pieces of the original animal grow into new individuals is [fragmentation].
Milk is secreted by specialized [mammary glands|mammary gland].
`;
const RECALL=[];let recallSection;
for(const line of recallSource.trim().split('\n')){
 if(line.startsWith('@')){recallSection=line.slice(1);continue}
 const [slot,terms]=line.match(/\[([^\]]+)\]/),c=terms.split('|'),s=recallSection,u=SEC.find(x=>x[1]===s)[0];
 RECALL.push({s,u,c,a:0,id:'recall-'+s+'-'+RECALL.filter(x=>x.s===s).length,q:line.replace(slot,'_____'),ex:s==='intro'&&c[0]==='species'&&c.includes('specific epithet')?'Genus and species (school terminology). Technically the second word is the specific epithet; together with the genus it forms the species name.':line.replace(slot,c[0])})
}
function recallMode(mode){S.mode=mode;S.onlyV=false;S.onlyM=false;unit()}
function startRecall(sec){const mode=S.mode;let deck=RECALL.filter(x=>sec?x.s===sec:x.u===S.u);if(S.onlyM)deck=deck.filter(x=>miss[x.id]);if(!deck.length)return alert('No matching prompts.');go({v:'run',mode,u:S.u,deck:mode==='lesson'?deck:shuf(deck),i:0,ok:0,bad:[]})}
function typedPage(q){
 const lesson=S.mode==='lesson',section=SEC.find(x=>x[1]===q.s);
 $.querySelector('.page').insertAdjacentHTML('beforeend',`<div class="card mixed-prompt"><p class="m">${esc(section[2])} · ${lesson?'Guided lesson':'Type your answer'}</p>${lesson?'<p>'+esc(section[3])+'</p>':''}<h2>${esc(q.q)}</h2><form onsubmit="event.preventDefault();checkRecall(false)"><input id="recallInput" aria-label="Missing term" autocomplete="off" spellcheck="false" placeholder="Missing term"><button class="p">Check answer</button></form><button onclick="checkRecall(true)">Skip</button>${lesson?'<details><summary>Hint</summary>Starts with '+esc(q.c[0][0])+' · '+q.c[0].split(' ').length+' word(s)</details>':''}<div id="fb"></div></div>`)
}
function checkRecall(skip){if(S.done)return;const q=S.deck[S.i],el=document.getElementById('recallInput');if(!skip&&!el.value.trim())return el.focus();S.done=1;const result=skip?{ok:false}:gradeTyped(el.value,q.c),ok=result.ok;el.disabled=true;document.getElementById('fb').innerHTML='<div class="id-result '+(ok?'correct':'incorrect')+'"><b>'+(ok?(result.typo?'Correct — minor typo accepted':'Correct'):'Review')+'</b><p>'+esc(q.ex)+'</p></div><button class="p" onclick="mark('+Number(ok)+')">Next</button>'}
