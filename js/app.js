import { lessons, weeks } from "./catalog.js";
import { sheets } from "./sheet.js";
import { present, renderRich } from "./util.js";

const KEY = "math120-antrenman-v1";
const app = document.querySelector("#app");

function load() {
  try {
    return JSON.parse(localStorage.getItem(KEY)) || {};
  } catch {
    return {};
  }
}

let progress = load();
progress.lessons ||= {};
progress.streak ||= { count: 0, last: null };
progress.examMode = Boolean(progress.examMode);

let view = { name: "home" };

function save() {
  localStorage.setItem(KEY, JSON.stringify(progress));
}

function today() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}

function dayDiff(a, b) {
  const da = new Date(`${a}T12:00:00`);
  const db = new Date(`${b}T12:00:00`);
  return Math.round((db - da) / 86400000);
}

function starsFor(mistakes) {
  if (mistakes <= 0) return 3;
  if (mistakes <= 5) return 2;
  return 1;
}

function starText(n) {
  return "★".repeat(n) + "☆".repeat(3 - n);
}

function doneCount() {
  return lessons.filter((lesson) => progress.lessons[lesson.id]).length;
}

function nextLesson() {
  return lessons.find((lesson) => !progress.lessons[lesson.id]) || lessons[0];
}

function rich(s) {
  return renderRich(s);
}

function startLesson(lesson) {
  view = {
    name: "quiz",
    lesson,
    questions: present(lesson),
    queue: lesson.questions.map((_, i) => i),
    mastered: new Set(),
    seen: new Set(),
    mistakes: 0,
    feedback: null,
    card: false,
  };
  render();
}

function finishLesson() {
  const { lesson, mistakes } = view;
  const stars = starsFor(mistakes);
  const prev = progress.lessons[lesson.id];
  if (!prev || stars > prev.stars) {
    progress.lessons[lesson.id] = { stars, mistakes, at: Date.now() };
  }
  const t = today();
  if (progress.streak.last === t) {
    /* same day */
  } else if (progress.streak.last && dayDiff(progress.streak.last, t) === 1) {
    progress.streak.count += 1;
    progress.streak.last = t;
  } else {
    progress.streak.count = 1;
    progress.streak.last = t;
  }
  save();
  const index = lessons.findIndex((item) => item.id === lesson.id);
  view = { name: "done", lesson, mistakes, stars, next: lessons[index + 1] || null };
  render();
}

function onAnswer(index) {
  if (view.name !== "quiz" || view.feedback) return;
  const qi = view.queue[0];
  const q = view.questions[qi];
  const picked = q.choices[index];
  if (!picked) return;
  if (!picked.correct) view.mistakes += 1;
  view.feedback = {
    ok: picked.correct,
    index,
    correct: q.choices.findIndex((choice) => choice.correct),
  };
  render();
}

function onContinue() {
  if (!view.feedback) return;
  const qi = view.queue[0];
  const ok = view.feedback.ok;
  view.feedback = null;
  view.seen.add(qi);
  view.queue.shift();
  if (ok) view.mastered.add(qi);
  else view.queue.push(qi);
  if (view.mastered.size === view.questions.length) finishLesson();
  else render();
}

