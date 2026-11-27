# Heart valves and subvalvular apparatus: fact-check of knowledge.json entries

Scope: mitral_valve, tricuspid_valve, aortic_valve, pulmonary_valve, chordae_tendineae, papillary_muscles (knowledge.json lines 89-157 and 391-426). The project file was not edited. Overall the six entries are accurate. There are no outright anatomical errors. The problems are two imprecise disease/size claims for the tricuspid valve, one oversimplified chordae attachment claim, and connection lists that mix direct links with indirect ones (links that go through the chordae).

Sources used throughout:
- TeachMeAnatomy, Heart valves: https://teachmeanatomy.info/thorax/organs/heart/heart-valves/
- StatPearls, Mitral Stenosis: https://www.ncbi.nlm.nih.gov/books/NBK538483/ (also https://www.statpearls.com/ArticleLibrary/viewarticle/25199)
- StatPearls, Papillary muscle: https://www.statpearls.com/point-of-care/26594
- Wikipedia, Papillary muscle (secondary source for blood supply): https://en.wikipedia.org/wiki/Papillary_muscle
- Radiopaedia, Aortomitral continuity: https://radiopaedia.org/articles/aortomitral-continuity
- Yucel et al., tricuspid review (PMC): https://pmc.ncbi.nlm.nih.gov/articles/PMC7330354
- StatPearls, Tricuspid Stenosis: https://ncbi.nlm.nih.gov/books/n/statpearls/article-30598
- Heart (BMJ) 2019, normal aortic valve area: https://heart.bmj.com/content/early/2019/02/15/heartjnl-2018-314482
- StatPearls, Pulmonic stenosis: https://ncbi.nlm.nih.gov/books/NBK560750/ ; Merck Manual Pulmonary Stenosis: https://www.merckmanuals.com/professional/cardiovascular-disorders/valvular-disorders/pulmonary-stenosis
- Springer chapter, tricuspid septal chordae: https://link.springer.com/chapter/10.1007/978-1-84996-387-9_5 ; Elsevier anatomy entry: https://www.elsevier.com/resources/anatomy/cardiovascular-system/heart-pericardium/septal-leaflet-of-right-atrioventricular-valve/20999
- MSD Manual (Vietnamese), Sa van hai lá: https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp
- Vinmec, Đứt dây chằng van 2 lá: https://www.vinmec.com/vie/bai-viet/dut-day-chang-van-2-la-vi

## mitral_valve (Van hai lá)

### Takeaway
All claims are correct, including the area of 4–6 cm². The connection list is acceptable, but `papillary_muscles` is linked only through the chordae. Worth adding: the first heart sound (S1) and the fibrous continuity between the anterior leaflet and the aortic valve.

