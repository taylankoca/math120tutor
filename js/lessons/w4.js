import { lesson, row } from "../lesson.js";
import { r } from "../util.js";

const o = row;
const M = "mutlak yakınsar";
const K = "koşullu yakınsar";
const I = "ıraksar";

const tur = lesson({
  id: "w4-tur",
  week: 4,
  kind: "antrenman",
  title: "Mutlak, koşullu, yok",
  blurb: "Önce işaretleri sil. Sonra alterne teste bak.",
  sheet: "power",
}, [
  o(r`\(\sum 1/n^2\). İşaretsiz hali?`, M, [K, I, "terim testi susar, bilinemez"], r`Pozitif ve p=2. Mutlak yakınsama, işaret olmadan da yakınsamaktır.`),
  o(r`\(\sum (-1)^n/n^2\) ?`, M, [K, I, "salındığı için yok"], r`İşaretleri silince 1/n^2 kalır.`),
  o(r`\(\sum (-1)^{n-1}/n\) ?`, K, [M, I, "p=1 yakınsar"], r`Harmonik ıraksar, alterne hali yakınsar.`),
  o(r`\(\sum (-1)^n\) ?`, I, [K, M, "limiti 0"], r`Terimler 0'a gitmez. Alterne olmak yetmez.`),
  o(r`Alterne test için b_n ne yapmalı?`, "0'a inmeli ve eninde sonunda azalmalı", ["artmalı", "mutlak yakınsamalı", "n=0'dan başlamalı"], r`İki şart.`),
  o(r`Mutlak yakınsıyorsa seri?`, "yakınsar", ["ıraksar", "sadece koşullu", "bilinemez"], r`Mutlak, daha güçlü olan.`),
  o(r`Koşullu demek?`, "yakınsar ama mutlak hali ıraksar", [M, I, "terimler 0 değil"], r`İşaret olmasa dağılır, işaretle toparlanır.`),
  o(r`\[\sum_{n=0}^{\infty}\frac{(-3)^n}{2^n+5^n}\]`, M, [K, I, "L=3"], r`1(a). |a_n| ≤ (3/5)^n.`, { qid: "w4-1a", tag: "recitation" }),
  o(r`\(\dfrac{(-1)^n\sqrt 2}{\arctan n}\) terimleri 0'a gider mi?`, "hayır", ["evet, arctan sonsuz", "evet, 1/n gibi", "sadece n tekken"], r`Arctan → π/2. Genlik √2/(π/2) kalır.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\sqrt 2}{\arctan n}\]`, I, [K, M, "π/2'ye gider diye yakınsar"], r`1(b). Terim testi.`, { qid: "w4-1b", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2+\ln n}\]`, M, [K, I, "~1/n"], r`1(c). ~1/n^2.`, { qid: "w4-1c", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^{n-1}\arctan n}{n}\]`, K, [M, I, "~1/n^2"], r`1(d). Mutlak hali harmonik, alterne hali yaşar.`, { qid: "w4-1d", tag: "recitation" }),
  o(r`\(\left|\dfrac{\cos(n\pi)}{n+2}\right|^n\) ?`, r`1/(n+2)^n`, [r`1/(n+2)`, r`(-1)^n/(n+2)`, "1"], r`cos(nπ)=(-1)^n, mutlak değer onu siler.`),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{\cos(n\pi)}{n+2}\right)^n\]`, M, [K, I, "L=1"], r`1(e). 1/(n+2)^n, geometrikten küçük.`, { qid: "w4-1e", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-3)^n(1+n^2)}{n!}\]`, M, [K, I, "3^n ıraksatır"], r`1(f). Faktöriyel.`, { qid: "w4-1f", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\tan(1/n)}{n^2}\]`, M, [K, I, "~1/n"], r`1(g). tan(1/n)~1/n, bölüm ~1/n^3.`, { qid: "w4-1g", tag: "recitation" }),
  o(r`n=1 için \((120-n^{1/n})^n\) kaçtır?`, "119", ["1", "120", "0"], r`1^{1/1}=1.`),
  o(r`\[\sum_{n=1}^{\infty}\left(120-n^{1/n}\right)^n\]`, I, [M, K, "n^{1/n}→1 diye yakınsar"], r`1(h). Taban yaklaşık 119. Terimler şişer.`, { qid: "w4-1h", tag: "recitation" }),
  o(r`\(\sin\dfrac{(2n+1)\pi}{2}\) n tam iken?`, r`(-1)^n`, ["1", "0", r`(-1)^{n+1}`], r`n=1'de −1, n=2'de +1.`),
  o(r`\[\sum_{n=3}^{\infty}\sin\left((2n+1)\frac{\pi}{2}\right)\frac{\ln n}{n}\]`, K, [M, I, "~1/n^2"], r`1(i). İşaretsiz ln n / n ıraksar, alterne hali yakınsar.`, { qid: "w4-1i", tag: "recitation" }),
]);

const hata = lesson({
  id: "w4-hata",
  week: 4,
  kind: "antrenman",
  title: "Alterne hata",
  blurb: "İlk atlanan terim, hatanın tavanıdır.",
  sheet: "power",
}, [
  o(r`\(\sum (-1)^{n-1}/n\). S_1=1 kullanırsan hata en çok?`, r`1/2`, ["1", r`1/3`, "0"], r`Sonraki terim 1/2.`),
  o(r`S_2=1-1/2 kullanırsan tavan?`, r`1/3`, [r`1/2`, r`1/4`, "1"], r`Üçüncü terim.`),
  o(r`Hata, kalan terimlerin toplamının işaretine de uyar. Tavan hangisi?`, "ilk atlanan terimin mutlak değeri", ["ilk terim", "son terim", "kısmi toplam"], r`Alterne seri tahmin teoremi.`),
  o(r`b_n azalmıyorsa bu tavanı kullanır mısın?`, "hayır", ["evet", "sadece n çift", "p>1 ise"], r`Teorem azalan b_n ister.`),
  o(r`\(\sum (-1)^{n-1}/n^2\). |hata|<1/100 için sonraki terim?`, r`1/(n+1)^2 < 1/100`, [r`1/n<1/100`, r`1/n^2=1/100 yeter, sonraki şart değil`, "n<100"], r`Tavan, bir sonraki terimdir.`),
  o(r`1/(n+1)^2 < 1/100. En küçük n?`, "10", ["9", "100", "4"], r`n=9 iken sonraki terim tam 1/100, sıkı küçük değil. n=10 iken 1/121 yeter.`),
  o(r`4!= ?`, "24", ["12", "16", "8"], r`Faktöriyel ısınması.`),
  o(r`6!= ?`, "720", ["120", "5040", "360"], r`6! = 720.`),
  o(r`8!= ?`, "40320", ["5040", "720", "362880"], r`8·5040=40320.`),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{(2n)!}\). S_n hatasının tavanı?`, r`1/(2n+2)!`, [r`1/(2n)!`, r`1/n!`, r`1/(2n+1)`], r`Sonraki indeks n+1, faktöriyel (2n+2)!.`),
  o(r`1/24, 0.001'den küçük mü?`, "hayır", ["evet", "eşit", "bilinemez"], r`1/24≈0.042.`),
  o(r`1/720, 0.001'den küçük mü?`, "hayır", ["evet", "eşit", "1/720=0.001"], r`1/720≈0.00139.`),
  o(r`1/40320, 0.001'den küçük mü?`, "evet", ["hayır", "eşit", "8! bunu geçemez"], r`40320>1000.`),
  o(r`|hata|<0.001 için en küçük n?`, "3", ["2", "4", "1"], r`Hafta 4, soru 2(a). n=2 yetmez, n=3 yeter.`, { qid: "w4-2a", tag: "recitation" }),
  o(r`\(\sum\dfrac{\cos(n\pi)}{n^4}=\sum\dfrac{(-1)^n}{n^4}\). Tavan?`, r`1/(n+1)^4`, [r`1/n^4`, r`1/(n+1)!`, r`1/(n+1)^2`], r`Sonraki terim.`),
  o(r`4^4 kaçtır?`, "256", ["64", "128", "625"], r`4^2=16, 16^2=256.`),
  o(r`5^4 kaçtır?`, "625", ["125", "256", "500"], r`5^4=625.`),
  o(r`1/(n+1)^4 ≤ 0.002 demek (n+1)^4 ≥ 500. En küçük n+1?`, "5", ["4", "6", "2"], r`256<500, 625≥500.`),
  o(r`|hata|≤0.002 için en küçük n?`, "4", ["3", "5", "2"], r`Hafta 4, soru 2(b).`, { qid: "w4-2b", tag: "recitation" }),
  o(`0,001 yazımı ne demek?`, "0.001", ["1", "0.01", "1000"], r`Virgül, ondalık ayracıdır. Binlik değil.`),
]);

