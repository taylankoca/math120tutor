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
  o(r`\(a_n=4\) sabit terimli \(\sum a_n\) serisi için ilk araç ve sonuç nedir?`, "terim testi, ıraksar", [Y, "integral", "kök testi yakınsar"], r`Terim 0'a gitmiyor, terim testi ıraksamayı verir.`),
  o(r`\(\sum 1/n^3\) serisi için ilk araç ve sonuç nedir?`, "p-seri, yakınsar", [I, "teleskop şart", "oran L=1 diye ıraksar"], r`p=3>1. Oran testi burada L=1 verip karar vermez, p-seri karar verir.`),
  o(r`\(\sum (1/3)^n\) serisi için ilk araç ve sonuç nedir?`, "geometrik, yakınsar", [I, "p-seri", "integral şart"], r`Geometrik seri, oran 1/3<1.`),
  o(r`\(\sum 1/(n\ln n)\) serisi için uygun araç ve sonuç nedir?`, "integral, ıraksar", [Y, "p=1 yakınsar", "teleskop"], r`\int dx/(x ln x)=ln(ln x) sonsuza gider. Ln'li harmonik seri ıraksar.`),
  o(r`\(a_n\to \dfrac13\) ise \(\sum a_n\) serisi hakkında ne denir?`, I, [Y, "integral gerekir", "kök L=1/3"], r`Terim 0'a gitmiyor, terim testi ıraksamayı verir.`),
  o(r`\(\sum \sin(1/n^2)\) serisinde küçük açı yaklaşımıyla ilk düşünce nedir?`, r`\sim 1/n^2, yakınsar`, [r`\sim 1/n, ıraksar`, "salınır", "terim testi ıraksatır"], r`Küçük açıda sin(x)~x, terim ~1/n^2 ve p=2>1.`),
  o(r`\(\sum c^n/n!\) (c sabit) türü bir seri için beklenti nedir?`, Y, [I, "her zaman L=1", "faktöriyel ıraksatır"], r`Faktöriyel her sabit tabanlı üsteli yener, oran → 0.`),
  o(r`\(\sum n^n/3^{3n}\) serisi için beklenti nedir?`, I, [Y, "27 yener", "L=0"], r`Kök testi: n-inci kök ≈ n/27 → ∞, seri ıraksar.`),
  o(r`\(\sum 120^n/2^{n^2}\) serisi için beklenti nedir?`, Y, [I, "120>2", "L=120"], r`Kare üs her sabit tabanlı üsteli yener, oran → 0.`),
  o(r`\(\sum 2^{n^2}/(n!)^3\) serisi için beklenti nedir?`, I, [Y, "faktöriyel her zaman yener", "L=0"], r`Ardışık oran 2^{2n+1}/(n+1)^3 → ∞. Bu sefer kare üs kazanır.`),
  o(r`\(\sum \arcsin(2^{-n})\) serisi için uygun araç nedir?`, "küçük açı, geometrik", ["p-seri p=2", "terim testi ıraksar", "integral ln"], r`arcsin(x)~x, terim ~ 1/2^n geometrik.`),
  o(r`\(\sum e^{\arctan(n^2)}/(n^2+3)\) serisi için uygun araç nedir?`, "sabit çarpı p-seri", ["üstel ıraksar", "arctan sonsuz", "terim 0 değil"], r`Pay → e^{π/2} sınırlı, terim ~ sabit/n^2.`),
  o(r`\(\sum (1/\sqrt n-1/n)\) serisi için uygun araç nedir?`, "baskın terim p=1/2", ["teleskop yakınsar", "fark olduğu için yakınsar", "p=2"], r`Büyük terim 1/√n baskın, p=1/2≤1 olduğundan seri ıraksar.`),
  o(r`\(\sum 1/n^{\ln n}\) serisi için uygun araç nedir?`, "üstelden hızlı, karşılaştır", ["p=ln n<1 diye ıraksar", "harmonik", "terim testi"], r`n^{ln n}=e^{(ln n)^2} her kuvveti geçer, terim çok hızlı küçülür. Karşılaştırma ile yakınsar.`),
  o(r`\(\sum 1/2^{\ln n}\) serisi için uygun araç nedir?`, r`p-seri, p=\ln 2`, ["geometrik oran 1/2", "her zaman yakınsar", "teleskop"], r`2^{ln n}=n^{ln 2} olduğundan terim 1/n^{ln 2}, p=ln 2<1.`),
  o(r`\(\sum e^n(\sin 2^{-n})^2\) serisi için uygun araç nedir?`, "küçük açı, sonra geometrik", ["e^n diye ıraksar", "sin salınır", "integral"], r`sin 2^{-n} ~ 2^{-n}, terim ~ (e/4)^n geometrik.`),
  o(r`\(\sum (\ln x)^n/(120+3^n)\) gibi yalnız x ve n içeren bir seride, x>1 için hangi yaklaşım uygundur?`, "x'i sabitle, oran yaz", ["x=n koy", "her zaman ıraksar", "türev al"], r`x'i sabit bir sayı gibi al, ardışık oranı yaz ve L<1 koşulunu çöz.`),
  o(r`Kök testi L=1 verdi. Ne yaparsın?`, "başka alet", [Y, I, "seriyi alterne say"], r`L=1 testin kararsız olduğu durumdur, başka test gerekir.`),
  o(r`\(\sum \dfrac{n(n^2+1)\sqrt{n+3}}{\sqrt[3]{n^{13}+8}}\) serisi için ilk araç nedir?`, "kuvvet say, p=5/6", ["faktöriyel", "teleskop", "mutlak/koşullu"], r`Pay ve payda kuvvetlerden oluşur, baskın kuvvet n^{-5/6}. Alterne değil.`),
  o(r`\(\sum \dfrac{2^{n^2}}{(n!)^3}\) serisi için ilk araç nedir?`, "oran testi", ["p-seri", "integral ln", "küçük açı"], r`Terimde üstel kare ve faktöriyel var, ardışık oran bunları sadeleştirir.`),
]);

