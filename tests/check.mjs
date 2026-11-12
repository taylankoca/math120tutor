import assert from "node:assert/strict";
import { lessons } from "../js/catalog.js";

const expected = {
  "w1-1a": "0",
  "w1-1b": "2",
  "w1-1c": "0",
  "w1-1e": "e",
  "w1-1f": "1",
  "w1-1g": "0",
  "w1-3": "0",
  "w1-2": "0",
  "w1-4c": "5",
  "w1-5c": "2",
  "w4-2a": "3",
  "w4-2b": "4",
  "w4-3a-c": "1",
  "w4-3b-c": "120",
  "w4-3b-R": "0",
  "w5-12": "675840",
  "w5-99": "0",
  "w5-3c": "3",
  "w6-aci": "90^\\circ",
  "w6-k": "0 veya -1",
};

const seen = new Map();
let questions = 0;
for (const lesson of lessons) {
  assert.equal(lesson.questions.length, 20, lesson.id);
  questions += 20;
  for (const q of lesson.questions) {
    const blob = [q.prompt, q.explain, ...q.choices.map((c) => c.text)].join("\n");
    assert.equal(blob.includes("\f"), false, "form feed " + lesson.id);
    assert.equal(blob.includes("\t"), false, "tab " + lesson.id);
    assert.equal(q.choices.filter((c) => c.correct).length, 1, lesson.id);
    if (!q.qid) continue;
    assert.equal(seen.has(q.qid), false, "duplicate " + q.qid);
    seen.set(q.qid, q.choices.find((c) => c.correct).text);
  }
}

for (const [qid, text] of Object.entries(expected)) {
  assert.equal(seen.get(qid), text, qid + " got " + seen.get(qid));
}

const plane = (k) => 4 * (k - 1) + 12 * k * k + 4 * (1 - 2 * k * k);
assert.equal(plane(0), 0);
assert.equal(plane(-1), 0);
assert.notEqual(plane(1), 0);

const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
assert.equal(fact(4) > 1000, false);
assert.equal(fact(6) > 1000, false);
assert.equal(fact(8) > 1000, true);
assert.ok(5 ** 4 >= 500);
assert.ok(4 ** 4 < 500);

console.log(`ok ${lessons.length} düğüm, ${questions} soru, ${seen.size} recitation cevapı`);
