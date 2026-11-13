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
  o(r`\(\sum 1/n^2\) serisi pozitif terimlidir. Mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "terim testi susar, bilinemez"], r`Pozitif ve p=2. Mutlak yakınsama, işaret olmadan da yakınsamaktır.`),
  o(r`\(\sum (-1)^n/n^2\) serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "salındığı için yok"], r`İşaretleri silince 1/n^2 kalır.`),
  o(r`\(\sum (-1)^{n-1}/n\) serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "p=1 yakınsar"], r`Harmonik ıraksar, alterne hali yakınsar.`),
  o(r`\(\sum (-1)^n\) serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, I, [K, M, "limiti 0"], r`Terimler 0'a gitmez. Alterne olmak yetmez.`),
  o(r`Alterne seri testinde b_n ne yapmalı?`, "0'a inmeli ve eninde sonunda azalmalı", ["artmalı", "mutlak yakınsamalı", "n=0'dan başlamalı"], r`İki şart.`),
  o(r`Bir seri mutlak yakınsıyorsa seri ne olur?`, "yakınsar", ["ıraksar", "sadece koşullu", "bilinemez"], r`Mutlak, daha güçlü olan.`),
  o(r`Bir seri için "koşullu yakınsama" ne demektir?`, "yakınsar ama mutlak hali ıraksar", [M, I, "terimler 0 değil"], r`İşaret olmasa dağılır, işaretle toparlanır.`),
  o(r`\[\sum_{n=0}^{\infty}\frac{(-3)^n}{2^n+5^n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "L=3"], r`|a_n| ≤ (3/5)^n, geometrik seri ile karşılaştır.`, { qid: "w4-1a", tag: "recitation" }),
  o(r`\(\dfrac{(-1)^n\sqrt 2}{\arctan n}\) terimleri n→∞ iken 0'a gider mi?`, "hayır", ["evet, arctan sonsuz", "evet, 1/n gibi", "sadece n tekken"], r`Arctan → π/2. Genlik √2/(π/2) kalır.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\sqrt 2}{\arctan n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, I, [K, M, "π/2'ye gider diye yakınsar"], r`Terimler 0'a gitmez. Terim testi.`, { qid: "w4-1b", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2+\ln n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "~1/n"], r`Mutlak değerce ~1/n^2, p=2.`, { qid: "w4-1c", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^{n-1}\arctan n}{n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "~1/n^2"], r`Mutlak hali ~(π/2)/n harmonik, alterne hali yaşar.`, { qid: "w4-1d", tag: "recitation" }),
  o(r`n pozitif tam sayı iken \(\left|\dfrac{\cos(n\pi)}{n+2}\right|^n\) neye eşittir?`, r`1/(n+2)^n`, [r`1/(n+2)`, r`(-1)^n/(n+2)`, "1"], r`cos(nπ)=(-1)^n, mutlak değer onu siler.`),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{\cos(n\pi)}{n+2}\right)^n\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "L=1"], r`Mutlak değerce 1/(n+2)^n, geometrikten küçük.`, { qid: "w4-1e", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-3)^n(1+n^2)}{n!}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "3^n ıraksatır"], r`Faktöriyel, üstel büyümeyi yener. Oran testi L=0.`, { qid: "w4-1f", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\tan(1/n)}{n^2}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "~1/n"], r`tan(1/n)~1/n, mutlak değerce ~1/n^3.`, { qid: "w4-1g", tag: "recitation" }),
  o(r`n=1 için \((120-n^{1/n})^n\) kaçtır?`, "119", ["1", "120", "0"], r`1^{1/1}=1.`),
  o(r`\[\sum_{n=1}^{\infty}\left(120-n^{1/n}\right)^n\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, I, [M, K, "n^{1/n}→1 diye yakınsar"], r`Taban yaklaşık 119. Terimler şişer.`, { qid: "w4-1h", tag: "recitation" }),
  o(r`n tam sayı iken \(\sin\dfrac{(2n+1)\pi}{2}\) neye eşittir?`, r`(-1)^n`, ["1", "0", r`(-1)^{n+1}`], r`n=1'de −1, n=2'de +1.`),
  o(r`\[\sum_{n=3}^{\infty}\sin\left((2n+1)\frac{\pi}{2}\right)\frac{\ln n}{n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "~1/n^2"], r`İşaretsiz ln n / n ıraksar, alterne hali yakınsar.`, { qid: "w4-1i", tag: "recitation" }),
]);