function renderHome() {
  const done = doneCount();
  const total = lessons.length;
  const next = nextLesson();
  const pct = Math.round((done / total) * 100);
  const weeksHtml = weeks.map((week) => {
    const items = lessons.filter((lesson) => lesson.week === week.id);
    const nodes = items.map((lesson, i) => {
      const rec = progress.lessons[lesson.id];
      const cls = ["node", rec ? "done" : "", lesson.kind === "sinav" ? "sinav" : "", lesson.id === next.id && !rec ? "next" : ""].filter(Boolean).join(" ");
      return `<button class="${cls}" data-lesson="${lesson.id}">
        <span class="dot">${rec ? "✓" : i + 1}</span>
        <span><b>${lesson.title}</b><span class="quiet">${lesson.blurb}</span></span>
        <span class="tag">${rec ? starText(rec.stars) : lesson.kind === "sinav" ? "sınav" : "20 soru"}</span>
      </button>`;
    }).join("");
    return `<section class="week"><h3>${week.title} · ${week.subtitle}</h3><p class="quiet">${week.note}</p><div class="path">${nodes}</div></section>`;
  }).join("");

  const fileWarn = location.protocol === "file:"
    ? `<p class="warn">Sayfa dosyadan açılmış. Terminalde proje klasöründe <b>python3 -m http.server</b> çalıştır, sonra adres çubuğuna o adresi yaz.</p>`
    : "";

  app.innerHTML = `<div class="shell">
    <header class="top">
      <div>
        <h1 class="brand">MATH120 <span>Antrenman</span></h1>
        <p class="quiet">Çok kolaydan recitation kâğıdına. Acele yok. Yanlış olan soru, açıklamasıyla birlikte geri gelir.</p>
      </div>
      <div class="streak"><span class="quiet">gün serisi</span><b>${progress.streak.count}</b></div>
    </header>
    ${fileWarn}
    <section class="hero">
      <h2>${done === total ? "Altı hafta tamam." : "Sıradaki düğüm"}</h2>
      <p class="quiet">${done === total ? "Kâğıdı süre tutarak bir kez daha çöz." : next.title + " · " + next.blurb}</p>
      <div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <div class="row">
        <button class="btn" id="go">${done ? "Devam et" : "İlk soru"}</button>
        <a class="btn ghost" href="formulas.html">Formül kâğıdı</a>
        <span class="quiet">${done} / ${total} düğüm · ${total * 20} soru</span>
      </div>
    </section>
    ${weeksHtml}
    <p class="quiet">İlerleme bu tarayıcıda durur. Sıfırlamak istersen alttaki düğme yeter.</p>
    <button class="btn ghost small" id="reset">İlerlemeyi sıfırla</button>
  </div>`;
  app.querySelector("#go").onclick = () => startLesson(next);
  app.querySelectorAll("[data-lesson]").forEach((button) => {
    button.onclick = () => startLesson(lessons.find((lesson) => lesson.id === button.dataset.lesson));
  });
  app.querySelector("#reset").onclick = () => {
    if (confirm("Bütün yıldızlar silinsin mi?")) {
      progress = { lessons: {}, streak: { count: 0, last: null }, examMode: false };
      save();
      render();
    }
  };
}

