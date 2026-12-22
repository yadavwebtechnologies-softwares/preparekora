"use strict";
(function () {

  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";

  function t(k, v) { return (window.PK && window.PK.t) ? window.PK.t(k, v) : k; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c])); }
  function $(id) { return document.getElementById(id); }

  function showScreen(name) {
    const screens = { loading: $("examLoading"), notFound: $("examNotFound"), content: $("examContent") };
    Object.keys(screens).forEach(k => { if (screens[k]) screens[k].hidden = (k !== name); });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function isLoggedIn() {
    try { return !!(window.PK_STUDENT && typeof window.PK_STUDENT.isLoggedIn === "function" && window.PK_STUDENT.isLoggedIn()); }
    catch (e) { return false; }
  }

  function openLoginModal() {
    try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e) {}
  }

    const state = { exam: null, tests: [] };

  function isFreeTest(test) {
    return !!(test && test.isFree === true);
  }

  function isGated(test) {
    if (!test) return false;
    if (isFreeTest(test)) return false;
    return !isLoggedIn();
  }

  function buildCard(test) {
    const card = document.createElement("article");
    card.className = "test-card";

    const useAs = (window.PK && window.PK.lang === "as");
    const titleText = (useAs && test.titleAs && String(test.titleAs).trim()) ? test.titleAs : test.title;
    const freeChip = isFreeTest(test) ? '<span class="free-chip">' + esc(t("freeTest")) + '</span>' : "";

    const startLabel = t("start");
    const startHref = "mock-test.html?test=" + encodeURIComponent(test.id);

    card.innerHTML =
      '<div class="test-icon" aria-hidden="true"></div>' +
      '<div class="test-info">' +
        '<div class="test-title-row">' +
          '<h3 class="test-title">' + esc(titleText) + '</h3>' +
          freeChip +
        '</div>' +
        '<div class="test-meta">' +
          '<span>' + (Number(test.questionCount) || 0) + ' ' + esc(t("questionsUnit")) + '</span>' +
          '<span>' + (Number(test.minutes) || 0) + ' ' + esc(t("minutesUnit")) + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="test-arrow" href="' + startHref + '" aria-label="' + esc(startLabel) + ' ' + esc(titleText) + '"></a>';

    card.addEventListener("click", function (e) {
      e.preventDefault();
      if (isGated(test)) {
        try { sessionStorage.setItem("pk_pending_test", test.id); } catch (err) {}
        openLoginModal();
      } else {
        window.location.href = startHref;
      }
    });

    return card;
  }

  function renderHero() {
    const hero = $("examHero");
    if (!hero || !state.exam) return;
    const ex = state.exam;
    const count = state.tests.length;
    const totalMcqs = state.tests.reduce((sum, x) => sum + (Number(x.questionCount) || 0), 0);

    const useAs = (window.PK && window.PK.lang === "as");
    const dispName = useAs && ex.displayNameAs && String(ex.displayNameAs).trim()
      ? ex.displayNameAs : (ex.displayName || ex.name);
    const sub = useAs && ex.subtitleAs && String(ex.subtitleAs).trim()
      ? ex.subtitleAs : (ex.subtitle || "");
    const desc = useAs && ex.descriptionAs && String(ex.descriptionAs).trim()
      ? ex.descriptionAs : (ex.description || "");

    hero.innerHTML =
      '<div class="subpage-hero-inner">' +
        '<h1 class="subpage-hero-title">' + esc(dispName) + '</h1>' +
        (sub ? '<p class="subpage-hero-subtitle">' + esc(sub) + '</p>' : '') +
        (desc ? '<p class="subpage-hero-desc">' + esc(desc) + '</p>' : '') +
        '<div class="subpage-hero-stats">' +
          '<span class="subpage-stat-chip">' + count + ' ' + esc(t("testsUnit")) + '</span>' +
          '<span class="subpage-stat-chip">' + totalMcqs + ' ' + esc(t("mcqsUnit")) + '</span>' +
        '</div>' +
      '</div>';
  }

  function renderTests() {
    const grid = $("examAllTests");
    const emptyEl = $("examEmpty");
    if (!grid) return;

    const freeTestId = state.exam && state.exam.freeTestId;
    const sorted = state.tests.slice().sort((a, b) => {
      if (freeTestId) {
        if (a.id === freeTestId && b.id !== freeTestId) return -1;
        if (b.id === freeTestId && a.id !== freeTestId) return 1;
      }
      const aFree = a.isFree === true ? 0 : 1;
      const bFree = b.isFree === true ? 0 : 1;
      if (aFree !== bFree) return aFree - bFree;
      return b.createdAt - a.createdAt;
    });

    grid.replaceChildren();
    sorted.forEach(test => grid.appendChild(buildCard(test)));

    grid.hidden = sorted.length === 0;
    if (emptyEl) emptyEl.hidden = sorted.length !== 0;
  }

  function renderAbout() {
    const section = $("examAboutSection");
    const headingEl = $("examAboutHeading");
    const bodyEl = $("examAboutBody");
    if (!section || !headingEl || !bodyEl || !state.exam) return;

    const ex = state.exam;
    const useAs = (window.PK && window.PK.lang === "as");
    const dispName = useAs && ex.displayNameAs && String(ex.displayNameAs).trim()
      ? ex.displayNameAs : (ex.displayName || ex.name);
    const desc = useAs && ex.descriptionAs && String(ex.descriptionAs).trim()
      ? ex.descriptionAs : (ex.description || "");

    if (!desc || !desc.trim()) { section.hidden = true; return; }
    headingEl.textContent = t("aboutWord") + " " + dispName;
    bodyEl.textContent = desc;
    section.hidden = false;
  }

  async function loadExam() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");
    if (!slug) { showScreen("notFound"); return; }

    try {
      const res = await fetch(HOME_API + "/home/exams/" + encodeURIComponent(slug), {
        headers: { Accept: "application/json" }
      });
      if (res.status === 404) { showScreen("notFound"); return; }
      if (!res.ok) { showScreen("notFound"); return; }

      const data = await res.json();
      if (!data || !data.exam) { showScreen("notFound"); return; }

      state.exam = data.exam;
      state.tests = Array.isArray(data.tests) ? data.tests : [];
      document.title = (data.exam.displayName || data.exam.name) + " — PrepareKora.in";

      renderHero();
      renderTests();
      renderAbout();
      showScreen("content");
    } catch (e) {
      showScreen("notFound");
    }
  }

  /* Search overlay */
  const searchOpenBtn = $("searchOpen");
  const searchCloseBtn = $("searchClose");
  const searchOverlay = $("searchOverlay");
  const searchInput = $("searchInput");
  const searchResults = $("searchResults");

  function openSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.add("open");
    searchOverlay.setAttribute("aria-hidden", "false");
    setTimeout(() => { if (searchInput) searchInput.focus(); }, 50);
  }
  function closeSearch() {
    if (!searchOverlay) return;
    searchOverlay.classList.remove("open");
    searchOverlay.setAttribute("aria-hidden", "true");
    if (searchInput) searchInput.value = "";
    renderSearchResults("");
  }
  function renderSearchResults(query) {
    if (!searchResults) return;
    const q = query.trim().toLowerCase();
    searchResults.replaceChildren();

    const matches = state.tests.filter(test => {
      const hay = [test.title || "", test.publisherName || ""].join(" ").toLowerCase();
      return hay.indexOf(q) !== -1;
    });

    if (matches.length === 0) {
      const div = document.createElement("div");
      div.className = "search-empty";
      div.textContent = q ? t("noMatches") : t("searchHint");
      searchResults.appendChild(div);
      return;
    }

    matches.forEach(test => {
      const a = document.createElement("a");
      a.className = "search-result";
      a.href = "mock-test.html?test=" + encodeURIComponent(test.id);
      a.innerHTML =
        '<div class="search-result-title">' + esc(test.title) + '</div>' +
        '<div class="search-result-meta">' +
          esc(t("byLine", { name: test.publisherName || "—" })) +
          ' · ' + (Number(test.questionCount) || 0) + ' ' + esc(t("questionsUnit")) +
          ' · ' + (Number(test.minutes) || 0) + ' ' + esc(t("minutesUnit")) +
        '</div>';
      if (isGated(test)) {
        a.addEventListener("click", function (e) { e.preventDefault(); openLoginModal(); });
      }
      searchResults.appendChild(a);
    });
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener("click", openSearch);
  if (searchCloseBtn) searchCloseBtn.addEventListener("click", closeSearch);
  if (searchOverlay) {
    searchOverlay.addEventListener("click", function (e) { if (e.target === searchOverlay) closeSearch(); });
  }
  if (searchInput) {
    searchInput.addEventListener("input", function () { renderSearchResults(searchInput.value); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && searchOverlay && searchOverlay.classList.contains("open")) closeSearch();
  });

  document.addEventListener("pk:langchange", function () {
    if (state.exam) {
      renderHero();
      renderTests();
      renderAbout();
      if (searchOverlay && searchOverlay.classList.contains("open")) {
        renderSearchResults(searchInput ? searchInput.value : "");
      }
    }
  });

  document.addEventListener("pk:student-auth-changed", function () {
    if (state.exam) {
      renderTests();
      if (searchOverlay && searchOverlay.classList.contains("open")) {
        renderSearchResults(searchInput ? searchInput.value : "");
      }
    }
  });

  document.addEventListener("pk:login-modal-closed", function (e) {
    if (!e || !e.detail || !e.detail.success) return;
    if (!window.PK_STUDENT || typeof window.PK_STUDENT.isLoggedIn !== "function" || !window.PK_STUDENT.isLoggedIn()) return;
    try {
      const pending = sessionStorage.getItem("pk_pending_test");
      if (pending) {
        sessionStorage.removeItem("pk_pending_test");
        window.location.href = "mock-test.html?test=" + encodeURIComponent(pending);
      }
    } catch (err) {}
  });

  const yearEl = $("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  loadExam();

})();
