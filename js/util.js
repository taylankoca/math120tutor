export const r = String.raw;

export function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[ch]));
}

export function choice(prompt, correct, wrongs, explain) {
  if (!prompt || !explain) throw new Error("boş soru veya açıklama");
  if (!Array.isArray(wrongs) || wrongs.length < 1 || wrongs.length > 3) {
    throw new Error("şık sayısı: " + prompt.slice(0, 80));
  }
  const seen = new Set();
  const choices = [];
  const push = (text, ok) => {
    const t = String(text).trim();
    if (!t) throw new Error("boş şık: " + prompt.slice(0, 80));
    if (seen.has(t)) throw new Error("aynı şık: " + t + " :: " + prompt.slice(0, 100));
    seen.add(t);
    choices.push({ text: t, correct: ok });
  };
  push(correct, true);
  for (const w of wrongs) push(w, false);
  return { type: "choice", prompt, choices, explain };
}

export function band(i) {
  if (i < 7) return "ısınma";
  if (i < 14) return "tempo";
  return "yokuş";
}

export function mulberry32(a) {
  let t = a >>> 0;
  return function () {
    t = (t + 0x6d2b79f5) | 0;
    let x = Math.imul(t ^ (t >>> 15), 1 | t);
    x = (x + Math.imul(x ^ (x >>> 7), 61 | x)) ^ x;
    return ((x ^ (x >>> 14)) >>> 0) / 4294967296;
  };
}

export function shuffle(arr, rng) {
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function seedFrom(s) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

export function present(lesson) {
  return lesson.questions.map((q, i) => {
    const rng = mulberry32((seedFrom(lesson.id) + i * 9973) >>> 0);
    return { ...q, choices: shuffle(q.choices, rng) };
  });
}

export function renderRich(s) {
  const str = String(s);
  const katex = globalThis.katex;
  if (!katex) return escapeHtml(str);
  const re = /\\\((.+?)\\\)|\\\[(.+?)\\\]/gs;
  if (!str.includes("\\")) return escapeHtml(str);
  if (!/\\\(|\\\[/.test(str)) {
    return katex.renderToString(str, { throwOnError: false });
  }
  let out = "";
  let last = 0;
  for (const m of str.matchAll(re)) {
    out += escapeHtml(str.slice(last, m.index));
    const latex = m[1] ?? m[2];
    out += katex.renderToString(latex, { throwOnError: false, displayMode: m[2] != null });
    last = m.index + m[0].length;
  }
  out += escapeHtml(str.slice(last));
  return out;
}
