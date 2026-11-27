# Great vessels and circulation pathway: fact-check of knowledge.json / topics.json

Scope: aorta, pulmonary_trunk, right_pulmonary_artery, left_pulmonary_artery, pulmonary_veins, superior_vena_cava, inferior_vena_cava (knowledge.json); blood_circulation (topics.json). Normal adult anatomy. Project files were only read, not changed.
Connection IDs below come only from IDs that already exist in knowledge.json (left_ventricle, right_ventricle, left_atrium, right_atrium, valves, aorta, pulmonary_trunk, right/left_pulmonary_artery, pulmonary_veins, superior/inferior_vena_cava, right/left_coronary_artery, coronary_sinus, ...).
Note: NCBI/StatPearls pages were blocked by a bot check and Radiopaedia/TeachMeAnatomy returned 403/404, so most citations are Kenhub and Wikipedia, plus search-result summaries of NCBI and Radiopaedia.

Overall verdict: the entries contain no serious errors. All 8 entries are basically correct. The corrections are about precision: SVC position and drainage, the IVC "valve", the circulation steps (right and left pulmonary arteries, coronary sinus). The connection lists leave out several real adjacencies (aorta to pulmonary trunk via the ligamentum arteriosum, right pulmonary artery to aorta and SVC).

## aorta

### Takeaway
All claims are correct. The connections should add pulmonary_trunk / left_pulmonary_artery (ligamentum arteriosum) and right_pulmonary_artery (it runs under the arch, behind the ascending aorta).

### Cited Findings
(a) Verified correct
- "Động mạch lớn nhất cơ thể": the aorta is "the main and largest artery in the human body" — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- Carries oxygen-rich blood to the systemic circulation — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- Arch has three branches, proximal to distal: brachiocephalic trunk, left common carotid, left subclavian. The wording "thường" (usually) is appropriate — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- Coronary arteries arise from the left and right aortic sinuses — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- Thoracic aorta runs from the heart to the diaphragm. After passing through the diaphragm (about T12) it becomes the abdominal aorta — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- Elastic wall: "The aorta is an elastic artery, and as such is quite distensible" (Windkessel effect, which evens out pulsatile flow) — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)

(b) Wrong or imprecise: none.

(c) Missing facts worth adding (max 2)
- "Cung động mạch chủ được nối với thân động mạch phổi bởi dây chằng động mạch – di tích của ống động mạch thời bào thai, đóng lại vài ngày sau sinh." — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta); [Kenhub: Pulmonary trunk](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- "Động mạch chủ kết thúc bằng cách chia đôi thành động mạch chậu chung phải và trái." — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)

(d) Connections
- Keep: left_ventricle, aortic_valve, right_coronary_artery, left_coronary_artery.
- Add `pulmonary_trunk` (joined to it by the ligamentum arteriosum; the trunk "crosses the ascending aorta") — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- Add `left_pulmonary_artery` (the ligamentum arteriosum connects the left pulmonary artery to the concavity of the aorta) — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)
- Add `right_pulmonary_artery` (it runs under the aortic arch, behind the ascending aorta) — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk); NCBI anatomy chapter via search summary [NBK534812](https://www.ncbi.nlm.nih.gov/books/NBK534812/)

### Inferences
- `superior_vena_cava` also lies right next to the ascending aorta, on its right. This is standard anatomy, but I did not fetch a page that says it directly, so it is optional.

### Gaps
- Aortic diameter (about 2.5–3 cm at the root) could not be confirmed because StatPearls was blocked. Do not add a number without checking it.

## pulmonary_trunk

### Takeaway
All claims are correct. Recommended additions: the bifurcation point (under the aortic arch, about the level of the sternal angle) and the ligamentum arteriosum. Add `aorta` to the connections.

### Cited Findings
(a) Verified correct
- Arises from the right ventricle and divides into the right and left pulmonary arteries. It carries oxygen-poor blood from the right ventricle to the lungs — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)
- Pulmonary pressure is much lower than systemic pressure. Mean pulmonary artery pressure is "typically 9–18 mmHg" (systemic mean is about 70–100 mmHg) — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)

(b) Wrong or imprecise: none.

