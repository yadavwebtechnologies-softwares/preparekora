"use strict";
(function () {
  const MAIN_API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";

  function $(id) { return document.getElementById(id); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[c])); }
  function T(k, v) { return (window.PK && PK.t) ? PK.t(k, v) : k; }
  function slugify(name) { return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, ""); }

  const path = ((window.location.pathname || "").split("/").pop() || "").split("?")[0];

  async function loadExams() {
    const grid = $("examsGrid"); const empty = $("examsEmpty");
    if (!grid) return;
    try {
      const res = await fetch(HOME_API + "/home/content", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const exams = Array.isArray(data.exams) ? data.exams : [];
      if (!exams.length) { if (empty) empty.hidden = false; return; }
      grid.innerHTML = exams.map(ex => {
        const slug = ex.slug || slugify(ex.name);
        return '<a href="exam.html?slug=' + encodeURIComponent(slug) + '" class="exam-card">' +
          '<div class="exam-icon">' + esc((ex.name || "?").charAt(0).toUpperCase()) + '</div>' +
          '<div class="exam-info"><h3 class="exam-name">' + esc(ex.displayName || ex.name) + '</h3>' +
          '<p class="exam-meta">' + (ex.testCount || 0) + ' test' + ((ex.testCount || 0) === 1 ? "" : "s") + '</p></div></a>';
      }).join("");
    } catch (e) { if (empty) empty.hidden = false; }
  }

  async function loadSubjects() {
    const grid = $("subjectsGrid"); const empty = $("subjectsEmpty");
    if (!grid) return;
    try {
      const res = await fetch(HOME_API + "/home/content", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const subjects = Array.isArray(data.subjects) ? data.subjects : [];
      if (!subjects.length) { if (empty) empty.hidden = false; return; }
      grid.innerHTML = subjects.map(s => {
        const slug = s.slug || slugify(s.name);
        return '<a href="subjects.html?slug=' + encodeURIComponent(slug) + '" class="subject-card">' +
          '<div class="subject-icon">' + esc((s.name || "?").charAt(0).toUpperCase()) + '</div>' +
          '<div class="subject-info"><h3 class="subject-name">' + esc(s.name) + '</h3>' +
          (s.subtitle ? '<p class="subject-meta">' + esc(s.subtitle) + '</p>' : '') + '</div></a>';
      }).join("");
    } catch (e) { if (empty) empty.hidden = false; }
  }

  async function loadTests() {
    const grid = $("testsGrid"); const empty = $("testsEmpty");
    if (!grid) return;
    try {
      const res = await fetch(MAIN_API + "/tests", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const tests = Array.isArray(data.tests) ? data.tests : [];
      if (!tests.length) { if (empty) empty.hidden = false; return; }
      grid.replaceChildren();
      tests.forEach(function (t) {
        if (!t || !t.id) return;
        let card = null;
        if (window.PK_TEST_CARD && typeof window.PK_TEST_CARD.build === "function") {
          card = window.PK_TEST_CARD.build(t);
        }
        if (!card) {
          // Fallback inline renderer — never blank even if PK_TEST_CARD fails to load
          card = document.createElement("article");
          card.className = "test-card";
          const free = t.isFree === true ? '<span class="free-chip">FREE</span>' : "";
          card.innerHTML =
            '<div class="test-icon" aria-hidden="true"></div>' +
            '<div class="test-info">' +
              '<h3 class="test-title">' + esc(t.title || "Untitled") + '</h3>' +
              '<div class="test-meta">' +
                '<span>' + (Number(t.questionCount) || 0) + ' Questions</span>' +
                '<span>' + (Number(t.minutes) || 0) + ' Minutes</span>' +
                free +
              '</div>' +
            '</div>' +
            '<a class="test-arrow" href="mock-test.html?test=' + encodeURIComponent(t.id) + '"></a>';
          card.addEventListener("click", function (e) {
            e.preventDefault();
            window.location.href = "mock-test.html?test=" + encodeURIComponent(t.id);
          });
        }
        grid.appendChild(card);
      });
    } catch (e) {
      console.error("loadTests failed:", e);
      if (empty) empty.hidden = false;
    }
  }

  async function loadCA() {
    const grid = $("caGrid"); const empty = $("caEmpty");
    if (!grid) return;
    try {
      const res = await fetch(MAIN_API + "/current-affairs", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const items = Array.isArray(data.items) ? data.items : [];
      if (!items.length) { if (empty) empty.hidden = false; return; }
      const lang = (window.PK && PK.lang) || "en";
      grid.innerHTML = items.map(it => {
        const title = lang === "as" ? (it.titleAs || it.titleEn || "") : (it.titleEn || it.titleAs || "");
        if (!title) return "";
        const cat = it.category ? '<span class="ca-category-badge">' + esc(it.category) + '</span>' : "";
        return '<a href="current-affair.html?id=' + encodeURIComponent(it.id) + '" class="ca-card">' + cat + '<h3 class="ca-card-title">' + esc(title) + '</h3></a>';
      }).filter(Boolean).join("");
    } catch (e) { if (empty) empty.hidden = false; }
  }

  async function loadEbooks() {
    const grid = $("ebooksListingGrid"); const empty = $("ebooksListingEmpty");
    if (!grid) return;
    try {
      const res = await fetch(MAIN_API + "/ebooks", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error();
      const data = await res.json();
      const ebooks = Array.isArray(data.ebooks) ? data.ebooks : [];
      if (!ebooks.length) { if (empty) empty.hidden = false; return; }
      grid.innerHTML = ebooks.map(e => {
        const initial = (e.title || "?").charAt(0).toUpperCase();
        const cover = e.coverPath ? '<img src="' + esc(e.coverPath) + '" alt="" loading="lazy" onerror="this.parentNode.textContent=\'' + esc(initial) + '\'">' : initial;
        const orig = e.originalPrice > e.price ? '<span class="pk-ebook-original-price">₹' + e.originalPrice + '</span>' : '';
        return '<a href="ebook.html?id=' + encodeURIComponent(e.id) + '" class="pk-ebook-card">' +
          '<div class="pk-ebook-cover">' + cover + '</div>' +
          '<div class="pk-ebook-card-body"><h3 class="pk-ebook-card-title">' + esc(e.title) + '</h3></div>' +
          '<div class="pk-ebook-card-side"><div class="pk-ebook-price">' + orig + '₹' + (e.price || 0) + '</div>' +
          '<div class="pk-ebook-card-actions"><span class="pk-ebook-link pk-ebook-link-primary">View details</span><span class="pk-ebook-link">Sample</span></div></div></a>';
      }).join("");
    } catch (e) { if (empty) empty.hidden = false; }
  }

  if (path === "exams.html") loadExams();
  else if (path === "all-subjects.html") loadSubjects();
  else if (path === "mock-tests.html") loadTests();
  else if (path === "current-affairs.html") loadCA();
  else if (path === "ebooks.html") loadEbooks();

  document.addEventListener("pk:langchange", function () {
    if (path === "current-affairs.html") loadCA();
  });
})();
