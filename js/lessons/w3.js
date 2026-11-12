import { lesson, row } from "../lesson.js";
import { r } from "../util.js";

const o = row;
const Y = "yakınsar";
const I = "ıraksar";

const bakis = lesson({
  id: "w3-bakis",
  week: 3,
  kind: "antrenman",
  title: "İlk bakış",
  blurb: "Seriye dokununca hangi aleti çekeceğini seç.",
  sheet: "series",
}, [
  o(r`\(a_n=4\). İlk alet?`, "terim testi, ıraksar", [Y, "integral", "kök testi yakınsar"], r`Terim 0 değil. Bitti.`),
  o(r`\(\sum 1/n^3\). İlk alet?`, "p-seri, yakınsar", [I, "teleskop şart", "oran L=1 diye ıraksar"], r`p=3>1. Oran testi burada susar, p-seri konuşur.`),
  o(r`\(\sum (1/3)^n\). İlk alet?`, "geometrik, yakınsar", [I, "p-seri", "integral şart"], r`Oran 1/3.`),
  o(r`\(\sum 1/(n\ln n)\). İlk alet?`, "integral, ıraksar", [Y, "p=1 yakınsar", "teleskop"], r`Ln'li harmonik.`),
  o(r`Terimler \(\dfrac13\)'e gidiyor. Karar?`, I, [Y, "integral gerekir", "kök L=1/3"], r`Hafta 2, 4(c) refleksi.`),
  o(r`\(\sin(1/n^2)\) gördün. İlk düşünce?`, r`\sim 1/n^2, yakınsar`, [r`\sim 1/n, ıraksar`, "salınır", "terim testi ıraksatır"], r`Küçük açı.`),
  o(r`\(n!\) paydada, üstte sabit taban. Beklenti?`, Y, [I, "her zaman L=1", "faktöriyel ıraksatır"], r`Faktöriyel üsseli yener.`),
  o(r`\(n^n\) payda, \(3^{3n}\) üstte değil üstte n^n. Beklenti?`, I, [Y, "27 yener", "L=0"], r`Kökte n kalır.`),
  o(r`Payda \(2^{n^2}\), pay \(120^n\). Beklenti?`, Y, [I, "120>2", "L=120"], r`Kare üs, her sabiti yener.`),
  o(r`Pay \(2^{n^2}\), payda \((n!)^3\). Beklenti?`, I, [Y, "faktöriyel her zaman yener", "L=0"], r`2^{2n}, (n)^3'ü yener. Bu sefer üs kazanır.`),
  o(r`\(\arcsin(2^{-n})\). Alet?`, "küçük açı, geometrik", ["p-seri p=2", "terim testi ıraksar", "integral ln"], r`~ 1/2^n.`),
  o(r`\(e^{\arctan(n^2)}/(n^2+3)\). Alet?`, "sabit çarpı p-seri", ["üstel ıraksar", "arctan sonsuz", "terim 0 değil"], r`Pay → e^{π/2}.`),
  o(r`\(1/\sqrt n-1/n\). Alet?`, "baskın terim p=1/2", ["teleskop yakınsar", "fark olduğu için yakınsar", "p=2"], r`Küçük parça kaderi değiştirmez.`),
  o(r`\(1/n^{\ln n}\). Alet?`, "üstelden hızlı, karşılaştır", ["p=ln n<1 diye ıraksar", "harmonik", "terim testi"], r`Ln'yi üs sanmak tuzağı. E^{(ln n)^2} devdir.`),
  o(r`\(1/2^{\ln n}\). Alet?`, r`p-seri, p=\ln 2`, ["geometrik oran 1/2", "her zaman yakınsar", "teleskop"], r`İpucu: 2^{ln n}=n^{ln 2}.`),
  o(r`\(e^n(\sin 2^{-n})^2\). Alet?`, "küçük açı, sonra geometrik", ["e^n diye ıraksar", "sin salınır", "integral"], r`(e/4)^n.`),
  o(r`İçinde sadece x ve n var, x>1. Alet?`, "x'i sabitle, oran yaz", ["x=n koy", "her zaman ıraksar", "türev al"], r`Parametreli seri.`),
  o(r`Kök testi L=1 verdi. Ne yaparsın?`, "başka alet", [Y, I, "seriyi alterne say"], r`Sınırda susar.`),
  o(r`Hafta 3, 1(c) için ilk alet?`, "kuvvet say, p=5/6", ["faktöriyel", "teleskop", "mutlak/koşullu"], r`Polinom ve kök. Alterne değil.`),
  o(r`Hafta 3, 1(i) için ilk alet?`, "oran testi", ["p-seri", "integral ln", "küçük açı"], r`2^{n^2} ve faktöriyel aynı karede durmaz. Oran konuşur.`),
]);