const yaricap = lesson({
  id: "w4-yaricap",
  week: 4,
  kind: "antrenman",
  title: "Merkez ve yarıçap",
  blurb: "Kuvvet serisi bir noktanın çevresinde yaşar. Uçlara ayrıca bak.",
  sheet: "power",
}, [
  o(r`\(\sum x^n\) merkezi?`, "0", ["1", "x", "2"], r`(x-0)^n.`),
  o(r`\(\sum x^n\) yarıçapı?`, "1", ["0", "2", r`\infty`], r`|x|<1.`),
  o(r`\(\sum x^n\) yakınsaklık aralığı?`, "(-1,1)", ["[-1,1]", "tüm gerçel sayılar", "{0}"], r`x=1 ve x=-1 iken terimler 0'a gitmez.`),
  o(r`\(\sum (x-3)^n\) merkezi?`, "3", ["0", "-3", "1"], r`Parantezin içi sıfır olunca merkez.`),
  o(r`\(\sum \dfrac{(x-3)^n}{2^n}\) yarıçapı?`, "2", ["1", "3", r`\dfrac12`], r`|x-3|/2 < 1.`),
  o(r`\(\sum \dfrac{(x-1)^n}{n!}\) yarıçapı?`, r`\infty`, ["1", "0", "e"], r`Oran |x-1|/(n+1) her x için 0'a iner.`),
  o(r`\(\sum n!\, x^n\) yarıçapı?`, "0", ["1", r`\infty`, "n"], r`Oran (n+1)|x|. Sadece x=0 kurtarır.`),
  o(r`\(\sum_{n=1}^{\infty} \dfrac{x^n}{n}\) aralığı?`, "[-1,1)", ["(-1,1)", "[-1,1]", "(-1,1]"], r`x=-1 alterne harmonik, yakınsar. x=1 harmonik, ıraksar.`),
  o(`Uç noktalara neden ayrı bakılır?`, "oran testi eşitlikte susar", ["uçlar her zaman yakınsar", "uçlar her zaman ıraksar", "merkez uçtur"], r`L<1 iç bölge, L>1 dışarısı. L=1 iki uçtur.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^n}{n!}(x-1)^n\] merkezi?`, "1", ["0", "e", "-1"], r`Hafta 4, soru 3(a).`, { qid: "w4-3a-c", tag: "recitation" }),
  o(r`Aynı serinin yarıçapı?`, r`\infty`, ["1", "e", "0"], r`Oran e|x-1|/(n+1)→0.`, { qid: "w4-3a-R", tag: "recitation" }),
  o(r`3(a) aralığı?`, "tüm gerçel sayılar", ["(0,2)", "{1}", "[0,e]"], r`Yarıçap sonsuz.`, { qid: "w4-3a-I", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\left(\frac{n}{\ln n}\right)^n (x-120)^n\] merkezi?`, "120", ["0", "1", "e"], r`Hafta 4, soru 3(b).`, { qid: "w4-3b-c", tag: "recitation" }),
  o(r`3(b) yarıçapı?`, "0", ["1", "120", r`\infty`], r`Kök testi: (n/ln n)|x-120|. n/ln n sonsuza gider, yalnız merkez kalır.`, { qid: "w4-3b-R", tag: "recitation" }),
  o(r`3(b) aralığı?`, r`\{120\}`, ["tüm gerçel sayılar", "(119,121)", "[0,120]"], r`x=120 iken her terim 0.`, { qid: "w4-3b-I", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] için |5x+3|<1 çözümü?`, r`-\dfrac{4}{5}<x<-\dfrac{2}{5}`, [r`-\dfrac{3}{5}<x<\dfrac{3}{5}`, r`|x|<1`, r`-1<x<1`], r`5x, -4 ile -2 arasında.`),
  o(r`3(c) merkezi?`, r`-\dfrac{3}{5}`, ["0", r`-\dfrac{4}{5}`, r`\dfrac{3}{5}`], r`5x+3=0.`, { qid: "w4-3c-c", tag: "recitation" }),
  o(r`3(c) yarıçapı?`, r`\dfrac{1}{5}`, [r`\dfrac{2}{5}`, "1", "5"], r`Merkezden uca 1/5.` , { qid: "w4-3c-R", tag: "recitation" }),
  o(r`Uçlarda seri ne olur?`, I, ["yakınsar", "sadece sağ uç", "koşullu"], r`(5x+3)^{2n}=1 ve payda √(n+1). p=1/2, ıraksar.`),
  o(r`3(c) aralığı?`, r`\left(-\dfrac{4}{5},-\dfrac{2}{5}\right)`, [r`\left[-\dfrac{4}{5},-\dfrac{2}{5}\right]`, r`\left(-\dfrac{3}{5},\dfrac{3}{5}\right)`, "tüm gerçel sayılar"], r`Uçlar açık.`, { qid: "w4-3c-I", tag: "recitation" }),
]);

