import { lesson, row } from "../lesson.js";
import { r } from "../util.js";

const o = row;

const cift = lesson({
  id: "c14-cift",
  chapter: "c14",
  kind: "antrenman",
  title: "Çift integral",
  blurb: "Hacim, sıra, bölge, kutup.",
  sheet: "integ",
}, [
  o(r`\(\int_0^1\int_0^2 x\,dy\,dx\)?`, "1", ["2", r`\dfrac12`, "4"], r`İç integral \(2x\). Sonra \(\int_0^1 2x\,dx=1\).`),
  o(r`\(\int_0^1\int_0^x 1\,dy\,dx\)?`, r`\dfrac12`, ["1", r`\dfrac13`, "0"], r`İçten \(x\) çıkar. \(\int_0^1 x\,dx=1/2\).`),
  o(r`\(0\le y\le x\le 1\) bölgesinin alanı?`, r`\dfrac12`, ["1", r`\dfrac13`, "2"], r`Yükseklik 1 olan integral, alanın kendisidir.`),
  o(r`Aynı üçgende \(\int\int y\,dA\), dx dy sırası için iç sınır?`, r`y\le x\le 1,\ 0\le y\le 1`, [r`0\le x\le y`, r`0\le y\le x\le 2`, "kare"], r`Yatay dilimde x, y'den 1'e gider.`),
  o(r`\(\int_0^1\int_0^1 (x+y)\,dx\,dy\)?`, "1", [r`\dfrac12`, "2", r`\dfrac14`], r`\(\int_0^1(1/2+y)\,dy=1/2+1/2\).`),
  o(r`Sabit 3'ün birim kare üzerinde integrali?`, "3", ["1", "9", "0"], r`Yükseklik çarpı alan.`),
  o(r`\(f\le g\) ise integralleri için ne denir?`, r`\iint f\le\iint g`, ["eşit olurlar", "ters eşitsizlik", "ikisi de sıfır"], r`Daha alçak tavan, daha küçük hacim.`),
  o(r`Sırayı değiştirmek değeri değiştirir mi?`, "sürekliyse hayır", ["her zaman evet", "sadece pozitifse", "kutupta evet"], r`Fubini. Sürekli fonksiyonda iki sıra aynı sayıdır.`),
  o(r`Birim diskte \(\iint (x^2+y^2)\,dA\)?`, r`\dfrac{\pi}{2}`, [r`\pi`, r`\dfrac{\pi}{4}`, "1"], r`Kutup: \(\int_0^{2\pi}\int_0^1 r^2\cdot r\,dr\,d\theta=2\pi\cdot\dfrac14\).`),
  o(r`Kutupsal koordinatta alan öğesi?`, r`r\,dr\,d\theta`, [r`dr\,d\theta`, r`r^2\,dr\,d\theta`, r`dx\,dy`], r`Jacobian r'dir. Halkalar dışarıda daha geniştir.`),
  o(r`\(x=r\cos\theta\), \(y=r\sin\theta\). \(x^2+y^2\)?`, r`r^2`, ["r", r`\theta`, "1"], r`Çember denklemi bu yüzden kutupta kolaydır.`),
  o(r`Üst yarı disk \(x^2+y^2\le 4\), \(y\ge 0\), alanı?`, r`2\pi`, [r`4\pi`, r`\pi`, "4"], r`Yarıçap 2, yarım daire: \(\frac12\pi\cdot 4\).`),
  o(r`\(\int_0^{\pi/2}\int_0^1 r\,dr\,d\theta\)?`, r`\dfrac{\pi}{4}`, [r`\dfrac{\pi}{2}`, "1", r`\dfrac12`], r`Çeyrek birim diskin alanı.`),
  o(r`\(D: 0\le x\le 1,\ 0\le y\le 1-x\). \(\iint 1\,dA\)?`, r`\dfrac12`, ["1", r`\dfrac13`, r`\dfrac14`], r`Dik üçgen, alan 1/2.`),
  o(r`Aynı üçgende \(\iint x\,dA\)?`, r`\dfrac16`, [r`\dfrac12`, r`\dfrac13`, r`\dfrac14`], r`\(\int_0^1\int_0^{1-x} x\,dy\,dx=\int_0^1 x(1-x)\,dx=1/2-1/3\).`),
  o(r`Negatif fonksiyonun çift integrali?`, "negatif olabilir", ["hep alan, pozitif", "sıfır", "tanımsız"], r`İşaretli hacim. Alan istiyorsan 1 entegre et, fonksiyonu değil.`),
  o(r`\(\int_0^1\int_0^2 1\,dx\,dy\) ile \(\int_0^2\int_0^1 1\,dy\,dx\)?`, "ikisi de 2", ["1 ve 2", "2 ve 1", "4 ve 2"], r`Aynı dikdörtgen. Sıra alanı değiştirmez.`),
  o(r`Çeyrek daire \(x\ge 0\), \(y\ge 0\), \(x^2+y^2\le 1\) için \(\theta\) sınırları?`, r`0 ile \pi/2`, [r`0 ile \pi`, r`0 ile 2\pi`, r`-\pi ile \pi`], r`Birinci bölge.`),
  o(r`\(r=2\cos\theta\) kartoid değil, hangi eğri?`, "merkezi (1,0) olan çember", ["birim çember", "doğru", "kardioid r=1+cos"], r`\(r^2=2r\cos\theta\), yani \(x^2+y^2=2x\).`),
  o(r`\(r\) unutulursa \(\int_0^{2\pi}\int_0^1 1\,dr\,d\theta\) kaç çıkar?`, r`2\pi`, [r`\pi`, "1", "0"], r`Doğru alan \(\pi\). Jacobian olmadan integral \(2\pi\) verir.`),
]);

