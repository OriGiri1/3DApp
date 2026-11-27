// Self-check for deterministic logic + asset/knowledge sync. Run: node scripts/selfcheck.mjs (Node >= 23 strips TS types).
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Vector3 } from "three";
import { EXPLODE_DISTANCE, explodeDirection, explodedPosition, partExplodedPosition } from "../src/lib/explodeMath.ts";
import { detectAnswerLang, detectLang, langFromWhisper, pickVoice } from "../src/lib/lang.ts";
import { codeSwitch, xmlEscape } from "../src/lib/ssml.ts";
import { retrieve } from "../src/lib/rag.ts";
import { isResetRequest, knowledgeFallback } from "../src/lib/llmJson.ts";

const C = new Vector3(0, 0, 0);
assert.ok(explodeDirection(new Vector3(3, 4, 0), C).distanceTo(new Vector3(0.6, 0.8, 0)) < 1e-9);
assert.deepEqual(explodeDirection(new Vector3(0, 0, 1e-7), C).toArray(), [0, 1, 0], "zero-length fallback");
assert.ok(explodedPosition(new Vector3(1, 0, 0), C, 1).distanceTo(new Vector3(1 + EXPLODE_DISTANCE, 0, 0)) < 1e-9);
assert.ok(explodedPosition(new Vector3(1, 0, 0), C, 0).equals(new Vector3(1, 0, 0)));
assert.ok(explodedPosition(new Vector3(1, 0, 0), C, 5).x === 1 + EXPLODE_DISTANCE, "factor clamped to 1");
// Layered explode: outer shells travel further than chambers, which travel further than inner apparatus.
const travel = (id, p) => partExplodedPosition(id, p, C, 1).distanceTo(p);
const P = new Vector3(0.3, 0.2, 0.1);
assert.ok(travel("pericardium", P) > travel("heart_wall", P), "pericardium > heart_wall");
assert.ok(travel("heart_wall", P) > travel("left_ventricle", P), "heart_wall > chamber");
assert.ok(travel("left_ventricle", P) > travel("mitral_valve", P), "chamber > valve");
assert.ok(partExplodedPosition("heart_wall", P, C, 1).z < P.z, "shell slides away from the viewer (−Z)");
assert.ok(partExplodedPosition("inferior_vena_cava", new Vector3(0, -1, 0), C, 1).y > -1.4, "downward travel damped");

const kb = JSON.parse(readFileSync("data/knowledge.json", "utf8"));
assert.equal(kb.length, 34);
assert.equal(retrieve(kb, "Bộ phận này có chức năng gì?", "aorta")[0].id, "aorta");
assert.equal(retrieve(kb, "Van hai lá hoạt động thế nào?", null)[0].id, "mitral_valve");
assert.equal(retrieve(kb, "van hai la hoat dong the nao", null)[0].id, "mitral_valve", "diacritic-free query");
assert.equal(retrieve(kb, "tâm thất phải bơm máu đi đâu", "aorta")[0].id, "right_ventricle");
assert.equal(retrieve(kb, "Thân động mạch phổi dẫn máu gì?", null)[0].id, "pulmonary_trunk");
assert.equal(retrieve(kb, "nút nhĩ thất nằm ở đâu", null)[0].id, "atrioventricular_node");
const lv = retrieve(kb, "Bộ phận này có chức năng gì?", "left_ventricle").map((e) => e.id);
assert.ok(lv[0] === "left_ventricle" && lv.includes("left_atrium"), "connected-part expansion");