const kule = lesson({
  id: "w3-kule",
  week: 3,
  kind: "antrenman",
  title: "Üst üste üsler",
  blurb: "2^{n^2}, n! ve 120^n. Kim kimi yer.",
  sheet: "series",
}, [
  o(r`\(\sum (1/2)^n\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "L=2", "L=1"], r`Geometrik, oran 1/2<1.`),
  o(r`\(\sum 2^n/n!\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "2^n büyür", "L=2"], r`Oran 2/(n+1) → 0.`),
  o(r`\(\sum n!/2^n\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "L=0", "L=1/2"], r`Oran (n+1)/2 → ∞.`),
  o(r`\(\sum 120^n/n!\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "120 büyük", "L=120"], r`Sabit taban, faktöriyele yenilir. Oran 120/(n+1) → 0.`),
  o(r`\(\sum n^n/n!\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "L=1/e", "L=0"], r`n^n faktöriyeli yener. Oran (1+1/n)^n → e>1.`),
  o(r`\(\sum n!/n^n\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "L=e", "L=1"], r`Oran (n/(n+1))^n → 1/e<1.`),
  o(r`\((n+1)^2-n^2\) ifadesi neye eşittir?`, r`2n+1`, [r`2n`, r`n^2`, "1"], r`n^2+2n+1-n^2=2n+1.`),
  o(r`\(\dfrac{2^{(n+1)^2}}{2^{n^2}}\) oranı neye eşittir?`, r`2^{2n+1}`, [r`2^{n}`, r`4`, r`2^{n^2}`], r`Üs farkı (n+1)^2-n^2=2n+1.`),
  o(r`\(\dfrac{((n+1)!)^3}{(n!)^3}\) ifadesi sadeleşince neye eşittir?`, r`(n+1)^3`, [r`3(n+1)!`, r`n^3`, r`(n+1)^6`], r`(n+1)!/n!=n+1, üçüncü kuvveti (n+1)^3.`),
  o(r`\(a_n=\dfrac{2^{n^2}}{(n!)^3}\) için \(a_{n+1}/a_n\) oranı n→∞ iken neye gider?`, r`\infty`, ["0", "1", "2"], r`Oran 2^{2n+1}/(n+1)^3 → ∞, üstel kare kuvveti yener.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{2^{n^2}}{(n!)^3}\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "faktöriyel yener", "L=0"], r`Oran 2^{2n+1}/(n+1)^3 sonsuza gider. Seri ıraksar.`),
  o(r`\(\dfrac{120^{n+1}/2^{(n+1)^2}}{120^n/2^{n^2}}\) ifadesi sadeleşince neye eşittir?`, r`120\cdot 2^{-2n-1}`, [r`120/2`, r`(120/2)^n`, r`2^{2n}`], r`120^{n+1}/120^n=120 kalır, kare üsler 2^{-(2n+1)} verir.`),
  o(r`\(120\cdot 2^{-2n-1}\) ifadesi n→∞ iken neye gider?`, "0", ["120", "1", r`\infty`], r`2^{-2n} her sabiti sıfıra çeker.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{120^n}{2^{n^2}}\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "120>1", "L=120"], r`Oran 0'a iner. Seri yakınsar.`),
  o(r`\(\sum\dfrac{3^{n^2}}{(n!)^2}\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "L=0", "3 küçük"], r`Oran 3^{2n+1}/(n+1)^2 → ∞.`),
  o(r`\(\sum\dfrac{5^n}{2^{n^2}}\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "L=5/2", "L=1"], r`Kare üs yine kazanır. Oran 5·2^{-2n-1} → 0.`),
  o(r`\(\sum\dfrac{n^n}{3^{1+3n}}\) için kök testinde \(\sqrt[n]{a_n}\) limiti nedir?`, r`\infty`, ["0", "1/27", "1"], r`n-inci kök ≈ n/27 → ∞.`),
  o(r`\(\sum\dfrac{n^n}{3^{1+3n}}\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "27^n yener", "L=1"], r`Kök sonsuza gider (n/27 → ∞). Seri ıraksar.`),
  o(r`\(\sum\dfrac{(n!)^3}{2^{n^2}}\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "faktöriyel büyür diye ıraksar", "L=∞"], r`Pay ve payda yer değiştirdi: oran (n+1)^3/2^{2n+1} → 0.`),
  o(r`Bir terimde \(2^{n^2}\) ile \((n!)^3\) birlikte geçiyorsa ilk refleks nedir?`, "oran yaz, 2^{2n} mi n^3 mü", ["her zaman faktöriyel", "her zaman p-seri", "küçük açı"], r`Ardışık oranda kare üs 2^{2n+1}, faktöriyel (n+1)^3 verir. Hangisinin kazandığı orana bakarak anlaşılır.`),
]);