const sinav = lesson({
  id: "w4-sinav",
  week: 4,
  kind: "sinav",
  title: "Hafta 4 sınavı",
  blurb: "Dokuz seri, iki hata payı, üç kuvvet serisi.",
  sheet: "power",
}, [
  o(r`\(\sum (-1)^n/n^2\) ?`, M, [K, I, "p=2 ıraksar"], r`Mutlak p-seri.`),
  o(r`\(\sum (-1)^{n-1}/n\) ?`, K, [M, I, "p=1 yakınsar"], r`Alterne harmonik.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\sqrt 2}{\arctan n}\]`, I, [K, M, "π/2"], r`1(b). Genlik sıfırlanmaz.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(120-n^{1/n}\right)^n\]`, I, [M, K, "→1"], r`1(h). Taban 119 civarı.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^{n-1}\arctan n}{n}\]`, K, [M, I, "~1/n^2"], r`1(d).`, { tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(-3)^n}{2^n+5^n}\]`, M, [K, I, "L=3"], r`1(a). (3/5)^n.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2+\ln n}\]`, M, [K, I, "~1/n"], r`1(c).`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{\cos(n\pi)}{n+2}\right)^n\]`, M, [K, I, "L=1"], r`1(e).`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-3)^n(1+n^2)}{n!}\]`, M, [K, I, "3^n"], r`1(f).`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\tan(1/n)}{n^2}\]`, M, [K, I, "~1/n"], r`1(g). ~1/n^3.`, { tag: "recitation" }),
  o(r`\[\sum_{n=3}^{\infty}\sin\left((2n+1)\frac\pi2\right)\frac{\ln n}{n}\]`, K, [M, I, "~1/n^2"], r`1(i).`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{(-1)^{n-1}}{(2n)!}\), |hata|<0.001. En küçük n?`, "3", ["2", "4", "6"], r`2(a). 6!=720 yetmez, 8! yeter.`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{\cos(n\pi)}{n^4}\), |hata|≤0.002. En küçük n?`, "4", ["3", "5", "2"], r`2(b). Sonraki terim 1/5^4.`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{e^n}{n!}(x-1)^n\) merkezi, yarıçapı?`, r`merkez 1, yarıçap ∞`, [r`merkez 0, yarıçap e`, r`merkez e, yarıçap 1`, r`merkez 1, yarıçap 1`], r`3(a).`, { tag: "recitation" }),
  o(r`3(a) aralığı?`, "tüm gerçel sayılar", ["(0,2)", "{1}", "[-e,e]"], r`Faktöriyel her x'i yutar.`),
  o(r`\(\sum \left(\dfrac{n}{\ln n}\right)^n (x-120)^n\) merkezi ve yarıçapı?`, r`merkez 120, yarıçap 0`, [r`merkez 0, yarıçap 120`, r`merkez 120, yarıçap 1`, r`merkez 1, yarıçap ∞`], r`3(b).`, { tag: "recitation" }),
  o(r`3(b) sadece nerede yakınsar?`, r`x=120`, ["her x", "(119,121)", "hiçbir yerde"], r`Diğer her noktada kök 1'i aşar.`),
  o(r`\(\sum \dfrac{(5x+3)^{2n}}{\sqrt{n+1}}\) merkezi ve yarıçapı?`, r`merkez -3/5, yarıçap 1/5`, [r`merkez 0, yarıçap 1`, r`merkez -3, yarıçap 5`, r`merkez 3/5, yarıçap 1/5`], r`3(c).`, { tag: "recitation" }),
  o(r`3(c) aralığı?`, r`(-4/5,-2/5)`, ["[-4/5,-2/5]", "(-3/5,3/5)", "tüm gerçel sayılar"], r`Uçlarda p=1/2.`),
  o(r`3(b)'de x=120 iken terimler?`, "hepsi 0, seri yakınsar", ["sonsuz", "1", "salınır"], r`(x-120)^n = 0.`),
]);

export const week4 = [tur, hata, yaricap, sinav];