### Cited Findings
**(a) Verified correct**
- Two leaflets, anterior and posterior; also called the "bicuspid" valve. This supports the summary and the claim that it is the only AV valve with two leaflets — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- Function: the valve closes at the start of ventricular systole, which prevents backflow to the atrium — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- "Diện tích lỗ van bình thường ở người trưởng thành thường khoảng 4–6 cm²" is correct. StatPearls gives a normal mitral orifice of 4–6 cm², and symptoms start when it falls to about 2 cm² — [StatPearls Mitral Stenosis](https://www.ncbi.nlm.nih.gov/books/NBK538483/)
- The leaflets are held by chordae attached to the two LV papillary muscles — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- Stenosis and regurgitation are the common diseases. Mitral prolapse is also common. Chordal rupture (from degeneration or endocarditis) and papillary muscle rupture (after MI) cause acute regurgitation — [MSD Manual VI](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp); [Vinmec](https://www.vinmec.com/vie/bai-viet/dut-day-chang-van-2-la-vi)

**(b) Wrong/imprecise:** none.

**(c) Missing facts (max 2)**
1. Suggested key_fact: "Tiếng tim thứ nhất (T1) chủ yếu do van hai lá và van ba lá đóng khi tâm thất bắt đầu co." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
2. Suggested key_fact: "Lá trước van hai lá liên tục với van động mạch chủ qua một dải mô sợi (liên tục van hai lá – động mạch chủ)." — [Radiopaedia](https://radiopaedia.org/articles/aortomitral-continuity)
   - Optional alternative: add "sa van hai lá" to the disease list ("Các bệnh lý thường gặp gồm hẹp van hai lá, hở van hai lá và sa van hai lá.") — [MSD Manual VI](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp)

**(d) Connections**
- left_atrium, left_ventricle, chordae_tendineae: these are direct. Keep them.
- papillary_muscles: the link goes through the chordae, so it is indirect. Keep it only if the app treats "subvalvular apparatus" as connected; otherwise remove it.
- Optional addition: aortic_valve, because of the direct fibrous aortomitral continuity — [Radiopaedia](https://radiopaedia.org/articles/aortomitral-continuity)

## tricuspid_valve (Van ba lá)

### Takeaway
The names and function are correct. The disease claim is imprecise because tricuspid stenosis is rare. The area comparison is supported, but the sources give different numbers. The chordae of the septal leaflet partly attach directly to the septum.

### Cited Findings
**(a) Verified correct**
- Three leaflets: anterior, posterior, septal — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- The valve closes at the start of ventricular systole — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- The leaflet number and shape can vary between people. This is consistent with the literature, but I did not fetch a dedicated source for it (see Gaps).
- "Van ba lá có diện tích lỗ van lớn hơn van hai lá" is supported. The review describes the tricuspid as the largest of the four valves, with a normal area of 7–9 cm² — [Yucel et al., PMC7330354](https://pmc.ncbi.nlm.nih.gov/articles/PMC7330354). Conflict: other StatPearls pages give 4–6 cm² or about 4 cm² for the tricuspid valve — [StatPearls Tricuspid Stenosis](https://ncbi.nlm.nih.gov/books/n/statpearls/article-30598). Leave the comparison without a number, or use "khoảng 7–9 cm²" and cite the review.

**(b) Wrong/imprecise**
- Original: "Các bệnh lý thường gặp gồm hở van ba lá và hẹp van ba lá."
  - Problem: tricuspid regurgitation is common, but tricuspid stenosis is uncommon. It usually occurs together with rheumatic mitral disease, and isolated acquired cases are very rare.
  - Correction: "Bệnh lý thường gặp nhất là hở van ba lá; hẹp van ba lá hiếm gặp, thường đi kèm bệnh van hai lá do thấp tim."
  - Source: [StatPearls Tricuspid Stenosis](https://ncbi.nlm.nih.gov/books/n/statpearls/article-30598)
- Original: "Các lá van được giữ bởi dây chằng gân nối với các cơ nhú của tâm thất phải."
  - Problem: this is minor and true for most chordae. However, the septal leaflet also has chordae that attach directly to the ventricular septum.
  - Correction: "Các lá van được giữ bởi dây chằng gân nối với các cơ nhú của tâm thất phải; riêng lá vách còn có dây chằng bám trực tiếp vào vách liên thất."
  - Source: [Springer](https://link.springer.com/chapter/10.1007/978-1-84996-387-9_5); [Elsevier](https://www.elsevier.com/resources/anatomy/cardiovascular-system/heart-pericardium/septal-leaflet-of-right-atrioventricular-valve/20999)

**(c) Missing facts (max 2)**
1. "Là van tim có diện tích lớn nhất, khoảng 7–9 cm² ở người trưởng thành." — [Yucel et al.](https://pmc.ncbi.nlm.nih.gov/articles/PMC7330354). The source conflict above applies.
2. "Cùng với van hai lá, van ba lá đóng tạo nên tiếng tim thứ nhất (T1)." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)

**(d) Connections**
- right_atrium, right_ventricle, chordae_tendineae: these are direct. Keep them.
- papillary_muscles: indirect, as with the mitral valve.
- Optional addition: interventricular_septum, because the septal leaflet and its chordae attach there — [Springer](https://link.springer.com/chapter/10.1007/978-1-84996-387-9_5)

## aortic_valve (Van động mạch chủ)

### Takeaway
All claims are correct, including the leaflet names and the coronary ostia. Worth adding: the normal area (3–4 cm²) and the second heart sound (S2). The connection list leaves out the coronary arteries and the mitral valve.

### Cited Findings
**(a) Verified correct**
- Three semilunar cusps: right, left, and posterior. The posterior cusp is the same as the non-coronary cusp ("lá không vành"), so the names in the entry are correct — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- The valve opens in systole and closes at the beginning of ventricular relaxation — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- There are no chordae or papillary muscles. These belong only to the AV valves (five papillary muscles in total, three in the RV and two in the LV) — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- "The left and right aortic sinuses mark the origin of the left and right coronary arteries" — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- Stenosis and regurgitation are the common diseases. A bicuspid aortic valve is the most common congenital cause of aortic stenosis — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)

**(b) Wrong/imprecise:** none.

**(c) Missing facts (max 2)**
1. "Diện tích lỗ van bình thường ở người trưởng thành khoảng 3–4 cm²; hẹp nặng khi dưới 1 cm²." — [Heart 2019](https://heart.bmj.com/content/early/2019/02/15/heartjnl-2018-314482). Caveat: one large echo study found a mean of 2.6 ± 0.7 cm² in normal valves.
2. "Van động mạch chủ và van động mạch phổi đóng tạo nên tiếng tim thứ hai (T2)." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
   - Alternative: "Một số người bẩm sinh chỉ có hai lá van (van động mạch chủ hai lá van), dễ bị vôi hóa và hẹp về sau." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)

**(d) Connections**
- left_ventricle, aorta: correct.
- Suggested additions: right_coronary_artery and left_coronary_artery, because they arise from the aortic sinuses just above the cusps — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/). Also mitral_valve, because of the aortomitral fibrous continuity — [Radiopaedia](https://radiopaedia.org/articles/aortomitral-continuity)

## pulmonary_valve (Van động mạch phổi)

### Takeaway
All claims are correct. Worth adding: the cusp names (left, right, anterior) and the fact that pulmonary stenosis is mostly congenital.

### Cited Findings
**(a) Verified correct**
- Three semilunar cusps, which TeachMeAnatomy names "left, right and anterior" — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- The aortic and pulmonary valves are both semilunar valves with no chordae or papillary muscles. They close at the beginning of diastole — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- Stenosis and regurgitation are the diseases. Pulmonic stenosis makes up 7–10% of congenital heart disease, is usually congenital and mild, and is linked with tetralogy of Fallot and Noonan syndrome — [StatPearls](https://ncbi.nlm.nih.gov/books/NBK560750/); [Merck Manual](https://www.merckmanuals.com/professional/cardiovascular-disorders/valvular-disorders/pulmonary-stenosis)

**(b) Wrong/imprecise:** none. Optionally, "Các bệnh lý thường gặp…" could add "hẹp van động mạch phổi phần lớn là bẩm sinh" — [StatPearls](https://ncbi.nlm.nih.gov/books/NBK560750/)

**(c) Missing facts (max 2)**
1. "Ba lá van gồm lá trái, lá phải và lá trước." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
2. "Hẹp van động mạch phổi chủ yếu là bệnh bẩm sinh, chiếm khoảng 7–10% các bệnh tim bẩm sinh." — [StatPearls](https://ncbi.nlm.nih.gov/books/NBK560750/)

**(d) Connections:** right_ventricle and pulmonary_trunk are correct and complete.

## chordae_tendineae (Dây chằng gân)

### Takeaway
The claims are correct except one. "Một đầu bám vào các lá van, đầu còn lại bám vào cơ nhú" is oversimplified, because some tricuspid chordae attach directly to the septum. The connection list is correct.

### Cited Findings
**(a) Verified correct**
- They are fibrous cords that attach the AV valve cusps to the papillary muscles. They belong to the AV valve apparatus, and the semilunar valves do not have them — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- Function: they prevent the leaflets from everting (prolapsing) into the atrium during systole — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- "Đứt hoặc tổn thương dây chằng gân có thể gây hở van nhĩ thất" is correct. Rupture of a degenerated chorda can make part of the leaflet fall into the atrium and cause severe mitral regurgitation, and endocarditis can rupture the chordae — [MSD Manual VI](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp); [Vinmec](https://www.vinmec.com/vie/bai-viet/dut-day-chang-van-2-la-vi)

**(b) Wrong/imprecise**
- Original: "Một đầu bám vào các lá van, đầu còn lại bám vào cơ nhú."
  - Correction: "Một đầu bám vào các lá van, đầu còn lại thường bám vào cơ nhú; ở van ba lá, một số dây chằng của lá vách bám trực tiếp vào vách liên thất."
  - Source: [Springer](https://link.springer.com/chapter/10.1007/978-1-84996-387-9_5); [Elsevier](https://www.elsevier.com/resources/anatomy/cardiovascular-system/heart-pericardium/septal-leaflet-of-right-atrioventricular-valve/20999)

**(c) Missing facts (max 2)**
1. "Đứt dây chằng gân là một nguyên nhân gây sa van hai lá và hở van hai lá cấp (ví dụ do thoái hóa hoặc viêm nội tâm mạc nhiễm khuẩn)." — [MSD Manual VI](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp); [Vinmec](https://www.vinmec.com/vie/bai-viet/dut-day-chang-van-2-la-vi)
2. Terminology note: Vietnamese sources use both "dây chằng" (Vinmec) and "thừng gân" (MSD Manual VI). The app could mention "còn gọi là thừng gân" — [MSD Manual VI](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/sa-van-hai-lá-mvp)

**(d) Connections**
- mitral_valve, tricuspid_valve, papillary_muscles: correct.
- Optional addition: interventricular_septum, for the direct septal chordae of the tricuspid valve.

## papillary_muscles (Cơ nhú)

### Takeaway
The claims are correct. Worth adding: the counts (two in the LV and usually three in the RV, where the septal one is small) and the different blood supply of the two LV muscles. The posteromedial muscle has a single supply, so it ruptures more often after MI. The links to mitral_valve and tricuspid_valve are indirect because they go through the chordae.

### Cited Findings
**(a) Verified correct**
- There are five papillary muscles in total: three in the RV support the tricuspid valve and two in the LV act on the mitral valve — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- LV: anterolateral and posteromedial. RV: anterior, posterior, septal. The septal one is the smallest and often hard to tell apart from the ventricular wall — [StatPearls Papillary muscle](https://www.statpearls.com/point-of-care/26594); [Wikipedia](https://en.wikipedia.org/wiki/Papillary_muscle)
- The papillary muscles do not actively close the valve. The AV valves close passively at the start of systole, and the papillary muscles and chordae stop the leaflets from everting — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)
- "Tổn thương cơ nhú có thể gây hở van nhĩ thất nghiêm trọng" is correct. Papillary muscle rupture after acute MI causes acute mitral regurgitation — [Vinmec](https://www.vinmec.com/vie/bai-viet/dut-day-chang-van-2-la-vi)

**(b) Wrong/imprecise**
- Original: "Cơ nhú của tâm thất phải thường gồm các nhóm trước, sau và vách." This is correct, but it can be made more precise.
  - Suggested wording: "Cơ nhú của tâm thất phải thường gồm cơ nhú trước (lớn nhất), sau và vách; cơ nhú vách thường nhỏ, đôi khi khó phân biệt với thành tim."
  - Source: [StatPearls](https://www.statpearls.com/point-of-care/26594)

**(c) Missing facts (max 2)**
1. "Cơ nhú trước bên của tâm thất trái được cấp máu kép (nhánh động mạch liên thất trước và động mạch mũ), còn cơ nhú sau giữa thường chỉ có một nguồn (thường từ động mạch vành phải), nên dễ bị đứt hơn sau nhồi máu cơ tim." — [Wikipedia](https://en.wikipedia.org/wiki/Papillary_muscle); [StatPearls](https://www.statpearls.com/point-of-care/26594). Some details about the supply came from search snippets rather than full-text reads. Standard textbooks agree with them.
2. "Tâm thất trái có 2 cơ nhú, tâm thất phải thường có 3 cơ nhú." — [TeachMeAnatomy](https://teachmeanatomy.info/thorax/organs/heart/heart-valves/)

**(d) Connections**
- left_ventricle, right_ventricle, chordae_tendineae: direct. Keep them.
- mitral_valve, tricuspid_valve: indirect, through the chordae. Keep them only if the app accepts functional links; strictly, remove them.
- Optional addition: interventricular_septum, for the septal papillary muscle of the RV.

### Inferences
- None of the six entries has a factual error that would mislead a student. The priority fix is the tricuspid disease line ("hẹp van ba lá" as a common disease).
- The links between papillary muscles and the valves (both directions) are the only connection issue. They should be handled consistently: either all of them are allowed as functional links, or all of them are removed.

### Gaps
- I could not fetch the StatPearls mitral anatomy page (NCBI showed a bot check), so I did not read its full text. The 4–6 cm² figure came from the StatPearls mitral stenosis article, seen through search results.
- The normal tricuspid area differs between sources (7–9 cm² vs 4–6 cm²), and I could not tell why.
- I fetched no dedicated source on how often tricuspid leaflets vary in number. The claim is consistent with anatomy literature but is not cited here.
- The blood supply of the posterior and septal RV papillary muscles was not found.
