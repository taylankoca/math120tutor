import { chapters, lessons, chapterById, sectionByStudy } from "./catalog.js?v=5";
import { studyById } from "./study/index.js?v=5";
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
progress.reads ||= {};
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

function chapterOf(lesson) {
  return chapters.find((chapter) => chapter.sections.some((section) => section.lessons.some((item) => item.id === lesson.id)));
}

function chapterStats(chapter) {
  const items = chapter.sections.flatMap((section) => section.lessons);
  const studies = chapter.sections.filter((section) => section.study);
  return {
    done: items.filter((lesson) => progress.lessons[lesson.id]).length,
    total: items.length,
    reads: studies.filter((section) => progress.reads[section.study]).length,
    studyCount: studies.length,
  };
}

function lessonNode(lesson, i) {
  const rec = progress.lessons[lesson.id];
  const next = nextLesson();
  const cls = ["node", rec ? "done" : "", lesson.kind === "sinav" ? "sinav" : "", !rec && lesson.id === next.id ? "next" : ""].filter(Boolean).join(" ");
  return `<button class="${cls}" data-lesson="${lesson.id}">
    <span class="dot">${rec ? "✓" : i + 1}</span>
    <span><b>${lesson.title}</b><span class="quiet">${lesson.blurb}</span></span>
    <span class="tag">${rec ? starText(rec.stars) : lesson.kind === "sinav" ? "sınav" : "20 soru"}</span>
  </button>`;
}

function bindLessons() {
  app.querySelectorAll("[data-lesson]").forEach((button) => {
    button.onclick = () => startLesson(lessons.find((lesson) => lesson.id === button.dataset.lesson));
  });
}

