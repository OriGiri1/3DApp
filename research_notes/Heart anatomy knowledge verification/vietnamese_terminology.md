# Vietnamese medical/anatomical terminology check: knowledge.json (26 entries) + topics.json (6 entries)

Scope: all 32 `name_vi` values plus anatomical terms inside the texts. Project files were only read, not edited.
Note on sources: Vietnamese anatomy textbooks (ĐH Y Hà Nội / ĐH Y Dược TP.HCM, Nguyễn Quang Quyền tradition) are not freely online in full. The best accessible proxies were dieutri.vn's "Giải phẫu tim" (textbook-style text), a Vietnamese cardiology blog that reproduces textbook content (MasCar), Vietnamese Wikipedia, MSD Manuals Vietnamese, Vinmec, Tâm Anh, and VnExpress hospital news. No Bộ Y tế glossary was found online.

## Q1. Are the 32 name_vi values (and terms in the texts) standard, and what are their English/Latin equivalents?

### Takeaway
29 of the 32 `name_vi` values are standard. One should change: `chordae_tendineae` "Dây chằng gân" is a mix of two terms; use **"Thừng gân"**, with "dây chằng" as the clinical synonym. Inside the texts, the serious problem is the wall-layer naming (see Q2). There are also a few minor consistency and style issues.

### name_vi table (verdict per entry)
| id | name_vi | English / Latin (TA) | Verdict |
|---|---|---|---|
| left_ventricle | Tâm thất trái | Left ventricle / ventriculus sinister | OK |
| right_ventricle | Tâm thất phải | Right ventricle / ventriculus dexter | OK |
| left_atrium | Tâm nhĩ trái | Left atrium / atrium sinistrum | OK |
| right_atrium | Tâm nhĩ phải | Right atrium / atrium dextrum | OK |
| mitral_valve | Van hai lá | Mitral valve / valva atrioventricularis sinistra (valva mitralis) | OK. Textbook synonym: "van nhĩ thất trái" |
| tricuspid_valve | Van ba lá | Tricuspid valve / valva atrioventricularis dextra (valva tricuspidalis) | OK. Synonym: "van nhĩ thất phải" |
| aortic_valve | Van động mạch chủ | Aortic valve / valva aortae | OK |
| pulmonary_valve | Van động mạch phổi | Pulmonary valve / valva trunci pulmonalis | OK. Textbook form: "van thân động mạch phổi" |
| aorta | Động mạch chủ | Aorta | OK |
| pulmonary_trunk | Thân động mạch phổi | Pulmonary trunk / truncus pulmonalis | OK |
| right_pulmonary_artery | Động mạch phổi phải | Right pulmonary artery / a. pulmonalis dextra | OK |
| left_pulmonary_artery | Động mạch phổi trái | Left pulmonary artery / a. pulmonalis sinistra | OK |
| pulmonary_veins | Các tĩnh mạch phổi | Pulmonary veins / vv. pulmonales | OK |
| superior_vena_cava | Tĩnh mạch chủ trên | Superior vena cava | OK |
| inferior_vena_cava | Tĩnh mạch chủ dưới | Inferior vena cava | OK |
| right_coronary_artery | Động mạch vành phải | Right coronary artery / a. coronaria dextra | OK |
| left_coronary_artery | Động mạch vành trái | Left coronary artery / a. coronaria sinistra | OK |
| coronary_sinus | Xoang tĩnh mạch vành | Coronary sinus / sinus coronarius | OK. Short form: "xoang vành" |
| interatrial_septum | Vách liên nhĩ | Interatrial septum / septum interatriale | OK. Textbook synonym: "vách gian nhĩ" |
| interventricular_septum | Vách liên thất | Interventricular septum / septum interventriculare | OK. Textbook synonym: "vách gian thất" |
| heart_wall | Thành tim | Heart wall | OK, but its texts contain the layer-name error (Q2) |
| pericardium | Màng ngoài tim | Pericardium | OK. Textbook synonym: "ngoại tâm mạc" (see Q2) |
| **chordae_tendineae** | **Dây chằng gân** | Chordae tendineae | **Change to "Thừng gân"** (clinical synonym: "dây chằng") |
| papillary_muscles | Cơ nhú | Papillary muscles / mm. papillares | OK. Synonyms: "trụ cơ", "cột cơ" |
| sinoatrial_node | Nút xoang nhĩ | Sinoatrial node / nodus sinuatrialis (Keith–Flack) | OK. Short form: "nút xoang" |
| atrioventricular_node | Nút nhĩ thất | AV node / nodus atrioventricularis (Aschoff–Tawara) | OK |
| heart_chambers (topic) | Bốn buồng tim | Four chambers of the heart | OK |
| heart_wall_layers (topic) | Các lớp của thành tim | Layers of the heart wall | OK title; content needs the fix in Q2 |
| ventricle_wall_thickness (topic) | Vì sao thất trái dày hơn thất phải | Why the LV wall is thicker | OK (natural colloquial wording) |
| heart_size (topic) | Kích thước và cân nặng của tim | Heart size and weight | OK title; see the ounce note below |
| blood_circulation (topic) | Đường đi của máu qua tim | Blood flow through the heart | OK |
| cardiac_cycle (topic) | Tim hoạt động như thế nào (chu kỳ tim) | Cardiac cycle | OK |

