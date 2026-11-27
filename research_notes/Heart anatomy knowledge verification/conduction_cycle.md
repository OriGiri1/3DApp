# Cardiac conduction system and cardiac cycle: verification of sinoatrial_node, atrioventricular_node (knowledge.json) and cardiac_cycle (topics.json)

Sources actually read for this check: OpenStax A&P 2e 19.2 and 19.3, Kenhub "Conducting system of the heart", Merck Manual "Atrioventricular block", plus search snippets from Lumen Learning, UTMB, Tâm Anh and Vinmec. NCBI/StatPearls pages could not be read (blocked by a bot check), so none of the notes below rely on StatPearls.

Valid entry ids in the app, which limit the connection suggestions: left/right_ventricle, left/right_atrium, mitral/tricuspid/aortic/pulmonary_valve, aorta, pulmonary_trunk, right/left_pulmonary_artery, pulmonary_veins, superior/inferior_vena_cava, right/left_coronary_artery, coronary_sinus, interatrial_septum, interventricular_septum, heart_wall, pericardium, chordae_tendineae, papillary_muscles, sinoatrial_node, atrioventricular_node.

## Entry 1: sinoatrial_node (Nút xoang nhĩ)

### Takeaway
Nothing in this entry is wrong. The location ("thành tâm nhĩ phải gần chỗ nối với tĩnh mạch chủ trên"), the pacemaker role, spread through the atrial muscle to the AV node, autonomic and endocrine control, and the dysfunction-to-arrhythmia link all check out. It leaves out the firing rate and the blood supply. `superior_vena_cava` can be added to the connections.

### Cited Findings
**(a) Verified correct**
- summary, location: the SA node sits in the "superior and posterior walls of the right atrium in close proximity to the orifice of the superior vena cava" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity). Kenhub says "superior posterolateral wall of the right atrium", near the SVC opening and marked by the sulcus terminalis — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)
- function, and key_facts[0] "máy tạo nhịp tự nhiên": the SA node "has the highest inherent rate of depolarization and is known as the pacemaker of the heart" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
- key_facts[1], spread through the atria to the AV node: correct. The impulse takes about 50 ms to travel from the SA node to the AV node — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
- key_facts[2], autonomic control: correct. Left to itself (with no nervous or endocrine input) the SA node would fire about 80–100 times per minute, and nerves and hormones adjust that rate — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity); [Tâm Anh](https://tamanhhospital.vn/co-the-nguoi/he-dan-truyen-tim/)
- key_facts[3], dysfunction leads to arrhythmia: correct as a general statement (the sources mention SA block as an example) — [Tâm Anh](https://tamanhhospital.vn/co-the-nguoi/he-dan-truyen-tim/)

**(b) Wrong or imprecise**
- None found.

**(c) Missing facts worth adding (2)**
1. "Ở người trưởng thành lúc nghỉ, nút xoang phát khoảng 60–100 xung mỗi phút, nhanh hơn mọi phần khác của hệ dẫn truyền nên nó quyết định nhịp tim." — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart); [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
2. "Nút xoang được nuôi bởi động mạch nút xoang, nhánh này tách từ động mạch vành phải ở khoảng 60% số người, ở số còn lại tách từ động mạch vành trái." — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)

**(d) Connections**
- `right_atrium`: correct.
- Suggest adding `superior_vena_cava`. The node lies right at the SVC–right atrium junction, so the two are directly adjacent — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)

### Inferences
- `right_coronary_artery` is a reasonable connection only if the app counts blood supply as a connection. In about 40% of people the nodal artery comes from the left system instead, so I would leave it out.

### Gaps
- I could not open StatPearls (NCBI bot check), so I did not cross-check the subepicardial depth or the crista terminalis detail against it.

## Entry 2: atrioventricular_node (Nút nhĩ thất)

