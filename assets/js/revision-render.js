/* ==========================================================================
   Generic exam-paper renderer.
   Expects global EXAM_PAPER and (optional) EXAM_SOURCES.
   Blocks: {type:'p'|'list'|'code'|'note'|'key'}
   ========================================================================== */

(function () {
  "use strict";

  var THEME_KEY = "ap2.theme";

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function blocks(container, list) {
    list.forEach(function (b) {
      if (b.type === "p") {
        container.append(el("p", null, b.text));
      } else if (b.type === "list") {
        var ul = el("ul");
        b.items.forEach(function (i) {
          ul.append(el("li", null, i));
        });
        container.append(ul);
      } else if (b.type === "code") {
        var pre = el("pre");
        pre.append(el("code", null, b.text));
        container.append(pre);
      } else if (b.type === "note") {
        var d = el("div", "callout callout--tip");
        d.append(el("span", null, b.text));
        container.append(d);
      } else if (b.type === "key") {
        var k = el("div", "answer-key");
        k.textContent = b.text;
        container.append(k);
      }
    });
  }

  function setText(id, value) {
    var node = document.getElementById(id);
    if (node) node.textContent = value;
  }

  function renderMeta() {
    var m = EXAM_PAPER.meta;
    setText("exam-code", m.code);
    setText("exam-code-2", m.code);
    setText("exam-title", m.title);
    setText("exam-session", m.session);

    var list = document.getElementById("exam-instructions");
    m.instructions.forEach(function (i) {
      list.append(el("li", null, i));
    });

    var tbody = document.getElementById("marks-body");
    EXAM_PAPER.sections.forEach(function (sec) {
      sec.questions.forEach(function (q) {
        var tr = el("tr");
        tr.append(el("td", null, q.n + " -- " + q.title));
        tr.append(el("td", null, q.marks + " marks"));
        tbody.append(tr);
      });
    });
  }

  function renderSections() {
    var host = document.getElementById("exam-body");
    EXAM_PAPER.sections.forEach(function (sec) {
      var section = el("section", "exam-section");

      var titleRow = el("div", "exam-section__title");
      titleRow.append(el("h2", null, sec.title));
      section.append(titleRow);
      section.append(el("p", "exam-section__intro", sec.intro));

      sec.questions.forEach(function (q) {
        section.append(questionCard(q));
      });

      host.append(section);
    });
  }

  function questionCard(q) {
    var card = el("article", "exam-q");

    var head = el("div", "exam-q__head");
    var left = el("div");
    left.append(el("span", "exam-q__no", q.n));
    if (q.title) left.append(el("span", "exam-q__title", q.title));
    head.append(left);
    head.append(el("span", "marks-badge", q.marks + " marks"));
    card.append(head);

    var body = el("div", "exam-q__body");

    q.parts.forEach(function (part) {
      var p = el("div", "part");

      var phead = el("div", "part__head");
      phead.append(el("span", "part__label", part.label));
      phead.append(el("span", "part__marks", "(" + part.marks + " marks)"));
      p.append(phead);

      p.append(el("div", "part__prompt", part.prompt));

      var ansWrap = el("div", "part__answer");
      ansWrap.append(el("div", "answer-label", "Model answer"));
      blocks(ansWrap, part.answer);
      p.append(ansWrap);

      body.append(p);
    });

    if (q.guide && q.guide.length) {
      var guide = el("div", "guide");
      guide.append(el("h4", null, "Marking guide"));
      var ul = el("ul");
      q.guide.forEach(function (g) {
        ul.append(el("li", null, g));
      });
      guide.append(ul);
      body.append(guide);
    }

    card.append(body);
    return card;
  }

  function renderSources() {
    var ul = document.getElementById("source-list");
    if (!ul || typeof EXAM_SOURCES === "undefined") return;
    EXAM_SOURCES.forEach(function (s) {
      var li = el("li");
      var a = el("a", null, s.label);
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer nofollow";
      li.append(a);
      ul.append(li);
    });
  }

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
    var btn = document.getElementById("theme-toggle");
    if (btn) {
      btn.addEventListener("click", function () {
        var current =
          document.documentElement.getAttribute("data-theme") === "dark"
            ? "light"
            : "dark";
        applyTheme(current);
      });
    }
  }

  function init() {
    renderMeta();
    renderSections();
    renderSources();
    initTheme();

    var toggle = document.getElementById("answers-toggle");
    if (toggle) {
      toggle.addEventListener("click", function () {
        var hidden = document.body.classList.toggle("hide-answers");
        toggle.textContent = hidden
          ? "Show model answers"
          : "Hide model answers";
      });
    }

    var printBtn = document.getElementById("print-btn");
    if (printBtn) {
      printBtn.addEventListener("click", function () {
        window.print();
      });
    }
  }

  document.addEventListener("DOMContentLoaded", init);
})();