(c) Missing facts worth adding (max 2)
- "Thân động mạch phổi ngắn và rộng: dài khoảng 5 cm, đường kính khoảng 2–3 cm; chia đôi ở dưới cung động mạch chủ, phía trước phế quản gốc trái." — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery); [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
  - Level: Radiopaedia lists the pulmonary trunk bifurcation in the plane through the sternal angle (T4/T5) — [Radiopaedia: Thoracic plane](https://radiopaedia.org/articles/thoracic-plane). The NCBI chapter gives T4 (search summary, [NBK534812](https://www.ncbi.nlm.nih.gov/books/NBK534812/)). **Conflict:** Kenhub says "between T5 and T6" — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk). Suggested wording: "khoảng ngang mức góc ức (đốt sống T4–T5)".
- "Thân động mạch phổi nối với động mạch chủ qua dây chằng động mạch (di tích ống động mạch thời bào thai)." — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)

(d) Connections
- Keep all 4: right_ventricle, pulmonary_valve, right_pulmonary_artery, left_pulmonary_artery.
- Add `aorta` (they cross each other, and the ligamentum arteriosum joins them) — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)

### Inferences
- In Vietnamese, use "dây chằng động mạch" (ligamentum arteriosum) and "ống động mạch" (ductus arteriosus).

### Gaps
- Sources disagree on the exact bifurcation level (T4 vs T5–T6). Use "khoảng".

## right_pulmonary_artery

### Takeaway
All claims are correct. Add the relation to the bronchus and carina. Connections are missing `aorta` and `superior_vena_cava`.

### Cited Findings
(a) Verified correct
- Longer than the left (the left "is shorter than the right") — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- "Đi ngang sang phải, phía sau động mạch chủ lên và tĩnh mạch chủ trên": it "runs underneath the aortic arch and passes behind the superior vena cava to the right lung hilum" — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk). It is posterior to the ascending aorta — NCBI anatomy chapter (search summary) [NBK534812](https://www.ncbi.nlm.nih.gov/books/NBK534812/)
- Branches out to supply the right lung, and carries oxygen-poor blood — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)

(b) Wrong or imprecise: none. Optional, for more precision: "Đi ngang sang phải, dưới cung động mạch chủ, phía sau động mạch chủ lên và tĩnh mạch chủ trên" — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)

(c) Missing facts worth adding (max 1)
- "Đi bắt chéo đường giữa ở ngay dưới chỗ chia đôi khí quản (carina), rồi nằm trước phế quản gốc phải khi vào rốn phổi phải." — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)

(d) Connections
- Keep `pulmonary_trunk`.
- Add `aorta` (runs under the arch, behind the ascending aorta) — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- Add `superior_vena_cava` (runs behind the SVC) — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)

### Inferences
- None.

### Gaps
- Length in cm was not checked.

## left_pulmonary_artery

### Takeaway
All claims are correct. The most important missing fact is the ligamentum arteriosum linking it to the aorta. Add `aorta` to the connections.

### Cited Findings
(a) Verified correct
- Shorter than the right pulmonary artery — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- Runs to the left lung hilum and branches. It "arches over the left main bronchus before reaching the left lung" — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk); runs "above the left main bronchus to the root of the left lung" — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)
- Together with the right pulmonary artery, it takes blood to the lungs — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)

(b) Wrong or imprecise: none.

(c) Missing facts worth adding (max 2)
- "Dây chằng động mạch (di tích ống động mạch thời bào thai) nối gốc động mạch phổi trái với mặt dưới cung động mạch chủ." — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery); [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- "Thường đi tiếp theo hướng của thân động mạch phổi và vắt qua phía trên phế quản gốc trái." — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)

(d) Connections
- Keep `pulmonary_trunk`.
- Add `aorta` (ligamentum arteriosum) — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)

### Inferences
- Sources differ on the exact attachment of the ligamentum arteriosum: Wikipedia gives the left pulmonary artery, Kenhub the "pulmonary trunk". The safe wording is "gốc động mạch phổi trái / chỗ chia đôi thân động mạch phổi".

### Gaps
- None of importance.

## pulmonary_veins

### Takeaway
All claims are correct. "Bốn" and "có biến thể" are both right. A useful addition is how often variants occur (3–5 openings).

### Cited Findings
(a) Verified correct
- "There are four main pulmonary veins, two from each lung that drain into the left atrium" — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)
- They carry oxygen-rich blood, unlike systemic veins — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)
- Anatomical variants: the number of openings into the left atrium "can vary between three and five" — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)

(b) Wrong or imprecise: none. Optional, if the app ever writes "the only veins carrying oxygen-rich blood", it should add "sau khi sinh", because in the fetus the umbilical vein also carries oxygen-rich blood. The current wording ("trong tuần hoàn của người trưởng thành") already avoids this problem. No source was fetched on the umbilical vein, so this is an inference only.

(c) Missing facts worth adding (max 1)
- "Khoảng 25% người có hai tĩnh mạch phổi trái hợp thành một thân chung trước khi đổ vào tâm nhĩ trái (bên phải khoảng 3%)." — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)