### Takeaway
The entry is correct. Its location (lower interatrial septum, in Koch's triangle, near the coronary sinus opening and the septal leaflet of the tricuspid valve), its delay function, the path down to the bundle of His and its backup-pacemaker role all check out. It leaves out the numbers: about 0.1 s of delay and a backup rate of 40–60 beats per minute. `coronary_sinus` and `tricuspid_valve` can be added as neighbours.

### Cited Findings
**(a) Verified correct**
- summary: the AV node lies in Koch's triangle in the "posteroinferior interatrial septum" — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)
- function, the delay that gives time for ventricular filling: "it takes the impulse approximately 100 ms to pass through the node. This pause is critical… allows the atrial cardiomyocytes to complete their contraction" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity). Kenhub says the slowing allows time for ventricular filling and comes from fewer gap junctions — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)
- key_facts[0], near the coronary sinus opening and the septal part of the tricuspid valve: consistent with Koch's triangle (whose boundaries are the coronary sinus ostium, the septal leaflet of the tricuspid valve and the tendon of Todaro) — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)
- key_facts[1], physiological delay: correct, see above.
- key_facts[2], continues into the bundle of His: "Arising from the AV node, the atrioventricular bundle, or bundle of His, proceeds through the interventricular septum" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
- key_facts[3], backup pacemaker: "Without the SA node, the AV node would generate a heart rate of 40–60 beats per minute" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity); Kenhub gives the same 40–60 — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)

**(b) Wrong or imprecise**
- None. One optional improvement: key_facts[1] "Tạo độ trễ dẫn truyền điện sinh lý giữa tâm nhĩ và tâm thất." could state the size of the delay: "Giữ xung điện lại khoảng 0,1 giây trước khi cho xuống tâm thất." — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)

**(c) Missing facts worth adding (2)**
1. "Khi làm nhịp dự phòng, nút nhĩ thất phát khoảng 40–60 nhịp/phút. Nếu cả nút này cũng bị chặn, các sợi dẫn truyền trong tâm thất chỉ tự phát được khoảng 20–40 nhịp/phút." — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity); [Merck Manual](https://www.merckmanuals.com/professional/cardiovascular-disorders/specific-cardiac-arrhythmias/atrioventricular-block?media=print) (Merck gives 20–40 bpm for escape rhythms below the His bifurcation. OpenStax gives a finer breakdown: His bundle 30–40, bundle branches 20–30, Purkinje fibres 15–20.)
2. "Từ bó His, xung điện chia vào nhánh phải và nhánh trái trong vách liên thất rồi tỏa vào mạng Purkinje, giúp hai tâm thất co gần như cùng lúc từ mỏm tim đi lên." — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity); [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart); for the Vietnamese terms: [Vinmec](https://www.vinmec.com/vie/bai-viet/he-thong-duong-dan-truyen-trong-tim-vi)
- A possible alternative fact: blood supply comes from the AV nodal artery, a branch of the right coronary artery in about 80% of people and of the circumflex artery in about 20% — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)

