# Coronary vessels, heart wall, septa and pericardium: verification of knowledge.json / topics.json entries

Scope: right_coronary_artery, left_coronary_artery, coronary_sinus, interatrial_septum, interventricular_septum, heart_wall, pericardium (knowledge.json); heart_wall_layers, heart_size (topics.json). Project files were only read, never edited. Valid IDs available for `connections`: left_ventricle right_ventricle left_atrium right_atrium mitral_valve tricuspid_valve aortic_valve pulmonary_valve aorta pulmonary_trunk right_pulmonary_artery left_pulmonary_artery pulmonary_veins superior_vena_cava inferior_vena_cava right_coronary_artery left_coronary_artery coronary_sinus interatrial_septum interventricular_septum heart_wall pericardium chordae_tendineae papillary_muscles sinoatrial_node atrioventricular_node.

Overall verdict: no entry has a clear factual error. The problems are precision (which nodes the arteries usually supply, what the circumflex supplies), a Vietnamese terminology ambiguity ("ngoại tâm mạc"), a contradiction in heart_size ("hai bàn tay chắp lại hoặc một nắm tay"), and connection lists that are too short (pericardium especially).

## Coronary branches, dominance, SA/AV node supply, coronary sinus (right_coronary_artery, left_coronary_artery, coronary_sinus)

### Takeaway
Both coronary entries are correct but understate how often the RCA supplies the nodes: it supplies the AV node in about 80–90% of people and the SA node in about 55–68%, so "thường", not just "có thể". The circumflex's territory is described too vaguely. The coronary_sinus entry is fully correct; its connection list is missing neighbours.