(d) Connections
- `left_atrium` is correct and enough.

### Inferences
- None.

### Gaps
- Whether pulmonary veins have valves, and bronchial vein drainage, were not confirmed by a fetched source. Leave them out.

## superior_vena_cava

### Takeaway
Basically correct. The position and drainage territory should be stated more precisely, and the "no valve" fact reworded. Add `right_pulmonary_artery` (and `aorta`) to the connections.

### Cited Findings
(a) Verified correct
- Formed by the left and right brachiocephalic veins — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)
- About 7 cm long (diameter about 24 mm) — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)
- The azygos vein drains into the SVC ("just before it pierces the fibrous pericardium") — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)
- It does not carry blood from below the diaphragm — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)
- Drains into the upper part of the right atrium ("upper and posterior part of the sinus venarum") — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)

(b) Wrong or imprecise
1. Original: "Tĩnh mạch lớn nằm phía trên bên phải lồng ngực" → Correction: "Tĩnh mạch lớn, ngắn, nằm ở trung thất trên, phía trước bên phải lồng ngực" ("located in the anterior right superior mediastinum") — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)
2. Original: "Dẫn máu nghèo oxy từ đầu, cổ, hai chi trên và phần lớn vùng ngực phía trên về tâm nhĩ phải." → Correction: "Dẫn máu nghèo oxy từ nửa trên cơ thể (phía trên cơ hoành) – gồm đầu, cổ, hai chi trên và thành ngực – về tâm nhĩ phải. Máu của chính cơ tim chủ yếu về tâm nhĩ phải qua xoang tĩnh mạch vành." ("receives venous return from the upper half of the body, above the diaphragm") — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava); [Wikipedia: Coronary sinus](https://en.wikipedia.org/wiki/Coronary_sinus)
3. Original: "Dài khoảng 7 cm ở người trưởng thành, không có van ở đoạn cuối." → Correction: "Dài khoảng 7 cm, đường kính khoảng 2–2,5 cm; không có van ngăn cách tĩnh mạch chủ trên với tâm nhĩ phải." ("No valve divides the superior vena cava from the right atrium") — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava). This is a minor change: the original is not wrong, but "đoạn cuối" suggests valves exist elsewhere along the vessel.

(c) Missing facts worth adding (max 1)
- "Tĩnh mạch đơn đổ vào tĩnh mạch chủ trên ngay trước khi tĩnh mạch này xuyên qua màng ngoài tim sợi." This adds detail to the existing azygos fact — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava)

(d) Connections
- Keep `right_atrium`.
- Add `right_pulmonary_artery` (which runs behind the SVC) — [Kenhub](https://www.kenhub.com/en/library/anatomy/pulmonary-trunk)
- Optional `aorta` (the ascending aorta lies to its left). This is standard anatomy, but no fetched source confirms it.

### Inferences
- None.

### Gaps
- No fetched source gives the vertebral level where the azygos joins (often said to be T4).

## inferior_vena_cava

### Takeaway
The facts (L5, T8, tributaries) are correct. The "no valve" fact should be reworded around the vestigial Eustachian valve. "Lớn nhất cơ thể" is widely stated but was not confirmed by a fetched source.

### Cited Findings
(a) Verified correct
- Formed by the joining of the two common iliac veins, "usually at the level of the fifth lumbar vertebra" — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)
- Passes through the caval opening of the diaphragm at T8 — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)
- Receives the hepatic veins (T8), renal veins (L1), lumbar veins and others — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)
- Lies to the right of the midline and drains into the lower, posterior part of the right atrium — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)
- Carries oxygen-poor blood from the lower and middle body — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)

(b) Wrong or imprecise
1. Original: "Đoạn cuối không có van chức năng ngăn dòng máu trào ngược." → Correction: "Ở chỗ đổ vào tâm nhĩ phải chỉ còn di tích van tĩnh mạch chủ dưới (van Eustachian) – ở thời kỳ bào thai van này hướng máu qua lỗ bầu dục; ở người trưởng thành van thường đã thoái hóa hoặc chỉ còn một nếp nội tâm mạc nhỏ, không có tác dụng ngăn trào ngược." ("typically has totally regressed or remains as a small fold of endocardium") — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava). The original is not wrong; this version is more precise and more educational.
2. "Tĩnh mạch lớn nhất cơ thể": the Wikipedia page only says "a large vein". It is commonly called the largest vein, but this was not confirmed by a fetched source. If the app wants to be safe: "Một trong những tĩnh mạch lớn nhất cơ thể (thường được xem là lớn nhất)".