const uclu = lesson({
  id: "c14-uclu",
  chapter: "c14",
  kind: "antrenman",
  title: "Üçlü integral",
  blurb: "Kutu, silindir, küre. Hacim öğesini doğru yaz.",
  sheet: "integ",
}, [
  o(r`\(\int_0^1\int_0^1\int_0^1 1\,dz\,dy\,dx\)?`, "1", ["3", r`\dfrac12`, "0"], r`Birim küpün hacmi.`),
  o(r`Aynı küpte \(\iiint z\,dV\)?`, r`\dfrac12`, ["1", r`\dfrac13`, "0"], r`\(\int_0^1 z\,dz=1/2\), taban alanı 1.`),
  o(r`Silindirik hacim öğesi?`, r`r\,dr\,d\theta\,dz`, [r`dr\,d\theta\,dz`, r`\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`, r`dx\,dy\,dz`], r`Taban kutupsal, yükseklik z.`),
  o(r`Küresel hacim öğesi?`, r`\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`, [r`\rho^2\,d\rho\,d\phi\,d\theta`, r`r\,dr\,d\theta\,dz`, r`\sin\phi\,d\rho\,d\phi\,d\theta`], r`İki Jacobian birden: \(\rho^2\) ve \(\sin\phi\).`),
  o(r`Yarıçapı R olan topun hacmi?`, r`\dfrac{4}{3}\pi R^3`, [r`\dfrac{4}{3}\pi R^2`, r`\pi R^3`, r`4\pi R^2`], r`Küresel integralle de bu çıkar. Kontrol sayısı olarak tut.`),
  o(r`\(x=\rho\sin\phi\cos\theta\) ifadesinde \(\phi\) nedir?`, "pozitif z ekseninden açı", ["xy düzleminde açı", "orijine uzaklık", "y ekseninden açı"], r`\(\theta\) yataydır, \(\phi\) aşağı doğru ölçülür, 0 ile \(\pi\) arası.`),
  o(r`Silindir \(x^2+y^2\le 1\), \(0\le z\le 1\) hacmi?`, r`\pi`, ["1", r`2\pi`, r`\dfrac{\pi}{2}`], r`Taban alanı \(\pi\), yükseklik 1.`),
  o(r`Bu silindirde \(\iiint (x^2+y^2)\,dV\)?`, r`\dfrac{\pi}{2}`, [r`\pi`, r`\dfrac{\pi}{4}`, "1"], r`\(\int_0^1 dz=1\), taban integrali birim diskte \(r^2\) idi, \(\pi/2\).`),
  o(r`Kürede \(\rho\) sınırları, yarıçap 2 ise?`, "0 ile 2", ["0 ile 4", "-2 ile 2", "0 ile \(\pi\)"], r`\(\rho\) uzaklığın kendisidir.`),
  o(r`Üst yarı küre \(z\ge 0\), yarıçap 1. \(\phi\) sınırları?`, r`0 ile \pi/2`, [r`0 ile \pi`, r`0 ile 2\pi`, r`-\pi/2 ile \pi/2`], r`Ekvatorun üstü.`),
  o(r`Tam kürede \(\phi\)?`, r`0 ile \pi`, [r`0 ile \pi/2`, r`0 ile 2\pi`, r`-\pi ile \pi`], r`Güney kutbuna kadar.`),
  o(r`Tam kürede \(\theta\)?`, r`0 ile 2\pi`, [r`0 ile \pi`, r`-\pi/2 ile \pi/2`, "0 ile 1"], r`Etrafında tam tur.`),
  o(r`\(z=1-x-y\) düzlemi altında, birinci sekizde, taban \(x\ge 0,y\ge 0,x+y\le 1\). Hacim?`, r`\dfrac16`, [r`\dfrac12`, r`\dfrac13`, "1"], r`\(\int_0^1\int_0^{1-x}(1-x-y)\,dy\,dx=1/6\).`),
  o(r`Simetrik bölgede tek fonksiyon \(f(x,y,z)=x\)?`, "integral 0", ["hacim", "1", "hesaplanamaz"], r`x, eksene göre tek. Bölge simetrikse integral sıfırdır.`),
  o(r`Kartezyen \(dV\)?`, r`dx\,dy\,dz`, [r`r\,dr\,d\theta\,dz`, r`\rho^2\sin\phi\,d\rho\,d\phi\,d\theta`, r`dr\,d\theta`], r`Sıra değişebilir, öğe budur.`),
  o(r`\(r=0\) silindir eksenidir. Jacobian orada sıfır. İntegral bozulur mu?`, "hayır, tek doğru hacmi değiştirmez", ["evet, integral yok", "sadece \(\theta\) yüzünden", "r baştan 1 alınır"], r`Tek bir ışının alanı sıfırdır.`),
  o(r`Küresel koordinatta \(x^2+y^2+z^2\)?`, r`\rho^2`, ["\(\rho\)", r`\rho\sin\phi`, "r"], r`\(\rho\) tanımı gereği uzaklık.`),
  o(r`Silindirik koordinatta \(z\)?`, "z", ["r", r`\rho\cos\phi`, "0"], r`Silindir, z'yi olduğu gibi bırakır.`),
  o(r`Koninin içi \(0\le z\le 1\), \(x^2+y^2\le z^2\). Hangi koordinat doğal?`, "silindirik", ["küresel zorunlu", "sadece kartezyen", "kutup yetmez"], r`Taban yarıçapı z ile değişir. \(r\) 0'dan z'ye.`),
  o(r`Yarıçapı 1 olan üst yarı kürenin hacmi?`, r`\dfrac{2}{3}\pi`, [r`\dfrac{4}{3}\pi`, r`\dfrac{\pi}{3}`, r`2\pi`], r`Tam küre \(4\pi/3\), yarısı.`),
]);

export const chapter14 = [cift, uclu];