assert.equal(detectLang("Van hai lá hoạt động thế nào?"), "vi");
assert.equal(detectLang("van hai la hoat dong the nao"), "vi", "unaccented Vietnamese stays vi");
assert.equal(detectLang("How many chambers does the heart have?"), "en");
assert.equal(detectLang("xray 50%"), "vi", "no signal defaults to vi");
assert.equal(detectLang("xray the aorta to 50%"), "en");
assert.equal(detectLang("mau chay the nao"), "vi");
assert.equal(detectAnswerLang("The mitral valve (van hai lá) separates the left atrium and ventricle."), "en", "quoted Vietnamese term keeps en");
assert.equal(detectAnswerLang("Van hai lá (mitral valve) ngăn tâm nhĩ trái."), "vi");
const V = [{ lang: "en-GB" }, { lang: "en-US" }, { lang: "vi_VN" }];
assert.equal(pickVoice(V, "en").lang, "en-US", "exact locale beats same language");
assert.equal(pickVoice(V, "vi").lang, "vi_VN", "underscore locales normalised");
assert.equal(pickVoice([{ lang: "en-US" }], "vi"), undefined, "never read Vietnamese with an English voice");
assert.equal(pickVoice([{ lang: "en-GB" }], "en").lang, "en-GB", "same language fallback");
// AI-failure fallback: circulation animates, a part explodes + focuses, a general topic keeps the current explode.
const entry = (id) => ({ id, name_vi: "X", summary: "Y.", function: "", connections: [], key_facts: [] });
assert.deepEqual(
  [knowledgeFallback(entry("blood_circulation"), false, 0.3, "vi")].map((c) => [c.action, c.target_id, c.explode_factor, c.xray_level])[0],
  ["SHOW_BLOOD_FLOW", null, 0.3, 0.7],
);
assert.deepEqual(
  [knowledgeFallback(entry("aorta"), true, 0, "vi")].map((c) => [c.action, c.target_id, c.explode_factor, c.matched_source_id, c.speech_text])[0],
  ["EXPLODE_AND_FOCUS", "aorta", 0.6, "aorta", "X. Y."],
);
assert.equal(knowledgeFallback(entry("heart_size"), false, 0.4, "vi").action, "EXPLAIN_ONLY");
assert.equal(knowledgeFallback(entry("heart_size"), false, 0.4, "vi").explode_factor, 0.4, "topic keeps current explode");
// An English question gets the English text; an entry with no English text still answers in Vietnamese.
const withEn = { ...entry("aorta"), en: { name: "Aorta", summary: "The largest artery.", function: "", key_facts: [] } };
assert.equal(knowledgeFallback(withEn, true, 0, "en").speech_text, "Aorta. The largest artery.", "fallback follows the question language");
assert.equal(knowledgeFallback(entry("aorta"), true, 0, "en").speech_text, "X. Y.", "no en text → Vietnamese");
assert.ok(isResetRequest("Ghép lại mô hình") && isResetRequest("please reassemble it") && isResetRequest("trở về ban đầu"));
assert.ok(!isResetRequest("Van hai lá nằm ở đâu?") && !isResetRequest("What does the left ventricle do?"));
// Speech helpers: Whisper language names, English code-switching inside Vietnamese SSML.
assert.equal(langFromWhisper("vietnamese"), "vi");
assert.equal(langFromWhisper("English"), "en");
assert.equal(langFromWhisper("french"), null);
const LANG = (t) => `<lang xml:lang="en-US">${t}</lang>`;
assert.equal(codeSwitch("Màng ngoài tim (pericardium) bao quanh tim.", []), `Màng ngoài tim (${LANG("pericardium")}) bao quanh tim.`);
assert.equal(codeSwitch("Xung đi qua bundle of His rồi xuống thất.", ["Bundle of His", "His"]), `Xung đi qua ${LANG("bundle of His")} rồi xuống thất.`, "longest term, case-insensitive");
assert.equal(codeSwitch("Van hai lá", ["Aorta"]), "Van hai lá", "plain Vietnamese untouched");
assert.equal(codeSwitch(xmlEscape("a < b & (aorta)"), []), `a &lt; b &amp; (${LANG("aorta")})`, "escaping survives");
const topics = JSON.parse(readFileSync("data/topics.json", "utf8"));
const all = [...kb, ...topics];
const top = (q) => retrieve(all, q, null)[0]?.id;
assert.equal(top("How many chambers does the heart have?"), "heart_chambers");
assert.equal(top("What are the wall layers of the heart?"), "heart_wall_layers");
assert.equal(top("How big and heavy is a typical heart?"), "heart_size");
assert.equal(top("How does blood move through the heart?"), "blood_circulation");
assert.equal(top("Máu chảy qua tim theo đường nào, tuần hoàn ra sao?"), "blood_circulation");
assert.equal(top("how does the heart beat"), "cardiac_cycle");
assert.equal(top("What does the mitral valve do?"), "mitral_valve", "English part names hit via ids");
assert.ok(retrieve(all, "Why is the left ventricle thicker than the right?", null).some((e) => e.id === "ventricle_wall_thickness"));
for (const t of topics) for (const c of t.connections) assert.ok(kb.some((e) => e.id === c), `${t.id} → ${c}`);

const glb = readFileSync("public/models/model.glb");
const gltf = JSON.parse(glb.subarray(20, 20 + glb.readUInt32LE(12)).toString());
const meshIds = gltf.meshes.map((m) => m.name).sort();
const nodeIds = gltf.nodes.filter((n) => "mesh" in n).map((n) => n.name).sort();
const tris = gltf.meshes.flatMap((m) => m.primitives).reduce((t, p) => t + gltf.accessors[p.indices].count / 3, 0);
assert.ok(glb.length < 10 * 1024 * 1024, "glb < 10MB");
assert.ok(tris < 60000, "tris < 60k");
assert.deepEqual(meshIds, kb.map((e) => e.id).sort(), "glb meshes == knowledge ids");
assert.deepEqual(nodeIds, meshIds, "glb node names == mesh names");
console.log(`selfcheck ok: ${meshIds.length} meshes, ${tris} tris, ${glb.length} bytes`);
