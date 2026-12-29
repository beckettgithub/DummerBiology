// SBI3U topic extension. Stable topic-local IDs, independent of BANK order.
const sections14=[
 ['gen','pedigrees','Pedigrees','Read family trees, infer genotypes and calculate conditional probabilities.'],
 ['gen','segregation','Chromosome errors','Compare rearrangements, unequal crossing over and nondisjunction.'],
 ['gen','cellfate','Apoptosis and necrosis','Interpret cell damage, membrane changes and inflammatory responses.'],
 ['bio','oxygen','Respiration and oxygen tolerance','Distinguish energy pathways from an organism’s oxygen requirements.'],
 ['bio','extremes','Archaea and extremophiles','Compare salt, pH, temperature, pressure and methane production.'],
 ['bio','bodyplans','Animal body plans','Identify phyla, compare symmetry and germ layers, and classify body cavities.'],
 ['bio','classification','Kingdoms and ranks','Practise the six-kingdom classroom model and taxonomic hierarchy.']
];
const read14={
 pedigrees:'12-2-characteristics-and-traits',segregation:'13-2-chromosomal-basis-of-inherited-disorders',cellfate:'10-4-cancer-and-the-cell-cycle',mitosis:'11-1-the-process-of-meiosis',oxygen:'8-4-fermentation',extremes:'22-1-prokaryotic-diversity',bodyplans:'27-2-features-used-to-classify-animals',classification:'20-1-organizing-life-on-earth',mammals:'29-6-mammals',fragment:'43-1-reproduction-methods',molluscs:'28-4-superphylum-lophotrochozoa-mollusks-and-annelids'
};
// Uppercase symbols express the trait. Each row is a couple followed by children.
// A second row connects the rightmost child to a partner on the right.
const families14={
 A:['mf','Fmf'], B:['Mf','mFmF'], C:['mF','MfMf'], D:['mf','mF','m','fmM'], E:['Mf','fm','f','Mf'], F:['mf','MmFf']
};
function pedigree14(id){
 const [parents,kids,mate,grand]=families14[id];
 const desc=['Generation I are parents of the first '+kids.length+' individuals in generation II'],height=grand?274:178;
 let body='';
 const path=d=>body+='<path d="'+d+'" stroke="#41566b" stroke-width="2.2" fill="none"/>';
 function person(x,y,s,label){
  const male=s.toLowerCase()==='m',affected=s===s.toUpperCase();
  desc.push(label+' '+(affected?'affected ':'unaffected ')+(male?'male':'female'));
  const shape=male?'<rect x="'+(x-13)+'" y="'+(y-13)+'" width="26" height="26"':'<circle cx="'+x+'" cy="'+y+'" r="13"';
  body+=shape+' fill="'+(affected?'#153b61':'white')+'" stroke="#153b61" stroke-width="2.5"/><text x="'+x+'" y="'+(y+33)+'" text-anchor="middle" fill="#153b61" font-size="15" font-weight="600">'+label+'</text>';
 }
 function children(cx,y,row,gen){
  const start=cx-42*(row.length-1);
  path('M'+cx+' '+(y-92)+'v52 M'+start+' '+(y-40)+'h'+84*(row.length-1));
  [...row].forEach((s,i)=>{const x=start+84*i;path('M'+x+' '+(y-40)+'v40');if(!grand||gen!=='II'||i!==1)person(x,y,s,gen+'-'+(i+1))});
 }
 const cx=grand?111:180;
 path('M'+(cx-42)+' 25h84');children(cx,117,kids,'II');
 if(grand){path('M153 117h84');children(195,209,grand,'III');person(237,117,mate,'II-3');person(153,117,kids[1],'II-2');desc.push('II-2 and II-3 are the parents of generation III')}
 person(cx-42,25,parents[0],'I-1');person(cx+42,25,parents[1],'I-2');
 return '<figure style="margin:0 auto 1em;max-width:470px;padding:12px;background:white;color:#153b61;border-radius:12px"><svg role="img" aria-label="'+desc.join('. ')+'" viewBox="0 0 360 '+height+'" style="width:100%;display:block">'+body+'</svg><figcaption style="font-size:14px;color:#153b61;text-align:center">Square = male · Circle = female · Filled = affected<br>Assume full penetrance and no new mutations.</figcaption></figure>'
}
const bank14=`
@pedigrees
A Which mode fits this family under standard single-gene inheritance?|Autosomal recessive|Autosomal dominant|X-linked recessive|X-linked dominant|An affected daughter has an unaffected father. This rules out X-linked recessive inheritance. Neither parent shows a dominant trait.
A For an autosomal recessive trait, what must the genotypes of I-1 and I-2 be?|Aa and Aa|AA and Aa|Aa and aa|AA and aa|II-1 has two recessive alleles. Each unaffected parent supplied one.
A Assume autosomal recessive inheritance. Given that II-2 is unaffected, what is his carrier probability?|2/3|1/2|1/4|3/4|Of the three unaffected outcomes from Aa × Aa, two are Aa and one is AA.
A For this autosomal recessive trait, what is the chance the next child is both female and affected? Assume equal sex probabilities.|1/8|1/4|1/2|3/8|Each birth is independent. Multiply 1/2 by 1/4.
B Which result would be required by X-linked dominant inheritance from I-1 with this partner?|All daughters affected and all sons unaffected|All sons affected and all daughters unaffected|Half the daughters and half the sons affected|All daughters affected and half the sons affected|The father gives his X to each daughter and his Y to each son.
B Why does this small family fail to prove X-linked dominance?|An autosomal dominant cross can give this pattern by chance|The father gives his X to half his sons|An affected father passes mitochondrial DNA to daughters|An affected father can pass his Y to daughters|A heterozygous autosomal dominant parent can transmit the allele to either sex.
B If the trait is X-linked dominant, what is the genotype of II-2? Use D for the trait allele.|XᴰXᵈ|XᴰXᴰ|XᵈXᵈ|XᴰY|Her affected father supplies Xᴰ and her unaffected mother supplies Xᵈ.
C Assume X-linked recessive inheritance. Which children are obligate carriers without the phenotype?|II-2 and II-4|II-1 and II-3|II-1 and II-2|II-3 and II-4|All daughters receive a normal paternal X and a recessive maternal X.
C If the trait is X-linked recessive, what fraction of future sons should be affected?|100%|75%|50%|25%|Each son receives his only X from the affected mother.
C II-2 has children with an unaffected male. For this X-linked recessive trait, what fraction of their sons should be affected?|1/2|1/4|3/4|1|II-2 is heterozygous. The question conditions on being a son.
D For an autosomal recessive trait, which unaffected partner must carry the allele to explain the affected child in generation III?|II-3|II-1|I-2|I-1|II-3 contributes a recessive allele to the affected son and is the partner of II-2.
D In this autosomal recessive family, what is the probability that III-1 carries one recessive allele, given her phenotype?|1|2/3|1/2|1/4|Her affected mother always contributes a. An unaffected child must also receive A.
D Under autosomal recessive inheritance, which cross produced generation III?|aa × Aa|Aa × Aa|AA × aa|AA × Aa|The affected mother is aa and the unaffected father has an affected child.
D Which relationship connects II-1 and III-3?|Maternal uncle and nephew|Paternal uncle and nephew|First cousins|Half brothers|II-1 is the brother of III-3’s mother.
E Under X-linked recessive inheritance, what can you conclude about II-1, the unaffected daughter of I-1?|She carries one recessive X allele|She inherited two normal X alleles|Her father supplied a normal X allele|She inherited two recessive X alleles|All daughters receive the affected father’s X. Her unaffected phenotype requires a normal allele from her mother.
F For a recessive autosomal trait, which pair has the same known homozygous genotype?|II-1 and II-3|I-1 and I-2|II-2 and II-4|II-1 and II-4|Both filled symbols represent aa. Neither open sibling has a uniquely determined genotype.
F With autosomal recessive inheritance, what is the chance the next two children are both unaffected?|9/16|6/16|3/16|12/16|Each birth has probability 3/4 of being unaffected. Multiply the two probabilities.
F With autosomal recessive inheritance, what is the chance exactly one of the next two children is affected?|6/16|3/16|9/16|7/16|Either birth could be the affected one. Add the two mutually exclusive orders.
@segregation
A chromosome reads A B C D E F G before meiosis and A B E F G afterward. What happened?|Interstitial deletion|Terminal deletion|Inversion|Tandem duplication|C and D disappeared while both original ends remained.
A B C D E F G becomes A B C D C D E F G. Which event explains the order?|Tandem duplication|Reciprocal translocation|Inversion of C D|Terminal deletion|Two adjacent copies of C D are present in the same orientation.
A B C D E F G becomes A E D C B F G. Which region changed orientation?|B through E|B through D|C through E|A through E|Reverse the segment B C D E while keeping both flanks fixed.
Two nonhomologues read ABCDEF and LMNOPQ. Which products show a balanced reciprocal exchange?|ABCPQ and LMNODEF|ABCPQ and LMNOPQ|ABCDEF and LMNODEF|ABCDEF and LMONPQ|DEF and PQ exchange positions. No segment is added or lost across the two products.
A chromosome changes from ABCDEF to ABCF. DE appears at the end of an unrelated chromosome that loses nothing. How should the complete event be classified?|Nonreciprocal translocation|Isolated deletion|Reciprocal translocation|Tandem duplication|The segment moved to a nonhomologue without an exchange in return.
Repetitive regions align one repeat out of register during prophase I. Which reciprocal products can unequal crossing over create?|A deletion and a duplication|Two identical inversions|A trisomy and a monosomy|Two reciprocal translocations|Misaligned exchange can give one chromatid a repeat and remove it from the other.
Which finding best distinguishes a duplication from trisomy?|An extra segment on one chromosome|Three copies of an entire chromosome|An extra complete haploid set|One homologue missing a segment|Duplications involve segments. Trisomy concerns the number of complete chromosomes.
A person has 46 chromosomes and a large segment reversed in place. Why might total DNA dosage remain unchanged?|The same segments remain in a different order|A second chromosome replaces the missing genes|The reversed segment is replicated twice|The homologous copy loses the corresponding segment|A balanced inversion changes orientation without a net gain or loss of DNA.
How can a balanced rearrangement alter a phenotype without changing DNA quantity?|A breakpoint disrupts a gene|The chromosome number must double|The entire chromosome is silenced|Every gene inside the segment is deleted|A break can interrupt a coding region or change gene regulation.
A carrier of a balanced reciprocal translocation produces a gamete missing part of one chromosome and carrying extra material from another. Why?|Rearranged chromosomes segregated unevenly|Sister chromatids replicated after meiosis I|The two affected loci became homozygous|Independent assortment restored normal dosage|A balanced parent can pass on an unbalanced combination of segments.
In ABC•DEFG the dot is the centromere. Which inversion includes the centromere?|AED•CBFG|CBA•DEFG|ABC•GFED|ACB•DEFG|Reversing BC•DE produces AED•CBFG. An inversion that spans the centromere is pericentric.
A deletion removes the functional allele from one homologue. The other carries a loss-of-function variant. Why can a recessive phenotype appear?|No functional copy remains|The variant becomes a new dominant allele|The deleted DNA is copied onto its homologue|The remaining chromosome doubles its expression|A deletion can uncover an allele that was previously masked.
One homologous pair moves to the same pole in anaphase I. Meiosis II is normal. How many products have the usual chromosome number?|0|1|2|3|Two receive both homologues and two receive neither.
One secondary cell has nondisjunction of a single chromosome in meiosis II. The other divides normally. What is the distribution?|2 normal, 1 extra, 1 missing|0 normal, 2 extra, 2 missing|1 normal, 2 extra, 1 missing|2 normal, 2 extra, 0 missing|Only the two products of the affected secondary cell are abnormal.
An organism has 2n = 16. One pair fails to separate in meiosis I. What chromosome counts follow normal meiosis II?|9, 9, 7, 7|8, 8, 9, 7|17, 17, 15, 15|8, 8, 7, 7|The haploid number is eight. Both secondary cells have abnormal counts.
An organism has 2n = 12. One chromosome undergoes nondisjunction in one cell during meiosis II. Which counts result?|6, 6, 5, 7|5, 5, 7, 7|12, 12, 11, 13|6, 6, 7, 7|One division yields 6 and 6. The other yields 5 and 7.
An egg contains both of the mother’s homologues of chromosome 7, distinguished by different centromere markers. Assume no recombination near the markers. Where was separation most likely disrupted?|Anaphase I|Anaphase II|Metaphase II of the other cell|Post-fertilization mitosis|Different homologues remained together during the first division.
A gamete contains two copies of one chromosome with identical centromere markers. The parent was heterozygous there and no crossing over occurred nearby. Which event best fits?|Sister nondisjunction in meiosis II|Homologue nondisjunction in meiosis I|Unequal exchange in prophase I|Balanced inversion in prophase I|The two copies have the same centromere origin, consistent with sister chromatids.
A human gamete lacking chromosome 18 joins a normal gamete. What is the result at fertilization?|45 chromosomes, monosomy 18|47 chromosomes, trisomy 18|46 chromosomes, deletion of 18p|44 chromosomes, nullisomy 18|The normal gamete supplies one copy and the other supplies none.
An XY sperm fertilizes an X egg. Which paternal error and zygote are consistent?|Meiosis I, XXY|Meiosis II, XXY|Meiosis I, XYY|Meiosis II, XYY|The paternal X and Y failed to separate in the first division.
Two Y sister chromatids enter one sperm. Which division failed and what follows fertilization of a typical egg?|Meiosis II, XYY|Meiosis I, XYY|Meiosis II, XXY|Meiosis I, XXY|Sister chromatids separate in the second division. The egg adds one X.
Two cell lines in one individual are 46,XX and 47,XX,+21. Which process most directly explains the difference between the cell lines?|Postzygotic mitotic segregation error|Unequal exchange in maternal prophase I|Paternal meiosis II error alone|Balanced translocation in every cell|A division error after fertilization can create distinct cell populations, called mosaicism.
Which observation most directly distinguishes nondisjunction from crossing over?|Both members of a pair reach one pole|Nonsister chromatids exchange DNA|A new combination of alleles appears|Paired chromosomes form chiasmata|Nondisjunction is a separation error. Crossing over exchanges segments.
A trisomic zygote develops after a normal gamete unites with an n + 1 gamete. What can the zygote count alone establish?|An extra copy is present, but the division is unknown|The error occurred specifically in meiosis I|The error occurred specifically in meiosis II|A segment was duplicated during crossing over|Either division can produce an n + 1 gamete.
@mitosis
A cell with 2n = 10 reaches metaphase I. How many bivalents and chromatids are present?|5 bivalents and 20 chromatids|10 bivalents and 20 chromatids|5 bivalents and 10 chromatids|10 bivalents and 40 chromatids|Five homologous pairs each contain four chromatids.
At metaphase II in a species with 2n = 10, what does each cell contain?|5 chromosomes and 10 chromatids|10 chromosomes and 10 chromatids|5 chromosomes and 5 chromatids|10 chromosomes and 20 chromatids|Each cell has one duplicated chromosome from each original pair.
What distinguishes chromosome orientation at metaphase I from metaphase II?|Sister kinetochores face one pole in I and opposite poles in II|Sister kinetochores face opposite poles in I and one pole in II|Homologues align singly in I and as pairs in II|Both divisions orient sister kinetochores toward one pole|Homologues separate first. Sisters must stay together until the second division.
Why is the interval between meiosis I and II different from a typical interphase before mitosis?|No intervening S phase occurs|Each chromosome gains a new chromatid|Homologues undergo a second synapsis|Ploidy returns to the diploid state|The replicated chromatids remaining after meiosis I are separated without another round of DNA synthesis.
Which two events create new combinations of alleles before fertilization?|Crossing over and independent assortment|Synapsis and chromosome condensation|DNA replication and spindle assembly|Cytokinesis and nuclear envelope breakdown|Crossing over reshuffles linked segments. Pair orientation redistributes whole homologues.
A cell has four duplicated chromosomes and no homologous pairs after a normal first division. What was its original diploid number?|8|4|16|2|Four is the haploid number. Count chromosomes by centromeres.
@cellfate
Which observation most strongly suggests apoptosis in a textbook comparison with injury-induced necrosis?|Cell shrinkage and membrane blebbing|Cell swelling and early membrane rupture|Organelle swelling and leakage|Loss of membrane integrity before shrinkage|Apoptotic cells typically shrink and package fragments into membrane-bound bodies.
A group of damaged cells swells and releases contents into surrounding tissue. Which response is most likely?|Local inflammation after necrotic injury|Quiet clearance of apoptotic bodies|Normal removal by developmental apoptosis|A return to the cell cycle after repair|Leakage can trigger an inflammatory response.
How does cell death help separate developing fingers?|Apoptosis removes tissue between digits|Necrosis removes the surrounding cartilage|Mitosis selectively destroys webbing|Differentiation converts the webbing into bone|Programmed cell death sculpts developing structures.
Why is inflammation often limited after apoptosis?|Phagocytes remove membrane-bound fragments|Cells release digestive enzymes into tissue|Cells swell until the membrane ruptures|Chromosomes remain active after clearance|Contained material is engulfed before it leaks into surrounding tissue.
Which sequence best matches classical necrosis after severe injury?|Swelling → rupture → inflammation|Shrinkage → packaging → engulfment|Blebbing → fragmentation → clearance|Condensation → packaging → repair|Membrane failure releases cellular contents and can provoke inflammation.
Which finding most directly supports activation of an apoptotic pathway?|Activation of executioner caspases|Rapid leakage of cytoplasmic enzymes|Early swelling of mitochondria and cells|Widespread rupture of neighbouring cells|Caspases are proteases that help dismantle the cell in apoptosis.
Why can failure of apoptosis contribute to tumour formation?|Cells with serious damage survive and divide|Healthy cells stop replicating their chromosomes|Damaged cells are cleared before division|Cell-cycle checkpoints eliminate more cells|Disabling cell death can allow damaged lineages to persist.
Which statement best describes the role of regulation in cell death?|Apoptosis is regulated and some necrotic pathways are too|Necrosis is the main way healthy embryos shape digits|Apoptosis begins with uncontrolled leakage of cell contents|Necrosis routinely packages fragments into apoptotic bodies|Classic injury-induced necrosis differs from apoptosis, but regulated necrotic pathways also exist.
Two tissues contain dead cells. Which evidence is least useful by itself for distinguishing the mechanism?|Loss of cell viability|Early loss of membrane integrity|Formation of apoptotic bodies|Shrinkage before engulfment|Both outcomes involve death. Morphology and the sequence of membrane changes provide stronger clues.
@oxygen
What is the final electron acceptor in aerobic respiration?|Molecular oxygen|Carbon dioxide|NAD⁺|Pyruvate|Oxygen accepts electrons at the end of the respiratory chain and is reduced to water.
Which feature distinguishes anaerobic respiration from fermentation in the strict biochemical sense?|An electron transport chain with a nonoxygen acceptor|A requirement for oxygen at the end of the chain|ATP production confined to glycolysis|Transfer of electrons directly to a glycolytic derivative|Anaerobic respiration uses a respiratory chain. Fermentation regenerates oxidized carriers without a respiratory chain.
Which process most directly lets glycolysis continue during lactic acid fermentation?|Regeneration of NAD⁺ from NADH|Conversion of NAD⁺ into NADH|Oxidation of lactate to pyruvate|Direct production of ATP by lactate formation|Reducing pyruvate regenerates NAD⁺ needed by glycolysis.
An organism depends on atmospheric oxygen for respiration and cannot sustain growth without it. Which term fits?|Obligate aerobe|Facultative anaerobe|Aerotolerant anaerobe|Obligate anaerobe|An obligate aerobe depends on oxygen. A facultative anaerobe can also grow without it.
An organism uses oxygen when available and switches to fermentation when it is absent. How is it classified?|Facultative anaerobe|Aerotolerant anaerobe|Obligate aerobe|Obligate anaerobe|Facultative anaerobes can use oxygen and can also obtain energy without it.
An organism tolerates oxygen but relies on fermentation whether oxygen is present or absent. Which term is most precise?|Aerotolerant anaerobe|Facultative anaerobe|Microaerophile|Obligate aerobe|Tolerance does not imply oxygen is used in respiration.
An organism requires some oxygen but is inhibited by ordinary atmospheric oxygen levels. What is it?|Microaerophile|Aerotolerant anaerobe|Facultative anaerobe|Obligate anaerobe|Microaerophiles depend on oxygen at lower than atmospheric concentrations.
An organism cannot grow in the presence of oxygen and depends on oxygen-free environments. Which term fits?|Obligate anaerobe|Facultative anaerobe|Aerotolerant anaerobe|Microaerophile|Obligate anaerobes are inhibited by oxygen. The term does not specify a single energy pathway.
Both a facultative anaerobe and an aerotolerant fermenter survive with and without oxygen. Which property separates them?|Ability to use oxygen in respiration|Ability to tolerate oxygen exposure|Ability to make ATP without oxygen|Ability to regenerate oxidized carriers|The facultative anaerobe can use oxygen as a terminal electron acceptor. The aerotolerant fermenter cannot.
An organism uses nitrate as its terminal electron acceptor through a respiratory chain. What process is occurring?|Anaerobic respiration|Alcoholic fermentation|Aerobic respiration|Lactic acid fermentation|Nitrate can replace oxygen as the terminal acceptor in some respiratory chains.
Which statement about glycolysis applies to both aerobic respiration and fermentation of glucose?|Glycolysis can proceed without directly using oxygen|Glycolysis requires oxygen to split glucose|Glycolysis produces ATP through a proton gradient|Glycolysis reduces oxygen to water|Glycolysis makes ATP by substrate-level phosphorylation and requires available NAD⁺.
Why does complete aerobic oxidation usually yield more ATP per glucose than fermentation?|More energy is extracted before carbon leaves as CO₂|More ATP is produced at each glycolytic step|Glycolysis yields more pyruvate in oxygen|Fermentation consumes the ATP made by glycolysis|Reduced fermentation products retain considerable chemical energy.
Two organisms both use an electron transport chain. What additional fact distinguishes aerobic from anaerobic respiration?|Identity of the terminal electron acceptor|Presence of an ATP synthase complex|Production of a proton gradient|Presence of reduced electron carriers|Aerobic respiration specifically ends with oxygen as the acceptor.
Which pair can both sustain growth in an oxygen-free environment?|Facultative and obligate anaerobes|Obligate aerobes and microaerophiles|Microaerophiles and obligate anaerobes|Obligate aerobes and facultative anaerobes|Neither of the two anaerobe types requires oxygen for all energy production.
Which products distinguish alcoholic fermentation in yeast from homolactic fermentation in muscle?|Ethanol and carbon dioxide|Lactate and carbon dioxide|Ethanol and oxygen|Pyruvate and oxygen|In alcoholic fermentation a carbon is released as CO₂ and acetaldehyde is reduced to ethanol.
@extremes
An archaeon depends on very salty conditions. Which label identifies the relevant environmental factor?|Extreme halophile|Hyperthermophile|Alkaliphile|Piezophile|Halophiles favour high salt concentrations. Alkalinity describes pH.
A lake is highly alkaline but has little salt. Which classification follows from an organism’s preference for its high pH?|Alkaliphile|Halophile|Acidophile|Methanogen|Alkaliphiles favour basic conditions. Salt concentration is a separate variable.
Which descriptor identifies a preference for very low pH independent of temperature?|Acidophile|Thermophile|Psychrophile|Alkaliphile|Low pH is acidic. Thermophiles and psychrophiles are classified by temperature.
Which organism would be described as a thermoacidophile?|One favouring high heat and low pH|One favouring high heat and high pH|One favouring low temperature and low pH|One favouring high salt and high pH|Thermo refers to heat and acido to acidic conditions.
An archaeon has its temperature optimum above 80 °C. Which temperature category is most specific?|Hyperthermophile|Mesophile|Psychrophile|Moderate thermophile|Hyperthermophiles have very high temperature optima, typically around 80 °C or higher.
Which term describes an organism that thrives in persistent polar cold rather than merely surviving it?|Psychrophile|Mesophile|Thermophile|Piezophile|Psychrophiles have low optimal temperatures. Cold tolerance alone is insufficient.
An archaeon is adapted to extreme hydrostatic pressure in a deep ocean trench. Which term classifies this preference?|Piezophile|Halophile|Thermophile|Acidophile|Piezophile and barophile both describe a preference for elevated pressure.
Which term describes metabolism rather than a preference for a particular physical condition?|Methanogen|Thermophile|Halophile|Acidophile|Methanogens generate methane during energy metabolism. They need not live in extremes of heat or salinity.
What distinguishes a methanogen from a methane oxidizer?|Methane is a product of its metabolism|Methane serves as its main electron donor|Oxygen is required for methane oxidation|Methane is its sole carbon input|Methanogenesis produces methane. Methanotrophy consumes it.
A salt-loving archaeon also favours a high pH. Which combined description fits?|Haloalkaliphile|Thermoacidophile|Thermohalophile|Acidophilic halophile|High salt and high pH are distinct adaptations that can occur together.
Which observation best separates a halophile from an organism that merely tolerates salt?|Its optimum occurs at elevated salinity|It survives a short salt exposure|It can occur in a coastal habitat|It maintains a stable internal pH|Preference or dependence differs from the ability to survive a stress.
Which observation challenges the claim that all archaea are extremophiles?|Archaea are active in temperate soils|Some archaea thrive under high pressure|Methanogens occur in oxygen-free sediments|Some archaea tolerate acidic hot springs|Archaea occupy ordinary environments as well as extreme ones.
Which feature supports placing a prokaryote in Archaea rather than Bacteria?|Ether-linked isoprenoid membrane lipids|A circular DNA molecule|Absence of a nuclear envelope|Ribosomes in the cytoplasm|Typical archaeal membrane lipids are chemically distinct. The other traits are shared by many prokaryotes.
An organism grows best at moderate temperature but tolerates occasional extreme heat. What does temperature preference make it?|Mesophile|Thermophile|Hyperthermophile|Psychrophile|Classification depends on its optimum rather than the maximum temperature it can endure.
Which two classifications could describe the same organism without specifying the same environmental variable?|Halophile and thermophile|Acidophile and alkaliphile|Psychrophile and hyperthermophile|Mesophile and extreme thermophile|Salt and temperature preferences can be described independently.
Which label describes an organism adapted to very low water availability, independent of whether salt causes the dryness?|Xerophile|Halophile|Alkaliphile|Piezophile|Xerophiles thrive in dry conditions. Halophiles specifically prefer high salt.
An organism favours a concentrated sugar solution. Which term specifically describes a preference for high osmotic pressure?|Osmophile|Piezophile|Thermophile|Acidophile|Osmophiles favour high solute concentrations. Piezophiles favour hydrostatic pressure.
Which label best fits an organism that thrives under several extreme conditions simultaneously?|Polyextremophile|Facultative anaerobe|Mesophile|Methanogen|A polyextremophile tolerates multiple extremes, such as high salinity and high pH.
Which description distinguishes a thermophile from a hyperthermophile most directly?|The temperature at which growth is optimal|The maximum acidity it can tolerate|Its source of chemical energy|Its dependence on dissolved oxygen|Hyperthermophiles are the subset with especially high temperature optima.
@classification
In the traditional six-kingdom classroom model, which two kingdoms contain prokaryotes?|Eubacteria and Archaebacteria|Archaebacteria and Protista|Eubacteria and Protista|Protista and Fungi|The other four kingdoms consist of eukaryotes. This is a historical teaching model.
Which list contains only the four eukaryotic kingdoms of that six-kingdom model?|Protista, Fungi, Plantae, Animalia|Archaebacteria, Fungi, Plantae, Animalia|Protista, Eubacteria, Plantae, Animalia|Protista, Fungi, Archaebacteria, Animalia|Protists, fungi, plants and animals have eukaryotic cells.
Which rank lies immediately above order in the standard major hierarchy?|Class|Family|Phylum|Genus|The sequence here is phylum, class, order, family.
Two organisms share a family but have different genera. Which rank must also be shared?|Order|Species|Genus|Subspecies|Family sits within order. Sharing the broader rank does not imply sharing the narrower ones.
Which sequence runs from the least inclusive rank to the most inclusive?|Species → genus → family → order|Genus → species → order → family|Order → family → genus → species|Species → family → genus → order|Each step from species toward domain includes a broader group.
A clam and a snail share Mollusca but belong to different classes. What is their narrowest shared major rank?|Phylum|Order|Family|Kingdom|Mollusca is a phylum. A class is a subdivision of a phylum.
Which replacement converts the old five-kingdom model to the usual six-kingdom school model?|Split Monera into Eubacteria and Archaebacteria|Split Protista into algae and protozoans|Split Fungi into molds and yeasts|Split Animalia into vertebrates and invertebrates|The older Monera grouped prokaryotes together.
Why is a list of six kingdoms not an evolutionary ladder?|Kingdoms are parallel groups at one rank|Each kingdom is a rank within the next|Kingdoms correspond to successive fossil ages|Each kingdom leads directly to a single descendant|The classroom list is a convention. Branching ancestry is represented by phylogenies.
Lynx canadensis and Lynx rufus belong to different species. Which is their narrowest shared major rank?|Genus|Family|Order|Class|The first word of both binomials identifies the genus Lynx.
Which sequence correctly bridges kingdom and family, from broad to narrow?|Phylum → class → order|Class → phylum → order|Phylum → order → class|Order → class → phylum|The complete hierarchy starts with domain, kingdom and ends with family, genus, species.
@bodyplans
A clam has two hinged valves, a mantle and a muscular foot. What is its phylum?|Mollusca|Brachiopoda|Arthropoda|Annelida|Clams are bivalve molluscs. The two shells alone would be weaker evidence than the mantle and foot.
Which phylum contains a clam, squid and garden snail?|Mollusca|Annelida|Arthropoda|Echinodermata|The molluscan foot is modified in different ways, including into arms and tentacles in cephalopods.
Which pair belongs to the same phylum despite sharply different degrees of cephalization?|Clam and octopus|Clam and barnacle|Octopus and sea star|Snail and earthworm|Bivalves and cephalopods share the molluscan body plan, but their heads and senses differ markedly.
A barnacle has a shell, jointed feeding appendages and a moulting exoskeleton. Which phylum fits?|Arthropoda|Mollusca|Annelida|Cnidaria|Barnacles are crustaceans. Jointed appendages and moulting are stronger clues than shell shape.
A sessile animal filters water through pores using collar cells and lacks true tissues. Which phylum fits?|Porifera|Cnidaria|Mollusca|Echinodermata|Choanocytes and the canal system are characteristic of sponges.
An animal has a gastrovascular cavity, stinging cells and tentacles around the mouth. Which phylum fits?|Cnidaria|Platyhelminthes|Porifera|Echinodermata|Cnidocytes are the diagnostic cells of cnidarians.
A flattened worm has paired eyespots, a branching gut with one opening and no body cavity around the gut. Which phylum fits?|Platyhelminthes|Nematoda|Annelida|Mollusca|Planarians are bilateral acoelomate flatworms.
An unsegmented worm has a complete digestive tract, a cuticle and a pseudocoelom. Which phylum fits?|Nematoda|Annelida|Platyhelminthes|Nemertea|Roundworms have a pseudocoelom and moult their cuticle.
An earthworm has repeating internal partitions and a fluid-filled cavity lined by mesoderm. What is its phylum?|Annelida|Nematoda|Platyhelminthes|Arthropoda|Earthworms are segmented coelomates.
An adult has tube feet connected to a water vascular system. Its larva is bilateral. What is its phylum?|Echinodermata|Cnidaria|Mollusca|Chordata|Tube feet and the water vascular system distinguish echinoderms.
A marine larva has a dorsal hollow nerve cord, notochord and post-anal tail. The adult attaches to a rock. Which phylum includes it?|Chordata|Porifera|Echinodermata|Annelida|Tunicates express key chordate features most clearly as larvae.
Which symmetry pattern is typical of a sponge, an adult sea anemone and a planarian, respectively?|Asymmetrical, radial, bilateral|Radial, asymmetrical, bilateral|Asymmetrical, bilateral, radial|Bilateral, radial, asymmetrical|Most sponges lack a regular plane of symmetry. Anemones have a central axis and planarians a distinct left and right.
Which comparison best describes a typical sea star as it develops?|Bilateral larva, pentaradial adult|Radial larva, bilateral adult|Asymmetrical larva, bilateral adult|Pentaradial larva, asymmetrical adult|Echinoderm adult radial symmetry is secondary to a bilateral ancestry.
How does radial symmetry differ from bilateral symmetry in the standard body-plan model?|Several planes through one axis versus one matching plane|One matching plane versus several planes through an axis|No matching plane versus one matching plane|Several matching planes versus no central axis|Bilateral animals have a single plane dividing left and right mirror halves.
Why is cephalization associated with directional locomotion?|The leading end meets new stimuli first|A central mouth samples all directions equally|Radial nerves transmit signals along every arm|Segmentation prevents local sensory processing|Concentrating sensory and nervous structures anteriorly helps an animal respond as it moves.
Which animal best shows that bilateral symmetry alone does not guarantee a prominent head?|Clam|Sea anemone|Adult sea star|Bath sponge|A clam retains a bilateral body plan but has a reduced head.
Which observation most directly demonstrates cephalization?|Paired eyes and ganglia concentrated anteriorly|A nerve net spread around the oral surface|Repeated ganglia of equal size in every segment|A ring of nerves around a central mouth|Cephalization means concentration of sensory and nervous structures at the anterior end.
Two animals have radial adult symmetry. One has cnidocytes and the other tube feet. What developmental difference is expected?|Two germ layers versus three|Three germ layers versus two|Neither develops true germ layers|Both develop two germ layers|Anemones are diploblastic. Echinoderms are triploblastic despite their adult symmetry.
Which combination describes a typical cnidarian?|Ectoderm and endoderm separated by mesoglea|Mesoderm and ectoderm separated by endoderm|Three layers surrounding a pseudocoelom|Three layers surrounding a true coelom|Mesoglea between the two tissue layers is not a third embryonic germ layer.
Which phylum lacks the true embryonic tissue layers of eumetazoans in the standard school model?|Porifera|Cnidaria|Platyhelminthes|Nematoda|Sponges have specialized cells but lack the true tissues used in this classification.
Which process establishes the primary germ layers?|Gastrulation|Cleavage|Fertilization|Organogenesis|Cell movements during gastrulation establish germ layers before organs develop.
Which pair of vertebrate structures is primarily ectodermal in origin?|Epidermis and spinal cord|Dermis and spinal cord|Epidermis and skeletal muscle|Intestinal lining and spinal cord|Surface ectoderm gives rise to epidermis and neural ectoderm gives rise to the central nervous system.
Which pair of tissues develops primarily from mesoderm?|Cardiac muscle and blood|Epidermis and blood|Gut epithelium and cardiac muscle|Spinal cord and epidermis|Muscles, many connective tissues and blood are mesodermal derivatives.
Which pair originates mainly from endoderm in vertebrates?|Lining of the intestine and airway epithelium|Intestinal muscle and airway cartilage|Skin epidermis and gut lining|Heart muscle and lung capillaries|Endoderm forms the epithelial lining of much of the digestive and respiratory tracts.
The intestinal lining and its smooth muscle develop from which layers, respectively?|Endoderm and mesoderm|Mesoderm and endoderm|Ectoderm and mesoderm|Endoderm and ectoderm|Different tissues of one organ can come from different embryonic layers.
Which body cavity is completely lined by mesoderm-derived tissue?|True coelom|Pseudocoelom|Gastrovascular cavity|Digestive lumen|A true coelom has mesodermal lining on the body wall and around internal organs.
A cross-section shows mesoderm on the body wall side of a fluid space but no mesodermal lining around the gut. What is the body plan?|Pseudocoelomate|Coelomate|Acoelomate|Diploblastic|A pseudocoelom is not fully lined by mesoderm.
A triploblastic animal has solid tissue between the digestive tract and body wall. Which term applies?|Acoelomate|Pseudocoelomate|Coelomate|Diploblastic|An acoelomate can have a gut lumen without a separate body cavity around the gut.
Which sequence represents acoelomate, pseudocoelomate and coelomate examples in that order?|Planarian, roundworm, earthworm|Roundworm, planarian, earthworm|Planarian, earthworm, roundworm|Earthworm, roundworm, planarian|Flatworms lack a coelom, roundworms have a pseudocoelom and annelids possess a true coelom.
Why does a flatworm’s digestive space not make it a coelomate?|The gut lumen is inside the digestive tract|A coelom must open directly to the mouth|A coelom is the space within a nerve cord|Only segmented animals can have a coelom|The coelom is a separate space between the gut and body wall.
In many arthropods, which cavity bathes organs in circulating haemolymph?|Haemocoel|Pseudocoelom|Gastrovascular cavity|Neural canal|Arthropods are coelomates with a reduced coelom. The large haemocoel belongs to the open circulatory system.
How can a fluid-filled body cavity assist movement in an earthworm?|Fluid resists compression as muscles contract|Fluid contracts actively to shorten each segment|Fluid hardens into a supporting exoskeleton|Fluid opens the gut directly into each segment|Coelomic fluid acts as a hydrostatic skeleton against which muscles work.
Which combination distinguishes mammals as a group, including egg-laying species?|Hair, mammary glands and three middle-ear bones|Hair, live birth and three middle-ear bones|Mammary glands, feathers and a single ear bone|Hair, a placenta and external ear flaps|Mammalian traits include hair at some developmental stage, milk-producing glands in females and three middle-ear ossicles.
Which observation disproves the claim that giving live birth defines every mammal?|A platypus lays eggs and nourishes its young with milk|A bat gives birth and uses powered flight|A whale gives birth and nurses its calf|A kangaroo carries its young in a pouch|Monotremes lay eggs but possess the defining mammalian features.
A vertebrate has a malleus, incus and stapes. Which class does this support?|Mammalia|Aves|Reptilia|Amphibia|The three middle-ear ossicles are a mammalian characteristic.
Which event is reproduction by fragmentation rather than repair alone?|Two planarian pieces each become a complete worm|A lizard regrows its tail after escape|A crab replaces a missing claw|A sea star replaces an arm without producing a new animal|Fragmentation produces additional individuals. Regeneration alone can simply repair tissue.
Which pair includes two groups with well-known examples of asexual reproduction by fragmentation?|Sponges and sea stars|Corals and sea urchins|Planarians and clams|Crabs and sea stars|Some sponges and sea stars form new individuals from fragments. This ability varies by species.
Why might a detached sea star arm fail to form a new individual?|Many species require part of the central disc|Detached arms lack any genetic material|The arm must first develop a fertilized egg|Tube feet prevent regeneration of the central disc|Regeneration differs among species. A severed arm alone is often insufficient.
A new hydra grows as a small projection before separating. How does this differ from fragmentation?|A bud develops while attached to the parent|A fertilized egg divides on the parent|An existing adult splits into comparable pieces|Two gametes fuse before the projection grows|Budding starts with a new outgrowth. Fragmentation starts with pieces of the original body.
`.trim();
{
 let set;
 const counts={};
 for(let row of bank14.split('\n')){
  if(row.startsWith('@')){set=row.slice(1);continue}
  const n=counts[set]=(counts[set]||0)+1,id='topic14-'+set+'-'+n;
  let visuals;
  if(set==='pedigrees'){visuals=[{pedigree:row[0]}];row=row.slice(2)}
  const [q,key,b,c,d,ex]=row.split('|'),a=(n*3+set.length)%4,choices=[b,c,d];choices.splice(a,0,key);
  let ref=set;
  if(set==='bodyplans')ref=n<=3?'molluscs':n>=36?'fragment':n>=33?'mammals':set;
  const reference=set==='oxygen'?'https://openstax.org/books/microbiology/pages/9-2-oxygen-requirements-for-microbial-growth':'https://openstax.org/books/biology-2e/pages/'+read14[ref];
  BANK.push({id,set,q,c:choices,a,ex,reference,cut:false,...(visuals?{visuals}:{})});
 }
}