**(d) Connections**
- `right_atrium` and `interatrial_septum`: correct.
- Suggest adding `coronary_sinus` (its opening forms the base of Koch's triangle) and `tricuspid_valve` (its septal leaflet is the lower border of the triangle). Both are direct neighbours — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)
- Optional: `interventricular_septum`, since the His bundle continuing from the node runs into it. This one is less direct, because it is the bundle that enters the septum, not the node itself.

### Inferences
- The app has no separate entry for the His bundle or the Purkinje fibres, so the path to the ventricles can only appear as text.

### Gaps
- StatPearls could not be read. Sources give different numbers for the delay: OpenStax says about 100 ms, and a Frontiers review says the AV node holds the impulse for over 100 ms in healthy hearts ([Frontiers](https://www.frontiersin.org/articles/10.3389/fcvm.2023.1158480/full)). Guyton's figures (0.09 s in the node, about 0.16 s from SA to ventricles) could not be confirmed from a source I read.

## Entry 3: cardiac_cycle (Tim hoạt động như thế nào)

### Takeaway
Mostly correct. The heart-sound explanation, the systole/diastole definitions and the 60–100 bpm rate are right. Two sentences make atrial contraction sound like the main way the ventricles fill, when about 70–80% of filling happens passively before the atria contract. The topic also leaves out the cycle length (about 0.8 s) and the phases when all valves are closed.

### Cited Findings
**(a) Verified correct**
- function, heart sounds: "van nhĩ thất đóng khi thất bắt đầu co" matches S1, "the closing of the atrioventricular valves during ventricular contraction". "Van động mạch đóng khi thất giãn" matches S2, "the closing of the semilunar valves during ventricular diastole" — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle)
- summary, the sequence SA node, atria, delay at the AV node, ventricular systole, diastole: correct — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
- key_facts[0] (SA node is the pacemaker) and key_facts[2] (definitions of tâm thu and tâm trương): correct — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle)
- key_facts[3], adult resting rate 60–100/min: consistent with the SA node rate of 60–100 at rest — [Kenhub](https://www.kenhub.com/en/library/anatomy/conducting-system-of-the-heart)

**(b) Wrong or imprecise**
1. summary: "Mỗi nhịp tim bắt đầu từ nút xoang nhĩ phát xung điện làm hai tâm nhĩ co lại đẩy máu xuống tâm thất."
   - Problem: this reads as if atrial contraction moves the bulk of the blood. In fact about 70–80% of ventricular filling is passive, during diastole, and atrial contraction (the "atrial kick") adds only the last 20–30%.
   - Suggested text: "Mỗi nhịp tim bắt đầu từ nút xoang nhĩ phát xung điện làm hai tâm nhĩ co lại, đẩy nốt phần máu còn lại xuống tâm thất (phần lớn máu đã tự chảy xuống từ trước khi nhĩ co)."
   - Source: "Approximately 70–80 percent of ventricular filling occurs by this method… atrial kick contributes the remaining 20–30 percent" — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle) (UTMB puts the atrial share at about 10%, so sources vary: [UTMB](https://www.utmb.edu/pedi_ed/CoreV2/Cardiology/cardiologyV2/cardiologyV22.html))
2. key_facts[1]: "Nút nhĩ thất làm chậm xung điện để tâm nhĩ kịp đẩy hết máu xuống tâm thất."
   - Problem: "đẩy hết" overstates it. The pause lets the atria finish contracting, and that contraction only tops up the ventricles.
   - Suggested text: "Nút nhĩ thất giữ xung điện lại khoảng 0,1 giây để tâm nhĩ kịp co xong, đẩy nốt phần máu cuối cùng xuống tâm thất trước khi thất co."
   - Source: "approximately 100 ms… allows the atrial cardiomyocytes to complete their contraction" — [OpenStax 19.2](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-2-cardiac-muscle-and-electrical-activity)
3. Minor and optional, in function: "van động mạch đóng khi thất giãn" could say "khi thất bắt đầu giãn", because the semilunar valves close at the very start of ventricular diastole — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle)

**(c) Missing facts worth adding (2)**
1. "Với nhịp khoảng 75 lần/phút, mỗi chu kỳ tim kéo dài khoảng 0,8 giây. Tâm thất co khoảng 0,3 giây và giãn khoảng 0,5 giây, nên tim được nghỉ nhiều hơn thời gian làm việc."
   - Source: OpenStax/Lumen give atrial systole about 100 ms, ventricular systole 270 ms and ventricular diastole about 430 ms, and describe a cycle of about 0.8 s at 70–75 bpm — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle); [Lumen Learning](https://courses.lumenlearning.com/odessa-ap2/chapter/cardiac-cycle/)
   - Caveat: 0.3/0.5 s is the rounded textbook split. OpenStax's own figures are 0.27/0.43 s. No source I read states exactly 0.3/0.5.
2. "Có hai khoảng ngắn cả bốn van đều đóng: đầu tâm thu, thất co làm áp suất tăng nhưng chưa tống máu (co đẳng tích); đầu tâm trương, thất giãn làm áp suất giảm nhưng chưa nhận máu (giãn đẳng tích)." — [OpenStax 19.3](https://openstax.org/books/anatomy-and-physiology-2e/pages/19-3-cardiac-cycle)

**(d) Connections**
- This is a topic, not a single structure, so physical adjacency does not apply strictly. The current list (SA node, AV node, the four chambers) matches the content.
- Since `function` explains the heart sounds by the valves closing, consider adding `tricuspid_valve`, `mitral_valve`, `aortic_valve` and `pulmonary_valve`. All four are valid ids.

### Inferences
- The phrase "tâm thu" in the topic means ventricular systole. That is acceptable for a general audience.

### Gaps
- The adult resting rate of 60–100/min is confirmed here only through the SA node rate (Kenhub). I did not fetch a separate source such as the AHA for the resting-rate norm.