(c) Missing facts worth adding (max 1)
- "Các tĩnh mạch gan đổ vào tĩnh mạch chủ dưới ngay dưới cơ hoành (ngang T8); tĩnh mạch thận đổ vào ở ngang L1." — [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)

(d) Connections
- `right_atrium` is correct. No change needed.

### Inferences
- The function text "phần lớn ổ bụng" is reasonable, because blood from the digestive organs reaches the IVC indirectly through the portal vein, the liver and then the hepatic veins.

### Gaps
- No fetched source gives an IVC diameter.

## blood_circulation (topics.json)

### Takeaway
The sequence of both circuits is correct step by step: vena cava → RA → tricuspid valve → RV → pulmonary valve → pulmonary trunk → lungs → pulmonary veins → LA → mitral valve → LV → aortic valve → aorta → body. Two precision additions: the coronary sinus also drains into the RA, and the pulmonary trunk splits into the right and left pulmonary arteries. Add those 3 IDs to the connections.

### Cited Findings
(a) Verified correct
- RA receives blood from the SVC and IVC — [Wikipedia: SVC](https://en.wikipedia.org/wiki/Superior_vena_cava); [Wikipedia: IVC](https://en.wikipedia.org/wiki/Inferior_vena_cava)
- RV → pulmonary trunk carries oxygen-poor blood to the lungs — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)
- Pulmonary veins carry oxygen-rich blood to the LA — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)
- Aorta carries oxygen-rich blood into the systemic circulation — [Wikipedia: Aorta](https://en.wikipedia.org/wiki/Aorta)
- "Bơm kép", pulmonary circuit (right heart → lungs → left heart) and systemic circuit (left heart → body → right heart): consistent with the sources above. The valve order (tricuspid, pulmonary, mitral, aortic) is correct.
- "Xanh = nghèo oxy, đỏ = giàu oxy" is the model's display convention, not an anatomical claim, so it is acceptable.

(b) Wrong or imprecise
1. Original summary: "Máu nghèo oxy từ cơ thể đổ về tâm nhĩ phải qua tĩnh mạch chủ trên và dưới" → Correction: "Máu nghèo oxy từ cơ thể đổ về tâm nhĩ phải qua tĩnh mạch chủ trên và dưới; máu nghèo oxy của chính cơ tim cũng đổ về tâm nhĩ phải qua xoang tĩnh mạch vành." ("drains over half of the deoxygenated blood from the heart muscle into the right atrium") — [Wikipedia: Coronary sinus](https://en.wikipedia.org/wiki/Coronary_sinus)
2. Original key_fact: "...→ van động mạch phổi → động mạch phổi → phổi." → Correction: "...→ van động mạch phổi → thân động mạch phổi → động mạch phổi phải và trái → mao mạch phổi (trao đổi khí)." — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery). This is imprecise, not wrong.

(c) Missing facts worth adding (max 2)
- "Áp lực trong vòng tuần hoàn phổi thấp hơn nhiều so với vòng tuần hoàn hệ thống (áp lực trung bình động mạch phổi khoảng 9–18 mmHg), vì vậy thành thất phải mỏng hơn thất trái." — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery). The pressure figure is cited; the comparison of ventricular wall thickness is an inference not checked in this file.
- "Thân động mạch phổi chia thành động mạch phổi phải và trái; bốn tĩnh mạch phổi (hai mỗi bên) đưa máu giàu oxy về tâm nhĩ trái." — [Wikipedia: Pulmonary vein](https://en.wikipedia.org/wiki/Pulmonary_vein)

(d) Connections
- All 13 current IDs are correct and in the right order.
- Add `right_pulmonary_artery` and `left_pulmonary_artery` (between pulmonary_trunk and the lungs) — [Wikipedia: Pulmonary artery](https://en.wikipedia.org/wiki/Pulmonary_artery)
- Add `coronary_sinus` (drains into the RA) — [Wikipedia: Coronary sinus](https://en.wikipedia.org/wiki/Coronary_sinus)

### Inferences
- Describing the sequence as one drop of blood is fine for teaching. In reality both atria contract at the same time, and so do both ventricles. Consider adding a sentence about this, but no source was fetched for it.

### Gaps
- No Vietnamese sources (Vinmec, Tâm Anh, Medlatec) were fetched to check terminology. The terms used (dây chằng động mạch, xoang tĩnh mạch vành, van Eustachian, carina/chỗ chia đôi khí quản) are standard textbook terms but were not checked against a Vietnamese site.