// Each row is one independently scored concept. "+" requires the idea for credit.
// Look for linked terms within a short clause, with alternate spellings.
const Written14=(()=>{
 const pair=(x,y)=>new RegExp('(?:'+x+').{0,64}(?:'+y+')|(?:'+y+').{0,64}(?:'+x+')');
 const hom='homolog(?:ue|ous|s)',sis='sister chromatids?|sisters\\b',mid='equator|metaphase plate|middle|cent(?:er|re)|midline',split='separat|split|disjoin|parted|pulled apart|segregat|move apart|pull apart',poles='opposite (?:cell )?(?:poles|ends|sides)|different poles|toward.{0,14}poles|to (?:the )?poles',spindle='spindle|microtubule',nuc='nuclear (?:envelope|membrane)|nucle(?:us|i)',dup='duplicated|replicated|two (?:sister )?chromatids|2 (?:sister )?chromatids|chromatid pairs',align='align|line.{0,5}up|arrang|position|gather|meet';
 const hap=/chromosome (?:count|number).{0,15}hal(?:f|ve)|\bhaploid\b|\bn\b|one (?:chromosome )?set|half (?:the )?(?:original )?chromosome/;
 const cyto=/cytokinesis|cytoplasm.{0,22}(?:divid|split)|(?:divide|split).{0,22}cytoplasm|cleavage furrow|cell plate/;
 const reform=pair(nuc,'re.form|reform|reappear|reassembl|form again|return|rebuild|restor|form around');
 const condense=/condens|coil.{0,18}tight/;
 const startSpindle=pair(spindle,'form|assembl|develop|build|appear|organis|organiz|attach');
 const breakdown=pair(nuc,'break|dissolv|disintegrat|disappear|fragment|broken|degrad');
 const noReplication=/no (?:dna|chromosomes?) (?:is |are |gets? |will be )?(?:replicated|copied|duplicated|synthesi[sz]ed)|(?:dna|chromosome) replication (?:is absent|does not|stops)|no (?:new |further |second |additional )?(?:round of )?(?:dna (?:replication|synthesis|copying)|s phase|replication)|without (?:another |any |a second )?(?:round of )?(?:dna |chromosome )?(?:replicat|s phase|copy)|(?:dna|chromosomes?).{0,20}(?:not|never|isnt|arent) (?:be |been |get )?(?:re)?(?:replicat|copied|duplicat)|skip.{0,12}s phase|replication does not (?:occur|happen)/;
 const phases=[
 ['Prophase I','Explain what makes this stage different from mitotic prophase and how genetic variation arises.',3,
 'Homologous chromosomes pair by synapsis to form tetrads. Nonsister chromatids exchange DNA by crossing over at chiasmata. Chromosomes condense and the spindle forms.',[
 ['+Pairing of homologues',/synapsis|bivalents?|tetrads?|homolog.{0,24}(?:pair|join|synaps)|pair.{0,20}homolog/],
 ['+Crossing over',/cross(?:ing|es|ed)? over|recombin|exchange.{0,22}(?:segments|dna|genetic material)|(?:dna|segments).{0,20}exchang/],
 ['Nonsister chromatids or chiasmata',/non ?sister chromatids?|chiasm/],['Condensation',condense],['Spindle formation',startSpindle]]],
 ['Metaphase I','Describe the arrangement of chromosomes and explain why the eventual gametes can differ.',3,
 'Homologous pairs align at the equator. Each bivalent orients randomly, independently of the other pairs. Spindle fibres attach so homologues face opposite poles.',[
 ['+Paired homologues',/homolog|tetrad|bivalent|chromosome pairs|pairs of chromosomes/],['+Equatorial alignment',pair(align,mid)],['+Random orientation or independent assortment',/random|independent(?:ly)? (?:assort|orient|align|line|arrang)|(?:assort|align|orient|line up) independently/],['Spindle attachment',pair(spindle,'attach|connect|bind|kinetochore')]]],
 ['Anaphase I','Explain what moves, what stays together and how the chromosome number is reduced.',3,
 'Homologous chromosomes separate and move to opposite poles. Sister chromatids stay joined at their centromeres. Each pole receives one haploid set of duplicated chromosomes.',[
 ['+Separation of homologues',pair(hom+'|pairs of chromosomes|tetrads',split+'|'+poles)],['+Sisters stay joined',/sister.{0,28}(?:together|attached|joined|remain paired|stay paired|not separate|not split|intact|connected|held|bound)|centromere.{0,18}(?:intact|not split|not divide|together)|(?:joined|attached) sister chromatids/],
 ['Movement to opposite poles',new RegExp(poles)],['Reduction to one set',hap]]],
 ['Telophase I and cytokinesis','Describe the two products, including their chromosome number and DNA content relative to a gamete.',3,
 'Cytokinesis separates the cytoplasm into two haploid cells. Each chromosome still has two sister chromatids. Each cell contains twice as much DNA as a final gamete.',[
 ['+Haploid number',hap],['+Chromosomes still duplicated',new RegExp(dup+'|sister chromatids.{0,20}(?:attached|together|paired|joined)')],['Two products',/\b(?:two|2) (?:daughter |new |haploid |separate |genetically different ){0,3}(?:cells|nuclei|products)/],['Cytoplasmic division',cyto],['Twice the gamete DNA',/twice|double the dna|2c\b/]]],
 ['Prophase II','Explain how each cell prepares for the second division and what did not happen between divisions.',3,
 'No DNA replication occurs between divisions. In each haploid cell a new spindle forms. Chromosomes condense if they had relaxed, and any reformed nuclear envelope breaks down.',[
 ['+No intervening replication',noReplication],['+New spindle',startSpindle],['Haploid cell',hap],['Condensation',condense],['Nuclear envelope breakdown',breakdown]]],
 ['Metaphase II','Describe how chromosomes line up and how their attachment differs from metaphase I.',3,
 'Duplicated chromosomes align individually at the equator. Spindle fibres from opposite poles attach to the sister kinetochores of each chromosome.',[
 ['+Individual chromosomes',/individua|singl[ey]|single file|one by one|one at a time|unpaired|not (?:in )?(?:homologous )?pairs/],
 ['+Equatorial alignment',pair(align,mid)],['+Bipolar attachment',pair(spindle+'|kinetochore|centromere|sister',poles+'|bipolar|opposing poles|opposite directions')],['Duplicated chromosomes',new RegExp(dup)]]],
 ['Anaphase II','Explain the separation mechanism and what each separated structure becomes.',3,
 'Centromeric cohesion is lost. Sister chromatids separate and move to opposite poles. Each chromatid is now an individual chromosome.',[
 ['+Sister chromatids separate',pair(sis+'|chromatids',split+'|'+poles)],['+Opposite poles',new RegExp(poles)],['Centromere separation or cohesion loss',pair('centromere|cohesi',split+'|cleav|break|lost|releas|degrad|loss|divid')],['Chromatids become chromosomes',/become.{0,25}chromosome|(?:now|individual|daughter|independent|separate|single) chromosomes?|count.{0,25}chromosome/]]],
 ['Telophase II and cytokinesis','Account for the products of one diploid precursor in a symmetric meiosis. Describe the final nuclear or cell changes.',4,
 'Nuclear envelopes reform and chromosomes decondense. Cytokinesis yields four genetically distinct haploid cells. Each chromosome now consists of a single chromatid.',[
 ['+Four products',/\b(?:four|4) (?:new |daughter |different |distinct |genetically |unique |nonidentical |separate |haploid ){0,6}(?:cells|gametes|nuclei|products)/],['+Haploid number',hap],['Genetic variation',/genetic.{0,18}(?:differ|distinct|vari|unique|divers)|non ?identical|unique combinations/],['Nuclear reassembly',reform],['Cytokinesis',cyto],['One chromatid each',/(?:one|single|1) chromatid|unreplicated|unduplicated/]]]
 ];
 const list=(label,re)=>['+'+label,re];
 const bio=[
 ['Taxonomic ranks','List the eight main taxonomic ranks from broadest to narrowest, including domain.',8,'Domain → Kingdom → Phylum → Class → Order → Family → Genus → Species.',
 'domain kingdom phylum class order family genus species'.split(' ').map(t=>list(t,new RegExp('\\b'+t+'\\b'))),true],
 ['Six kingdoms','Name the six kingdoms in the traditional classroom model. Try the usual classroom sequence. Equivalent orders earn credit because these are parallel groups.',6,
 'Eubacteria → Archaebacteria → Protista → Fungi → Plantae → Animalia. This is one classroom sequence, not an evolutionary progression. Modern classifications also use the domains Bacteria, Archaea and Eukarya.',[
 list('Eubacteria',/\b(?:eubacteria|bacteria)\b/),list('Archaebacteria',/\b(?:archaebacteria|archaea)\b/),list('Protista',/\bprotist[as]?\b/),list('Fungi',/\bfungi\b/),list('Plantae',/\b(?:plants|plantae)\b/),list('Animalia',/\b(?:animals|animalia)\b/) ]],
 ['Mammals','Name three defining mammalian traits shared across the major mammal groups, including monotremes. Avoid traits shared with birds.',3,
 'Hair at some life stage, mammary glands that produce milk in females, and three middle-ear bones (malleus, incus and stapes). Other accepted traits include a neocortex and a single dentary bone on each side of the lower jaw.',[
 ['Hair or fur',/\bhairs?\b|\bfur\b/],['Mammary glands or milk production',/\bmammary\b|\b(?:mammarian|mammery|mamary|mammory|mammari) glands?\b|\blactat(?:e|es|ing|ion)\b|\bmilk\b/],['Neocortex',/\b(?:neo ?cortex|isocortex|six layered cerebral cortex|6 layered cerebral cortex)\b/],['Three middle-ear bones',/(?:three|3).{0,22}(?:ear bones|ossicles|bones.{0,18}ear)|malleus.{0,18}incus.{0,18}stapes/],['Single dentary per side',/single dentary|one dentary|single bone.{0,26}(?:lower jaw|mandible)/]]],
 ['Cephalization','Explain why a planarian benefits from a head in a way a sessile anemone generally does not. Compare symmetry and movement.',4,
 'A planarian has bilateral symmetry and directional movement. Sensory organs and nerve tissue concentrate at the anterior end, which encounters stimuli first. An anemone has radial symmetry and encounters stimuli from several directions.',[
 ['+Bilateral symmetry',/bilateral/],['+Radial symmetry',/\bradial/],['+Anterior sensory concentration',pair('head|anterior|front|leading end','sens|nerve|brain|gangli')],['Directional movement',/directional|one direction|forward|moves? head first|direction of (?:travel|movement)/],['Multiple directions',/(?:many|several|multiple|all|any|different) directions|all sides/]]],
 ['Embryonic layers','Give one vertebrate tissue derived from each primary germ layer. Pair each layer and tissue in its own sentence or line.',3,
 'Ectoderm forms the epidermis and nervous system. Mesoderm forms muscle, blood and bone. Endoderm forms the stomach lining and the epithelium of much of the digestive and respiratory tracts.',[
 list('Ectoderm and derivative',pair('ectoderm','\\bepiderm|nervous|neuron|brain|spinal cord|\\bskin (?:surface|epitheli)|\\bskin tissue\\b|\\bouter (?:layer of (?:the )?)?skin\\b')),
 list('Mesoderm and derivative',pair('mesoderm','muscl|bone|blood|\\bderm(?:is|al)\\b|kidney|heart|connective tissue')),
 list('Endoderm and derivative',pair('endoderm','(?:stomach|gastric|gut|digestive|intestinal|airway|respiratory|intestin|trachea|esophag|bronch).{0,18}(?:lining|epitheli|mucosa)|(?:lining|epithelium|mucosa).{0,22}(?:stomach|gut|digestive|intestin|airway|respiratory|trachea|esophag|bronch)|liver|pancreas'))]],
 ['Body cavities','Classify a planarian, a roundworm and an earthworm by body cavity. Give each animal and category on a separate line.',3,
 'Planarian — acoelomate, no cavity around the gut. Roundworm — pseudocoelomate, incomplete mesodermal lining. Earthworm — coelomate, complete mesodermal lining.',[
 list('Planarian',pair('planari|flatworm|platyhelminth','acoelom|no (?:body )?cavity|no coelom')),
 list('Roundworm',pair('roundworm|nematod','pseudo ?coelom')),
 list('Earthworm',pair('earthworm|annelid','\\bcoelomate|true coelom|eucoelom'))]]
 ];
 bio.push(
 ['Oxygen requirements','Compare an obligate aerobe, an obligate anaerobe, a facultative anaerobe and an aerotolerant anaerobe. Write one sentence per type, including its name and how it uses or tolerates oxygen.',4,
 'An obligate aerobe requires oxygen. An obligate anaerobe is inhibited by oxygen. A facultative anaerobe grows with or without oxygen and can use it for respiration. An aerotolerant anaerobe tolerates oxygen but does not use it for respiration.',[
 list('Obligate aerobe',pair('(?:obligate|strict) aerobe','(?:need|require|depend).{0,15}(?:oxygen|o2)|(?:oxygen|o2) is (?:necessary|required|essential)')),
 list('Obligate anaerobe',pair('(?:obligate|strict) anaerobe','inhibit|toxic|killed|cannot (?:grow|survive|tolerate)|cant (?:grow|survive|tolerate)|requires? (?:an )?(?:absence of oxygen|oxygen free)')),
 list('Facultative anaerobe',pair('facultative anaerobe','with (?:or|and) without|both|switch|(?:use|prefer).{0,9}(?:oxygen|o2).{0,20}(?:available|present)')),
 list('Aerotolerant anaerobe',pair('aerotolerant anaerobe','does not use|do not use|never uses|cannot use|cant use|without using|relies on fermentation|ferments'))]],
 ['Archaeal habitats','Give the type and preferred condition for a halophile, acidophile, alkaliphile and thermophile. Write one pairing per line.',4,
 'Halophiles favour high salt. Acidophiles thrive at low pH. Alkaliphiles favour high pH. Thermophiles favour high temperatures.',[
 list('Salt',pair('halophil','salty|high (?:salt|salinity)|concentrated brine|hypersaline')),
 list('Low pH',pair('acidophil','low ph|acidic|high acidity')),
 list('High pH',pair('alkal[io]phil','high ph|alkaline|basic (?:water|conditions|environments?)')),
 list('Heat',pair('thermophil','hot|heat|high temp'))]]
);
const decks={gen:phases,bio};
 function grade(q,answer){
  const raw=answer.toLowerCase().replace(/['’]/g,'').replace(/[-–—]/g,' ').replace(/doesnt/g,'does not').replace(/dont/g,'do not').replace(/isnt/g,'is not');
  const tissue=q===bio[4];
  const normalized=tissue?raw.replace(/\b(ecto|meso|endo)dem(al)?\b/g,'$1derm$2'):raw;
  const lines=normalized.split(/[.!?;\n]+/).map(t=>t.replace(/[^a-z0-9 ]/g,' ').replace(/\s+/g,' ').trim());
  const hits=q[4].map(([label,re])=>lines.some(line=>{
   if(!re.test(line))return false;
   if(tissue&&label.includes('Ectoderm')&&/\bskin tissue\b/.test(line)&&/\bderm(?:is|al)\b/.test(line)&&!/\bepiderm/.test(line))return false;
   if(q===phases[2])line=line.replace(/sister chromatids (?:do not|never) (?:separate|split)/g,'sisters remain joined');
   if(q===phases[5])line=line.replace(/not (?:in )?(?:homologous )?pairs/g,'individually');
   if(label.includes('No intervening')||label.includes('stay joined')||label.includes('Individual chromosomes')||label.includes('Planarian'))return true;
   return !/\b(?:never|not|no|without)\s+(?:any |the )?(?:neo ?cortex|isocortex|mammary|hair|fur|crossing|synapsis|separation|separate|align|pair|form|haploid|random|cytokinesis|spindle|tetrad|condens|independent|bilateral|radial|movement|split|divide|reform)/.test(line)
  }));
  const count=hits.filter(Boolean).length;
  const order=!q[5]||q[4].every((x,i)=>!i||raw.search(q[4][i-1][1])<raw.search(x[1]));
  const ok=order&&count>=q[2]&&q[4].every(([label],i)=>!label.startsWith('+')||hits[i]);
  const notes=[];
  if(tissue&&hits[0]&&/\bskin tissue\b/.test(raw))notes.push('Skin tissue counted as epidermis. On a test, write “epidermis” because most of the underlying dermis comes from mesoderm.');
  if(tissue&&normalized!==raw)notes.push('Spelling corrected. The three layers are ectoderm, mesoderm and endoderm.');
  return {hits,count,order,ok,notes};
 }
 function card(u){
  if(!decks[u])return '';
  const gen=u==='gen';
  return '<div class="card"><h2>'+(gen?'Meiosis I and II':'Biodiversity written recall')+'</h2><p class="m">'+(gen?'Explain all eight stages, one at a time. Practise family trees and chromosome errors separately.':'Recall classification, body plans, oxygen requirements and archaeal habitats.')+'</p><div class="study-actions"><button class="p" onclick="Written14.open()">Written practice · '+decks[u].length+'</button><button onclick="Written14.quiz()">'+(gen?'Pedigrees · 18':'Animal body plans · 39')+'</button></div></div>'
 }
 function quiz(){const s=S.u==='gen'?'pedigrees':'bodyplans';go({v:'run',mode:'quiz',u:S.u,deck:shuf(BANK.filter(x=>x.s===s)),i:0,ok:0,bad:[]})}
 function open(){go({v:'written14',u:S.u,i:0,rows:decks[S.u].map(()=>({answer:''}))})}
 function render(){
  const u=S.u,deck=decks[u],i=S.i,r=S.rows[i],q=deck[i];
  const score=S.rows.filter(x=>x.result?.ok).length;
  head(u==='gen'?'Meiosis I and II':'Biodiversity recall');
  const page=$.querySelector('.page');
  const exit='<button onclick="go({v:&quot;unit&quot;,u:S.u})">Back to '+U[u]+'</button>';
  if(!r){
   page.insertAdjacentHTML('beforeend','<div class="card"><h2>'+score+' / '+deck.length+' marks</h2>'+deck.map(([title],j)=>'<p>'+(S.rows[j].result?.ok?'✓ ':'Review · ')+title+'</p>').join('')+'<div class="study-actions"><button class="p" onclick="Written14.open()">Start again</button>'+exit+'</div></div>');return;
  }
  const g=r.result;
  const required=q[4].filter(([label])=>label.startsWith('+')).length;
  const rule=required===q[4].length?'All groups are required.':required?'Include the '+required+' essential ideas in your total.':'Any '+q[2]+' groups count.';
  page.insertAdjacentHTML('beforeend','<div class="card" style="max-width:760px;margin:0 auto"><small>Question '+(i+1)+' of '+deck.length+' · '+score+' marks so far</small><h2>'+q[0]+'</h2><p>'+q[1]+'</p><p><b>1 mark requires '+q[2]+' of '+q[4].length+' distinct keyword groups'+(q[5]?' in order':'')+'.</b> '+rule+' Repeated terms count once.</p><p class="m">Use short sentences. Automatic marking checks key phrases and can miss valid wording or contradictions.</p><textarea aria-label="Written answer" id="response14" maxlength="2400" rows="6" style="font:inherit;font-size:16px;box-sizing:border-box;width:100%;padding:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:8px" '+(g?'readonly':'')+'></textarea><div id="grade14" role="status" tabindex="-1"></div><div class="study-actions">'+(g?'<button class="p" onclick="Written14.next()">'+(i+1===deck.length?'See score':'Next question')+'</button>'+(!g.ok?'<button onclick="Written14.retry()">Try again</button>':''):'<button class="p" onclick="Written14.mark()">Check answer</button><button onclick="Written14.mark(true)">Skip and review</button>')+exit+'</div></div>');
  const el=document.getElementById('response14');el.value=r.answer;el.oninput=()=>r.answer=el.value;
  if(g){
   const f=document.getElementById('grade14');
   f.innerHTML='<h3>'+(g.ok?'1 / 1 · Correct':'0 / 1 · Review')+' · '+g.count+' / '+q[4].length+' matched</h3>'+(!g.order?'<p>Check the order of the ranks.</p>':'')+q[4].map(([l],j)=>'<div>'+(g.hits[j]?'✓ ':g.ok?'Also accepted · ':'Missing · ')+l.replace(/^\+/,'')+(l.startsWith('+')?' (required)':'')+'</div>').join('')+(q===bio[2]&&/\b(?:mammarian|mammery|mamary|mammory|mammari) glands?\b/i.test(r.answer)&&g.hits[1]?'<p>Spelling accepted. The standard term is <b>mammary glands</b>.</p>':'')+g.notes.map(note=>'<p>'+note+'</p>').join('')+'<p><b>Model answer</b></p><p>'+q[3]+'</p>';
   f.focus()
  }
 }
 function mark(skip=false){
  const r=S.rows[S.i];if(r.result)return;
  if(!skip&&!r.answer.trim())return document.getElementById('response14').focus();
  r.result=grade(decks[S.u][S.i],skip?'':r.answer);render()
 }
 return {open,quiz,card,render,grade,decks,mark,next(){S.i++;render();window.scrollTo(0,0)},retry(){delete S.rows[S.i].result;render();document.getElementById('response14').focus()}}
})();
