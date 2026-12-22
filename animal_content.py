"""SBI3U Strand E: original questions, correct answer first; build step shuffles choices."""
import json,random
from pathlib import Path
R=Path(__file__).parent
groups={
 'organization':'''What is the correct order of organization in a multicellular animal?|Cell → tissue → organ → organ system → organism|Tissue → cell → organ → organism → organ system|Organ → organ system → tissue → cell → organism|Cell → organ → tissue → organism → organ system|Similar specialized cells form tissues; tissues form organs.
Which tissue covers body surfaces and lines cavities?|Epithelial tissue|Connective tissue|Nervous tissue|Muscle tissue|Epithelia protect, absorb, secrete and exchange substances.
Which tissue supports and connects other tissues?|Connective tissue|Epithelial tissue|Nervous tissue|Muscle tissue|Bone, cartilage, blood and adipose are connective tissues.
What is the primary function of muscle tissue?|Contraction to produce force or movement|Transmission of genetic information|Secretion of all enzymes|Storage of oxygen gas|Muscle cells contract to produce movement.
Which tissue specializes in rapid signalling?|Nervous tissue|Adipose tissue|Epithelial tissue|Cartilage|Neurons transmit signals and glia support them.
What is homeostasis?|Regulation of internal conditions within functional ranges|Keeping all processes absolutely constant|Preventing all changes in environment|The destruction of all pathogens|Homeostasis involves dynamic adjustment, often by negative feedback.
What typically happens in negative feedback?|A response opposes the initial change|A response amplifies the initial change|The stimulus is never detected|Organs stop communicating|Negative feedback helps stabilize regulated variables.
What directly connects the digestive and circulatory systems?|Absorption of nutrients into blood or lymph|Movement of air into the trachea|Contraction of the diaphragm|Ejection of air from lungs|Absorbed nutrients can be transported to cells.
What makes an organ a distinct level of organization?|Multiple tissues cooperate in a particular function|It contains only one cell|It is always part of the skeleton|It functions independently of all other organs|An organ combines multiple tissue types.
What do cells require continuously for aerobic cellular respiration?|Oxygen and fuel molecules such as glucose|Carbon dioxide and bile|Pepsin and water vapour|Platelets and starch|Cells use oxygen to extract energy from fuel molecules.''',
 'respiratory':'''Which pathway correctly traces inhaled air?|Nose or mouth → pharynx → larynx → trachea → bronchi → bronchioles → alveoli|Nose → alveoli → trachea → bronchi|Nose → oesophagus → stomach → alveoli|Nose → aorta → lungs → pharynx|Air reaches increasingly small passages before entering alveoli.
What is the role of nasal mucus and hairs?|Filter particles and help condition air|Transport oxygen in red blood cells|Produce digestive bile|Pump air into the blood|The nasal passages help warm, moisten and filter air.
What prevents food from entering the airway during swallowing?|Epiglottis|Diaphragm|Alveolus|Vocal fold alone|The epiglottis helps cover the laryngeal opening.
What is the function of cartilage rings in the trachea?|Help prevent airway collapse|Pump blood to alveoli|Produce mucus in the liver|Absorb sugars|Cartilage supports the airway.
What moves mucus toward the throat?|Cilia in the airway epithelium|Red blood cells|Villi in the lungs|Alveolar surfactant alone|Cilia move trapped particles and mucus toward the pharynx.
What is ventilation?|Movement of air into and out of the lungs|Diffusion of oxygen into tissues|Breakdown of food in cells|Transport of hormones around the body|Ventilation maintains gas gradients at the lung surface.
What happens to the diaphragm during quiet inhalation?|It contracts and flattens|It relaxes and domes upward|It contracts and pushes upward|It stops moving entirely|Thoracic volume increases and lung pressure decreases.
During quiet inhalation, how does pressure inside the lungs change relative to atmospheric pressure?|It briefly falls below atmospheric pressure|It rises above atmospheric pressure|It remains exactly equal throughout|It becomes zero|Air enters down a pressure gradient.
What happens during quiet exhalation?|The diaphragm relaxes and thoracic volume decreases|The diaphragm contracts and flattens|Lung volume increases|Blood stops flowing through the lungs|Elastic recoil and muscle relaxation move air out.
What do intercostal muscles help regulate?|Movement of the rib cage during ventilation|Peristalsis of the oesophagus|Blood clot formation|Bile secretion|Rib cage motion alters thoracic volume.
Why are alveoli effective exchange surfaces?|Large total area and very thin moist walls|Thick walls and low blood supply|Small surface area and no capillaries|Rigid cartilage and dry cells|These features promote diffusion.
Oxygen moves from alveolar air into pulmonary capillaries mainly by what process?|Diffusion down its partial-pressure gradient|Active transport using ATP|Osmosis|Peristalsis|Oxygen diffuses from higher to lower partial pressure.
Where does carbon dioxide diffuse during pulmonary gas exchange?|From pulmonary capillary blood into alveoli|From alveoli into pulmonary blood only|From the stomach into bronchi|From the aorta into the trachea|Exhalation removes CO₂ delivered to the lungs.
What carries most oxygen in blood?|Hemoglobin in red blood cells|Plasma glucose|Platelets|White blood cells|Oxygen binds reversibly to hemoglobin.
What transports most carbon dioxide in blood?|Bicarbonate ions in plasma|Oxygen molecules on platelets|Free glycogen|Bile salts|CO₂ is largely converted to bicarbonate for transport.
What is internal gas exchange?|Exchange of gases between systemic blood and tissues|Movement of air through the trachea|Exchange between alveoli and pulmonary blood only|Digestion of starch|Oxygen leaves systemic capillaries and CO₂ enters.
During exercise, why does ventilation usually increase?|Greater cellular respiratory demand increases gas-exchange requirements|Lung alveoli disappear|Oxygen becomes unnecessary|The digestive tract stops absorbing everything|Working tissues consume more oxygen and produce more carbon dioxide.
What is tidal volume?|Air moved in or out during one normal breath|Maximum air exhaled after maximum inhalation|Air remaining after maximum expiration|Breaths taken in one minute|Tidal volume describes normal breath size.
What is vital capacity?|Maximum volume exhaled after a maximal inhalation|Air always left after maximal expiration|Volume of blood pumped per beat|Normal breathing frequency|Vital capacity includes tidal, inspiratory reserve and expiratory reserve volumes.
What does a spirometer measure?|Air volume and flow during breathing|Blood pressure|Heart electrical activity|Blood glucose concentration|Spirometry helps describe lung function.
What does pulmonary surfactant do?|Reduces surface tension in alveoli|Raises stomach acidity|Makes blood clot|Digests fats|Surfactant helps reduce alveolar collapse.
What does the pleural membrane help accomplish?|Allows low-friction movement and mechanical coupling of lungs and chest wall|Prevents blood from entering arteries|Pumps lymph from the intestine|Produces red blood cells|The pleural space permits lung motion during breathing.''',
 'circulatory':'''What is the main purpose of the circulatory system?|Transport gases, nutrients, wastes and other substances|Digest starch into glucose|Move air into alveoli|Produce every hormone|Circulation links exchange surfaces and tissues.
Which chamber first receives most systemic venous blood?|Right atrium|Left atrium|Right ventricle|Left ventricle|The venae cavae return blood to the right atrium.
Which chamber pumps blood into pulmonary circulation?|Right ventricle|Left ventricle|Right atrium|Left atrium|The right ventricle ejects into the pulmonary trunk.
Which chamber receives oxygen-rich blood from the lungs?|Left atrium|Right atrium|Right ventricle|Left ventricle|Pulmonary veins empty into the left atrium.
Which chamber pumps blood into systemic circulation?|Left ventricle|Right ventricle|Left atrium|Right atrium|The left ventricle ejects blood into the aorta.
Why is the left ventricular wall thicker than the right?|It generates higher pressure for systemic circulation|It stores bile|It receives no blood|It only pumps to the nearby lungs|Systemic circulation has greater resistance.
Which valve lies between the right atrium and right ventricle?|Tricuspid valve|Mitral valve|Aortic valve|Pulmonary valve|The right atrioventricular valve has three cusps.
Which valve lies between the left atrium and left ventricle?|Mitral or bicuspid valve|Tricuspid valve|Pulmonary valve|Aortic valve|The left atrioventricular valve has two leaflets.
Which valve prevents backflow from the aorta into the left ventricle?|Aortic semilunar valve|Tricuspid valve|Mitral valve|Pulmonary valve|The aortic valve opens during ventricular ejection.
What is the function of heart valves?|Prevent backward flow when pressure gradients reverse|Generate oxygen|Store blood permanently|Contract like ventricular muscle|Valves maintain one-way flow.
Which vessels supply the heart muscle itself?|Coronary arteries|Pulmonary veins|Hepatic portal vein|Venae cavae|The myocardium needs its own blood supply.
Which structure normally initiates the heartbeat?|Sinoatrial node|Aortic valve|Pulmonary artery|Platelets|The SA node is the heart's natural pacemaker.
What does the AV node do?|Delays conduction before ventricular activation|Adds oxygen to blood|Produces red blood cells|Controls digestion|The delay allows ventricular filling.
What does systole refer to in the cardiac cycle?|Contraction phase|Relaxation phase|The formation of platelets|Gas diffusion|Ventricular systole produces ejection.
What does diastole refer to?|Relaxation and filling phase|All muscle contraction|Air leaving the lungs|Blood clotting|The heart relaxes and fills during diastole.
What do the two usual heart sounds primarily indicate?|Closure of atrioventricular then semilunar valves|Opening of the trachea|Movement of red cells into lungs|Digestion in the stomach|Valve closure produces vibrations heard as sounds.
What is an artery?|A vessel carrying blood away from the heart|A vessel always carrying oxygen-rich blood|A vessel returning blood to the heart|A vessel containing only plasma|Direction, not oxygen content, defines arteries.
What is a vein?|A vessel carrying blood toward the heart|A vessel always carrying oxygen-rich blood|A vessel always carrying blood away from the heart|An organ that makes blood|Veins return blood to the heart.
Why are some veins equipped with valves?|To limit backward flow at low pressure|To increase alveolar surface area|To digest nutrients|To produce white blood cells|Valves and skeletal muscle contractions aid venous return.
What characteristic supports exchange in capillaries?|Very thin endothelial walls|Very thick muscular walls|Cartilage rings|Impermeable epithelial walls|Thin walls allow efficient exchange.
Which vessel carries oxygen-poor blood away from the heart?|Pulmonary artery|Pulmonary vein|Aorta|Coronary artery|Pulmonary arteries carry blood toward lungs.
Which vessel carries oxygen-rich blood toward the heart?|Pulmonary vein|Pulmonary artery|Vena cava|Inferior vena cava|Pulmonary veins return oxygenated blood.
What is double circulation?|Blood passes through the heart twice in one complete systemic and pulmonary circuit|Blood never visits the lungs|Blood flows in only one vessel|All vessels carry oxygen-rich blood|Mammals have pulmonary and systemic circuits.
What is the liquid portion of blood called?|Plasma|Platelets|Erythrocytes|Leukocytes|Plasma carries dissolved substances and blood cells.
What is the main function of erythrocytes?|Transport oxygen using hemoglobin|Make antibodies|Initiate clotting|Digest fats|Red blood cells contain hemoglobin.
What is a primary role of leukocytes?|Immune defense|Carry most oxygen|Store bile|Produce stomach acid|White blood cells participate in immune responses.
What is a primary role of platelets?|Help form blood clots|Carry most oxygen|Absorb amino acids|Pump blood through arteries|Platelets contribute to clot formation.
What does systolic blood pressure represent?|Peak arterial pressure during ventricular contraction|Lowest pressure during relaxation|Pressure in the trachea|Blood oxygen percentage|Systolic pressure is the upper number in a typical reading.
What does diastolic blood pressure represent?|Arterial pressure during ventricular relaxation|Maximum arterial pressure|Lung air volume|Blood volume in the stomach|Diastolic pressure is the lower number.
What is stroke volume?|Blood pumped by one ventricle per beat|Beats per minute|Volume of inhaled air|Pressure inside an artery|Cardiac output equals stroke volume times heart rate.
Heart rate is 75 beats/min and stroke volume is 70 mL. What is cardiac output?|5.25 L/min|1.07 L/min|75 L/min|145 mL/min|75 × 70 = 5250 mL/min.
Which component of lymphatic circulation returns excess tissue fluid to blood?|Lymphatic vessels|Bronchioles|Bile ducts|Salivary glands|Lymphatic drainage helps maintain tissue fluid balance.
What does the spleen do?|Filters blood, participates in immunity and removes many aged red cells|Produces bile for digestion|Pumps blood to the lungs|Stores urine|The spleen is a lymphatic organ involved in blood filtration.''',
 'digestive':'''What is mechanical digestion?|Physical breakdown of food into smaller pieces|Enzymatic cleavage of chemical bonds|Absorption into capillaries|Removal of carbon dioxide|Chewing and churning increase accessible surface area.
What is chemical digestion?|Enzymatic breakdown of large food molecules into smaller molecules|Physical movement of food only|Blood circulation|Ventilation|Hydrolysis helps produce absorbable molecules.
Which enzyme in saliva begins starch digestion?|Amylase|Pepsin|Lipase only|Trypsin|Salivary amylase breaks starch into smaller carbohydrates.
What is the bolus?|A mass of chewed food mixed with saliva|Partially digested food leaving the stomach|The stomach wall|The fluid inside the lungs|A bolus is swallowed and moved through the oesophagus.
How does food move through the oesophagus?|Peristalsis|Diffusion|Osmosis alone|Ventilation|Coordinated muscle contractions propel food.
What role does hydrochloric acid have in the stomach?|Creates acidic conditions and helps activate pepsin|Emulsifies fat in the small intestine|Converts glucose into glycogen|Neutralizes all digestive acid|Acidity supports pepsin activity and denatures proteins.
Which enzyme begins substantial protein digestion in the stomach?|Pepsin|Amylase|Lactase|Bile|Pepsin cleaves proteins into smaller peptides.
What protects the stomach lining from its acidic contents?|Mucus-bicarbonate barrier and epithelial protection|Tracheal cartilage|Hemoglobin|Pulmonary surfactant|The protective barrier helps prevent tissue injury.
What is chyme?|Semi-fluid mixture of partially digested food and gastric secretions|A mass of undigested food in the mouth only|A type of blood cell|A bile-producing organ|Chyme enters the duodenum from the stomach.
Where does most nutrient absorption occur?|Small intestine|Oesophagus|Mouth|Large intestine|The small intestine provides extensive exchange surface.
What is the first part of the small intestine?|Duodenum|Ileum|Rectum|Cecum|Chyme enters the duodenum and mixes with digestive secretions.
Which segment follows the duodenum?|Jejunum|Rectum|Cecum|Oesophagus|The small intestine is duodenum, jejunum and ileum.
What is the function of villi and microvilli?|Increase absorptive surface area|Constrict the trachea|Store oxygen|Produce platelets|Folding creates greater area for nutrient transfer.
Where do absorbed glucose and amino acids generally enter?|Blood capillaries in intestinal villi|Alveolar air|Bile ducts|Stomach cavity|These nutrients enter the blood and travel toward the liver.
Where do most absorbed long-chain dietary fats enter first?|Lymphatic lacteals as chylomicrons|Pulmonary arteries|Tracheal lumen|Salivary ducts|Intestinal cells package these fats for lymphatic transport.
Which organ produces bile?|Liver|Gallbladder|Stomach|Pancreas|The liver synthesizes bile.
Which organ stores and concentrates bile?|Gallbladder|Pancreas|Spleen|Oesophagus|The gallbladder releases bile into the small intestine.
How does bile assist fat digestion?|Emulsifies large fat droplets into smaller droplets|Chemically digests protein into amino acids|Acts as the enzyme that cleaves all lipids|Absorbs oxygen from blood|Emulsification increases surface area for lipase.
What does pancreatic bicarbonate do?|Helps neutralize acidic chyme in the duodenum|Makes the stomach more acidic|Digests proteins directly|Causes blood clotting|Neutralization supports intestinal enzyme activity.
Which enzyme breaks down triglycerides?|Lipase|Amylase|Pepsin|Lactase|Lipases hydrolyze lipid bonds.
What are the products of protein digestion that can be absorbed?|Amino acids and small peptides|Starch and cellulose|Triglycerides only|Nucleic acids only|Proteases and peptidases reduce proteins.
What are the products of carbohydrate digestion that can be absorbed?|Monosaccharides such as glucose|Intact polysaccharides only|Free amino acids|Bile salts|Brush-border enzymes generate absorbable simple sugars.
Which enzyme digests lactose?|Lactase|Pepsin|Lipase|Trypsin|Lactase breaks lactose into glucose and galactose.
What is the main role of the large intestine?|Absorb water and electrolytes and form feces|Absorb all oxygen|Produce most digestive enzymes|Begin protein digestion|The colon reclaims water and electrolytes.
What is the role of the rectum?|Temporarily stores feces before elimination|Produces bile|Absorbs most nutrients|Secretes insulin|The rectum is the terminal storage region.
What is the hepatic portal vein's role?|Carries nutrient-rich blood from digestive organs to the liver|Carries oxygen-rich blood from lungs to heart|Carries air to alveoli|Carries bile to the gallbladder|It allows processing of absorbed substances.
Why is dietary fibre useful for bowel function?|It contributes bulk and can support gut microbial fermentation|Humans digest all fibre to glucose in the stomach|It replaces oxygen|It is the main digestive enzyme|Different fibres affect stool consistency and gut microbiota.
What is the distinction between ingestion and egestion?|Ingestion takes food in; egestion eliminates undigested material|Both mean cellular respiration|Ingestion means breathing; egestion means sweating|Both mean filtration of blood|Egestion is not the same as metabolic excretion.
What does the pancreas secrete into the duodenum?|Digestive enzymes and bicarbonate|Bile only|Hemoglobin|Hydrochloric acid only|The exocrine pancreas contributes enzymes and alkaline fluid.
What is the purpose of a sphincter in the digestive tract?|Regulate movement between regions|Pump blood into the aorta|Transport oxygen|Filter blood cells|Circular muscle can control passage of contents.''',
 'integration':'''Why are digestion, ventilation and circulation interdependent?|Together they deliver fuels and oxygen and remove carbon dioxide|Each performs the entire role of all others|None exchanges substances with tissues|Each works only during sleep|The systems cooperate to support cellular metabolism.
Which sequence traces oxygen to a working muscle?|Alveolus → pulmonary capillary → left heart → systemic capillary → muscle cell|Alveolus → stomach → liver → muscle|Aorta → lung air → right heart → muscle|Muscle → lungs → alveoli → left heart|Diffusion and circulation deliver oxygen to tissues.
Which sequence traces absorbed glucose?|Small intestinal villus → portal blood → liver → systemic blood → cells|Alveoli → trachea → left ventricle|Colon → lung air → stomach|Stomach → bronchi → muscle|The portal circulation carries absorbed nutrients to the liver.
What happens to metabolic carbon dioxide from working cells?|It enters systemic blood and is transported to the lungs|It is stored permanently in the stomach|It exits through intestinal villi only|It becomes oxygen in the heart|CO₂ is transported for pulmonary exhalation.
A fictional student has heart rate 68 at rest and 105 after a standardized activity. What is the observed change?|37 beats/min increase|37 beats/min decrease|173 beats/min increase|No change|105 − 68 = 37 beats/min.
A fictional breathing rate rises from 14 to 24 breaths/min after activity. Which conclusion is supported?|The rate rose by 10 breaths/min in this trial|Everyone must have exactly the same response|The person's health is diagnosed by this value|Oxygen was no longer needed|A single observation describes a change, not a diagnosis.
In an inquiry comparing activity intensity and breathing rate, what is the independent variable?|Activity intensity|Measured breathing rate|The stopwatch reading alone|The conclusion|The independent variable is deliberately changed.
In the same inquiry, what is the dependent variable?|Measured breathing rate|The chosen activity intensity|The number of irrelevant facts|The room designation|The response variable is measured.
Why keep measurement timing consistent in an inquiry?|To reduce a confounding effect of recovery time|To guarantee all results are identical|To make conclusions without data|To change multiple variables at once|Timing can affect the measured response.
Why repeat trials and report their mean?|Reduce random error and estimate variability|Eliminate all potential bias|Make measurements unnecessary|Guarantee causation regardless of design|Replicates strengthen interpretation.
What should a useful simulated dissection compare?|Relative position, connections and functions of organs|Only organ color|Only the names of bones|One organ without its connections|Anatomical relationships explain how systems interact.
Why can a single simulated model not establish human population variability?|It represents a simplified example rather than many individuals|Models are always exact copies of all individuals|It has no educational value|All organs are identical in everyone|Real variation requires additional observations.
What is a limitation of pulse rate alone as a measure of cardiopulmonary function?|It does not directly measure stroke volume or gas exchange|It provides blood oxygen without other data|It always measures lung volume|It identifies every disorder|Different measurements assess different processes.
A graph shows breathing rate rises during simulated activity and returns toward baseline during recovery. What does it illustrate?|A functional response followed by recovery toward baseline|Permanent loss of breathing|Proof of a particular disease|No response to activity|The trend illustrates physiological adjustment.''',
 'disorders_technology':'''What feature of asthma can reduce airflow?|Inflammation and narrowing of airways|Increased intestinal villus area|More bile in the liver|Thicker left ventricular wall alone|Asthma affects airflow through the airways.
How does emphysema impair gas exchange?|Damage to alveolar walls reduces surface area and elastic recoil|It increases alveolar surface area permanently|It destroys digestive villi only|It increases bile production|Loss of alveolar architecture impairs exchange.
What is a peptic ulcer?|A sore in the lining of the stomach or upper small intestine|An infection of the heart valve only|A collapsed lung|A bone fracture|Ulcers involve damage to protective digestive lining.
What is colitis?|Inflammation of the colon|Inflammation of the trachea|Narrowing of the aortic valve|Failure of red blood cell production|Colitis affects the large intestine.
What does constipation describe?|Difficulty passing stools or infrequent bowel movements|Loss of alveolar surface area|High blood pressure|Reduced oxygen binding in lungs|It concerns bowel function.
What is arteriosclerosis?|Thickening, hardening or reduced elasticity of arterial walls|Loss of digestive villi|Inflammation of alveoli only|Contraction of the diaphragm|Arterial stiffness can alter circulation.
What distinguishes atherosclerosis?|Plaque accumulation in artery walls|Air leakage from the lungs|Stomach acid production|Normal lymph return|Plaque can narrow arteries and alter blood supply.
What is cardiac arrest?|Loss of effective heart pumping and circulation|Any normal increase in heart rate|Any digestive ulcer|All types of chest discomfort|Cardiac arrest is distinct from a heart attack.
What is a myocardial infarction?|Heart muscle injury due to prolonged inadequate blood supply|Normal atrial contraction|Loss of lung elastic recoil|Inflammation of the colon|A blocked coronary blood supply can damage myocardium.
What is an endoscope used for?|Viewing internal passages or cavities|Measuring blood oxygen directly|Counting breaths only|Measuring brain electrical signals|Endoscopy permits visual inspection and some procedures.
What does an ECG record?|Electrical activity of the heart|Air flow from lungs|Bile concentration|Blood pressure directly|Electrocardiography records electrical signals.
What is a sphygmomanometer used to measure?|Arterial blood pressure|Respiratory rate directly|Blood sugar|Intestinal transit time|A cuff-based device estimates arterial pressure.
What does a stethoscope allow a clinician to listen to?|Internal body sounds such as heart and lungs|DNA sequences|Blood glucose levels|Stomach pH directly|Auscultation provides information about internal sounds.
What does pulse oximetry estimate?|Peripheral blood oxygen saturation|Stroke volume directly|Blood pressure|Stomach acidity|It estimates hemoglobin oxygen saturation from light absorption.
What does an MRI use to produce internal images?|Strong magnetic fields and radio-frequency signals|Visible light only|A microscope slide|A pressure cuff|MRI provides imaging without ionizing radiation.
Which Canadian contribution advanced treatment of heart rhythm problems?|Early external pacemaker work by John Hopps|Discovery of the trachea|Invention of pepsin|Discovery of bile|Canadian engineer John Hopps contributed to early cardiac pacing technology.
How can social needs shape medical technology?|Demand for accessible care encourages development of portable monitoring|Social needs never affect inventions|Only laboratory knowledge matters|Medical technology never changes|Technology responds to health needs, resources and access.
Which is an important tradeoff when evaluating a screening technology?|Potential benefit, accuracy, cost and access|Only the device's color|Only how new it is|Whether the device has the longest name|Evaluation weighs benefits, limitations and equity.
Why should a technology's measurement accuracy be evaluated?|False positives and false negatives affect interpretation|Accuracy never affects conclusions|All measurements are inherently exact|Images are always diagnostic by themselves|Measurement limitations matter for appropriate interpretation.
Which statement best describes a population-level relationship between tobacco smoke and respiratory health?|Smoke exposure increases risk of respiratory disease|Every exposed person develops the same condition|Exposure always increases alveolar area|Risk is unrelated to exposure|Risk factors change probabilities rather than guaranteeing outcomes.
Why are models and simulations valuable in science education?|They show processes and relationships that may be hard to observe directly|They perfectly replace all real observations|They prove every medical claim|They eliminate the need to check evidence|Models support learning but have limitations.
What is an ethical consideration for anatomical imaging and research?|Consent, privacy and equitable access|Making all personal scans public without permission|Using only the newest technology regardless of purpose|Ignoring accuracy and cost|Ethics matters when developing or using medical technology.'''
}
def build():
 rng=random.Random(31);a=[]
 for section,content in groups.items():
  for i,row in enumerate(content.splitlines(),1):
   q,*choices,ex=row.split('|');c=choices[:];rng.shuffle(c);a.append(dict(id=f'ani-{section}-{i}',set=section,q=q,c=c,a=c.index(choices[0]),cut=False,ex=ex))
 return a
if __name__=='__main__':
 print(len(build()))
