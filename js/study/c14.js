const p = (text) => ({ type: "p", text });
const h = (text) => ({ type: "h", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });
const warn = (text) => ({ type: "warn", text });
const ex = (title, steps) => ({ type: "example", title, steps });

export const study14 = {
  "s14-cift": {
    kicker: "15.1 · 15.2",
    title: "Çift integral",
    blocks: [
      p("Çift integral, yüzeyin altındaki işaretli hacimdir. Fonksiyon 1 ise çıkan sayı alanın kendisidir. Riemann toplamı, tabanı küçük dikdörtgen, yüksekliği fonksiyon olan kutuları toplar."),
      formula("\\iint_D f(x,y)\\,dA=\\int_a^b\\int_{g(x)}^{h(x)} f(x,y)\\,dy\\,dx"),
      why("İç integral, bir \\(x\\) şeridindeki alanı hesaplar. Dış integral şeritleri yan yana dizer. Sınırlar, bölgenin resminden okunur."),
      h("Sıra"),
      p("Sürekli fonksiyonda sıra değeri değiştirmez. Değiştirmek, bölgeyi öteki yönden dilimlemektir. \\(0\\le y\\le x\\le 1\\) üçgeninde \\(dy\\,dx\\) kolaysa, \\(dx\\,dy\\) için \\(y\\) dışarıda 0'dan 1'e, \\(x\\) içeride \\(y\\)'den 1'e gider."),
      ex("\\(\\int_0^1\\int_0^x 1\\,dy\\,dx\\)", [
        "İçten \\(x\\) çıkar.",
        "\\(\\int_0^1 x\\,dx=1/2\\).",
        "Bu, köşegenin altındaki üçgenin alanıdır.",
      ]),
      warn("İç sınırda dış değişken durabilir. Dış sınır sayı olmalıdır. İçeride \\(x\\)'in sınırında \\(x\\) görürsen sıra karışmıştır."),
    ],
  },
  "s14-kutup": {
    kicker: "15.4",
    title: "Kutupsal",
    blocks: [
      p("Bölge çember, halka ya da dilimse kartezyen sınırlar kök olur. Kutupta çember \\(r=\\) sabittir."),
      formula("x=r\\cos\\theta,\\quad y=r\\sin\\theta,\\quad dA=r\\,dr\\,d\\theta"),
      why("\\(r\\) Jacobian'dır. Dış halka, iç halkadan daha uzundur; alan öğesi \\(r\\) ile şişer. Unutursan birim diskin alanı \\(\\pi\\) yerine \\(2\\pi\\) çıkar."),
      ex("Birim diskte \\(\\iint(x^2+y^2)\\,dA\\)", [
        "\\(x^2+y^2=r^2\\), öğe \\(r\\,dr\\,d\\theta\\).",
        "\\(\\int_0^{2\\pi}\\int_0^1 r^3\\,dr\\,d\\theta=2\\pi\\cdot\\dfrac{1}{4}=\\dfrac{\\pi}{2}\\).",
      ]),
      p("Çeyrek dairede \\(\\theta\\), \\(0\\) ile \\(\\pi/2\\) arasındadır. Tam tur \\(0\\) ile \\(2\\pi\\). \\(r=2\\cos\\theta\\), merkezi \\((1,0)\\) ve yarıçapı 1 olan çemberdir: denklemi \\(x^2+y^2=2x\\)."),
    ],
  },
  "s14-uclu": {
    kicker: "15.5 · 15.6",
    title: "Üçlü integral, silindir, küre",
    blocks: [
      p("Üçlü integral hacim ölçer. Fonksiyon 1 ise çıkan sayı bölgenin hacmidir. Kartezyen öğe \\(dx\\,dy\\,dz\\) dir; sıra, dilimlemeye göre değişir."),
      h("Silindirik"),
      formula("dV=r\\,dr\\,d\\theta\\,dz"),
      why("Taban kutupsaldır, yükseklik \\(z\\) olarak kalır. \\(x^2+y^2\\) görürsen ve bölge bir silindir ya da koniyse bu koordinat doğaldır."),
      h("Küresel"),
      formula("\\begin{aligned} x&=\\rho\\sin\\phi\\cos\\theta\\\\ y&=\\rho\\sin\\phi\\sin\\theta\\\\ z&=\\rho\\cos\\phi\\end{aligned}\\qquad dV=\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta"),
      p("\\(\\rho\\) orijine uzaklıktır. \\(\\phi\\), pozitif \\(z\\) ekseninden aşağı ölçülür, \\(0\\) ile \\(\\pi\\) arasındadır. \\(\\theta\\) yatay turdur, \\(0\\) ile \\(2\\pi\\). Üst yarı kürede \\(\\phi\\) yalnız \\(0\\) ile \\(\\pi/2\\) gider."),
      ex("Yarıçap \\(R\\) olan top", [
        "\\(\\int_0^{2\\pi}\\int_0^{\\pi}\\int_0^{R}\\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta\\).",
        "\\(\\rho\\) integrali \\(R^3/3\\). \\(\\phi\\) integrali \\(2\\). \\(\\theta\\) integrali \\(2\\pi\\).",
        "Hacim \\(\\dfrac{4}{3}\\pi R^3\\). Üst yarı, bunun yarısıdır.",
      ]),
      warn("\\(\\sin\\phi\\) unutulursa hacim bozulur. \\(\\phi=0\\) kuzey kutbudur, \\(\\phi=\\pi/2\\) ekvatordur. Bunu ters koyan hesap, yarı küreyi tam küre sanır."),
    ],
  },
};
