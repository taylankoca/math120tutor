const p = (text) => ({ type: "p", text });
const h = (text) => ({ type: "h", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });
const warn = (text) => ({ type: "warn", text });

export const study9 = {
  "s9-dizi": {
    kicker: "9.1",
    title: "Dizi nereye oturur",
    blocks: [
      p("Dizi, numaralanmış sayılardır: \\(a_1,a_2,a_3,\\ldots\\) Limit, numara büyürken terimlerin oturduğu sayıdır. Oturmuyorsa limit yoktur."),
      h("İlk bakış"),
      formula("\\frac{\\text{polinom}}{\\text{polinom}}:\\ \\text{en yüksek dereceler kalır}"),
      p("Pay sabit ya da sınırlı, payda sonsuza gidiyorsa limit 0'dır. \\(\\sin\\) ve \\(\\cos\\) sınırlıdır; bölü \\(n\\) olunca sıkışır, 0'a iner."),
      why("Kök farkı \\(\\infty-\\infty\\) gibi durur. Eşlenikle çarp. Kalıp: \\(n-\\sqrt{n^2+bn+c}\\to -b/2\\)."),
      p("\\(1+\\) küçük sayı, büyük kuvvet görünce \\(e\\) düşün. \\(\\bigl(1+a/n\\bigr)^n\\to e^a\\). Ardışık oran 1'den küçükse terimler 0'a çöker, 1'den büyükse şişer. Oran 1'e gidiyorsa bu test susar."),
      warn("Parçalı dizide çift ve tek ayrı ayrı aynı sayıya gidiyorsa limit odur. Biri 1 biri 0 ise limit yoktur."),
    ],
  },
  "s9-seri": {
    kicker: "9.2 · 9.3",
    title: "Toplam yaşıyor mu",
    blocks: [
      p("Seri, dizinin üst üste konmuş halidir. Kısmi toplam \\(S_n=a_1+\\cdots+a_n\\). Seri yakınsar demek, \\(S_n\\) dizisi yakınsar demektir. Terim, iki kısmi toplamın farkıdır: \\(a_n=S_n-S_{n-1}\\)."),
      h("Hangi alet"),
      formula("a_n\\not\\to 0 \\implies \\text{ıraksar}"),
      why("Tersi doğru değildir. Terim 0'a gidiyor diye seri yakınsamaz. Harmonik seri bunun şahididir."),
      p("Geometrik: \\(\\sum r^n\\), \\(|r|<1\\) ise toplam \\(r^{\\text{ilk}}/(1-r)\\). Teleskop: parçala, komşular silinsin, kalan ilk parçalar toplansın. p-seri: \\(1/n^p\\), yalnız \\(p>1\\) yaşar."),
      p("Pozitif seride karşılaştırma, kök ve oran. \\(L<1\\) yakınsar, \\(L>1\\) ıraksar, \\(L=1\\) susar. Faktöriyel ve \\(n^n\\) görünce oran. Üst üste üs görünce kök."),
      warn("Önce terim testini dene. Ucuzdur. 0'a gitmiyorsa iş bitmiştir."),
    ],
  },
  "s9-kuvvet": {
    kicker: "9.4 · 9.7",
    title: "İşaret, yarıçap, Taylor",
    blocks: [
      p("İşaretleri sil, o seri yakınsıyorsa mutlak yakınsar. Kendisi yaşayıp işaretsizi ölmüşse koşullu yakınsar. Alterne harmonik böyledir. Terim 0'a gitmiyorsa alterne de olsa ıraksar."),
      formula("\\text{alternede }|S-S_n|\\le \\text{ilk atlanan terim}"),
      p("Kuvvet serisi \\((x-c)^n\\) taşır. Merkez \\(c\\)'dir. Oran veya kök, yarıçapı verir. Uçları ayrıca dene; yarıçap onları söylemez."),
      h("Hazır seriler"),
      formula("e^x=\\sum\\frac{x^n}{n!},\\quad \\sin x=x-\\frac{x^3}{3!}+\\cdots,\\quad \\ln(1+x)=x-\\frac{x^2}{2}+\\cdots"),
      why("Yeni seri, eski seriden çıkar: yerine koy, çarp, türev al, integral al. \\(x^n\\) katsayısı \\(a\\) ise \\(f^{(n)}(0)=n!\\,a\\)."),
      p("Limitte pay ve paydayı seriye aç. En küçük kuvvet dışarı çıksın, geri kalan 1'e gitsin. Nokta 0 değilse yeni harf koy: \\(t=x-c\\)."),
    ],
  },
};