const kule = lesson({
  id: "w3-kule",
  week: 3,
  kind: "antrenman",
  title: "Üst üste üsler",
  blurb: "2^{n^2}, n! ve 120^n. Kim kimi yer.",
  sheet: "series",
}, [
  o(r`\(\sum (1/2)^n\) ?`, Y, [I, "L=2", "L=1"], r`Isınma.`),
  o(r`\(\sum 2^n/n!\) ?`, Y, [I, "2^n büyür", "L=2"], r`Oran → 0.`),
  o(r`\(\sum n!/2^n\) ?`, I, [Y, "L=0", "L=1/2"], r`Oran → ∞.`),
  o(r`\(\sum 120^n/n!\) ?`, Y, [I, "120 büyük", "L=120"], r`Sabit taban, faktöriyele yenilir.`),
  o(r`\(\sum n^n/n!\) ?`, I, [Y, "L=1/e", "L=0"], r`n^n faktöriyeli yener.`),
  o(r`\(\sum n!/n^n\) ?`, Y, [I, "L=e", "L=1"], r`Oran 1/e.`),
  o(r`\((n+1)^2-n^2\) ?`, r`2n+1`, [r`2n`, r`n^2`, "1"], r`Kare farkı. 2^{n^2} oranında lazım.`),
  o(r`\(\dfrac{2^{(n+1)^2}}{2^{n^2}}\) ?`, r`2^{2n+1}`, [r`2^{n}`, r`4`, r`2^{n^2}`], r`Üs farkı 2n+1.`),
  o(r`\(\dfrac{(n!)^3}{((n+1)!)^3}\) tersinden, paydaki büyüme?`, r`(n+1)^3`, [r`3(n+1)!`, r`n^3`, r`(n+1)^6`], r`Üç faktöriyel, üç tane (n+1).`),
  o(r`\(\dfrac{2^{n^2}}{(n!)^3}\) ardışık oran büyük n'de?`, r`\infty`, ["0", "1", "2"], r`2^{2n}/(n+1)^3 → ∞.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{2^{n^2}}{(n!)^3}\]`, I, [Y, "faktöriyel yener", "L=0"], r`2^{2n}/(n+1)^3 sonsuza gider. Seri ıraksar.`),
  o(r`\(\dfrac{120^{n+1}/2^{(n+1)^2}}{120^n/2^{n^2}}\) ?`, r`120\cdot 2^{-2n-1}`, [r`120/2`, r`(120/2)^n`, r`2^{2n}`], r`120 kalır, kare üs erir.`),
  o(r`Bu oran → ?`, "0", ["120", "1", r`\infty`], r`2^{-2n} her sabiti yer.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{120^n}{2^{n^2}}\]`, Y, [I, "120>1", "L=120"], r`Oran 0'a iner. Seri yakınsar.`),
  o(r`\(\sum\dfrac{3^{n^2}}{(n!)^2}\) ?`, I, [Y, "L=0", "3 küçük"], r`Aynı aile, 3^{2n} / (n)^2 → ∞.`),
  o(r`\(\sum\dfrac{5^n}{2^{n^2}}\) ?`, Y, [I, "L=5/2", "L=1"], r`Kare üs yine kazanır.`),
  o(r`\(\sum\dfrac{n^n}{3^{1+3n}}\) kökü → ?`, r`\infty`, ["0", "1/27", "1"], r`n/27.`),
  o(r`Hafta 3, 1(f)?`, I, [Y, "27^n yener", "L=1"], r`Kök sonsuza gider. Seri ıraksar.`),
  o(r`\(\sum\dfrac{(n!)^3}{2^{n^2}}\) ?`, Y, [I, "faktöriyel büyür diye ıraksar", "L=∞"], r`Bu, 1(i)'nin tersi. Oran 0.`),
  o(`2^{n^2} ile (n!)^3 yan yana gelince refleks?`, "oran yaz, 2^{2n} mi n^3 mü", ["her zaman faktöriyel", "her zaman p-seri", "küçük açı"], r`Bu haftanın yeni kası bu.`),
]);

