const p = (text) => ({ type: "p", text });
const h = (text) => ({ type: "h", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });
const warn = (text) => ({ type: "warn", text });
const ex = (title, steps) => ({ type: "example", title, steps });

export const study12 = {
  "s12-fonk": {
    kicker: "12.1 · 12.2",
    title: "Birden fazla değişken",
    blocks: [
      p("Tek değişkenli fonksiyonda girdi bir sayı, çıktı bir sayıdır. Burada girdi bir nokta. \\(f(x,y)\\) düzlemdeki her noktaya bir yükseklik verir; grafik bir yüzeydir. \\(f(x,y,z)\\) ise uzaydaki her noktaya bir sayı verir: sıcaklık, basınç, \\(x^2+y^2+z^2\\) gibi bir uzaklığın karesi."),
      h("Düzey eğrisi"),
      p("Yüksekliği sabit tut. \\(f(x,y)=c\\) bir eğridir. Haritadaki eşyükselti çizgisi budur. Üç değişkende \\(f(x,y,z)=c\\) bir yüzeydir. Tahtadaki küre \\(x^2+y^2+z^2=6\\), \\(f=x^2+y^2+z^2\\) fonksiyonunun 6 düzeyidir."),
      why("Grafik ile düzey karışmasın. \\(z=g(x,y)\\) yüzeyi, fonksiyonun grafiğidir. \\(F(x,y,z)=c\\) ise fonksiyonun bir düzeyidir. Kürenin grafiği dört boyutlu olurdu; tahtada çizilen, düzey yüzeyidir."),
      h("Limit"),
      p("Noktaya hangi yoldan gelirsen gel, aynı sayı çıkıyorsa limit odur. Eksenlerde 0, köşegende 1 çıkıyorsa limit yoktur. Süreklilik, limitin fonksiyon değerine eşit olmasıdır."),
    ],
  },
  "s12-kismi": {
    kicker: "12.3 · 12.5",
    title: "Kısmi türev ve zincir",
    blocks: [
      p("Kısmi türev, bir eksen boyunca yokuştur. \\(y\\)'yi sayı gibi tut, \\(x\\)'e göre türev al: bu \\(f_x\\) veya \\(f_1\\)."),
      formula("f_x(a,b)=\\lim_{h\\to 0}\\frac{f(a+h,b)-f(a,b)}{h}"),
      why("Tanım, MATH 119 türevinin kendisidir. Sadece komşu noktalar yatay gider, \\(y\\) kımıldamaz."),
      ex("Tahta: \\(f(x,y)=x^2 y\\), nokta \\((-1,-1)\\)", [
        "\\(f_x=2xy\\). Noktada \\(2(-1)(-1)=2\\).",
        "\\(f_y=x^2\\). Noktada \\(1\\).",
        "İleride gradyan bunları yan yana koyar: \\(\\langle 2,1\\rangle\\).",
      ]),
      h("Zincir"),
      p("\\(z\\), \\(x\\) ve \\(y\\)'ye bağlı; \\(x\\) ve \\(y\\) de \\(t\\)'ye bağlıysa yokuşlar çarpılır."),
      formula("\\frac{dz}{dt}=f_x\\frac{dx}{dt}+f_y\\frac{dy}{dt}"),
      why("İki yol var: doğrudan \\(x\\) üzerinden, bir de \\(y\\) üzerinden. İkisi toplanır. Ağaç çizen tahta tam olarak bu iki kolu sayar."),
      p("İki bağımsız değişken varsa kısmi yazılır. \\(w=f(x,y)\\), \\(x=x(s,t)\\), \\(y=y(s,t)\\) ise \\(\\partial w/\\partial s = f_x x_s + f_y y_s\\). Öteki değişken tutulur."),
    ],
  },
  "s12-duzlem": {
    kicker: "12.6",
    title: "Teğet düzlem",
    blocks: [
      p("Türevlenebilir yüzey, noktaya çok yakından bakınca düzdür. O düzlem teğet düzlemdir. Doğrusal yaklaşım, fonksiyonun yerine bu düzlemi koymaktır."),
      formula("z=g(a,b)+g_x(a,b)(x-a)+g_y(a,b)(y-b)"),
      why("Sabit terim yüksekliği tutar. \\(g_x\\), \\(x\\) yönündeki yokuştur; bir adım \\((x-a)\\) kadar gidince yükseklik o kadar değişir."),
      h("Düzey yüzeyi"),
      p("Yüzey \\(F(x,y,z)=c\\) diye verildiyse, normal gradyandır. Düzlem, bu normale dik olan bütün yönlerdir."),
      formula("\\nabla F(P_0)\\cdot\\langle x-x_0,\\, y-y_0,\\, z-z_0\\rangle=0"),
      ex("Tahta: \\(x^2+y^2+z^2=6\\), nokta \\((1,-1,2)\\)", [
        "\\(F=x^2+y^2+z^2-6\\). \\(\\nabla F=\\langle 2x,2y,2z\\rangle\\), noktada \\(\\langle 2,-2,4\\rangle\\).",
        "\\(2(x-1)-2(y+1)+4(z-2)=0\\).",
        "Sadeleştir: \\(x-y+2z=6\\).",
        "Kontrol: noktanın kendisi \\(1-(-1)+4=6\\) verir, düzlemdedir.",
      ]),
      warn("Grafik mi, düzey mi? \\(z=g(x,y)\\) ise normal \\(\\langle -g_x,-g_y,1\\rangle\\) diye de yazılır. Küre düzeydir; yukarıdaki \\(F\\) formülü onun içindir."),
    ],
  },
  "s12-gradyan": {
    kicker: "12.7 · tahta",
    title: "Gradyan",
    blocks: [
      p("Gradyan, kısmi türevlerin vektörüdür. İki değişkende \\(\\langle f_x, f_y\\rangle\\), üç ve daha fazlasında hepsi."),
      formula("\\nabla f(x_1,\\ldots,x_n)=\\langle f_1,\\ldots,f_n\\rangle"),
      formula("\\nabla f(x,y,z)=\\langle f_x, f_y, f_z\\rangle"),
      why("Tahta bunu “üç veya daha çok değişken” diye yazar. Her bileşen, o eksendeki yokuştur. Vektörün kendisi, en dik yokuşun yönünü gösterir."),
      h("Yönlü türev"),
      p("Birim vektör \\(u\\) yönünde yürünürse değişim hızı, gradyanın o yöndeki izdüşümüdür."),
      formula("D_u f=\\nabla f\\cdot u=|\\nabla f|\\cos\\theta"),
      p("Buradan üç geometrik sonuç çıkar. Tahta aynen böyle sıralar."),
      formula("\\begin{aligned} &\\cos\\theta=1 &&\\text{en hızlı artış, yön }\\nabla f,\\ \\text{hız }|\\nabla f|\\\\ &\\cos\\theta=-1 &&\\text{en hızlı azalış, yön }-\\nabla f,\\ \\text{hız }-|\\nabla f|\\\\ &\\cos\\theta=0 &&u\\perp\\nabla f,\\ \\text{hız }0 \\end{aligned}"),
      why("Üçüncü satır düzey eğrisinin tağetidir. Eğri boyunca fonksiyon sabit kaldığı için hız sıfırdır. Demek ki gradyan, düzey eğrisine ve düzey yüzeyine diktir. Teğet düzlemin normali bu yüzden gradyandır."),
      warn("Formüldeki \\(u\\) birim olmalı. Yön \\(\\langle 1,2\\rangle\\) diye verildiyse önce \\(\\sqrt 5\\)'e böl. Bölmezsen hızı \\(\\sqrt 5\\) kat büyük yazarsın."),
      ex("Tahta, sol pano: \\(f=x^2 y\\) ve \\((-1,-1)\\)", [
        "\\(f_x=2xy=2\\), \\(f_y=x^2=1\\). Gradyan \\(\\langle 2,1\\rangle\\).",
        "Yön \\(\\langle 1,2\\rangle\\). Boyu \\(\\sqrt 5\\), birim vektör \\(\\langle 1/\\sqrt 5,\\ 2/\\sqrt 5\\rangle\\).",
        "\\(D_u f=2/\\sqrt 5+2/\\sqrt 5=4/\\sqrt 5\\).",
        "Polinom olduğu için türevlenebilir. Kısayol serbest.",
      ]),
      ex("Tahta: küre fonksiyonu \\(f=x^2+y^2+z^2\\), nokta \\((1,-1,2)\\)", [
        "(a) \\(\\nabla f=\\langle 2,-2,4\\rangle\\).",
        "(b) Teğet düzlem \\(x-y+2z=6\\). Normal aynı gradyan.",
        "(c) En hızlı artışın hızı \\(|\\nabla f|=\\sqrt{24}=2\\sqrt 6\\). Birim yön \\(\\langle 1,-1,2\\rangle/\\sqrt 6\\).",
        "(d) \\((3,1,1)\\) noktasına giden vektör \\(\\langle 2,2,-1\\rangle\\), boyu 3. Birim \\(\\langle 2/3,\\ 2/3,\\ -1/3\\rangle\\).",
        "Hız: \\(\\langle 2,-2,4\\rangle\\cdot\\langle 2/3,2/3,-1/3\\rangle=(4-4-4)/3=-4/3\\).",
        "Negatif çıkması şaşırtmasın. O yönde kürenin fonksiyonu azalır.",
      ]),
      ex("Tahta: sıcaklık \\(T=x^2 e^{-y}\\), nokta \\((2,1)\\)", [
        "\\(T_x=2xe^{-y}=4/e\\), \\(T_y=-x^2 e^{-y}=-4/e\\).",
        "Gradyan \\(\\langle 4/e,\\ -4/e\\rangle\\). Yön \\(\\langle 1,-1\\rangle\\).",
        "Hız \\(\\sqrt{2\\cdot 16/e^2}=4\\sqrt 2/e\\).",
        "Birim yön istiyorsa \\(\\langle 1,-1\\rangle/\\sqrt 2\\).",
      ]),
    ],
  },
  "s12-tuzak": {
    kicker: "12.7 · tanım",
    title: "Kısayol ne zaman yasak",
    blocks: [
      p("Yönlü türevin tanımı, gradyan formülünden öncedir. Noktadan \\(u\\) yönünde küçük bir adım at, farkı adıma böl, limiti al."),
      formula("D_u f(a)=\\lim_{h\\to 0}\\frac{f(a+hu)-f(a)}{h}"),
      why("\\(u\\) burada da birim alınır. Formül \\(\\nabla f\\cdot u\\), ancak fonksiyon o noktada türevlenebilirse doğrudur. Kısmi türevlerin var olması yetmez."),
      ex("Tahta: parçalı fonksiyon", [
        "\\(f(x,y)=\\sin(xy)/(x^2+y^2)\\) orijin dışında, \\(f(0,0)=0\\).",
        "Eksen: \\(f(h,0)=\\sin 0 / h^2=0\\). Dolayısıyla \\(f_x(0,0)=0\\). Aynı sebeple \\(f_y(0,0)=0\\). Gradyan \\(\\langle 0,0\\rangle\\) gibi durur.",
        "Köşegen \\(y=x\\): \\(f(x,x)=\\sin(x^2)/(2x^2)\\to 1/2\\). Limit 0 değil. Fonksiyon orijinde sürekli bile değil.",
        "Birim yön \\(u=\\langle 1/\\sqrt 2,\\ 1/\\sqrt 2\\rangle\\) için tanım: \\(f(hu)/h=\\sin(h^2/2)/h^3\\).",
        "Bunu \\(\\dfrac{\\sin(h^2/2)}{h^2/2}\\cdot\\dfrac{1}{2h}\\) yaz. İlk çarpan 1'e gider, \\(1/(2h)\\) patlar. Yönlü türev yoktur.",
        "Sonuç: kısmi türev var, gradyan çarpımı 0 der, tanım ise sonsuza gider. Kısayol yasak. Soru (c)'nin cevabı: türevlenebilir değil.",
      ]),
      warn("Sınavda “tanımı kullan” yazıyorsa gradyanı hesaplama. Parçalı fonksiyonda önce sürekliliğe bak. Sürekli değilse türevlenebilir de değildir."),
      h("Türevlenebilirlik ne demek"),
      p("Fonksiyon, teğet düzlemin söylediği değerden, uzaklığın boyundan daha hızlı sapan bir hata bırakmalı. Polinom, sinüs, üstel, bunların bileşkesi sorun çıkarmaz. Paydada \\(x^2+y^2\\) olup orijinde elle değer verilen fonksiyonlar şüphelidir."),
    ],
  },
  "s12-kapali": {
    kicker: "12.8 · tahta",
    title: "Kapalı fonksiyon",
    blocks: [
      p("Bazen \\(y=\\) diye çözemezsin. Elinde \\(F(x,y)=0\\) vardır. Soru şudur: bu eğri, \\((a,b)\\) civarında \\(y=y(x)\\) diye tek bir fonksiyon mudur?"),
      formula("F(a,b)=0,\\quad F_y(a,b)\\neq 0 \\implies y=y(x),\\quad y(a)=b"),
      p("Şartın anlamı: o noktada eğri dikey değildir. Dikeyse aynı \\(x\\)'e iki \\(y\\) düşebilir, fonksiyon olmaz. Çember \\(x^2+y^2=1\\) üzerinde \\((0,1)\\) olur, \\((1,0)\\) olmaz."),
      formula("\\frac{dy}{dx}=-\\frac{F_x}{F_y}"),
      why("\\(F(x,y(x))=0\\) eşitliğini \\(x\\)'e göre türet. Zincir \\(F_x+F_y y'=0\\) verir. \\(F_y\\neq 0\\) olduğu için bölersin. Tahtadaki ağaç bu zincirdir."),
      ex("Tahta: \\(x^3+xy+y^2=4\\), nokta \\((0,2)\\)", [
        "Nokta eğride: \\(0+0+4=4\\).",
        "\\(F_x=3x^2+y=2\\), \\(F_y=x+2y=4\\neq 0\\). Evet, \\(y=y(x)\\) vardır.",
        "Eğim \\(-2/4=-1/2\\).",
      ]),
      h("Üç değişken"),
      p("\\(F(x,y,z)=0\\) ve \\(F_z(P)\\neq 0\\) ise \\(z=z(x,y)\\) vardır."),
      formula("\\frac{\\partial z}{\\partial x}=-\\frac{F_x}{F_z},\\qquad \\frac{\\partial z}{\\partial y}=-\\frac{F_y}{F_z}"),
      ex("Aynı küre, şimdi kapalı fonksiyon olarak", [
        "\\(F=x^2+y^2+z^2-6\\), nokta \\((1,-1,2)\\). \\(F_z=4\\neq 0\\).",
        "\\(z_x=-x/z=-1/2\\), \\(z_y=-y/z=1/2\\).",
        "Teğet düzlem: \\(z=2-\\frac12(x-1)+\\frac12(y+1)\\). Sadeleştirince yine \\(x-y+2z=6\\).",
        "İki yol aynı düzlemi vermeli. Vermiyorsa aritmetik hatalıdır.",
      ]),
      warn("\\(F_z=0\\) diye teorem susuyorsa, belki \\(x\\) veya \\(y\\) çözülüyordur. Hangi kısmi türev sıfır değilse, öteki değişken onun fonksiyonu olur."),
    ],
  },
};