const sinav = lesson({
  id: "w3-sinav",
  week: 3,
  kind: "sinav",
  title: "Seri sınavı",
  blurb: "On seri ve x'li soru.",
  sheet: "series",
}, [
  o(r`\(\sum (1/2)^n\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "L=1", "p=1"], r`Geometrik, oran 1/2<1.`),
  o(r`\(\sum 1/\sqrt n\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "p=2", "limiti 0"], r`p=1/2≤1, p-seri ıraksar.`),
  o(r`\(\sum 1/n^2\) serisi yakınsar mı, ıraksar mı?`, Y, [I, "harmonik", "L=1 diye ıraksar"], r`p=2>1, p-seri yakınsar.`),
  o(r`\(a_n\to 4\) ise \(\sum a_n\) serisi için ne söylenir?`, I, [Y, "susar", "koşullu"], r`Terim 0'a gitmiyor, terim testi ıraksamayı verir.`),
  o(r`\(\sum\arcsin(1/2^n)\) serisi küçük açı yaklaşımıyla hangi seriye benzer ve sonuç nedir?`, r`geometrik, yakınsar`, ["harmonik", "ıraksar", "π/2"], r`arcsin(x)~x, terim ~ (1/2)^n geometrik.`),
  o(r`\[\sum_{n=0}^{\infty}\arcsin(2^{-n})\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "π/2'ye gider", "p=1"], r`arcsin(2^{-n}) ~ 2^{-n}, geometrik seri yakınsar.`, { qid: "w3-1g", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^{\arctan(n^2)}}{n^2+3}\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "~e^{n^2}", "terim → e^{π/2}"], r`Pay e^{π/2} ile sınırlı, terim ~ sabit/n^2. p=2 ile yakınsar.`, { qid: "w3-1a", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{1}{\sqrt n}-\frac{1}{n}\right)\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "fark yakınsar", "~1/n^2"], r`1/√n baskın, p=1/2≤1 olduğundan fark ıraksar.`, { qid: "w3-1b", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\frac{1}{2^{\ln n}}\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "oran 1/2", "p=2"], r`2^{ln n}=n^{ln 2}, p=ln 2<1 olduğundan ıraksar.`, { qid: "w3-1e", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\frac{1}{n^{\ln n}}\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "p=ln n", "harmonik"], r`n^{ln n}=e^{(ln n)^2} her n^p'yi geçer, terim çok hızlı küçülür. Yakınsar.`, { qid: "w3-1d", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{n(n^2+1)\sqrt{n+3}}{\sqrt[3]{n^{13}+8}}\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "p=13/3", "~1/n^2"], r`Baskın terim ~ n^{-5/6}, p=5/6≤1 olduğundan ıraksar.`, { qid: "w3-1c", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{n^n}{3^{1+3n}}\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "L=1/27", "3^{3n} yener"], r`Kök testi: n-inci kök ≈ n/27 → ∞, seri ıraksar.`, { qid: "w3-1f", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty} e^n(\sin 2^{-n})^2\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "e^n ıraksatır", "sin salınır"], r`sin 2^{-n} ~ 2^{-n}, terim ~ (e/4)^n. Oran e/4<1, yakınsar.`, { qid: "w3-1h", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{2^{n^2}}{(n!)^3}\] Bu seri yakınsar mı, ıraksar mı?`, I, [Y, "faktöriyel yener", "L=0"], r`Oran 2^{2n+1}/(n+1)^3 → ∞, seri ıraksar.`, { qid: "w3-1i", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{120^n}{2^{n^2}}\] Bu seri yakınsar mı, ıraksar mı?`, Y, [I, "120>2", "L=120"], r`Oran 120·2^{-2n-1} → 0, seri yakınsar.`, { qid: "w3-1j", tag: "recitation" }),
  o(r`x>1 için \(\sum\dfrac{(\ln x)^n}{120+3^n}\) serisi hangi x değerlerinde yakınsar?`, r`1<x<e^3`, [r`x>1`, r`1\le x\le e^3`, r`|x|<3`], r`Oran ≈ (ln x)/3 < 1 ise ln x<3, yani x<e^3. Uç x=e^3'te terim 1'e gider, ıraksar.`, { qid: "w3-2", tag: "recitation" }),
  o(r`\(x=e^3\) iken \(\sum\dfrac{(\ln x)^n}{120+3^n}\) serisi yakınsar mı, ıraksar mı?`, I, [Y, "uç dahil", "120 kurtarır"], r`ln x=3 iken terim 3^n/(120+3^n) → 1, terim testi ıraksar.`),
  o(r`\(\dfrac{n(n^2+1)\sqrt{n+3}}{\sqrt[3]{n^{13}+8}}\) teriminde baskın kuvvet n^{-5/6} çıkar. Üs hesabı hangisidir?`, r`7/2 - 13/3`, [r`3-13`, r`1/2-13`, r`13/3-1`], r`Pay ~ n·n^2·n^{1/2}=n^{7/2}, payda ~ n^{13/3}. Fark 7/2-13/3=-5/6.`),
  o(r`\(\sum 1/2^{\ln n}\) ile \(\sum 1/n^{\ln n}\) serileri aynı kaderi mi paylaşır?`, "hayır", ["evet, ikisi de ıraksar", "evet, ikisi de yakınsar", "ikisi de geometrik"], r`Birincisi n^{-ln 2} (p<1) ıraksar, ikincisi çok hızlı küçülür ve yakınsar.`),
  o(r`\(\sum 2^{n^2}/(n!)^3\) ve \(\sum 120^n/2^{n^2}\) serilerinin kaderi nedir?`, "biri ıraksar, biri yakınsar", ["ikisi de yakınsar", "ikisi de ıraksar", "ikisi de L=1"], r`Birincisinde 2^{n^2} payda faktöriyeli yener, ıraksar. İkincisinde 2^{n^2} paydada, yakınsar.`),
]);

export const week3 = [bakis, kule, sinav];
