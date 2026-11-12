import { week1 } from "./lessons/w1.js";
import { week2 } from "./lessons/w2.js";
import { week3 } from "./lessons/w3.js";
import { week4 } from "./lessons/w4.js";
import { week5 } from "./lessons/w5.js";
import { week6 } from "./lessons/w6.js";

export const weeks = [
  { id: 1, title: "Hafta 1", subtitle: "Diziler", note: "Limit, sıkıştırma, e, faktöriyel, yineleme" },
  { id: 2, title: "Hafta 2", subtitle: "Seriler", note: "Toplam, geometri, teleskop, testler" },
  { id: 3, title: "Hafta 3", subtitle: "Karar", note: "Aynı testler, daha sert terimler" },
  { id: 4, title: "Hafta 4", subtitle: "Mutlak ve kuvvet", note: "Koşullu yakınsama, hata, yarıçap" },
  { id: 5, title: "Hafta 5", subtitle: "Taylor", note: "Hazır seriler, toplam, türev, limit" },
  { id: 6, title: "Hafta 6", subtitle: "Vektörler", note: "Açı, izdüşüm, alan, düzlem" },
];

export const lessons = [...week1, ...week2, ...week3, ...week4, ...week5, ...week6];

export function lessonById(id) {
  return lessons.find((item) => item.id === id);
}