### Cited Findings
- Vietnamese Wikipedia "Tim" uses: van hai lá, van ba lá, van động mạch chủ, van động mạch phổi, nút xoang nhĩ (Keith-Flack), nút nhĩ thất (Aschoff-Tawara), bó His, xoang tĩnh mạch vành, vách liên nhĩ, vách liên thất, động mạch vành phải/trái, nhánh gian thất trước. It also says "nội tâm mạc"/"màng trong tim" and "màng ngoài tim"/"ngoại tâm mạc" (pericardium). — [Wikipedia: Tim](https://vi.wikipedia.org/wiki/Tim)
- The textbook-style text uses: ngoại tâm mạc (pericardium), ngoại tâm mạc sợi, ngoại tâm mạc thanh mạc, lá thành, lá tạng, khoang ngoại tâm mạc, nội tâm mạc, cơ tim, **thừng gân**, trụ cơ, xoang vành, "van nhĩ thất phải hay van ba lá", van hai lá, van động mạch chủ, van thân động mạch phổi, nút xoang nhĩ, nút nhĩ thất, bó nhĩ thất, vách gian nhĩ, vách gian thất, nhánh gian thất trước/sau, nhánh mũ tim, rãnh vành, rãnh gian thất trước/sau, tiểu nhĩ, thân động mạch phổi. — [dieutri.vn: Giải phẫu tim](https://www.dieutri.vn/giaiphaunguoi/giai-phau-tim)
- The textbook reproduction uses: "thừng gân" (connecting cơ nhú to the leaflets), "cơ nhú", "xoang tĩnh mạch vành", "nút xoang nhĩ (nodus sinuatrialis)", "nút nhĩ thất (nodus atrioventricularis)", "nhánh liên thất trước", "nhánh mũ", "hố bầu dục", "tiểu nhĩ". Mitral leaflets are "lá trước/lá sau". Tricuspid leaflets are "lá trước, lá sau, lá vách". — [MasCar: Giải phẫu tim trưởng thành](https://mascarstt.blogspot.com/2014/11/giai-phau-tim-truong-thanh.html)
- In clinical and hospital usage, chordae are called "dây chằng" ("Bộ máy van tim có cấu trúc gồm lá van, vòng van, dây chằng và cơ nhú"; "van tim được cố định bởi các dây chằng và cột cơ"). — [VnExpress: Đứt dây chằng gây hở van tim](https://vnexpress.net/dut-day-chang-gay-ho-van-tim-4838395.html)
- MSD Manuals Vietnamese (professional) uses "thừng gân" ("Đứt một thừng gân thoái hoá…") alongside "dây chằng" and "cơ nhú". — [MSD Manuals VI: Sa van hai lá](https://www.msdmanuals.com/vi/professional/r%E1%BB%91i-lo%E1%BA%A1n-tim-m%E1%BA%A1ch/b%E1%BB%87nh-l%C3%BD-van-tim/sa-van-hai-l%C3%A1-mvp); [MSD Manuals VI: Hở van hai lá](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/bệnh-lý-van-tim/hở-van-hai-lá)
- A bilingual teaching document pairs: Mitral valve–Van hai lá, Tricuspid valve–Van ba lá, Aortic valve–Van động mạch chủ, Pulmonary valve–Van động mạch phổi, SA node–"nút xoang nhĩ (hoặc nút xoang)", AV node–nút nhĩ thất, Myocardium–Cơ tim, Endocardium–Màng trong tim, Epicardium–"Lá tạng màng ngoài tim". — [SlideShare: Giải phẫu cơ bản tim song ngữ](https://www.slideshare.net/slideshow/gii-phu-c-bn-tim-song-ng/146431222)

### Recommended changes in the text (Q1 scope)
1. `chordae_tendineae.name_vi`: "Dây chằng gân" → **"Thừng gân"**. Also replace "dây chằng gân" wherever it appears in right_ventricle, mitral_valve, tricuspid_valve, aortic_valve, pulmonary_valve and papillary_muscles. If a lay synonym is wanted, write "thừng gân (dây chằng van tim)". Sources: [dieutri.vn](https://www.dieutri.vn/giaiphaunguoi/giai-phau-tim), [MasCar](https://mascarstt.blogspot.com/2014/11/giai-phau-tim-truong-thanh.html), [MSD VI](https://www.msdmanuals.com/vi/professional/r%E1%BB%91i-lo%E1%BA%A1n-tim-m%E1%BA%A1ch/b%E1%BB%87nh-l%C3%BD-van-tim/sa-van-hai-l%C3%A1-mvp)
2. left_coronary_artery mixes "liên" and "gian": it says "vách liên thất" and also "động mạch gian thất trước" / "rãnh gian thất trước". Both forms are used in Vietnam: textbooks write "gian thất" ([dieutri.vn](https://www.dieutri.vn/giaiphaunguoi/giai-phau-tim)), while Wikipedia and other material write "liên thất" ([Wikipedia: Tim](https://vi.wikipedia.org/wiki/Tim); [MasCar](https://mascarstt.blogspot.com/2014/11/giai-phau-tim-truong-thanh.html) "nhánh liên thất trước"). Optional: choose one. Textbooks also call the branches "nhánh gian thất trước" and "nhánh mũ" rather than "động mạch …" ([dieutri.vn](https://www.dieutri.vn/giaiphaunguoi/giai-phau-tim)). The app's "động mạch gian thất trước / động mạch mũ" is still understood and acceptable.
3. pulmonary_trunk.function: "thải carbon dioxide và tiếp nhận oxygen" mixes English spellings into Vietnamese text, while the rest of the app writes "oxy" and "CO2" (for example blood_circulation). Change it to "thải CO2 và nhận oxy". (Style consistency; the app's own wording elsewhere is the reference.)

### Inferences
- "Dây chằng gân" looks like a mix of the textbook term "thừng gân" and the clinical term "dây chằng". None of the sources I found uses it, so it is non-standard.
- The language-quality points below come from my own reading of the text. No external source was needed for them:
  - aorta.function: "thông qua hệ thống động mạch hệ thống" repeats "hệ thống" and reads awkwardly → "qua các động mạch của tuần hoàn hệ thống" (or "của vòng tuần hoàn lớn").
  - heart_chambers.function: "xử lý máu nghèo oxy / xử lý máu giàu oxy" is unnatural, since "xử lý" means process or handle → "tiếp nhận và bơm máu nghèo oxy lên phổi" / "tiếp nhận và bơm máu giàu oxy đi khắp cơ thể".
  - heart_size: "7 đến 15 ounce" uses an imperial unit that Vietnamese readers don't use → keep only "khoảng 200–425 gam" (drop "ounce" from key_facts too, but keep the English keyword "ounce" for search).
- I found no spelling or diacritic errors in the 32 entries. Wording such as "trào ngược", "hợp lưu", "tam giác Koch", "hố bầu dục", "tiểu nhĩ", "siêu âm tim qua thực quản" and "nhóm trước bên và sau trong" is correct.
- Vietnamese Wikipedia "Tim" names the epicardium "thượng tâm vị". That is a typo on Wikipedia ("thượng vị" means epigastric) and must not be copied.

### Gaps
- Aortic cusp names "lá vành phải, lá vành trái, lá không vành" (right/left/non-coronary cusp): the textbook text I found uses the older positional names "van bán nguyệt sau, trái, phải" ([MasCar](https://mascarstt.blogspot.com/2014/11/giai-phau-tim-truong-thanh.html)). I found no online Vietnamese source using "lá không vành", although echocardiography practice in Vietnam probably does. Left unverified.
- "Đĩa xen" (intercalated disc) was not checked against a Vietnamese histology textbook.
- Onomatopoeia "tùng – tắc" for S1/S2: not checked against a sinh lý học textbook.
- No Bộ Y tế glossary and no official ĐH Y Hà Nội / ĐH Y Dược TP.HCM PDF could be retrieved, so textbook usage is based on the secondary reproductions cited above.

## Q2. Wall layers: "nội tâm mạc, cơ tim, ngoại tâm mạc" or "thượng tâm mạc"? How are the pericardial layers named?

### Takeaway
**This is a real error.** In Vietnamese, "ngoại tâm mạc" means the **pericardium** (= màng ngoài tim), not the epicardium. The textbook name for the epicardium is **"thượng tâm mạc"**, which is the lá tạng of the ngoại tâm mạc thanh mạc. The correct wall layers are: **nội tâm mạc (màng trong tim) – cơ tim – thượng tâm mạc (lá tạng màng ngoài tim)**. The pericardium has the **ngoại tâm mạc sợi / màng ngoài tim sợi** (fibrous) and the **ngoại tâm mạc thanh mạc / màng ngoài tim thanh mạc** (serous), which has a lá thành and a lá tạng. Between them is the khoang (xoang) màng ngoài tim / khoang ngoại tâm mạc.

### Cited Findings
- Textbook text: "Ngoại tâm mạc" = pericardium, with "ngoại tâm mạc sợi", "ngoại tâm mạc thanh mạc" (lá thành, lá tạng) and "khoang ngoại tâm mạc". — [dieutri.vn: Giải phẫu tim](https://www.dieutri.vn/giaiphaunguoi/giai-phau-tim)
- "Lá tạng còn gọi là thượng tâm mạc." — [MasCar: Giải phẫu tim trưởng thành](https://mascarstt.blogspot.com/2014/11/giai-phau-tim-truong-thanh.html)
- Vietnamese Wikipedia treats "màng ngoài tim" and "ngoại tâm mạc" as the same thing (pericardium). — [Wikipedia: Tim](https://vi.wikipedia.org/wiki/Tim)
- Hospital and clinical usage for pericardial disease is "viêm màng ngoài tim" and "tràn dịch màng ngoài tim", and MSD VI calls the group "bệnh lý ngoại tâm mạc". So ngoại tâm mạc = pericardium in clinical language too. — [MSD Manuals VI: Viêm màng ngoài tim](https://www.msdmanuals.com/vi/professional/rối-loạn-tim-mạch/viêm-cơ-tim-và-viêm-màng-ngoài-tim/viêm-màng-ngoài-tim); [Tâm Anh: Viêm màng ngoài tim](https://tamanhhospital.vn/viem-mang-ngoai-tim/); [Vinmec: Nguyên nhân gây viêm màng ngoài tim](https://www.vinmec.com/vie/bai-viet/nguyen-nhan-gay-viem-mang-ngoai-tim-vi)
- Vinmec names the layers "lá thành" (made of "màng trong và màng sợi") and "lá tạng", which lies against the "thượng mạc cơ tim". It calls the cavity "xoang màng ngoài tim" and does not use "ngoại tâm mạc". — [Vinmec: Cấu tạo, chức năng của màng ngoài tim](https://www.vinmec.com/vie/bai-viet/cau-tao-chuc-nang-cua-mang-ngoai-tim-vi)
- Clinical text describes "màng ngoài tim sợi" (outer, tough) and "màng ngoài tim thanh mạc" (a closed sac of two layers). Lá thành lines the fibrous layer, lá tạng covers the heart, and the khoang between them holds about 15–50 mL of fluid. — [trungtamthuoc.com: Chọc dẫn lưu màng ngoài tim](https://trungtamthuoc.com/bai-viet/choc-dan-luu-mang-ngoai-tim-va-nong-mang-ngoai-tim-bang-bong)
- A bilingual teaching document translates Epicardium as "Lá tạng màng ngoài tim" and Endocardium as "Màng trong tim". — [SlideShare: Giải phẫu cơ bản tim song ngữ](https://www.slideshare.net/slideshow/gii-phu-c-bn-tim-song-ng/146431222)
- English anatomy references confirm that the epicardium is the visceral layer of the serous pericardium and the outer layer of the heart wall. — [Radiopaedia: Epicardium](https://radiopaedia.org/articles/epicardium); [Cleveland Clinic: Epicardium](https://my.clevelandclinic.org/health/body/epicardium)
- Conflicting lay source: Long Châu splits the pericardium into three layers ("sợi, thành, tạng"), which does not match the textbook model of fibrous plus serous (parietal + visceral) layers. — [Nhà thuốc Long Châu: Màng tim](https://nhathuoclongchau.com.vn/bai-viet/mang-tim-va-cac-benh-ly-lien-quan.html)

### Specific fixes required in the data (all cite the sources above)
| Location | Current | Recommended |
|---|---|---|
| knowledge.json heart_wall.summary | "…ba lớp chính: nội tâm mạc, cơ tim và ngoại tâm mạc." | "…ba lớp chính: nội tâm mạc, cơ tim và thượng tâm mạc." |
| heart_wall.key_facts[2] | "Ngoại tâm mạc là lớp ngoài của thành tim và tương ứng với lá tạng của màng ngoài tim thanh mạc." | "Thượng tâm mạc là lớp ngoài của thành tim, chính là lá tạng của màng ngoài tim thanh mạc." |
| pericardium.key_facts[2] | "Lá tạng của màng ngoài tim thanh mạc chính là ngoại tâm mạc." | "Lá tạng của màng ngoài tim thanh mạc chính là thượng tâm mạc (lớp ngoài của thành tim)." |
| pericardium.summary / key_facts[0] | "màng ngoài tim xơ" | "màng ngoài tim sợi" (preferred; "xơ" is understood but sources write "sợi") |
| pericardium (optional) | — | Add a synonym: "Màng ngoài tim (ngoại tâm mạc)" |
| topics.json heart_wall_layers.summary | "lớp ngoài cùng là ngoại tâm mạc (thượng tâm mạc)" | "lớp ngoài cùng là thượng tâm mạc (lá tạng của màng ngoài tim)" |
| heart_wall_layers.function | "Ngoại tâm mạc bảo vệ bề mặt tim và chứa các mạch vành" | "Thượng tâm mạc phủ bề mặt tim và chứa các mạch vành" |
| heart_wall_layers.key_facts[0] | "ngoại tâm mạc (epicardium)" | "thượng tâm mạc (epicardium)" |
| heart_wall_layers.key_facts[2] | "Màng ngoài tim (pericardium)…" | Optionally add "(ngoại tâm mạc)" |
| heart_wall_layers.keywords | includes "ngoai tam mac" | Keep it (users may search with it), but it now matches the pericardium meaning as well |

### Inferences
- If the app keeps "ngoại tâm mạc" for the epicardium, a Vietnamese medical student or doctor will read it as the pericardium. The current text would then say the pericardium is a layer of the heart wall, which is anatomically wrong, and "viêm ngoại tâm mạc" (pericarditis) would not fit the app's terminology. This is the highest-priority fix.
- "Ngoại tâm mạc" is probably a calque of "epi-/outer + cardium" made by analogy with "nội tâm mạc". That is why the error looks plausible.

### Gaps
- The primary textbook PDFs (Giải phẫu người, ĐH Y Hà Nội; Giải phẫu học, ĐH Y Dược TP.HCM) could not be retrieved. "Lá tạng = thượng tâm mạc" is confirmed by one textbook-reproduction blog plus the bilingual document, and the structure is confirmed by English references. The fact that "ngoại tâm mạc" means the pericardium is confirmed by several sources.
- Whether hospitals prefer "khoang" or "xoang" màng ngoài tim: both appear (Vinmec uses "xoang"; trungtamthuoc and the textbook use "khoang"). The app's "khoang màng ngoài tim" is acceptable.
