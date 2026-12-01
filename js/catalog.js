import { week1 } from "./lessons/w1.js";
import { week2 } from "./lessons/w2.js";
import { week3 } from "./lessons/w3.js";
import { week4 } from "./lessons/w4.js";
import { week5 } from "./lessons/w5.js";
import { week6 } from "./lessons/w6.js";
import { chapter11 } from "./lessons/c11.js";
import { chapter12 } from "./lessons/c12.js";
import { chapter13 } from "./lessons/c13.js";
import { chapter14 } from "./lessons/c14.js";

function pick(list, ids) {
  return ids.map((id) => {
    const found = list.find((item) => item.id === id);
    if (!found) throw new Error("eksik ders: " + id);
    return found;
  });
}

export const chapters = [
  {
    id: "c9",
    num: "9",
    alt: "8. ve 10. baskıda Bölüm 9",
    title: "Diziler, seriler, kuvvet serisi",
    note: "Terim nereye oturur. Toplam yaşar mı. Seri hangi x için yazılır.",
    sections: [
      {
        id: "s9-dizi",
        title: "Diziler",
        blurb: "Limit, sıkıştırma, e, kök, monoton.",
        study: "s9-dizi",
        lessons: week1,
      },
      {
        id: "s9-seri",
        title: "Seriler",
        blurb: "Terim testi, geometri, p-seri, oran ve kök.",
        study: "s9-seri",
        lessons: [...week2, ...week3],
      },
      {
        id: "s9-kuvvet",
        title: "Kuvvet serisi ve Taylor",
        blurb: "Mutlak yakınsama, yarıçap, hazır seriler.",
        study: "s9-kuvvet",
        lessons: [...week4, ...week5],
      },
    ],
  },
  {
    id: "c10",
    num: "10",
    alt: "8. ve 10. baskıda Bölüm 10",
    title: "Uzayda vektörler",
    note: "Açı, izdüşüm, alan ve düzlem. Teğet düzlemin dili burada kurulur.",
    sections: [
      {
        id: "s10-nokta",
        title: "Nokta çarpım",
        blurb: "Boy, açı, paralel parça.",
        study: "s10-nokta",
        lessons: pick(week6, ["w6-topla", "w6-aci", "w6-izdusum"]),
      },
      {
        id: "s10-capraz",
        title: "Çapraz çarpım",
        blurb: "Alan ve aynı düzlemdeki dört nokta.",
        study: "s10-capraz",
        lessons: pick(week6, ["w6-capraz", "w6-esit"]),
      },
      {
        id: "s10-duzlem",
        title: "Doğru ve düzlem",
        blurb: "Normal, düzlem denklemi, kuadrik yüzey.",
        study: "s10-duzlem",
        lessons: pick(week6, ["w6-sinav"]),
      },
    ],
  },
  {
    id: "c12",
    num: "13",
    alt: "Haftalık çizelgedeki kısmi türev",
    title: "Kısmi türev",
    note: "Tahtadaki konu. 13.7 gradyan, 13.8 kapalı fonksiyon. Sistem denklemleri yok.",
    now: true,
    sections: [
      {
        id: "s12-fonk",
        title: "13.1 · 13.2 Fonksiyon, limit",
        blurb: "Yüzey, düzey eğrisi, limit.",
        study: "s12-fonk",
        drill: "c12-kismi",
        lessons: [],
      },
      {
        id: "s12-kismi",
        title: "13.3 · 13.5 Kısmi türev ve zincir",
        blurb: "Bir değişkeni tut. İki yol varsa yokuşlar toplanır.",
        study: "s12-kismi",
        lessons: pick(chapter12, ["c12-kismi"]),
      },
      {
        id: "s12-duzlem",
        title: "13.6 Doğrusal yaklaşım",
        blurb: "Yakından bakınca yüzey düzdür.",
        study: "s12-duzlem",
        drill: "c12-kapali",
        lessons: [],
      },
      {
        id: "s12-gradyan",
        title: "13.7 Gradyan",
        blurb: "Küre, sıcaklık, en hızlı artış. Tahtanın kendisi.",
        study: "s12-gradyan",
        lessons: pick(chapter12, ["c12-gradyan"]),
      },
      {
        id: "s12-tuzak",
        title: "13.7 Kısayol ne zaman yasak",
        blurb: "Parçalı fonksiyonda tanım. Süreklilik bozulursa gradyan yalan söyler.",
        study: "s12-tuzak",
        drill: "c12-gradyan",
        lessons: [],
      },
      {
        id: "s12-kapali",
        title: "13.8 Kapalı fonksiyon",
        blurb: "Çözemediğin eğrinin eğimi. Kürenin ikinci yolu.",
        study: "s12-kapali",
        lessons: pick(chapter12, ["c12-kapali"]),
      },
    ],
  },
  {
    id: "c13",
    num: "14",
    alt: "Kısmi türevin uygulamaları",
    title: "Tepe, çukur, Lagrange",
    note: "Gradyan sıfırsa içte uç vardır. Kısıt üzerinde iki gradyan paraleldir.",
    sections: [
      {
        id: "s13-kritik",
        title: "14.1 Kritik nokta",
        blurb: "Hessian tepeyi, çukuru ve eyeri ayırır.",
        study: "s13-kritik",
        lessons: pick(chapter13, ["c13-ekstrem"]),
      },
      {
        id: "s13-sinir",
        title: "14.2 Kapalı bölge",
        blurb: "İçerisi yetmez. Sınırı da tara.",
        study: "s13-sinir",
        drill: "c13-ekstrem",
        lessons: [],
      },
      {
        id: "s13-lagrange",
        title: "14.3 Lagrange",
        blurb: "Kısıt bir düzey eğrisidir.",
        study: "s13-lagrange",
        lessons: pick(chapter13, ["c13-lagrange"]),
      },
    ],
  },
  {
    id: "c14",
    num: "15",
    alt: "Çift, kutup, üçlü",
    title: "Çoklu integral",
    note: "Çift integral, kutup, üçlü integral, silindir ve küre.",
    sections: [
      {
        id: "s14-cift",
        title: "15.1 · 15.2 Çift integral",
        blurb: "Şeritler, sıra, bölgenin resmi.",
        study: "s14-cift",
        lessons: pick(chapter14, ["c14-cift"]),
      },
      {
        id: "s14-kutup",
        title: "15.4 Kutupsal",
        blurb: "Alan öğesi r dr dθ. r'yi unutma.",
        study: "s14-kutup",
        drill: "c14-cift",
        lessons: [],
      },
      {
        id: "s14-uclu",
        title: "15.5 · 15.6 Üçlü integral",
        blurb: "Silindir ve küre. φ, z ekseninden ölçülür.",
        study: "s14-uclu",
        lessons: pick(chapter14, ["c14-uclu"]),
      },
    ],
  },
  {
    id: "c11",
    num: "12",
    alt: "Takvimde çoklu integralden sonra",
    title: "Vektör fonksiyonlar ve eğriler",
    note: "12.1 ve 12.3. Çizelgede 12.2 yok. Konum, hız, sürat, yay uzunluğu.",
    sections: [
      {
        id: "s11-egri",
        title: "12.1 · 12.3 Eğri ve uzunluk",
        blurb: "Türev bileşen bileşen. Uzunluk, süratin integralidir.",
        study: "s11-egri",
        lessons: chapter11,
      },
    ],
  },
];

export const lessons = chapters.flatMap((chapter) => chapter.sections.flatMap((section) => section.lessons));

export function lessonById(id) {
  return lessons.find((item) => item.id === id);
}

export function chapterById(id) {
  return chapters.find((chapter) => chapter.id === id);
}

export function sectionByStudy(id) {
  for (const chapter of chapters) {
    const section = chapter.sections.find((item) => item.study === id);
    if (section) return { chapter, section };
  }
  return null;
}
