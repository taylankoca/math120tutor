const p = (text) => ({ type: "p", text });
const h = (text) => ({ type: "h", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });

export const study10 = {
  "s10-nokta": {
    kicker: "10.2",
    title: "Ok, boy, açı",
    blocks: [
      p("Vektör, yönlü bir oktur. Toplama bileşen bileşendir. Boy, Pisagor'dur: karelerin toplamının kökü."),
      formula("u\\cdot v=|u||v|\\cos\\theta"),
      why("Çarpım sıfırsa açı diktir. Çarpım pozitifse açı dar, negatifse geniştir. İzdüşüm, bir okun öteki üzerindeki paralel parçasıdır: \\((u\\cdot v / v\\cdot v)\\, v\\). Kalan, \\(u\\) eksi bu parça, diktir."),
    ],
  },
  "s10-capraz": {
    kicker: "10.3",
    title: "Alan",
    blocks: [
      p("Çapraz çarpım, iki oku da dik kesen bir oktur. Boyu, o iki okun gerdiği paralelkenarın alanıdır. Üçgen, bunun yarısıdır."),
      formula("u\\times v=\\begin{vmatrix} i&j&k\\\\ u_1&u_2&u_3\\\\ v_1&v_2&v_3\\end{vmatrix}"),
      why("Dik üçgende alan, iki dik kenarın çarpımının yarısıdır. Çapraz çarpımla da aynı sayı çıkmalı. Çıkmıyorsa bir bileşen işareti kaçmıştır."),
      h("Dört nokta"),
      p("A, B, C, D aynı düzlemdeyse AB, AC, AD kenarlarının gerdiği hacim sıfırdır: \\(AB\\cdot(AC\\times AD)=0\\)."),
    ],
  },
  "s10-duzlem": {
    kicker: "10.4 · 10.5",
    title: "Doğru ve düzlem",
    blocks: [
      p("Doğru, bir noktadan bir yön vektörü boyunca gider: \\(r(t)=P+t\\, d\\). Düzlem, bir noktadan bir normale diktir: \\(n\\cdot(r-P)=0\\)."),
      formula("a(x-x_0)+b(y-y_0)+c(z-z_0)=0"),
      why("Bölüm 13'te normal, elle verilmez. Yüzeyin gradyanı olur. Buradaki düzlem dili, teğet düzlemin dilidir."),
      p("Kuadrik yüzey, ikinci derece denklemdir: elipsoid, paraboloit, koni, silindir. Bir değişken eksikse silindirdir; eksen, eksik değişkenin eksenidir."),
    ],
  },
};
