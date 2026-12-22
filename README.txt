DUMMER BIOLOGY — version 0.4
Ontario SBI3U | interactive study atlas

OPEN
Open the standalone Dummer_Biology_v0.4.html in a desktop WebGL browser, or
unzip the source and open bioquest_demo.html. All assets are offline, including
the reference lung. For an iPad, host the source directory as a static website
(rename HTML to index.html); actual iPad Safari testing is still required.
No sign-in, tracking server, network downloads or package install during use.
Theme, missed questions and review history are local to the browser.

NEW IN v0.4
* Dummer Biology brand, course navigation and Progress dashboard.
* 1,224 playable questions (including 156 animal systems and 66 evolution).
  All 102 formerly excluded questions recovered with manually selected keys.
  365 logged editorial interventions, including recoveries, repaired stems,
  corrected answer keys, rewritten ambiguous questions, and scientific updates.
  92 image-backed questions retained, no empty or duplicate choices, unique IDs.
* 17 selectable 3D models. Four new original microanatomy models: nephron,
  alveolar cluster, intestinal villus, and artery/vein/capillary comparison.
  Three new BodyParts3D anatomical subsets: urinary organs, selected digestive
  tract, and trachea/main bronchi. Human Reference Atlas (NIH 3D listing)
  lung male v1.3 — 58 source meshes grouped into 13 study structures.
* Real section planes in sagittal, transverse and coronal directions, adjustable
  clipping position, individual-part hiding, outer layer removal and explode.
  Sections clip polygon surfaces without generating new histological cut faces.
* Persistent per-question and per-structure mastery: success streak, review
  due dates, attempted items, review due queues, and mastery counts. Correct
  answers schedule intervals of 1/3/7/14/30/60 days, misses or skips 10 minutes.
  Three consecutive correct answers classify the item as mastered, not permanent.
  Imported user models are excluded from review tracking because their names
  are not editorially verified.
* Evolution study topics: historical ideas, evidence, natural/artificial/sexual
  selection, population genetics, drift, speciation, conservation and inquiry.
  Live hypothetical haploid selection/drift simulation with population size,
  initial frequency, relative fitness, repetitions and graph. Assumptions are
  explained; the simulation is a teaching model, not prediction of real species.

CONTENT QA
The 1,056 legacy question stems and keyed answers and the 102 excluded
entries were editorially reviewed; missing data, cut text and several wrong or
oversimplified answers were corrected. Corrections include distinctions between
sponges and cnidarians; archaea ecology; modern vs historical fungal taxonomy;
ABO-only compatibility; genetics genotype ratios; RNA stability; and gene
definition. The audit log records changes, and the unchanged v0.2 source plus
original OCR input are preserved. The check validates every item for ID,
four nonempty unique options, valid key, and valid visual asset/marker.
The bank remains AI-edited; sources are topic-level readings and selected
scientific cross-checks, NOT proof that each answer/distractor has separate
external verification. A teacher or qualified editor should independently review
it before classroom publication. Some legacy wording and distractors may
still be imperfect. The model labels are educational and not clinical.

CURRICULUM MAPPING
SBI3U Strand C: C1 evolutionary mechanisms, society and conservation;
C2.1 terminology, C2.2 evidence, C2.3 historical researchers, C2.4
simulation and case study, C3.1–4 selection, adaptations, speciation and
other mechanisms. The evolution material addresses the concepts; actual
research and report-writing expectations still require student work.
Strand E: E1.1–2 medical technologies and societal needs; E2.1–3
terminology, anatomy inquiry and data; E3.1–4 respiratory, digestive,
circulatory systems and disorders. Urinary microanatomy is an enrichment topic.
Curriculum: https://www.edu.gov.on.ca/eng/curriculum/secondary/2009science11_12.pdf

SOURCE MAP / REBUILD
bioquest_demo.html   entry point
app.js / styles.css  responsive interface and practice
mastery.js           per-item spaced repetition and progress
evolution_lab.js     interactive allele-frequency simulation
models.js / model_details.js / micro_anatomy.js  model definitions
viewer.js            3D rendering, clipping, visibility, typed identification
bank_clean.json      canonical editable bank (1,224 questions)
bank.js              generated script
audit_bank.py         review recovery and corrections
evolution_content.py  new questions
audit_log.json        change records
prepare_bank.py / animal_content.py  reproducible v0.3 bank/asset generation
assets/quiz/          old image assets and metadata
assets/heart.glb and assets/heart-data.js  v0.2 curated model
assets/build_anatomy.py and anatomy-mapping.json  additional BodyParts3D
assets/urinary.glb, gut.glb, airway.glb, anatomy-data.js  new subsets
assets/hra-lung.glb, hra-lung-data.js, hra-lung-map.json  HRA original + grouped display
assets/hra-lung-crosswalk.csv, hra-lung-upstream-readme.md  original source metadata
assets/build_hra_lung.py  repeatable HRA source model mapping/embed
assets/ATTRIBUTION.txt  source conditions and credits
tests/validate_bank.py  structural validation
tests/test_browser.cjs  automated UI smoke test (requires Playwright/Chromium)

To rebuild standalone from canonical bank:
  python build_standalone.py /path/to/Dummer_Biology_v0.4.html
To regenerate question bank from original inputs (overwrites bank_clean.json!):
  python prepare_bank.py
  python audit_bank.py
  python tests/validate_bank.py
  python build_standalone.py /path/to/Dummer_Biology_v0.4.html
To regenerate new anatomical model assets, obtain the listed source elements
from the original BodyParts3D PART-OF archive; run assets/build_anatomy.py
/path/to/extracted_objs. HRA: run assets/build_hra_lung.py /path/to/original.glb.
Assets are included so normal use does not require regeneration.

LIMITATIONS AND TESTING
Browser smoke test of final standalone: all 17 models, every named part's
geometry, HRA layer removal, clipping controls, correct and skipped structure
answers, persisted review state, evolution simulation, due question review,
dark theme, responsive mobile width; no JS page errors. Source build was
tested prior to final HRA addition; final standalone uses the same sources.
No physical iPad Safari test; 19 MB standalone may be slower on older iPads.
Reference organs are anatomy subsets; they do not form a complete human body.
Original microanatomy is schematic, not to scale; colors illustrative.
Local GLB import is session-only, max 50 MB, 600 meshes, 1.5M triangles.
For actual medical/anatomical assessment, use appropriate educational resources.
