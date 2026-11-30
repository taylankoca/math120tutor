import { lesson, row } from "../lesson.js";
import { r } from "../util.js";

const o = row;

const ekstrem = lesson({
  id: "c13-ekstrem",
  chapter: "c13",
  kind: "antrenman",
  title: "Tepe ve çukur",
  blurb: "İki kısmi türev birden sıfır. Hessian eyer ile çukuru ayırır.",
  sheet: "ext",
}, [
  o(r`İçeride yerel uç için ilk şart?`, r`f_x=0 ve f_y=0`, [r`f_{xx}=0`, r`|\nabla f|=1`, "H=0"], r`Kritik noktada gradyan sıfırdır. Yokuş yoktur.`),
  o(r`\(f(x,y)=x^2+y^2\). Tek kritik nokta?`, "(0,0)", ["(1,1)", "(0,1)", "yok"], r`\(2x=0\), \(2y=0\).`),
  o(r`Bu noktada fonksiyon ne yapar?`, "yerel minimum", ["yerel maksimum", "eyer", "bilinemez"], r`\(H=4>0\) ve \(f_{xx}=2>0\). Değer 0, başka her yer pozitif.`),
  o(r`\(f(x,y)=x^2-y^2\) için \((0,0)\)?`, "eyer", ["yerel minimum", "yerel maksimum", "kritik değil"], r`\(H=2\cdot(-2)-0=-4<0\).`),
  o(r`\(H>0\) ve \(f_{xx}<0\) ise?`, "yerel maksimum", ["yerel minimum", "eyer", "test susar"], r`İki yönde de aşağı bükülür.`),
  o(r`\(H=0\) ise test ne der?`, "karar veremez", ["mutlaka eyer", "mutlaka minimum", "kritik değildir"], r`Başka yola bakılır. Tek başına Hessian susar.`),
  o(r`\(f(x,y)=x^2+y^2+2x\). Kritik nokta?`, "(-1,0)", ["(1,0)", "(0,0)", "(2,0)"], r`\(2x+2=0\), \(2y=0\).`),
  o(r`Bu noktadaki değer?`, "-1", ["0", "1", "2"], r`\((x+1)^2+y^2-1\). Tepe değil çukur, değer \(-1\).`),
  o(r`\(f(x,y)=x^3+y^3-3xy\). \(f_x\)?`, r`3x^2-3y`, [r`3x^2-3x`, r`x^2-y`, r`3y^2-3x`], r`\(x^3\) ve \(-3xy\) türevleri.`),
  o(r`Bu fonksiyonun kritik noktaları?`, "(0,0) ve (1,1)", ["sadece (0,0)", "(1,0) ve (0,1)", "(1,-1)"], r`\(y=x^2\), \(x=y^2\) gerçel çözümü yalnız bu ikisi.`),
  o(r`\((0,0)\) noktasında Hessian?`, "negatif, eyer", ["pozitif, minimum", "pozitif, maksimum", "sıfır"], r`\(f_{xx}=6x\), \(f_{yy}=6y\), \(f_{xy}=-3\). \(H=0-9=-9\).`),
  o(r`\((1,1)\) noktasında ne var?`, "yerel minimum, değer -1", ["yerel maksimum", "eyer", "değer 1"], r`\(H=36-9>0\), \(f_{xx}=6>0\). \(f(1,1)=-1\).`),
  o(r`Kapalı ve sınırlı bölgede sürekli fonksiyon?`, "maksimum ve minimum alır", ["sadece kritik noktada alır", "hiç almayabilir", "sadece sınırda alır"], r`Uç değer teoremi. Adaylar: iç kritik noktalar ve sınır.`),
  o(r`\(f=x^2+y^2\) karesi \([0,1]\times[0,1]\). Maksimum?`, "2", ["1", "0", r`\sqrt 2`], r`İçeride kritik nokta yok. Köşelerden (1,1) en büyük.`),
  o(r`Aynı karede minimum?`, "0", ["1", "2", r`\dfrac12`], r`\((0,0)\) köşesi.`),
  o(r`\(f=x+y\) aynı karede maksimum?`, "2", ["1", "0", r`\sqrt 2`], r`Gradyan \(\langle 1,1\rangle\) hiç sıfır olmaz. En büyük köşede, x ve y en büyükken.`),
  o(r`Sınırda uç ararken sınır neye dönüşür?`, "tek değişkenli fonksiyon", ["yeni bir gradyan", "Hessian", "kutupsal integral"], r`Kenarı parametrize et, MATH 119 ucuna bak.`),
  o(r`\(f(x,y)=4-x^2-y^2\). \((0,0)\)?`, "yerel maksimum", ["yerel minimum", "eyer", "kritik değil"], r`\(H=4>0\) ama \(f_{xx}=-2<0\). Tepe.`),
  o(r`Yerel minimum, global minimum demek midir?`, "hayır", ["evet", "sadece H>0 ise", "sınırda evet"], r`Çukur, bölgenin en dibi olmak zorunda değil. Sınırı ayrıca tara.`),
  o(r`Gradyan hiç sıfır olmuyorsa açık bölgede yerel uç?`, "yoktur", ["sınırda vardır", "H ile bulunur", "her noktada vardır"], r`Yokuş varsa o noktada tepe durmaz.`),
]);

