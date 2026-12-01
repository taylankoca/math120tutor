const p = (text) => ({ type: "p", text });
const h = (text) => ({ type: "h", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });
const warn = (text) => ({ type: "warn", text });
const ex = (title, steps) => ({ type: "example", title, steps });

export const study13 = {
  "s13-kritik": {
    kicker: "14.1",
    title: "Tepe, çukur, eyer",
    blocks: [
      p("Yerel uçta yokuş yoktur. İki kısmi türev birden sıfırdır, yani gradyan sıfır vektördür. Bu noktalara kritik nokta denir."),
      formula("H=f_{xx}f_{yy}-(f_{xy})^2"),
      p("\\(H>0\\) ve \\(f_{xx}>0\\): yerel minimum. \\(H>0\\) ve \\(f_{xx}<0\\): yerel maksimum. \\(H<0\\): eyer, bir yönde tepe bir yönde çukur. \\(H=0\\): test susar."),
      why("Tek değişkende \\(f''\\) işareti tepeyi çukurdan ayırırdı. Burada iki yön birden var. Hessian, o iki eğriliğin çarpımından karma terimi düşer."),
      ex("\\(f=x^3+y^3-3xy\\)", [
        "\\(f_x=3x^2-3y=0\\), \\(f_y=3y^2-3x=0\\). Yani \\(y=x^2\\) ve \\(x=y^2\\).",
        "Gerçel çözüm yalnız \\((0,0)\\) ve \\((1,1)\\).",
        "\\(f_{xx}=6x\\), \\(f_{yy}=6y\\), \\(f_{xy}=-3\\).",
        "\\((0,0)\\): \\(H=-9<0\\), eyer.",
        "\\((1,1)\\): \\(H=27>0\\), \\(f_{xx}=6>0\\), yerel minimum. Değer \\(-1\\).",
      ]),
      warn("Yerel minimum, bölgenin en küçük değeri demek değildir. Sınır daha küçük olabilir."),
    ],
  },
  "s13-sinir": {
    kicker: "14.2",
    title: "Kapalı bölge",
    blocks: [
      p("Sürekli bir fonksiyon, kapalı ve sınırlı bir kümede en büyük ve en küçük değerini alır. Adaylar iki yerden gelir: bölgenin içindeki kritik noktalar, ve sınır."),
      h("Sınır"),
      p("Kenarı tek değişkene indir. Kareyse dört kenar ayrı ayrı. Çemberse \\(x=\\cos t\\), \\(y=\\sin t\\) koy, elde kalan \\(t\\) fonksiyonunun uçlarına bak."),
      ex("\\(f=x^2+y^2\\) karesi \\([0,1]\\times[0,1]\\)", [
        "\\(\\nabla f=\\langle 2x,2y\\rangle=0\\) yalnız orijinde. Orijin karenin köşesi, açık içte değil.",
        "Köşeler: \\((0,0)\\to 0\\), \\((1,0)\\to 1\\), \\((0,1)\\to 1\\), \\((1,1)\\to 2\\).",
        "Kenarlarda, mesela \\(y=0\\) ve \\(0\\le x\\le 1\\), fonksiyon \\(x^2\\) olur; ucu yine köşededir.",
        "Minimum 0, maksimum 2.",
      ]),
    ],
  },
  "s13-lagrange": {
    kicker: "14.3",
    title: "Lagrange",
    blocks: [
      p("Kısıt \\(g(x,y)=c\\), bir düzey eğrisidir. O eğri üzerinde yürürken \\(f\\) uç değerdeyse, teğet yönde \\(f\\)'nin değişim hızı sıfırdır. Bölüm 13 bunu söylemişti: teğet, \\(\\nabla f\\)'ye diktir. Aynı teğet \\(\\nabla g\\)'ye de diktir. İki normal paraleldir."),
      formula("\\nabla f=\\lambda\\nabla g,\\qquad g(x,y)=c"),
      why("\\(\\lambda\\) sadece orantı sabitidir. Çöz, noktaları bul, \\(f\\) değerlerini kıyasla. Kapalı ve sınırlı kısıtta en büyük değer maksimum, en küçüğü minimumdur."),
      ex("\\(f=x+y\\) çemberi \\(x^2+y^2=1\\)", [
        "\\(\\langle 1,1\\rangle=\\lambda\\langle 2x,2y\\rangle\\) ve \\(x^2+y^2=1\\).",
        "\\(x=y\\). O zaman \\(2x^2=1\\), \\(x=\\pm 1/\\sqrt 2\\).",
        "Değerler \\(\\sqrt 2\\) ve \\(-\\sqrt 2\\).",
      ]),
      ex("\\(f=x^2+y^2\\) doğrusu \\(x+y=1\\)", [
        "\\(\\langle 2x,2y\\rangle=\\lambda\\langle 1,1\\rangle\\). Demek \\(x=y\\), kısıttan \\(x=y=1/2\\).",
        "Değer \\(1/2\\). Bu, doğrunun orijine en yakın noktasının uzaklığının karesidir.",
        "Doğru sınırsız. Maksimum yoktur, sadece minimum vardır.",
      ]),
      warn("\\(\\nabla g=0\\) olan bir kısıt noktası yöntemin kör noktasıdır. Varsa elle listeye yaz. İki kısıt varsa iki çarpan vardır: \\(\\nabla f=\\lambda\\nabla g+\\mu\\nabla h\\)."),
    ],
  },
};
