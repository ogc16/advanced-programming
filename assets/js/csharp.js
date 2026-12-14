/* ==========================================================================
   C# Interview Prep -- page logic
   Tabs, filtering, Q&A accordion, random question, programs, copy-to-clipboard
   ========================================================================== */

(function () {
  "use strict";

  var THEME_KEY = "ap2.theme";

  var state = {
    tab: "interview",
    category: "all",
    query: "",
    progQuery: "",
  };

  /* ------------------------------------------------------------------ utils */

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function answerBlocks(container, blocks) {
    blocks.forEach(function (b) {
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
      }
    });
  }

  function searchBlob(q) {
    var parts = [q.q, (q.tags || []).join(" "), q.cat];
    q.answer.forEach(function (b) {
      if (b.text) parts.push(b.text);
      if (b.items) parts.push(b.items.join(" "));
    });
    return parts.join(" ").toLowerCase();
  }

  function toast(message) {
    var t = document.getElementById("toast");
    if (!t) return;
    t.textContent = message;
    t.classList.add("is-visible");
    window.clearTimeout(t._t);
    t._t = window.setTimeout(function () {
      t.classList.remove("is-visible");
    }, 1800);
  }

  function copyText(text, btn) {
    function done() {
      var original = btn.textContent;
      btn.textContent = "Copied!";
      setTimeout(function () {
        btn.textContent = original;
      }, 1200);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {
        fallbackCopy(text);
        done();
      });
    } else {
      fallbackCopy(text);
      done();
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ------------------------------------------------------------ interview */

  function filteredQuestions() {
    var q = state.query.trim().toLowerCase();
    return CSHARP_QUESTIONS.filter(function (item) {
      if (state.category !== "all" && item.cat !== state.category) return false;
      if (!q) return true;
      return searchBlob(item).indexOf(q) !== -1;
    });
  }

  function renderFilters(container) {
    container.innerHTML = "";
    var all = el("button", "filter" + (state.category === "all" ? " is-active" : ""));
    all.type = "button";
    all.append(el("span", null, "All"));
    all.append(el("span", "filter__n", String(CSHARP_QUESTIONS.length)));
    all.addEventListener("click", function () {
      state.category = "all";
      renderInterview();
    });
    container.append(all);

    CSHARP_CATEGORIES.forEach(function (cat) {
      var n = CSHARP_QUESTIONS.filter(function (q) {
        return q.cat === cat;
      }).length;
      var btn = el(
        "button",
        "filter" + (state.category === cat ? " is-active" : "")
      );
      btn.type = "button";
      btn.append(el("span", null, cat));
      btn.append(el("span", "filter__n", String(n)));
      btn.addEventListener("click", function () {
        state.category = cat;
        renderInterview();
      });
      container.append(btn);
    });
  }

  function renderInterview() {
    var list = document.getElementById("qa-list");
    var filterBar = document.getElementById("filters");
    var meta = document.getElementById("qa-meta");
    if (!list) return;

    renderFilters(filterBar);
    list.innerHTML = "";

    var items = filteredQuestions();
    meta.textContent =
      items.length +
      (items.length === 1 ? " question" : " questions") +
      (state.category !== "all" ? " in " + state.category : "");

    if (!items.length) {
      var empty = el("div", "empty");
      empty.append(el("strong", null, "No questions match your search"));
      empty.append(el("span", null, "Try a different keyword or clear the filters."));
      list.append(empty);
      return;
    }

    items.forEach(function (item) {
      list.append(questionCard(item));
    });
  }

  function questionCard(item) {
    var card = el("div", "qa");

    var head = el("div", "qa__head");
    head.setAttribute("role", "button");
    head.tabIndex = 0;

    var chev = el("span", "qa__chev");
    chev.innerHTML =
      '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18l6-6-6-6"/></svg>';
    head.append(chev);

    var main = el("div", "qa__main");
    main.append(el("div", "qa__q", item.q));

    var tags = el("div", "qa__tags");
    tags.append(el("span", "tag tag--cat", item.cat));
    tags.append(
      el("span", "tag tag--level-" + item.level, capitalise(item.level))
    );
    (item.tags || []).forEach(function (t) {
      tags.append(el("span", "tag", t));
    });
    main.append(tags);
    head.append(main);

    var body = el("div", "qa__body");
    body.append(el("h4", null, "Model answer"));
    answerBlocks(body, item.answer);

    function toggle() {
      card.classList.toggle("is-open");
    }
    head.addEventListener("click", toggle);
    head.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });

    card.append(head);
    card.append(body);
    return card;
  }

  function capitalise(s) {
    return s.charAt(0).toUpperCase() + s.slice(1);
  }

  function randomQuestion() {
    var pool = filteredQuestions();
    if (!pool.length) pool = CSHARP_QUESTIONS;
    var item = pool[Math.floor(Math.random() * pool.length)];

    var box = document.getElementById("random-q");
    box.innerHTML = "";

    var qLine = el("div", "random-q__q");
    qLine.append(el("span", "tag tag--cat", item.cat));
    qLine.append(el("span", null, "  " + item.q));
    box.append(qLine);

    var ans = el("div", "random-q__a");
    answerBlocks(ans, item.answer);
    box.append(ans);

    box.classList.add("is-open");
    box.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  /* ------------------------------------------------------------- programs */

  function renderPrograms() {
    var grid = document.getElementById("prog-grid");
    var meta = document.getElementById("prog-meta");
    if (!grid) return;

    var q = state.progQuery.trim().toLowerCase();
    var items = CSHARP_PROGRAMS.filter(function (p) {
      if (!q) return true;
      var blob = (
        p.title +
        " " +
        p.desc +
        " " +
        (p.concepts || []).join(" ")
      ).toLowerCase();
      return blob.indexOf(q) !== -1;
    });

    grid.innerHTML = "";
    meta.textContent =
      items.length + (items.length === 1 ? " program" : " programs");

    if (!items.length) {
      var empty = el("div", "empty");
      empty.append(el("strong", null, "No programs match your search"));
      empty.append(el("span", null, "Try another keyword."));
      grid.append(empty);
      return;
    }

    items.forEach(function (p) {
      grid.append(programCard(p));
    });
  }

  function programCard(p) {
    var card = el("div", "prog");

    var head = el("div", "prog__head");
    var title = el("div", "prog__title");
    title.append(el("h3", null, p.title));
    title.append(el("span", "tag tag--level-" + p.level, capitalise(p.level)));
    head.append(title);
    head.append(el("p", "prog__desc", p.desc));
    card.append(head);

    var codeWrap = el("div", "prog__code");
    var copy = el("button", "copy-btn", "Copy");
    copy.type = "button";
    copy.addEventListener("click", function () {
      copyText(p.code, copy);
    });
    codeWrap.append(copy);
    var pre = el("pre");
    pre.append(el("code", null, p.code));
    codeWrap.append(pre);
    card.append(codeWrap);

    var out = el("div", "prog__out");
    out.append(el("b", null, "Sample output"));
    out.append(document.createTextNode(p.output));
    card.append(out);

    var concepts = el("div", "prog__concepts");
    (p.concepts || []).forEach(function (c) {
      concepts.append(el("span", "tag", c));
    });
    card.append(concepts);

    return card;
  }

  /* ------------------------------------------------------------------ tabs */

  function switchTab(tab) {
    state.tab = tab;
    document.querySelectorAll(".tab").forEach(function (t) {
      t.classList.toggle("is-active", t.dataset.tab === tab);
    });
    document.querySelectorAll(".panel").forEach(function (p) {
      p.classList.toggle("is-active", p.dataset.panel === tab);
    });
  }

  /* ----------------------------------------------------------------- wiring */

  function init() {
    document.querySelectorAll(".tab").forEach(function (t) {
      t.addEventListener("click", function () {
        switchTab(t.dataset.tab);
      });
    });

    var searchInput = document.getElementById("search");
    searchInput.addEventListener("input", function () {
      state.query = searchInput.value;
      renderInterview();
    });

    var progSearch = document.getElementById("prog-search");
    progSearch.addEventListener("input", function () {
      state.progQuery = progSearch.value;
      renderPrograms();
    });

    document.getElementById("expand-all").addEventListener("click", function () {
      document.querySelectorAll(".qa").forEach(function (c) {
        c.classList.add("is-open");
      });
    });
    document.getElementById("collapse-all").addEventListener("click", function () {
      document.querySelectorAll(".qa").forEach(function (c) {
        c.classList.remove("is-open");
      });
    });
    document.getElementById("random-btn").addEventListener("click", randomQuestion);

    initTheme();
    document.getElementById("cnt-interview").textContent = String(
      CSHARP_QUESTIONS.length
    );
    document.getElementById("cnt-programs").textContent = String(
      CSHARP_PROGRAMS.length
    );
    renderInterview();
    renderPrograms();
  }

  /* ----------------------------------------------------------------- theme */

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
    document.getElementById("theme-toggle").addEventListener("click", function () {
      var current =
        document.documentElement.getAttribute("data-theme") === "dark"
          ? "light"
          : "dark";
      applyTheme(current);
    });
  }

  document.addEventListener("DOMContentLoaded", init);
})();
