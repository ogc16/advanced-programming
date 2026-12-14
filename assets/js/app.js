/* ==========================================================================
   Application Programming II -- app logic
   Hash routing, lesson rendering, quiz engine, progress tracking
   ========================================================================== */

(function () {
  "use strict";

  var STORAGE_KEY = "ap2.progress.v1";
  var THEME_KEY = "ap2.theme";
  var appEl = document.getElementById("app");
  var topbarProgress = document.getElementById("topbar-progress");
  var toastEl = document.getElementById("toast");
  var quizState = {}; // lessonId -> { answers: [], submitted: bool, refs: [] }

  /* ---------------------------------------------------------------- storage */

  function getProgress() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
    } catch (e) {
      return {};
    }
  }

  function saveProgress(p) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(p));
    } catch (e) {
      /* storage unavailable -- ignore */
    }
  }

  function completedCount() {
    var p = getProgress();
    return LESSONS.filter(function (l) {
      return p[l.id] && p[l.id].completed;
    }).length;
  }

  /* ------------------------------------------------------------------ utils */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function toast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("is-visible");
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(function () {
      toastEl.classList.remove("is-visible");
    }, 2200);
  }

  function totalQuestions() {
    return LESSONS.reduce(function (sum, l) {
      return sum + l.quiz.length;
    }, 0);
  }

  /* ----------------------------------------------------------------- routing */

  function parseRoute() {
    var hash = window.location.hash || "#/";
    var m = hash.match(/^#\/lesson\/(\d+)/);
    if (m) return { name: "lesson", id: parseInt(m[1], 10) };
    return { name: "home" };
  }

  function navigate(hash) {
    if (window.location.hash === hash) render();
    else window.location.hash = hash;
  }

  function render() {
    var route = parseRoute();
    renderTopbarProgress();
    if (route.name === "lesson") {
      var lesson = LESSONS.find(function (l) {
        return l.id === route.id;
      });
      if (!lesson) {
        navigate("#/");
        return;
      }
      renderLesson(lesson);
    } else {
      renderHome();
    }
    window.scrollTo(0, 0);
  }

  function renderTopbarProgress() {
    topbarProgress.innerHTML = "";
    var done = completedCount();
    var chip = el("span", "chip chip--accent");
    chip.append(el("span", null, done + " / " + LESSONS.length + " complete"));
    topbarProgress.append(chip);
  }

  /* -------------------------------------------------------------------- home */

  function renderHome() {
    appEl.innerHTML = "";

    var progress = getProgress();
    var done = completedCount();
    var pct = Math.round((done / LESSONS.length) * 100);
    var nextLesson =
      LESSONS.find(function (l) {
        return !(progress[l.id] && progress[l.id].completed);
      }) || LESSONS[0];

    /* Hero */
    var hero = el("section", "hero");
    var heroInner = el("div", "container");
    heroInner.append(el("div", "hero__eyebrow", "Course"));
    heroInner.append(el("h1", null, COURSE.title));
    heroInner.append(
      el(
        "p",
        null,
        COURSE.tagline + " Code examples are written in " + COURSE.code + "."
      )
    );

    var actions = el("div", "hero__actions");
    var continueBtn = el(
      "a",
      "btn btn--primary",
      done === 0 ? "Start Lesson 1" : "Continue: Lesson " + nextLesson.id
    );
    continueBtn.href = "#/lesson/" + nextLesson.id;
    actions.append(continueBtn);

    var resetBtn = el("button", "btn", "Reset progress");
    resetBtn.type = "button";
    resetBtn.addEventListener("click", function () {
      if (window.confirm("Reset all saved progress and quiz scores?")) {
        saveProgress({});
        render();
        toast("Progress reset");
      }
    });
    actions.append(resetBtn);
    heroInner.append(actions);

    /* Stats */
    var stats = el("div", "stats");
    [
      [String(LESSONS.length), "Lessons"],
      [String(totalQuestions()), "Practice questions"],
      [done + " / " + LESSONS.length, "Lessons completed"],
      [pct + "%", "Overall progress"],
    ].forEach(function (pair) {
      var s = el("div", "stat");
      s.append(el("div", "stat__num", pair[0]));
      s.append(el("div", "stat__label", pair[1]));
      stats.append(s);
    });
    heroInner.append(stats);
    hero.append(heroInner);
    appEl.append(hero);

    /* Lesson grid */
    var wrap = el("div", "container");
    var head = el("div", "section-head");
    head.append(el("h2", null, "Course outline"));
    head.append(
      el("p", null, "Work through the lessons in order or jump to any topic.")
    );
    wrap.append(head);

    var grid = el("div", "grid");
    LESSONS.forEach(function (lesson) {
      grid.append(lessonCard(lesson, progress));
    });
    wrap.append(grid);
    appEl.append(wrap);
  }

  function lessonCard(lesson, progress) {
    var p = progress[lesson.id];
    var card = el("a", "card");
    card.href = "#/lesson/" + lesson.id;

    var top = el("div", "card__top");
    top.append(el("span", "card__num", "Lesson " + pad(lesson.id)));
    top.append(el("span", "chip", lesson.level));
    card.append(top);

    card.append(el("h3", null, lesson.title));
    card.append(el("p", null, lesson.summary));

    var foot = el("div", "card__foot");
    foot.append(el("span", null, lesson.duration + " read"));
    var status = el("span", "status-dot");
    if (p && p.completed) {
      status.classList.add("status-dot--done");
      status.textContent = "Completed · best " + p.best + "/" + lesson.quiz.length;
    } else if (p && typeof p.best === "number") {
      status.textContent = "Best " + p.best + "/" + lesson.quiz.length;
    } else {
      status.textContent = "Not started";
    }
    foot.append(status);
    card.append(foot);
    return card;
  }

  function pad(n) {
    return n < 10 ? "0" + n : String(n);
  }

  /* ------------------------------------------------------------------- lesson */

  function renderLesson(lesson) {
    appEl.innerHTML = "";
    var container = el("div", "container");
    var layout = el("div", "lesson");

    /* Sidebar TOC */
    var side = el("aside", "lesson__side");
    side.append(el("div", "lesson__side-title", "On this page"));
    var toc = el("nav", "toc");
    var headings = lesson.sections.filter(function (s) {
      return s.type === "h";
    });
    headings.forEach(function (h, i) {
      var a = el("a", null, h.text);
      a.href = "#/lesson/" + lesson.id;
      a.dataset.target = "sec-" + lesson.id + "-" + i;
      a.addEventListener("click", function (ev) {
        ev.preventDefault();
        var target = document.getElementById(
          "sec-" + lesson.id + "-" + i
        );
        if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      toc.append(a);
    });
    side.append(toc);

    /* Main column */
    var main = el("div", "lesson__main");

    var crumb = el("div", "breadcrumb");
    var homeLink = el("a", null, "All lessons");
    homeLink.href = "#/";
    crumb.append(homeLink);
    crumb.append(el("span", null, "/"));
    crumb.append(el("span", null, "Lesson " + pad(lesson.id)));
    main.append(crumb);

    var headWrap = el("div", "lesson__head");
    var meta = el("div", "lesson__meta");
    meta.append(el("span", "chip chip--accent", "Lesson " + pad(lesson.id)));
    meta.append(el("span", "chip", lesson.level));
    meta.append(el("span", "chip", lesson.duration));
    meta.append(
      el("span", "chip", lesson.quiz.length + " quiz questions")
    );
    headWrap.append(meta);
    headWrap.append(el("h1", null, lesson.title));
    headWrap.append(el("p", null, lesson.summary));
    main.append(headWrap);

    /* Goals */
    var goals = el("div", "goals");
    goals.append(el("h3", null, "Learning objectives"));
    var goalList = el("ul");
    lesson.goals.forEach(function (g) {
      goalList.append(el("li", null, g));
    });
    goals.append(goalList);
    main.append(goals);

    /* Prose */
    var prose = el("div", "prose");
    var hCount = 0;
    lesson.sections.forEach(function (s) {
      prose.append(renderSection(s, lesson, function () {
        return hCount++;
      }));
    });
    main.append(prose);

    /* Quiz */
    main.append(renderQuiz(lesson));

    /* Prev / next */
    main.append(renderLessonNav(lesson));

    layout.append(side);
    layout.append(main);
    container.append(layout);
    appEl.append(container);

    setupScrollSpy(lesson);
  }

  function renderSection(s, lesson, nextH) {
    var node;
    switch (s.type) {
      case "h":
        var idx = nextH();
        node = el("h2", null, s.text);
        node.id = "sec-" + lesson.id + "-" + idx;
        return node;
      case "p":
        return el("p", null, s.text);
      case "code":
        node = el("pre");
        node.append(el("code", null, s.text));
        return node;
      case "list":
        node = el("ul");
        s.items.forEach(function (item) {
          node.append(el("li", null, item));
        });
        return node;
      case "callout":
        node = el(
          "div",
          "callout" + (s.variant ? " callout--" + s.variant : "")
        );
        node.append(el("span", null, s.text));
        return node;
      default:
        return el("p", null, s.text || "");
    }
  }

  /* --------------------------------------------------------------------- quiz */

  function renderQuiz(lesson) {
    var quiz = el("section", "quiz");
    quiz.id = "quiz";

    var head = el("div", "quiz__head");
    head.append(el("h2", null, "Check your understanding"));
    head.append(
      el(
        "span",
        "chip",
        lesson.quiz.length + " questions · best score is saved"
      )
    );
    quiz.append(head);
    quiz.append(
      el(
        "p",
        "quiz__intro",
        "Answer all questions, then submit to see your score and a short explanation for each answer."
      )
    );

    var state = {
      answers: new Array(lesson.quiz.length).fill(null),
      submitted: false,
      refs: [],
    };
    quizState[lesson.id] = state;

    lesson.quiz.forEach(function (question, qi) {
      quiz.append(renderQuestion(lesson, question, qi, state));
    });

    var footer = el("div", "quiz__footer");
    var submitBtn = el("button", "btn btn--primary", "Submit answers");
    submitBtn.type = "button";
    submitBtn.addEventListener("click", function () {
      submitQuiz(lesson, state, submitBtn, retryBtn, resultSlot);
    });

    var retryBtn = el("button", "btn", "Try again");
    retryBtn.type = "button";
    retryBtn.style.display = "none";
    retryBtn.addEventListener("click", function () {
      retryQuiz(lesson, state, submitBtn, retryBtn, resultSlot);
    });

    footer.append(submitBtn);
    footer.append(retryBtn);
    quiz.append(footer);

    var resultSlot = el("div", "result-slot");
    resultSlot.id = "quiz-result";
    quiz.append(resultSlot);

    return quiz;
  }

  function renderQuestion(lesson, question, qi, state) {
    var q = el("div", "q");
    q.id = "q-" + lesson.id + "-" + qi;
    q.append(
      el("div", "q__num", "Question " + (qi + 1) + " of " + lesson.quiz.length)
    );
    q.append(el("div", "q__text", question.q));

    var opts = el("div", "opts");
    var keys = ["A", "B", "C", "D", "E", "F"];
    var optRefs = [];

    question.options.forEach(function (optText, oi) {
      var label = el("label", "opt");
      label.dataset.index = oi;

      var input = el("input");
      input.type = "radio";
      input.name = "q-" + lesson.id + "-" + qi;
      input.value = oi;
      input.addEventListener("change", function () {
        if (state.submitted) return;
        state.answers[qi] = oi;
        optRefs.forEach(function (ref, idx) {
          ref.classList.toggle("is-selected", idx === oi);
        });
      });

      label.append(input);
      label.append(el("span", "opt__key", keys[oi] || "?"));
      label.append(el("span", null, optText));
      opts.append(label);
      optRefs.push(label);
    });

    q.append(opts);

    var explain = el("div", "explain");
    explain.style.display = "none";
    q.append(explain);

    state.refs.push({ q: q, optRefs: optRefs, explain: explain, question: question });
    return q;
  }

  function submitQuiz(lesson, state, submitBtn, retryBtn, resultSlot) {
    var unanswered = state.answers.filter(function (a) {
      return a === null;
    }).length;
    if (unanswered > 0) {
      toast(unanswered + " question(s) still unanswered");
      var firstUnanswered = state.answers.indexOf(null);
      var target = document.getElementById("q-" + lesson.id + "-" + firstUnanswered);
      if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }

    var score = 0;
    state.refs.forEach(function (ref, qi) {
      var correct = ref.question.answer;
      var chosen = state.answers[qi];
      var isRight = chosen === correct;
      if (isRight) score++;

      ref.optRefs.forEach(function (label, oi) {
        label.querySelector("input").disabled = true;
        label.classList.remove("is-selected");
        if (oi === correct) label.classList.add("is-correct");
        if (oi === chosen && !isRight) label.classList.add("is-wrong");
      });

      ref.explain.style.display = "block";
      ref.explain.innerHTML = "";
      ref.explain.append(el("strong", null, isRight ? "Correct. " : "Not quite. "));
      ref.explain.append(
        el("span", null, "Correct answer: " + keys(ref.question.answer) + ". ")
      );
      ref.explain.append(el("span", null, ref.question.explain));
    });

    state.submitted = true;
    submitBtn.style.display = "none";
    retryBtn.style.display = "inline-flex";

    showResult(lesson, score, resultSlot);
    recordScore(lesson, score);
  }

  function showResult(lesson, score, resultSlot) {
    var total = lesson.quiz.length;
    var pct = Math.round((score / total) * 100);
    var pass = pct >= 70;

    resultSlot.innerHTML = "";
    var result = el(
      "div",
      "result " + (pass ? "result--pass" : "result--fail")
    );
    var scoreBox = el("div", "result__score");
    scoreBox.append(el("span", null, score + "/" + total));
    scoreBox.append(el("span", null, "  ")); // spacer
    result.append(scoreBox);

    var body = el("div", "result__body");
    var verdict = pass
      ? pct === 100
        ? "Perfect score -- excellent work."
        : "Nice work -- you passed this lesson."
      : "Keep going -- review the explanations and try again.";
    body.append(el("p", null, verdict));
    body.append(
      el(
        "p",
        null,
        pct + "% correct. Explanations for every question are shown above."
      )
    );
    result.append(body);

    var again = el("button", "btn", "Review lesson");
    again.type = "button";
    again.addEventListener("click", function () {
      var prose = document.querySelector(".prose");
      if (prose) prose.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    result.append(again);

    resultSlot.append(result);
    resultSlot.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function recordScore(lesson, score) {
    var progress = getProgress();
    var prev = progress[lesson.id] || { best: 0, completed: false };
    var best = Math.max(prev.best || 0, score);
    progress[lesson.id] = {
      best: best,
      total: lesson.quiz.length,
      completed: true,
    };
    saveProgress(progress);
    renderTopbarProgress();
    toast("Score saved: " + score + "/" + lesson.quiz.length);
  }

  function retryQuiz(lesson, state, submitBtn, retryBtn, resultSlot) {
    state.answers = new Array(lesson.quiz.length).fill(null);
    state.submitted = false;
    state.refs.forEach(function (ref) {
      ref.optRefs.forEach(function (label) {
        label.classList.remove("is-correct", "is-wrong", "is-selected");
        label.querySelector("input").checked = false;
        label.querySelector("input").disabled = false;
      });
      ref.explain.style.display = "none";
    });
    submitBtn.style.display = "inline-flex";
    retryBtn.style.display = "none";
    resultSlot.innerHTML = "";
    var quiz = document.getElementById("quiz");
    if (quiz) quiz.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function keys(i) {
    return ["A", "B", "C", "D", "E", "F"][i] || "?";
  }

  /* --------------------------------------------------------------- lesson nav */

  function renderLessonNav(lesson) {
    var nav = el("div", "lesson-nav");
    var prev = LESSONS.find(function (l) {
      return l.id === lesson.id - 1;
    });
    var next = LESSONS.find(function (l) {
      return l.id === lesson.id + 1;
    });

    if (prev) {
      var a = el("a");
      a.href = "#/lesson/" + prev.id;
      a.append(el("span", "dir", "Previous"));
      a.append(el("span", "ttl", "Lesson " + pad(prev.id) + " · " + prev.title));
      nav.append(a);
    } else {
      var home = el("a");
      home.href = "#/";
      home.append(el("span", "dir", "Back to"));
      home.append(el("span", "ttl", "All lessons"));
      nav.append(home);
    }

    if (next) {
      var b = el("a", "next");
      b.href = "#/lesson/" + next.id;
      b.append(el("span", "dir", "Next"));
      b.append(el("span", "ttl", "Lesson " + pad(next.id) + " · " + next.title));
      nav.append(b);
    } else {
      var done = el("a", "next");
      done.href = "#/";
      done.append(el("span", "dir", "Finished"));
      done.append(el("span", "ttl", "Back to all lessons"));
      nav.append(done);
    }
    return nav;
  }

  /* ------------------------------------------------------------- scroll spy */

  function setupScrollSpy(lesson) {
    var links = Array.prototype.slice.call(
      document.querySelectorAll(".toc a")
    );
    if (!links.length || !("IntersectionObserver" in window)) return;

    var targets = links
      .map(function (a) {
        return document.getElementById(a.dataset.target);
      })
      .filter(Boolean);

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            links.forEach(function (l) {
              l.classList.toggle(
                "is-active",
                l.dataset.target === entry.target.id
              );
            });
          }
        });
      },
      { rootMargin: "-80px 0px -75% 0px", threshold: 0 }
    );
    targets.forEach(function (t) {
      observer.observe(t);
    });
  }

  /* ------------------------------------------------------------------- theme */

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch (e) {}
  }

  function initTheme() {
    var saved;
    try {
      saved = localStorage.getItem(THEME_KEY);
    } catch (e) {}
    if (!saved) {
      saved =
        window.matchMedia &&
        window.matchMedia("(prefers-color-scheme: dark)").matches
          ? "dark"
          : "light";
    }
    applyTheme(saved);
    document
      .getElementById("theme-toggle")
      .addEventListener("click", function () {
        var current =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        applyTheme(current);
      });
  }

  /* -------------------------------------------------------------------- init */

  window.addEventListener("hashchange", render);
  initTheme();
  render();
})();