function blockHtml(block) {
  if (block.type === "h") return `<h3>${rich(block.text)}</h3>`;
  if (block.type === "formula") return `<div class="formula">${rich("\\[" + block.text + "\\]")}</div>`;
  if (block.type === "why") return `<p class="why">${rich(block.text)}</p>`;
  if (block.type === "warn") return `<p class="warnbox">${rich(block.text)}</p>`;
  if (block.type === "example") {
    const steps = block.steps.map((step) => `<li>${rich(step)}</li>`).join("");
    return `<article class="example"><h3>${rich(block.title)}</h3><ol>${steps}</ol></article>`;
  }
  return `<p>${rich(block.text)}</p>`;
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

function fileWarn() {
  if (location.protocol !== "file:") return "";
  return `<p class="warn">Sayfa dosyadan açılmış. Proje klasöründe <b>python -m http.server</b> çalıştır, sonra adres çubuğundaki adresi aç.</p>`;
}

function renderHome() {
  const done = doneCount();
  const total = lessons.length;
  const next = nextLesson();
  const pct = total ? Math.round((done / total) * 100) : 0;
  const boardRead = Boolean(progress.reads["s12-gradyan"]);
  const cards = chapters.map((chapter) => {
    const stats = chapterStats(chapter);
    const lessonPct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
    return `<button class="chapter-card ${chapter.now ? "now" : ""}" data-chapter="${chapter.id}">
      <span class="num">Bölüm ${chapter.num}</span>
      <b>${chapter.title}</b>
      <span class="quiet">${chapter.note}</span>
      <span class="meta">${stats.reads}/${stats.studyCount} ders okundu · ${stats.done}/${stats.total} alıştırma</span>
      <span class="bar thin"><span style="width:${lessonPct}%"></span></span>
    </button>`;
  }).join("");

  const boardBlurb = rich(String.raw`Küre \(x^2+y^2+z^2=6\), sıcaklık \(x^2 e^{-y}\), kapalı fonksiyon ve parçalı tuzak. Önce oku, sonra soru.`);
  const hero = boardRead
    ? `<h2>${done === total ? "Çizelgedeki alıştırmalar bitti." : "Sıradaki alıştırma"}</h2>
       <p class="quiet">${done === total ? "Tahta örneklerini bir kez daha, kartsız çöz." : next.title + " · " + next.blurb}</p>
       <div class="row">
         <button class="btn" id="go">${done === total ? "Baştan çöz" : "Sorulara geç"}</button>
         <button class="btn ghost" id="board">Gradyan dersini aç</button>
       </div>`
    : `<p class="kicker">Tahtadaki ders · 13.7</p>
       <h2>Gradyan, yönlü türev, teğet düzlem</h2>
       <p class="quiet">${boardBlurb}</p>
       <div class="row">
         <button class="btn" id="board">Dersi oku</button>
         <button class="btn ghost" id="go">Doğrudan sorular</button>
       </div>`;

  app.innerHTML = `<div class="shell wide">
    <header class="top">
      <div>
        <h1 class="brand">MATH120 <span>Ders</span></h1>
        <p class="quiet">Haftalık çizelgedeki sıra. Önce ders, sonra 20 soru. Yanlış olan, açıklamasıyla geri gelir.</p>
      </div>
      <div class="streak"><span class="quiet">gün serisi</span><b>${progress.streak.count}</b></div>
    </header>
    ${fileWarn()}
    <section class="hero">
      ${hero}
      <div class="bar" aria-hidden="true"><span style="width:${pct}%"></span></div>
      <p class="quiet">${done} / ${total} alıştırma · numaralar haftalık çizelgeden. Eğriler 12. bölüm, integralden sonra.</p>
    </section>
    <div class="chapters">${cards}</div>
    <div class="row">
      <a class="btn ghost" href="ch14.html">Bölüm 14 uç değer</a>
      <a class="btn ghost" href="w10.html">W10 adımları</a>
      <a class="btn ghost" href="formulas.html">Eski formül kâğıdı</a>
      <button class="btn ghost small" id="reset">İlerlemeyi sıfırla</button>
    </div>
  </div>`;
  app.querySelector("#go").onclick = () => startLesson(boardRead ? next : lessons.find((lesson) => lesson.id === "c12-gradyan"));
  app.querySelector("#board").onclick = () => { view = { name: "learn", id: "s12-gradyan" }; render(); };
  app.querySelectorAll("[data-chapter]").forEach((button) => {
    button.onclick = () => { view = { name: "chapter", id: button.dataset.chapter }; render(); };
  });
  app.querySelector("#reset").onclick = () => {
    if (confirm("Bütün yıldızlar ve okunan dersler silinsin mi?")) {
      progress = { lessons: {}, reads: {}, streak: { count: 0, last: null }, examMode: false };
      save();
      render();
    }
  };
}

function renderChapter() {
  const chapter = chapterById(view.id) || chapters[0];
  const sections = chapter.sections.map((section) => {
    const read = section.study && progress.reads[section.study];
    const nodes = section.lessons.map((lesson, i) => lessonNode(lesson, i)).join("");
    const readBtn = section.study
      ? `<button class="btn ${read ? "ghost" : ""}" data-study="${section.study}">${read ? "Dersi tekrar oku" : "Dersi oku"}</button>`
      : "";
    return `<section class="week">
      <div class="row" style="justify-content:space-between">
        <h3>${section.title}</h3>
        ${read ? `<span class="pill">okundu</span>` : ""}
      </div>
      <p class="quiet">${section.blurb}</p>
      ${readBtn}
      ${nodes ? `<div class="path">${nodes}</div>` : ""}
    </section>`;
  }).join("");

  app.innerHTML = `<div class="shell wide">
    <div class="quiz-top">
      <button class="btn ghost small" id="back">Bölümler</button>
      <span class="quiet">${chapter.alt}</span>
    </div>
    <header class="top">
      <div>
        <p class="kicker">Bölüm ${chapter.num}</p>
        <h1 class="brand">${chapter.title}</h1>
        <p class="quiet">${chapter.note}</p>
      </div>
    </header>
    ${sections}
  </div>`;
  app.querySelector("#back").onclick = () => { view = { name: "home" }; render(); };
  app.querySelectorAll("[data-study]").forEach((button) => {
    button.onclick = () => { view = { name: "learn", id: button.dataset.study }; render(); };
  });
  bindLessons();
}

function renderLearn() {
  const found = sectionByStudy(view.id);
  const study = studyById(view.id);
  if (!found || !study) {
    view = { name: "home" };
    render();
    return;
  }
  const { chapter, section } = found;
  const studies = chapter.sections.filter((item) => item.study);
  const index = studies.findIndex((item) => item.study === view.id);
  const prev = studies[index - 1];
  const next = studies[index + 1];
  const firstLesson = (section.drill && lessons.find((lesson) => lesson.id === section.drill)) || section.lessons[0] || null;
  const body = study.blocks.map(blockHtml).join("");

  app.innerHTML = `<div class="shell wide study">
    <div class="quiz-top">
      <button class="btn ghost small" id="back">Bölüm ${chapter.num}</button>
      <span class="quiet">${index + 1} / ${studies.length}</span>
    </div>
    <p class="kicker">${study.kicker}</p>
    <h1 class="brand">${study.title}</h1>
    ${body}
    <div class="row foot">
      ${prev ? `<button class="btn ghost" id="prev">${prev.title}</button>` : ""}
      <button class="btn" id="read">${progress.reads[view.id] ? "Okundu" : "Bunu okudum"}</button>
      ${firstLesson ? `<button class="btn ghost" id="quiz">Sorular: ${firstLesson.title}</button>` : ""}
      ${next ? `<button class="btn ghost" id="next-study">${next.title}</button>` : ""}
    </div>
  </div>`;
  app.querySelector("#back").onclick = () => { view = { name: "chapter", id: chapter.id }; render(); };
  const prevBtn = app.querySelector("#prev");
  if (prevBtn) prevBtn.onclick = () => { view = { name: "learn", id: prev.study }; render(); };
  const nextBtn = app.querySelector("#next-study");
  if (nextBtn) nextBtn.onclick = () => { view = { name: "learn", id: next.study }; render(); };
  app.querySelector("#read").onclick = () => {
    progress.reads[view.id] = true;
    save();
    render();
  };
  const quiz = app.querySelector("#quiz");
  if (quiz) quiz.onclick = () => startLesson(firstLesson);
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
    const chapter = chapterOf(lesson);
    view = chapter ? { name: "chapter", id: chapter.id } : { name: "home" };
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
      ${allDone ? `<p class="quiet">Çizelgedeki alıştırmalar sende. Tahta küresini kartsız bir kez daha çöz.</p>` : ""}
    </article>
  </div>`;
  const go = app.querySelector("#go");
  if (go) go.onclick = () => startLesson(next);
  app.querySelector("#home").onclick = () => { view = { name: "home" }; render(); };
}

function render() {
  if (view.name === "quiz") renderQuiz();
  else if (view.name === "done") renderDone();
  else if (view.name === "chapter") renderChapter();
  else if (view.name === "learn") renderLearn();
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