function renderQuiz() {
  const { lesson, questions, queue, mastered, seen, feedback, card } = view;
  const qi = queue[0];
  const q = questions[qi];
  const repeat = seen.has(qi);
  const choices = q.choices.map((choice, i) => {
    let cls = "choice";
    if (feedback && i === feedback.correct) cls += " good";
    if (feedback && i === feedback.index && !feedback.ok) cls += " bad";
    return `<button class="${cls}" data-i="${i}" ${feedback ? "disabled" : ""}>${rich(choice.text)}</button>`;
  }).join("");
  const explain = feedback
    ? `<div class="explain ${feedback.ok ? "good" : "bad"}"><b>${feedback.ok ? "Doğru." : "Bu değildi."}</b> ${rich(q.explain)}</div>`
    : "";
  const sheet = sheets[lesson.sheet] || [];
  const cardHtml = card ? `<div class="dialog-back" id="card-back"><div class="dialog" role="dialog">
      <div class="row" style="justify-content:space-between"><b>Formül kartı</b><button class="btn ghost small" id="close-card">Kapat</button></div>
      ${sheet.map(([name, text]) => `<div class="sheet-item"><b>${name}</b>${rich(text)}</div>`).join("")}
    </div></div>` : "";

  app.innerHTML = `<div class="shell">
    <div class="quiz-top">
      <button class="btn ghost small" id="back">Yol</button>
      <span class="quiet">${lesson.title}</span>
    </div>
    <div class="bar"><span style="width:${(mastered.size / questions.length) * 100}%"></span></div>
    <div class="pills">
      <span class="pill">${mastered.size + (feedback ? 0 : 1)} / ${questions.length}</span>
      <span class="pill">${q.band}</span>
      ${repeat ? `<span class="pill hot">tekrar</span>` : ""}
      ${q.tag ? `<span class="pill hot">recitation</span>` : ""}
    </div>
    <article class="prompt card">${rich(q.prompt)}</article>
    <div class="choices">${choices}</div>
    ${explain}
    <div class="foot">
      <button class="btn ghost" id="card" ${progress.examMode ? "disabled" : ""}>${progress.examMode ? "Sınav modu" : "Formül kartı"}</button>
      ${feedback ? `<button class="btn" id="next">Devam</button>` : `<button class="btn ghost" id="mode">${progress.examMode ? "Kartı aç" : "Sınav modu"}</button>`}
    </div>
    ${cardHtml}
  </div>`;

  app.querySelector("#back").onclick = () => {
    view = { name: "home" };
    render();
  };
  app.querySelectorAll(".choice").forEach((button) => {
    button.onclick = () => onAnswer(Number(button.dataset.i));
  });
  const next = app.querySelector("#next");
  if (next) next.onclick = onContinue;
  const mode = app.querySelector("#mode");
  if (mode) {
    mode.onclick = () => {
      progress.examMode = !progress.examMode;
      save();
      render();
    };
  }
  const cardBtn = app.querySelector("#card");
  if (cardBtn && !progress.examMode) cardBtn.onclick = () => { view.card = true; render(); };
  const close = app.querySelector("#close-card");
  if (close) close.onclick = () => { view.card = false; render(); };
  const back = app.querySelector("#card-back");
  if (back) back.onclick = (event) => { if (event.target === back) { view.card = false; render(); } };
  if (feedback) app.querySelector("#next").focus();
}

function renderDone() {
  const { lesson, mistakes, stars, next } = view;
  const allDone = doneCount() === lessons.length;
  app.innerHTML = `<div class="shell">
    <article class="card done">
      <p class="quiet">${lesson.title}</p>
      <h2>${mistakes === 0 ? "Pürüzsüz." : "Düğüm tamam."}</h2>
      <div class="stars" aria-label="${stars} yıldız">${starText(stars)}</div>
      <p>${mistakes === 0 ? "Yirmi soru da ilk seferde oturdu." : `${mistakes} soru ikinci turda yerine oturdu.`}</p>
      <div class="row" style="justify-content:center">
        ${next ? `<button class="btn" id="go">Sıradaki: ${next.title}</button>` : ""}
        <button class="btn ghost" id="home">${allDone ? "Yola dön" : "Yol"}</button>
      </div>
      ${allDone ? `<p class="quiet">Altı recitationın aletleri sende. Kâğıdı açıp süre tut.</p>` : ""}
    </article>
  </div>`;
  const go = app.querySelector("#go");
  if (go) go.onclick = () => startLesson(next);
  app.querySelector("#home").onclick = () => { view = { name: "home" }; render(); };
}

function render() {
  if (view.name === "quiz") renderQuiz();
  else if (view.name === "done") renderDone();
  else renderHome();
}

document.addEventListener("keydown", (event) => {
  if (view.name !== "quiz") return;
  if (view.feedback && event.key === "Enter") {
    event.preventDefault();
    onContinue();
    return;
  }
  if (!view.feedback && ["1", "2", "3", "4"].includes(event.key)) {
    onAnswer(Number(event.key) - 1);
  }
});

function boot() {
  if (!window.katex) {
    app.innerHTML = `<div class="shell"><p class="quiet">Formüller yükleniyor…</p></div>`;
    setTimeout(boot, 40);
    return;
  }
  render();
}

boot();