const hata = lesson({
  id: "w4-hata",
  week: 4,
  kind: "antrenman",
  title: "Alterne hata",
  blurb: "İlk atlanan terim, hatanın tavanıdır.",
  sheet: "power",
}, [
  o(r`\(\sum (-1)^{n-1}/n\) serisinde S_1=1 kullanırsan hata en çok ne olur?`, r`1/2`, ["1", r`1/3`, "0"], r`Sonraki terim 1/2.`),
  o(r`\(\sum (-1)^{n-1}/n\) serisinde S_2=1-1/2 kullanırsan hata tavanı?`, r`1/3`, [r`1/2`, r`1/4`, "1"], r`Üçüncü terim.`),
  o(r`Alterne seri tahmin teoremine göre kısmi toplamın hatası en çok neye eşittir?`, "ilk atlanan terimin mutlak değeri", ["ilk terim", "son terim", "kısmi toplam"], r`Hata, kalan terimlerin toplamıdır. İşareti de ilk atlanan terimle aynıdır.`),
  o(r`Alterne seri tahmin teoreminin hata tavanı (ilk atlanan terim), b_n azalmıyorsa kullanılabilir mi?`, "hayır", ["evet", "sadece n çift", "p>1 ise"], r`Teorem azalan b_n ister.`),
  o(r`\(\sum (-1)^{n-1}/n^2\) serisini S_n ile yaklaşırken |hata|<1/100 için hangi şart yeterlidir?`, r`1/(n+1)^2 < 1/100`, [r`1/n<1/100`, r`1/n^2=1/100 yeter, sonraki şart değil`, "n<100"], r`Tavan, bir sonraki terimdir.`),
  o(r`\(\sum (-1)^{n-1}/n^2\) için 1/(n+1)^2 < 1/100 şartını sağlayan en küçük pozitif tam sayı n?`, "10", ["9", "100", "4"], r`n=9 iken sonraki terim tam 1/100, sıkı küçük değil. n=10 iken 1/121 yeter.`),
  o(r`4! kaçtır?`, "24", ["12", "16", "8"], r`Faktöriyel ısınması.`),
  o(r`6! kaçtır?`, "720", ["120", "5040", "360"], r`6! = 720.`),
  o(r`8! kaçtır?`, "40320", ["5040", "720", "362880"], r`8·5040=40320.`),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{(2n)!}\) serisinde S_n hatasının tavanı?`, r`1/(2n+2)!`, [r`1/(2n)!`, r`1/n!`, r`1/(2n+1)`], r`Sonraki indeks n+1, faktöriyel (2n+2)!.`),
  o(r`1/24, 0.001'den küçük mü?`, "hayır", ["evet", "eşit", "bilinemez"], r`1/24≈0.042.`),
  o(r`1/720, 0.001'den küçük mü?`, "hayır", ["evet", "eşit", "1/720=0.001"], r`1/720≈0.00139.`),
  o(r`1/40320, 0.001'den küçük mü?`, "evet", ["hayır", "eşit", "8! bunu geçemez"], r`40320>1000.`),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{(2n)!}\) serisini S_n ile yaklaşırken |hata|<0.001 olması için en küçük n kaçtır?`, "3", ["2", "4", "1"], r`Hata tavanı 1/(2n+2)!. n=2 için 1/6!=1/720≈0.00139 yetmez, n=3 için 1/8!=1/40320 yeter.`, { qid: "w4-2a", tag: "recitation" }),
  o(r`\(\sum\dfrac{\cos(n\pi)}{n^4}=\sum\dfrac{(-1)^n}{n^4}\) serisinde S_n hatasının tavanı?`, r`1/(n+1)^4`, [r`1/n^4`, r`1/(n+1)!`, r`1/(n+1)^2`], r`Sonraki terim.`),
  o(r`4^4 kaçtır?`, "256", ["64", "128", "625"], r`4^2=16, 16^2=256.`),
  o(r`5^4 kaçtır?`, "625", ["125", "256", "500"], r`5^4=625.`),
  o(r`1/(n+1)^4 ≤ 0.002 demek (n+1)^4 ≥ 500 demektir. Bunu sağlayan en küçük tam sayı n+1 kaçtır?`, "5", ["4", "6", "2"], r`256<500, 625≥500.`),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{\cos(n\pi)}{n^4}\) serisini S_n ile yaklaşırken |hata|≤0.002 olması için en küçük n kaçtır?`, "4", ["3", "5", "2"], r`Hata tavanı 1/(n+1)^4. n=3 için 1/4^4=1/256≈0.0039 yetmez, n=4 için 1/5^4=1/625=0.0016 yeter.`, { qid: "w4-2b", tag: "recitation" }),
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
  o(r`\(\sum x^n\) kuvvet serisinin merkezi?`, "0", ["1", "x", "2"], r`(x-0)^n.`),
  o(r`\(\sum x^n\) kuvvet serisinin yarıçapı?`, "1", ["0", "2", r`\infty`], r`|x|<1.`),
  o(r`\(\sum x^n\) kuvvet serisinin yakınsaklık aralığı?`, "(-1,1)", ["[-1,1]", "tüm gerçel sayılar", "{0}"], r`x=1 ve x=-1 iken terimler 0'a gitmez.`),
  o(r`\(\sum (x-3)^n\) kuvvet serisinin merkezi?`, "3", ["0", "-3", "1"], r`Parantezin içi sıfır olunca merkez.`),
  o(r`\(\sum \dfrac{(x-3)^n}{2^n}\) kuvvet serisinin yarıçapı?`, "2", ["1", "3", r`\dfrac12`], r`|x-3|/2 < 1.`),
  o(r`\(\sum \dfrac{(x-1)^n}{n!}\) kuvvet serisinin yarıçapı?`, r`\infty`, ["1", "0", "e"], r`Oran |x-1|/(n+1) her x için 0'a iner.`),
  o(r`\(\sum n!\, x^n\) kuvvet serisinin yarıçapı?`, "0", ["1", r`\infty`, "n"], r`Oran (n+1)|x|. Sadece x=0 kurtarır.`),
  o(r`\(\sum_{n=1}^{\infty} \dfrac{x^n}{n}\) kuvvet serisinin yakınsaklık aralığı?`, "[-1,1)", ["(-1,1)", "[-1,1]", "(-1,1]"], r`x=-1 alterne harmonik, yakınsar. x=1 harmonik, ıraksar.`),
  o(`Kuvvet serisinde yakınsaklık aralığının uç noktalarına neden ayrıca bakılır?`, "oran testi eşitlikte susar", ["uçlar her zaman yakınsar", "uçlar her zaman ıraksar", "merkez uçtur"], r`L<1 iç bölge, L>1 dışarısı. L=1 iki uçtur.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^n}{n!}(x-1)^n\] kuvvet serisinin merkezi?`, "1", ["0", "e", "-1"], r`Seri (x-1)^n kuvvetlerinden kurulu, merkez x=1.`, { qid: "w4-3a-c", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^n}{n!}(x-1)^n\] kuvvet serisinin yarıçapı?`, r`\infty`, ["1", "e", "0"], r`Oran e|x-1|/(n+1)→0.`, { qid: "w4-3a-R", tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{e^n}{n!}(x-1)^n\] kuvvet serisinin yakınsaklık aralığı?`, "tüm gerçel sayılar", ["(0,2)", "{1}", "[0,e]"], r`Yarıçap sonsuz.`, { qid: "w4-3a-I", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\left(\frac{n}{\ln n}\right)^n (x-120)^n\] kuvvet serisinin merkezi?`, "120", ["0", "1", "e"], r`Seri (x-120)^n kuvvetlerinden kurulu, merkez x=120.`, { qid: "w4-3b-c", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\left(\frac{n}{\ln n}\right)^n (x-120)^n\] kuvvet serisinin yarıçapı?`, "0", ["1", "120", r`\infty`], r`Kök testi: (n/ln n)|x-120|. n/ln n sonsuza gider, yalnız merkez kalır.`, { qid: "w4-3b-R", tag: "recitation" }),
  o(r`\[\sum_{n=2}^{\infty}\left(\frac{n}{\ln n}\right)^n (x-120)^n\] kuvvet serisinin yakınsaklık aralığı?`, r`\{120\}`, ["tüm gerçel sayılar", "(119,121)", "[0,120]"], r`x=120 iken her terim 0.`, { qid: "w4-3b-I", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] serisinin yakınsaması için gereken |5x+3|<1 eşitsizliğinin çözümü?`, r`-\dfrac{4}{5}<x<-\dfrac{2}{5}`, [r`-\dfrac{3}{5}<x<\dfrac{3}{5}`, r`|x|<1`, r`-1<x<1`], r`5x, -4 ile -2 arasında.`),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] kuvvet serisinin merkezi?`, r`-\dfrac{3}{5}`, ["0", r`-\dfrac{4}{5}`, r`\dfrac{3}{5}`], r`5x+3=0.`, { qid: "w4-3c-c", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] kuvvet serisinin yarıçapı?`, r`\dfrac{1}{5}`, [r`\dfrac{2}{5}`, "1", "5"], r`Merkezden uca 1/5.`, { qid: "w4-3c-R", tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] serisinde x=-4/5 ve x=-2/5 uçlarında seri ne olur?`, I, ["yakınsar", "sadece sağ uç", "koşullu"], r`(5x+3)^{2n}=1 ve payda √(n+1). p=1/2, ıraksar.`),
  o(r`\[\sum_{n=0}^{\infty}\frac{(5x+3)^{2n}}{\sqrt{n+1}}\] kuvvet serisinin yakınsaklık aralığı?`, r`\left(-\dfrac{4}{5},-\dfrac{2}{5}\right)`, [r`\left[-\dfrac{4}{5},-\dfrac{2}{5}\right]`, r`\left(-\dfrac{3}{5},\dfrac{3}{5}\right)`, "tüm gerçel sayılar"], r`Uçlarda seri ıraksar, uçlar dahil değil.`, { qid: "w4-3c-I", tag: "recitation" }),
]);

