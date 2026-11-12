import { band, choice } from "./util.js";

export function row(p, c, w, e, extra) {
  return { p, c, w, e, ...(extra || {}) };
}

export function lesson(meta, rows) {
  if (rows.length !== 20) {
    throw new Error(`${meta.id}: ${rows.length} soru (20 olmalı)`);
  }
  const questions = rows.map((item, i) => {
    const q = choice(item.p, item.c, item.w, item.e);
    return {
      ...q,
      hint: item.h ?? null,
      tag: item.tag ?? null,
      qid: item.qid ?? null,
      band: band(i),
    };
  });
  return { ...meta, questions };
}
