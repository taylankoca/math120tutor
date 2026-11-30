const p = (text) => ({ type: "p", text });
const formula = (text) => ({ type: "formula", text });
const why = (text) => ({ type: "why", text });
const ex = (title, steps) => ({ type: "example", title, steps });

export const study11 = {
  "s11-egri": {
    kicker: "11.1 · 11.3",
    title: "Eğri, hız, uzunluk",
    blocks: [
      p("Uzay eğrisi, parametreye bağlı bir konumdur: \\(r(t)=\\langle x(t), y(t), z(t)\\rangle\\). Her \\(t\\), eğrinin üzerinde bir andır."),
      formula("v(t)=r'(t),\\qquad \\text{sürat }=|r'(t)|,\\qquad a(t)=r''(t)"),
      why("Hız vektördür, teğetin yönünü taşır. Sürat onun boyudur, yönsüzdür. Boy sabit kalıyorsa hız, konuma diktir: \\(r\\cdot r'=0\\)."),
      formula("L=\\int_a^b |r'(t)|\\,dt"),
      ex("Helis \\(r(t)=\\langle\\cos t,\\sin t, t\\rangle\\)", [
        "Hız \\(\\langle -\\sin t,\\cos t, 1\\rangle\\).",
        "Sürat \\(\\sqrt{\\sin^2 t+\\cos^2 t+1}=\\sqrt 2\\).",
        "\\(0\\) ile \\(2\\pi\\) arası uzunluk \\(2\\pi\\sqrt 2\\).",
      ]),
      p("Dersin takviminde bu bölüm çoğu zaman integrallerden sonra işlenir. Araçları kısadır: türev bileşen bileşen, uzunluk süratin integrali. Teğet doğru, o andaki konumdan hız yönüne çizilir."),
    ],
  },
};