const sinav = lesson({
  id: "w4-sinav",
  week: 4,
  kind: "sinav",
  title: "Hafta 4 sınavı",
  blurb: "Dokuz seri, iki hata payı, üç kuvvet serisi.",
  sheet: "power",
}, [
  o(r`\(\sum (-1)^n/n^2\) serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "p=2 ıraksar"], r`Mutlak p-seri.`),
  o(r`\(\sum (-1)^{n-1}/n\) serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "p=1 yakınsar"], r`Alterne harmonik.`),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\sqrt 2}{\arctan n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, I, [K, M, "π/2"], r`Terimler 0'a gitmez, genlik sıfırlanmaz.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(120-n^{1/n}\right)^n\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, I, [M, K, "→1"], r`Taban 119 civarı, terimler 0'a gitmez.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^{n-1}\arctan n}{n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "~1/n^2"], r`Mutlak hali ~1/n harmonik ıraksar, alterne hali yakınsar.`, { tag: "recitation" }),
  o(r`\[\sum_{n=0}^{\infty}\frac{(-3)^n}{2^n+5^n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "L=3"], r`|a_n| ≤ (3/5)^n, geometrik seri.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n}{n^2+\ln n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "~1/n"], r`Mutlak değerce ~1/n^2.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\left(\frac{\cos(n\pi)}{n+2}\right)^n\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "L=1"], r`Mutlak değerce 1/(n+2)^n, kök testi L=0.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-3)^n(1+n^2)}{n!}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "3^n"], r`Faktöriyel, üstel büyümeyi yener. Oran testi L=0.`, { tag: "recitation" }),
  o(r`\[\sum_{n=1}^{\infty}\frac{(-1)^n\tan(1/n)}{n^2}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, M, [K, I, "~1/n"], r`tan(1/n)~1/n, mutlak değerce ~1/n^3.`, { tag: "recitation" }),
  o(r`\[\sum_{n=3}^{\infty}\sin\left((2n+1)\frac\pi2\right)\frac{\ln n}{n}\] serisi mutlak yakınsar, koşullu yakınsar, yoksa ıraksar?`, K, [M, I, "~1/n^2"], r`sin terimi (-1)^n verir. İşaretsiz ln n / n ıraksar, alterne hali yakınsar.`, { tag: "recitation" }),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{(-1)^{n-1}}{(2n)!}\) serisini S_n ile yaklaşırken |hata|<0.001 olması için en küçük n kaçtır?`, "3", ["2", "4", "6"], r`Hata tavanı 1/(2n+2)!. n=2 için 1/6!=1/720 yetmez, n=3 için 1/8! yeter.`, { tag: "recitation" }),
  o(r`\(\sum_{n=1}^{\infty}\dfrac{\cos(n\pi)}{n^4}\) serisini S_n ile yaklaşırken |hata|≤0.002 olması için en küçük n kaçtır?`, "4", ["3", "5", "2"], r`Hata tavanı 1/(n+1)^4. n=4 için 1/5^4=1/625=0.0016 yeter, n=3 için 1/256 yetmez.`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{e^n}{n!}(x-1)^n\) kuvvet serisinin merkezi ve yarıçapı?`, r`merkez 1, yarıçap ∞`, [r`merkez 0, yarıçap e`, r`merkez e, yarıçap 1`, r`merkez 1, yarıçap 1`], r`(x-1)^n merkezi 1 yapar. Oran e|x-1|/(n+1)→0, yarıçap sonsuz.`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{e^n}{n!}(x-1)^n\) kuvvet serisinin yakınsaklık aralığı?`, "tüm gerçel sayılar", ["(0,2)", "{1}", "[-e,e]"], r`Faktöriyel her x'i yutar.`),
  o(r`\(\sum \left(\dfrac{n}{\ln n}\right)^n (x-120)^n\) kuvvet serisinin merkezi ve yarıçapı?`, r`merkez 120, yarıçap 0`, [r`merkez 0, yarıçap 120`, r`merkez 120, yarıçap 1`, r`merkez 1, yarıçap ∞`], r`(x-120)^n merkezi 120 yapar. Kök testi (n/ln n)|x-120|, n/ln n→∞ olduğu için yarıçap 0.`, { tag: "recitation" }),
  o(r`\(\sum \left(\dfrac{n}{\ln n}\right)^n (x-120)^n\) kuvvet serisi sadece nerede yakınsar?`, r`x=120`, ["her x", "(119,121)", "hiçbir yerde"], r`Diğer her noktada kök 1'i aşar.`),
  o(r`\(\sum \dfrac{(5x+3)^{2n}}{\sqrt{n+1}}\) kuvvet serisinin merkezi ve yarıçapı?`, r`merkez -3/5, yarıçap 1/5`, [r`merkez 0, yarıçap 1`, r`merkez -3, yarıçap 5`, r`merkez 3/5, yarıçap 1/5`], r`|5x+3|<1 ise -4/5<x<-2/5. Merkez -3/5, yarıçap 1/5.`, { tag: "recitation" }),
  o(r`\(\sum \dfrac{(5x+3)^{2n}}{\sqrt{n+1}}\) kuvvet serisinin yakınsaklık aralığı?`, r`(-4/5,-2/5)`, ["[-4/5,-2/5]", "(-3/5,3/5)", "tüm gerçel sayılar"], r`Uçlarda terimler 1/√(n+1), p=1/2, ıraksar.`),
  o(r`\(\sum \left(\dfrac{n}{\ln n}\right)^n (x-120)^n\) serisinde x=120 iken terimler nedir?`, "hepsi 0, seri yakınsar", ["sonsuz", "1", "salınır"], r`(x-120)^n = 0.`),
]);

export const week4 = [tur, hata, yaricap, sinav];