const lagrange = lesson({
  id: "c13-lagrange",
  chapter: "c13",
  kind: "antrenman",
  title: "Lagrange",
  blurb: "Kısıt bir düzey eğrisidir. İki gradyan paralel olur.",
  sheet: "ext",
}, [
  o(r`\(g(x,y)=c\) üzerinde uç ararken neden \(\nabla f=\lambda\nabla g\)?`, "ikisi de kısıta dik", ["Hessian sıfır", "kısmi türevler eşit", "λ her zaman 1"], r`Kısıt üzerinde teğet yönde \(D_u f=0\). O yüzden \(\nabla f\) de normaldir, \(\nabla g\) ile aynı doğrultudadır.`),
  o(r`Sistemde kaç denklem vardır, tek kısıtta?`, "kısıt artı gradyan denklemleri", ["sadece λ=0", "sadece f=0", "bir tane"], r`İki (veya üç) bileşen ve bir de \(g=c\). λ da bilinmeyendir.`),
  o(r`\(f=x+y\), kısıt \(x^2+y^2=1\). Hangi çift?`, r`x=y`, [r`x=-y her çözümde`, "x=0", "y=1"], r`\(\langle 1,1\rangle=\lambda\langle 2x,2y\rangle\) yüzünden x=y.`),
  o(r`Bu kısıtta \(f\)'nin maksimumu?`, r`\sqrt 2`, ["1", "2", r`\dfrac{1}{\sqrt 2}`], r`\(x=y=\pm 1/\sqrt 2\). Toplam \(\sqrt 2\) veya \(-\sqrt 2\).`),
  o(r`Minimumu?`, r`-\sqrt 2`, ["0", "-1", r`-\dfrac12`], r`Ters köşe.`),
  o(r`\(f=xy\), kısıt \(x^2+y^2=1\). Maksimum?`, r`\dfrac12`, ["1", r`\sqrt 2`, "0"], r`\(y=2\lambda x\), \(x=2\lambda y\). \(x=\pm 1/\sqrt 2\), \(y=x\) iken çarpım \(1/2\).`),
  o(r`Aynı problemin minimumu?`, r`-\dfrac12`, [r`\dfrac12`, "0", "-1"], r`\(y=-x\) çözümleri. Çarpım negatif.`),
  o(r`\(f=x^2+y^2\), kısıt \(x+y=1\). Minimum?`, r`\dfrac12`, ["1", "0", r`\sqrt 2`], r`\(\langle 2x,2y\rangle=\lambda\langle 1,1\rangle\), x=y=1/2. Değer \(1/2\). Doğru sınırsız, maksimum yok.`),
  o(r`Bu minimum nokta?`, r`\left(\dfrac12,\dfrac12\right)`, ["(1,0)", "(0,1)", "(1,1)"], r`Kısıt üzerinde orijine en yakın nokta.`),
  o(r`λ neyi ölçer?`, "kısıt kıpırdayınca f'nin hızını", ["Hessian'ı", "yay uzunluğunu", "daima f'nin değerini"], r`Anlamı çarpan. Sınavda çoğu zaman kendisi sorulmaz, nokta sorulur.`),
  o(r`\(\nabla g=0\) olan bir kısıt noktasında yöntem?`, "ayrı kontrol edilir", ["otomatik maksimumdur", "λ=1 konur", "atlanır"], r`Paralelilik, sıfır vektöre bölünemez. O nokta aday listesine elle girer.`),
  o(r`\(f=x+2y\), kısıt \(x^2+y^2=1\). \(\nabla f\)?`, r`\langle 1,2\rangle`, [r`\langle 2,1\rangle`, r`\langle x,2y\rangle`, r`\langle 1,1\rangle`], r`Kısmi türevler sabit.`),
  o(r`Bu problemde birim artış yönü ile kısıt normali aynı doğrultuda. Maksimum değer?`, r`\sqrt 5`, ["5", "3", "1"], r`Cauchy: \(x+2y\le\sqrt{1+4}\sqrt{x^2+y^2}=\sqrt 5\). Nokta \(\langle 1,2\rangle/\sqrt 5\).`),
  o(r`İki kısıt varsa kaç çarpan?`, "iki", ["bir", "üç", "sıfır"], r`\(\nabla f=\lambda\nabla g+\mu\nabla h\). MATH 120'de tek kısıt esas olandır.`),
  o(r`Kapalı disk \(x^2+y^2\le 1\) üzerinde \(f=x+y\). İçeride kritik nokta var mı?`, "yok", ["(0,0)", "(1,0)", "her yer"], r`Gradyan \(\langle 1,1\rangle\) sıfır olmaz. Uçlar çemberdedir, Lagrange işi.`),
  o(r`Aynı diskte maksimum?`, r`\sqrt 2`, ["1", "2", r`1/\sqrt 2`], r`İçeride daha büyük yok. Çemberdeki Lagrange sonucu diskin de sonucudur.`),
  o(r`\(f=x^2+y^2+z^2\), kısıt \(x+y+z=1\). Minimum nokta?`, r`\left(\dfrac13,\dfrac13,\dfrac13\right)`, ["(1,0,0)", "(0,0,1)", "(1,1,1)"], r`\(\langle 2x,2y,2z\rangle=\lambda\langle 1,1,1\rangle\). Üç koordinat eşit.`),
  o(r`Bu minimum değer?`, r`\dfrac13`, ["1", r`\dfrac19`, "3"], r`Üç tane \((1/3)^2\).`),
  o(r`Lagrange adayı bulunduktan sonra maksimum mu minimum mu?`, "adayların f değerine bak", ["λ pozitifse maksimum", "H ile", "hep maksimum"], r`Kısıt kapalı ve sınırlıysa en büyük f maksimum, en küçük f minimumdur.`),
  o(r`Tahtadaki cümleyle Lagrange'ın bağı?`, "düzeye teğet yönde türev sıfırdır", ["gradyan hep sıfırdır", "kısmi türevler eşit olmak zorunda", "integral gerekir"], r`Kısıt üzerinde kıpırdayınca f değişmiyorsa \(\nabla f\) teğete diktir, yani \(\nabla g\)'ye paraleldir.`),
]);

export const chapter13 = [ekstrem, lagrange];