const sinav = lesson({
  id: "w3-sinav",
  week: 3,
  kind: "sinav",
  title: "Hafta 3 sınavı",
  blurb: "Kâğıttaki on seri ve x'li soru.",
  sheet: "series",
}, [
  o(r`\(\sum (1/2)^n\) ?`, Y, [I, "L=1", "p=1"], r`Isınma.`),
  o(r`\(\sum 1/\sqrt n\) ?`, I, [Y, "p=2", "limiti 0"], r`p=1/2.`),
  o(r`\(\sum 1/n^2\) ?`, Y, [I, "harmonik", "L=1 diye ıraksar"], r`p=2.`),
  o(r`a_n→4 ise seri?`, I, [Y, "susar", "koşullu"], r`Terim testi.`),
  o(r`\(\sum\arcsin(1/2^n)\) kuzeni ısınma. ~ ?`, r`geometrik, yakınsar`, ["harmonik", "ıraksar", "π/2"], r`Küçük açı.`),
  o(r`\[\sum_{n=0}^{\infty}\arcsin(2^{-n})\]`, Y, [I, "π/2'ye gider", "p=1"], r`1(g).`, { qid: "w3-1g", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^{\arctan(n^2)}}{n^2+3}\]`, Y, [I, "~e^{n^2}", "terim → e^{π/2}"], r`1(a).`, { qid: "w3-1a", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{1}{\sqrt n}-\frac{1}{n}\right)\]`, I, [Y, "fark yakınsar", "~1/n^2"], r`1(b).`, { qid: "w3-1b", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\frac{1}{2^{\ln n}}\]`, I, [Y, "oran 1/2", "p=2"], r`1(e). p=ln 2.`, { qid: "w3-1e", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\frac{1}{n^{\ln n}}\]`, Y, [I, "p=ln n", "harmonik"], r`1(d).`, { qid: "w3-1d", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{n(n^2+1)\sqrt{n+3}}{\sqrt[3]{n^{13}+8}}\]`, I, [Y, "p=13/3", "~1/n^2"], r`1(c). ~ n^{-5/6}.`, { qid: "w3-1c", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{n^n}{3^{1+3n}}\]`, I, [Y, "L=1/27", "3^{3n} yener"], r`1(f).`, { qid: "w3-1f", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty} e^n(\sin 2^{-n})^2\]`, Y, [I, "e^n ıraksatır", "sin salınır"], r`1(h). (e/4)^n.`, { qid: "w3-1h", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{2^{n^2}}{(n!)^3}\]`, I, [Y, "faktöriyel yener", "L=0"], r`1(i).`, { qid: "w3-1i", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{120^n}{2^{n^2}}\]`, Y, [I, "120>2", "L=120"], r`1(j).`, { qid: "w3-1j", tag: "recitation" }),
  o(r`x>1 için \(\sum\dfrac{(\ln x)^n}{120+3^n}\) ?`, r`1<x<e^3`, [r`x>1`, r`1\le x\le e^3`, r`|x|<3`], r`Soru 2.`, { qid: "w3-2", tag: "recitation" }),
  o(r`x=e^3 bu seride?`, I, [Y, "uç dahil", "120 kurtarır"], r`Terim 1'e gider.`),
  o(r`1(c)'de kuvvet neden -5/6?`, r`7/2 - 13/3`, [r`3-13`, r`1/2-13`, r`13/3-1`], r`Pay n·n^2·n^{1/2}.`),
  o(r`1(e) ile 1(d) aynı kaderi mi paylaşır?`, "hayır", ["evet, ikisi de ıraksar", "evet, ikisi de yakınsar", "ikisi de geometrik"], r`Biri p-seri ıraksar, öteki üstel hızlı yakınsar.`),
  o(r`1(i) ile 1(j) aynı kare üssü taşır. Kader?`, "biri ıraksar, biri yakınsar", ["ikisi de yakınsar", "ikisi de ıraksar", "ikisi de L=1"], r`2^{n^2} payda olunca yakınsar, payda olunca faktöriyeli yer.`),
]);

export const week3 = [bakis, kule, sinav];