### Cited Findings
- RCA and LCA arise from the right and left aortic sinuses. The RCA passes right of the pulmonary trunk and runs in the coronary sulcus. Its branches are the right marginal artery (supplies RV and apex) and the posterior interventricular artery (supplies the posterior 1/3 of the IVS). The RCA also supplies the right atrium and the SA and AV nodes — [TeachMeAnatomy: Heart vasculature](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
- The LCA passes between the pulmonary trunk and the left auricle, then divides into the LAD and circumflex. The LAD runs in the anterior interventricular groove to the apex, supplies the anterior 2/3 of the IVS and both ventricles, and anastomoses with the posterior interventricular artery. The circumflex follows the coronary sulcus to the left border and onto the posterior surface, and supplies the left atrium and left ventricle. The left marginal artery branches from the circumflex — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
- OpenStax: the LAD is the "larger" branch. "The circumflex artery ... follows the coronary sulcus to the left". "one or more marginal arteries arise from the right coronary artery inferior to the right atrium". Posterior interventricular = posterior descending artery — [OpenStax A&P 2e 19.1](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- Dominance, defined by which artery gives the PDA: about 70% right, 20% co-dominant, 10% left — [Wikipedia: Coronary circulation](https://wikipedia.com/wiki/Coronary_vessel). StatPearls (Cardiac Dominance) gives 70–80% right, 5–10% left, 10–20% co-dominant — [NCBI Bookshelf NBK537207](https://ncbi.nlm.nih.gov/books/NBK537207). TeachMeAnatomy gives 80–85% right. Figures vary by source.
- The SA nodal artery comes from the RCA in about 60% and from the circumflex in about 40% — [Wikipedia: Sinoatrial nodal artery](https://en.wikipedia.org/wiki/Sinoatrial_nodal_artery). A meta-analysis pooled RCA origin at 68.0%, and a 1975 angiographic study found RCA 53%, LCA 35%, dual 11% — [PLoS One meta-analysis](https://pmc.ncbi.nlm.nih.gov/articles/PMC4743947); [PMC1235565](https://pmc.ncbi.nlm.nih.gov/articles/PMC1235565)
- The AV nodal artery comes from the RCA in 84%, the LCA in 8% and both in 8% (118 patients) — [PMC1235565](https://pmc.ncbi.nlm.nih.gov/articles/PMC1235565). Wikipedia gives about 90% — [Wikipedia: AV nodal branch](https://wikipedia.com/wiki/Atrioventricular_nodal_branch)
- Coronary sinus: a thin-walled vessel on the posterior surface in the AV (coronary) sulcus. It drains most coronary veins and empties directly into the right atrium — [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy). Tributaries are the great, middle, small and posterior cardiac veins. Smaller cardiac veins may drain directly into the RA — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
- The CS ostium is on the inferior part of the interatrial septum and forms a corner of Koch's triangle, the landmark for the AV node. It is often partly covered by the Thebesian valve, a thin semicircular fold that is variable and sometimes absent — [U. Minnesota Atlas: CS ostium](https://www.vhlab.umn.edu/atlas/right-atrium/coronary-sinus-ostium/index.shtml); [U. Minnesota Atlas: Triangle of Koch](https://www.vhlab.umn.edu/atlas/right-atrium/triangle-of-koch/index.shtml)

### Inferences (per-entry verdicts)

**right_coronary_artery**
- (a) Correct: summary (origin from the right aortic sinus, runs in the coronary sulcus). Function: supplies most of the RA and RV, and the territory varies with dominance. Key facts 1, 2 and 4.
- (b) Imprecise:
  - Original: "Có thể cấp máu cho nút xoang và nút nhĩ thất tùy biến thể giải phẫu." → Correction: "Thường cấp máu cho nút xoang (khoảng 55–70% số người) và nút nhĩ thất (khoảng 80–90% số người); ở những người còn lại, các nút này nhận máu từ động mạch mũ (nhánh của động mạch vành trái)." Sources: [Wikipedia SA nodal artery](https://en.wikipedia.org/wiki/Sinoatrial_nodal_artery), [PMC1235565](https://pmc.ncbi.nlm.nih.gov/articles/PMC1235565)
  - Original (function): "...và một phần của hệ thống dẫn truyền tim..." → Suggested: "...và thường cấp máu cho nút xoang và nút nhĩ thất..." Same sources.
- (c) Missing facts:
  1. "Khoảng 70–80% người có ưu thế mạch vành phải, nghĩa là động mạch gian thất sau xuất phát từ động mạch vành phải." [NBK537207](https://ncbi.nlm.nih.gov/books/NBK537207)
  2. "Nhánh gian thất sau cấp máu cho khoảng 1/3 sau của vách liên thất." [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
- (d) Connections: keep aorta and heart_wall. Add right_atrium and right_ventricle (it runs in the coronary sulcus between them and supplies both), plus sinoatrial_node and atrioventricular_node (direct supply). Optional: interventricular_septum (posterior 1/3 via the PDA) and pulmonary_trunk (lies directly to its left at the origin).

**left_coronary_artery**
- (a) Correct: summary, function and key facts 1, 2, 3 and 5. The function claim "phần lớn vách liên thất" fits the anterior 2/3 supplied by the LAD.
- (b) Imprecise:
  - Original: "Động mạch mũ chạy trong rãnh vành và cấp máu cho các vùng bên của tim." → Correction: "Động mạch mũ chạy trong rãnh vành vòng sang bờ trái rồi ra mặt sau tim, cấp máu cho tâm nhĩ trái và thành bên – thành sau của tâm thất trái (qua các nhánh bờ trái); ở người ưu thế trái, nó còn cho nhánh gian thất sau." Source: [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
  - Minor: "phần trước vách liên thất" could be made precise as "khoảng 2/3 trước vách liên thất". Same source.
- (c) Missing facts:
  1. "Thân chung động mạch vành trái đi giữa thân động mạch phổi và tiểu nhĩ trái trước khi chia nhánh." [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
  2. "Ở khoảng 40% số người, nút xoang được cấp máu bởi một nhánh của động mạch mũ." [Wikipedia SA nodal artery](https://en.wikipedia.org/wiki/Sinoatrial_nodal_artery)
- (d) Connections: keep aorta and heart_wall. Add left_ventricle, left_atrium, interventricular_septum and pulmonary_trunk (the trunk passes behind/left of it).

**coronary_sinus**
- (a) Correct: all of the summary, function and four key facts, including the Thebesian valve fact.
- (b) No errors.
- (c) Missing facts:
  1. "Lỗ xoang tĩnh mạch vành nằm giữa lỗ tĩnh mạch chủ dưới và van ba lá, là một mốc của tam giác Koch, nơi có nút nhĩ thất." [U. Minnesota Atlas](https://www.vhlab.umn.edu/atlas/right-atrium/triangle-of-koch/index.shtml)
  2. "Một số tĩnh mạch nhỏ (tĩnh mạch tim trước, tĩnh mạch tim nhỏ nhất) đổ trực tiếp vào các buồng tim, không qua xoang vành." [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature). Only "smaller veins drain directly into the RA" is sourced. The Thebesian-vein detail is from standard anatomy and was not separately fetched.
- (d) Connections: keep right_atrium and heart_wall. Add left_atrium and left_ventricle (it lies in the posterior coronary sulcus between them). Optional: atrioventricular_node and interatrial_septum (the ostium sits on the inferior septum at Koch's triangle) and inferior_vena_cava (adjacent opening).

### Gaps
- Radiopaedia and StatPearls pages were blocked (403 / bot check), so the NBK537207 figures come from a search snippet, not a full-text fetch.
- No source checked for ramus intermedius frequency, so it was not proposed.

## Septa (interatrial_septum, interventricular_septum)

### Takeaway
Both entries are correct. The interventricular-septum description of the membranous part can be sharpened, and its blood supply (LAD anterior 2/3, PDA posterior 1/3) is a worthwhile addition.

### Cited Findings
- The adult interatrial septum has an oval depression, the fossa ovalis. The foramen ovale let fetal blood pass from the RA to the LA. The interventricular septum is substantially thicker than the interatrial septum — [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- The hinge of the septal tricuspid leaflet divides the membranous septum into atrioventricular and interventricular parts. The membranous septum is continuous with the right fibrous trigone and the annuli of the mitral, tricuspid and aortic valves. The His bundle runs beneath (along the inferior rim of) the membranous septum — [RadioGraphics 2016](https://pubs.rsna.org/doi/full/10.1148/rg.2016160010)
- Koch's triangle is bounded by the septal tricuspid leaflet hinge, the tendon of Todaro and the CS mouth. The membranous septum forms its apex, and the AV node lies within it — [RadioGraphics 2016](https://pubs.rsna.org/doi/full/10.1148/rg.2016160010); [U. Minnesota Atlas](https://www.vhlab.umn.edu/atlas/right-atrium/triangle-of-koch/index.shtml)
- The LAD supplies the anterior 2/3 of the IVS and the PDA the posterior 1/3 — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)

### Inferences (per-entry verdicts)

**interatrial_septum**
- (a) Correct: summary, function and all four key facts. "Nút nhĩ thất nằm ở vùng dưới của vách liên nhĩ, gần lỗ xoang tĩnh mạch vành" matches Koch's triangle.
- (b) No errors.
- (c) Missing facts:
  1. "Vách liên nhĩ mỏng hơn nhiều so với vách liên thất." [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
  2. "Lỗ bầu dục cho phép máu bào thai đi thẳng từ nhĩ phải sang nhĩ trái, bỏ qua phổi chưa hoạt động." Same source.
- (d) Connections: keep all three. Add coronary_sinus (its ostium is on the inferior septum) — [U. Minnesota Atlas](https://www.vhlab.umn.edu/atlas/right-atrium/coronary-sinus-ostium/index.shtml). Optional: heart_wall, for consistency with interventricular_septum.

**interventricular_septum**
- (a) Correct: summary (large muscular part, small membranous part), function, and key facts 1, 3 and 4. The bundle branches do run along/within the septum, subendocardially.
- (b) Imprecise:
  - Original: "Phần màng nằm ở vùng nhỏ phía trên, gần các van động mạch chủ và van nhĩ thất." → Suggested: "Phần màng là một vùng mô xơ nhỏ ở phía trên cùng của vách, ngay dưới van động mạch chủ; lá vách của van ba lá bám ngang qua phần màng, chia nó thành phần nhĩ–thất và phần liên thất. Đây là vị trí hay gặp của thông liên thất." The location wording is sourced from [RadioGraphics 2016](https://pubs.rsna.org/doi/full/10.1148/rg.2016160010). The original is not wrong, only vague. The VSD-frequency phrase was not sourced, so drop it if a citation is required.
- (c) Missing facts:
  1. "Vách liên thất được cấp máu bởi động mạch gian thất trước (khoảng 2/3 trước) và động mạch gian thất sau (khoảng 1/3 sau)." [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-vasculature)
  2. "Vách liên thất dày hơn nhiều so với vách liên nhĩ." [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- (d) Connections: keep all three. Add aortic_valve and tricuspid_valve (the membranous part abuts both annuli), plus left_coronary_artery and right_coronary_artery (via the LAD and PDA, which run in the interventricular grooves on its edges). Optional: atrioventricular_node (the AV node and His bundle sit at the top of the septum).

### Gaps
- No sourced percentage for patent foramen ovale persistence (commonly said to be about 25%) or for VSD frequency, so neither is included as a correction.

## Pericardium and heart wall layers (pericardium, heart_wall, heart_wall_layers)

### Takeaway
The anatomy is all correct. The main issues are that pericardium.connections lists only heart_wall and omits the great vessels, the normal fluid volume (15–50 mL) is missing, and heart_wall_layers uses "ngoại tâm mạc" as the main term for epicardium even though Vietnamese also uses "ngoại tâm mạc" for the pericardium.

### Cited Findings
- The pericardium encloses the heart and the roots of the great vessels. Its outer layer is fibrous and its inner layer is serous (parietal + visceral/epicardium). The pericardial cavity holds about 15–50 mL of serous fluid. The fibrous pericardium attaches to the central tendon of the diaphragm (pericardiacophrenic ligament) and to the sternum (sternopericardial ligaments) and blends with the adventitia of the great vessels. Its functions are protection, lubrication, anchoring and preventing overstretching. Its sensory innervation is the phrenic nerves (C3–C5) — [Kenhub: The pericardium](https://www.kenhub.com/en/library/anatomy/the-pericardium)
- The fibrous pericardium is relatively non-distensible, prevents overfilling, and is continuous with the central tendon of the diaphragm — [TeachMeAnatomy: Pericardium](https://teachmeanatomy.info/thorax/organs/heart/pericardium/)
- An effusion threshold is sometimes set lower, at about 30–35 mL on MRI, and human normal-volume data are limited — [medRxiv 2022](https://medrxiv.org/content/10.1101/2022.08.29.22279326v2.full); [Frontiers in Physiology 2015](https://www.ncbi.nlm.nih.gov/pmc/articles/PMC4364155/)
- "The wall of the heart is composed of three layers of unequal thickness". The myocardium is "the middle and thickest layer" — [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- Vietnamese usage: Vinmec uses "viêm màng ngoài tim" for pericarditis and also has a topic slug "viem-ngoai-mang-tim" — [Vinmec](https://www.vinmec.com/vi/tin-tuc/thong-tin-suc-khoe/tim-mach/chan-doan-va-dieu-tri-viem-mang-ngoai-tim-cap/); [Vinmec topic](https://www.vinmec.com/vie/chu-de/viem-ngoai-mang-tim). A Vietnamese anatomy slide deck names the epicardium "thượng tâm mạc" — [SlideShare: Giải phẫu cơ bản tim](https://de.slideshare.net/youngunoistalented1995/gii-phu-c-bn-tim-song-ng)

### Inferences (per-entry verdicts)

**pericardium**
- (a) Correct: summary (encloses the heart and roots of the great vessels; fibrous + serous), function, and all five key facts.
- (b) No factual errors. Minor: the function could also mention "ngăn tim giãn quá mức".
- (c) Missing facts:
  1. "Bình thường khoang màng ngoài tim chỉ chứa khoảng 15–50 ml dịch." [Kenhub](https://www.kenhub.com/en/library/anatomy/the-pericardium)
  2. "Màng ngoài tim xơ dính chặt vào gân trung tâm cơ hoành ở dưới và hòa vào lớp ngoài của các mạch máu lớn ở trên; vì ít co giãn nên nó giúp ngăn tim giãn quá mức." [Kenhub](https://www.kenhub.com/en/library/anatomy/the-pericardium); [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/pericardium/)
- (d) Connections: the list is too short. Add aorta, pulmonary_trunk, superior_vena_cava, inferior_vena_cava and pulmonary_veins (their roots are enclosed and the fibrous layer blends with their walls) — [Kenhub](https://www.kenhub.com/en/library/anatomy/the-pericardium)

**heart_wall**
- (a) Correct: summary, function, and all six key facts. These include the endocardium being continuous with vascular endothelium, involuntary cardiac muscle, epicardium = visceral serous pericardium, LV wall thicker than RV, intercalated discs, and supply by the RCA and LCA.
- (b) No errors. Terminology: this entry also uses "ngoại tâm mạc" for epicardium, so see the heart_wall_layers note below.
- (c) Missing facts:
  1. "Cơ tim là lớp dày nhất trong ba lớp." [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
  2. "Các động mạch vành và tĩnh mạch tim chạy trên bề mặt tim, trong lớp thượng tâm mạc (thường có mô mỡ bao quanh)." The vessel location is consistent with TeachMeAnatomy (vessels run in the sulci on the surface). The fat detail was not separately sourced.
- (d) Connections: the current list is reasonable. Add interatrial_septum and coronary_sinus (which lies in the epicardium like the arteries). Optional: papillary_muscles (myocardial projections).

**heart_wall_layers (topics.json)**
- (a) Correct: three layers, myocardium thickest and contractile, endocardium lines the chambers and valves, and the pericardium is a separate surrounding sac.
- (b) Imprecise:
  - Original: "lớp ngoài cùng là ngoại tâm mạc (thượng tâm mạc)" and "Ba lớp thành tim: ngoại tâm mạc (epicardium)..." → Suggest leading with "thượng tâm mạc (epicardium, còn gọi là lá tạng của màng ngoài tim)". In Vietnamese clinical usage "ngoại tâm mạc" is commonly read as the pericardium (cf. Vinmec "viem-ngoai-mang-tim"), which can confuse learners who also see "màng ngoài tim" in the same entry. Sources: [Vinmec topic](https://www.vinmec.com/vie/chu-de/viem-ngoai-mang-tim); [SlideShare VN anatomy](https://de.slideshare.net/youngunoistalented1995/gii-phu-c-bn-tim-song-ng). This is a terminology judgment and the evidence is moderate (see Gaps).
  - Original: "Màng ngoài tim (pericardium) là túi bảo vệ bao quanh toàn bộ tim." → Suggested: "...bao quanh tim và gốc các mạch máu lớn." [Kenhub](https://www.kenhub.com/en/library/anatomy/the-pericardium)
- (c) Missing facts:
  1. "Thượng tâm mạc chính là lá tạng của màng ngoài tim thanh mạc." [Kenhub](https://www.kenhub.com/en/library/anatomy/the-pericardium)
  2. "Thành tâm thất trái dày hơn thành tâm thất phải." This is already in heart_wall. [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- (d) Connections: fine as is.

### Gaps
- The Vietnamese terminology evidence ("ngoại tâm mạc" = pericardium vs epicardium) comes from URL slugs and secondary pages. No authoritative Vietnamese anatomy textbook (e.g. Trịnh Văn Minh) was consulted.
- The normal pericardial fluid range (15–50 mL) is a textbook figure without a primary human study. Some sources use about 50 mL as the upper limit.

## Heart size, mass, position, beats and output (heart_size)

### Takeaway
"7–15 ounce (200–425 g)" is a real figure used by Cleveland Clinic and the Texas Heart Institute, so it is not wrong, but it is a wide range. Textbooks give female about 250–300 g and male about 300–350 g. "Hai bàn tay chắp lại hoặc một nắm tay" mixes two different Cleveland Clinic statements: two clasped hands for an adult, one fist for a child. Most textbooks say an adult heart is about the size of a fist. The location sentence is placed in `function`, and the entry is missing the beats and output figures.

### Cited Findings
- "A typical heart is approximately the size of your fist". Female heart about 250–300 g (9–11 oz), male about 300–350 g (11–12 oz). Located in the mediastinum between the lungs, with the anterior surface deep to the sternum and costal cartilages. Contracts about 108,000 times/day at 75 bpm — [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- Cleveland Clinic: the heart weighs 7–15 oz (200–425 g). "Your adult-sized heart is about the size of two hands clasped together. A child's heart is about the size of a single fist." Average adult about 10 oz — [Cleveland Clinic infographic](https://health.clevelandclinic.org/23-amazing-facts-about-your-heart-infographic/); [Cleveland Clinic facts](https://health.clevelandclinic.org/facts-about-the-heart)
- Texas Heart Institute: 7–15 oz (200–425 g), "a little larger than the size of your fist" — [Texas Heart Institute](https://texasheart.org/heart)
- Autopsy reference range for adult males (95%): 233–383 g — [Am J Forensic Med Pathol, PubMed 22182983](https://pubmed.ncbi.nlm.nih.gov/22182983/)
- About 100,000 beats/day. Pumps about 1.5 gallons (5.7 L)/min, about 2,000 gallons (about 7,500 L)/day — [Cleveland Clinic](https://health.clevelandclinic.org/facts-about-the-heart); [GWU heart facts](https://heartandvascular.smhs.gwu.edu/heart-facts)

### Inferences (per-entry verdict)
- (a) Correct: the weight range 7–15 oz / 200–425 g (matches the cited sources), and the location "trong lồng ngực, giữa hai phổi, hơi lệch sang trái, phía sau xương ức".
- (b) Imprecise:
  - Original: "có kích thước xấp xỉ hai bàn tay chắp lại hoặc một nắm tay" / "Tim to cỡ hai bàn tay chắp lại hoặc một nắm tay." → Correction: "Tim người trưởng thành to khoảng một nắm tay (hoặc lớn hơn một chút)." [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy); [Texas Heart Institute](https://texasheart.org/heart). Alternatively, keep Cleveland Clinic's wording but state it correctly: "khoảng hai bàn tay chắp lại ở người lớn; tim trẻ em cỡ một nắm tay" ([Cleveland Clinic](https://health.clevelandclinic.org/facts-about-the-heart)).
  - Precision: "200–425 gam" → add the typical values: "thường khoảng 250–300 g ở nữ và 300–350 g ở nam". [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
  - Structural: the `function` field contains a location statement, not a function. Suggest moving it to key_facts with the wording "Tim nằm trong trung thất, giữa hai phổi, phía sau xương ức và các sụn sườn, lệch về bên trái." [OpenStax](https://www.openstax.org/books/anatomy-and-physiology-2e/pages/19-1-heart-anatomy)
- (c) Missing facts:
  1. "Tim đập khoảng 100.000 lần mỗi ngày." [Cleveland Clinic](https://health.clevelandclinic.org/facts-about-the-heart)
  2. "Mỗi phút tim bơm khoảng 5–6 lít máu, tức khoảng 7.000–7.500 lít mỗi ngày." [Cleveland Clinic](https://health.clevelandclinic.org/facts-about-the-heart); [GWU](https://heartandvascular.smhs.gwu.edu/heart-facts)
- (d) Connections: pericardium and heart_wall are acceptable for a topic entry. No change is needed.

### Gaps
- Britannica (403) and StatPearls (bot check) could not be fetched. No sourced figure was found for the "about 2/3 of the heart lies left of the midline" claim, so "hơi lệch sang trái" is left as is.
- Female heart-weight reference ranges from primary autopsy studies were not retrieved. Only the OpenStax textbook values are given.
