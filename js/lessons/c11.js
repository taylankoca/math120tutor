import { lesson, row } from "../lesson.js";
import { r } from "../util.js";

const o = row;

const egri = lesson({
  id: "c11-egri",
  chapter: "c11",
  kind: "antrenman",
  title: "Uzay eğrisi",
  blurb: "Konum, hız, sürat, yay uzunluğu.",
  sheet: "curve",
}, [
  o(r`\(r(t)=\langle t, t^2, 0\rangle\). Hız vektörü?`, r`\langle 1, 2t, 0\rangle`, [r`\langle t, t^2, 0\rangle`, r`\langle 0, 2, 0\rangle`, r`\langle 1, t, 0\rangle`], r`Bileşen bileşen türev.`),
  o(r`Aynı eğride \(t=1\) anındaki hız?`, r`\langle 1, 2, 0\rangle`, [r`\langle 1, 1, 0\rangle`, r`\langle 0, 2, 0\rangle`, r`\langle 1, 2, 1\rangle`], r`\(2t=2\).`),
  o(r`\(r(t)=\langle \cos t, \sin t, t\rangle\). Sürat?`, r`\sqrt 2`, ["1", "2", "t"], r`\(|r'|=\sqrt{\sin^2 t+\cos^2 t+1}=\sqrt 2\).`),
  o(r`Bu helisin \(0\le t\le 2\pi\) yay uzunluğu?`, r`2\pi\sqrt 2`, [r`2\pi`, r`\sqrt 2`, r`\pi\sqrt 2`], r`Sürat sabit. Uzunluk sürat çarpı süre.`),
  o(r`\(r(t)=\langle 3t, 0, 4t\rangle\). Sürat?`, "5", ["7", "12", "25"], r`\(\sqrt{9+16}=5\).`),
  o(r`Aynı doğru parçasının \(0\le t\le 2\) uzunluğu?`, "10", ["5", "20", "7"], r`Sabit sürat 5, süre 2.`),
  o(r`Konum \(r(t)\), hız \(v(t)\) ise ivme?`, r`v'(t)`, [r`|v(t)|`, r`r(t)`, "0"], r`İvme, hızın türevidir.`),
  o(r`\(r(t)=\langle t, 3, t^2\rangle\). İvme?`, r`\langle 0, 0, 2\rangle`, [r`\langle 1, 0, 2t\rangle`, r`\langle 0, 0, t\rangle`, r`\langle 1, 3, 2\rangle`], r`Hız \(\langle 1,0,2t\rangle\), bir türev daha.`),
  o(r`Sürat ile hız arasındaki fark?`, "sürat boydur, hız vektördür", ["ikisi de skaler", "ikisi de aynı", "sürat türevidir"], r`\(|r'(t)|\) sürat. Yön, hız vektöründedir.`),
  o(r`\(r(t)=\langle e^t, e^{-t}, 0\rangle\). \(t=0\) hızı?`, r`\langle 1, -1, 0\rangle`, [r`\langle 1, 1, 0\rangle`, r`\langle 0, 0, 0\rangle`, r`\langle e, -e, 0\rangle`], r`\(\langle e^t, -e^{-t}, 0\rangle\) içine 0.`),
  o(r`Bir eğri \(t\) ile parametrize. Yay uzunluğu integrali?`, r`\int |r'(t)|\,dt`, [r`\int |r(t)|\,dt`, r`\int r'(t)\,dt`, r`|r(b)-r(a)|`], r`Küçük adımların boyları toplanır. Düz doğru hariç, uçlar arası mesafe daha kısadır.`),
  o(r`\(r(t)=\langle \cos t, \sin t, 0\rangle\), \(0\le t\le \pi\). Uzunluk?`, r`\pi`, [r`2\pi`, "1", "2"], r`Birim çemberde yarım tur.`),
  o(r`Aynı çemberde hız, konuma dik mi?`, "evet", ["hayır", "sadece t=0", "sürat değişince"], r`\(r\cdot r'=0\). Boy sabit kaldıkça hız teğettir, yarıçapa diktir.`),
  o(r`\(r(t)=\langle t, t, t\rangle\) eğrisi geometrik olarak ne?`, "doğru", ["çember", "helis", "parabol"], r`Yön vektörü \(\langle 1,1,1\rangle\) sabit.`),
  o(r`Bu doğrunun sürati?`, r`\sqrt 3`, ["1", "3", r`\sqrt 2`], r`\(\sqrt{1+1+1}\).`),
  o(r`\(r(2)=\langle 1, 0, 0\rangle\) ve \(r'(2)=\langle 0, 1, 0\rangle\). Teğet doğrunun bir noktası ve yönü?`, r`nokta (1,0,0), yön (0,1,0)`, ["nokta (0,1,0), yön (1,0,0)", "nokta (2,0,0)", "yön (1,0,0)"], r`Teğet, o andaki konumdan hız yönüne gider.`),
  o(r`Parametre değişince yay uzunluğu değişir mi?`, "hayır", ["evet, iki katına çıkar", "sadece hız değişirse", "integral bozulur"], r`Uzunluk eğrinin kendisindedir. Parametre sadece adımları sayar.`),
  o(r`\(r(t)=\langle \sin t, \cos t, 0\rangle\). \(t=0\) konum?`, r`\langle 0, 1, 0\rangle`, [r`\langle 1, 0, 0\rangle`, r`\langle 0, 0, 1\rangle`, r`\langle 1, 1, 0\rangle`], r`\(\sin 0=0\), \(\cos 0=1\).`),
  o(r`Hız sıfırsa o anda ne denir?`, "duruyor", ["sürat 1", "ivme sıfır", "eğri kırık"], r`\(|r'|=0\). Teğet yönü o an tarif edilemeyebilir.`),
  o(r`\(r(t)=\langle t^2, t^3\rangle\), \(t=0\). Hız?`, r`\langle 0, 0\rangle`, [r`\langle 2, 3\rangle`, r`\langle 1, 0\rangle`, r`\langle 0, 1\rangle`], r`\(r'=\langle 2t, 3t^2\rangle\). Sivri uç: hız sıfır, eğri kendi üzerine katlanır.`),
]);

export const chapter11 = [egri];
