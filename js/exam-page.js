"use strict";

(function () {

  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";

  function t(k, v) { return (window.PK && window.PK.t) ? window.PK.t(k, v) : k; }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c]));
  }

  function $(id) { return document.getElementById(id); }

  function showScreen(name) {
    const screens = { loading: $("examLoading"), notFound: $("examNotFound"), content: $("examContent") };
    Object.keys(screens).forEach(k => { if (screens[k]) screens[k].hidden = (k !== name); });
    window.scrollTo({ top: 0, behavior: "auto" });
  }

  function locale() { return (window.PK && window.PK.locale) ? window.PK.locale() : "en-IN"; }

  function formatBadgeDate(ts) {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return { day: "—", month: "—" };
    return { day: d.getDate(), month: d.toLocaleDateString(locale(), { month: "short" }) };
  }

  function groupFor(ts) {
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "earlier";
    const now = new Date();
    const midnight = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((midnight(now) - midnight(d)) / 86400000);
    if (diff <= 0) return "today";
    if (diff === 1) return "yesterday";
    return "earlier";
  }

  function isLoggedIn() {
    try { return !!(window.PK_STUDENT && typeof window.PK_STUDENT.isLoggedIn === "function" && window.PK_STUDENT.isLoggedIn()); }
    catch (e) { return false; }
  }

  function isGated(test) {
    if (!test) return false;
    if (test.isFree === true) return false;
    return !isLoggedIn();
  }

  function openLoginModal() {
    try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e) {}
  }

  function buildCard(test) {
    const dateParts = formatBadgeDate(test.createdAt);
    const card = document.createElement("article");
    card.className = "test-card";

    const useAs = (window.PK && window.PK.lang === "as");
    const examText = (useAs && test.examAs && String(test.examAs).trim())
      ? test.examAs
      : (test && typeof test.exam === "string" ? test.exam.trim() : "");
    const examBadge = examText ? '<span class="exam-badge">' + esc(examText) + '</span>' : "";

    const freeChip = (test && test.isFree === true)
      ? '<span class="free-chip">' + esc(t("freeTest")) + '</span>' : "";

    const startLabel = t("start");
    const startHref = "mock-test.html?test=" + encodeURIComponent(test.id);

    card.innerHTML =
      '<div class="date-badge" aria-hidden="true">' +
        '<span class="date-day">' + dateParts.day + '</span>' +
        '<span class="date-month">' + esc(dateParts.month) + '</span>' +
      '</div>' +
      '<div class="test-info">' +
        '<h3 class="test-title">' + esc((useAs && test.titleAs && String(test.titleAs).trim()) ? test.titleAs : test.title) + '</h3>' +
        '<p class="test-publisher">' + esc(t("byLine", { name: test.publisherName || "—" })) + '</p>' +
        '<div class="test-meta">' +
          examBadge + " " + freeChip +
          '<span>' + (Number(test.questionCount) || 0) + ' ' + esc(t("questionsUnit")) + '</span>' +
          '<span>' + (Number(test.minutes) || 0) + ' ' + esc(t("minutesUnit")) + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="start-button" href="' + startHref + '" aria-label="' + esc(startLabel) + ' ' + esc(test.title) + '">' + esc(startLabel) + '</a>';

    if (isGated(test)) {
      const startBtn = card.querySelector(".start-button");
      if (startBtn) {
        startBtn.addEventListener("click", function (e) {
          e.preventDefault();
          openLoginModal();
        });
      }
    }

    return card;
  }

  const state = {
    exam: null,
    tests: [],
    earlierPage: 1,
    earlierTotalPages: 1
  };

  const EARLIER_PAGE_SIZE = 5;

  function renderTestGroups() {
    const groups = { today: [], yesterday: [], earlier: [] };
    const freeTests = [];

    state.tests.forEach(test => {
      if (test.isFree === true) freeTests.push(test);
      else groups[groupFor(test.createdAt)].push(test);
    });

    // Free tests
    const freeList = $("examFreeTests");
    const freeSection = freeList ? freeList.closest(".archive-section") : null;
    if (freeList) {
      freeList.replaceChildren();
      freeTests.sort((a, b) => b.createdAt - a.createdAt).forEach(test => freeList.appendChild(buildCard(test)));
    }
    if (freeSection) freeSection.hidden = freeTests.length === 0;

    // Today / Yesterday
    const mapping = { today: $("examTodayTests"), yesterday: $("examYesterdayTests") };
    Object.keys(mapping).forEach(key => {
      const container = mapping[key];
      if (!container) return;
      container.replaceChildren();
      groups[key].sort((a, b) => b.createdAt - a.createdAt).forEach(test => container.appendChild(buildCard(test)));
      const section = container.closest(".archive-section");
      if (section) section.hidden = groups[key].length === 0;
    });

    // Earlier (paginated)
    groups.earlier.sort((a, b) => b.createdAt - a.createdAt);
    const totalPages = Math.max(1, Math.ceil(groups.earlier.length / EARLIER_PAGE_SIZE));
    if (state.earlierPage > totalPages) state.earlierPage = totalPages;
    if (state.earlierPage < 1) state.earlierPage = 1;
    state.earlierTotalPages = totalPages;

    const start = (state.earlierPage - 1) * EARLIER_PAGE_SIZE;
    const pageItems = groups.earlier.slice(start, start + EARLIER_PAGE_SIZE);

    const earlierList = $("examEarlierTests");
    const earlierSection = earlierList ? earlierList.closest(".archive-section") : null;
    if (earlierList) {
      earlierList.replaceChildren();
      pageItems.forEach(test => earlierList.appendChild(buildCard(test)));
    }
    if (earlierSection) earlierSection.hidden = groups.earlier.length === 0;

    const pagination = $("examEarlierPagination");
    if (pagination) {
      if (totalPages <= 1) {
        pagination.hidden = true;
      } else {
        pagination.hidden = false;
        const info = $("examEarlierPageInfo");
        if (info) info.textContent = t("pageOf", { a: state.earlierPage, b: totalPages });
        const prev = $("examEarlierPrev");
        const next = $("examEarlierNext");
        if (prev) prev.disabled = state.earlierPage <= 1;
        if (next) next.disabled = state.earlierPage >= totalPages;
      }
    }

    // Overall empty
    const emptyEl = $("examEmpty");
    if (emptyEl) emptyEl.hidden = state.tests.length !== 0;
  }

  function renderHero() {
    const hero = $("examHero");
    if (!hero || !state.exam) return;
    const ex = state.exam;
    const count = state.tests.length;
    const subtitle = ex.subtitle || "";
    const description = ex.description || "";

    const useAs = (window.PK && window.PK.lang === "as");
    const dispName = useAs && ex.displayNameAs && String(ex.displayNameAs).trim()
      ? ex.displayNameAs : (ex.displayName || ex.name);
    const sub = useAs && ex.subtitleAs && String(ex.subtitleAs).trim()
      ? ex.subtitleAs : subtitle;
    const desc = useAs && ex.descriptionAs && String(ex.descriptionAs).trim()
      ? ex.descriptionAs : description;
    hero.innerHTML =
      '<h1 class="exam-hero-title">' + esc(dispName) + '</h1>' +
      (sub ? '<p class="exam-hero-subtitle">' + esc(sub) + '</p>' : '') +
      (desc ? '<p class="exam-hero-description">' + esc(desc) + '</p>' : '') +
      '<p class="exam-hero-count">' + count + ' test' + (count === 1 ? "" : "s") + ' available</p>';
  }

  async function loadExam() {
    const params = new URLSearchParams(window.location.search);
    const slug = params.get("slug");

    if (!slug) {
      showScreen("notFound");
      return;
    }

    try {
      const res = await fetch(HOME_API + "/home/exams/" + encodeURIComponent(slug), {
        headers: { Accept: "application/json" }
      });

      if (res.status === 404) {
        showScreen("notFound");
        return;
      }

      if (!res.ok) {
        showScreen("notFound");
        return;
      }

      const data = await res.json();
      if (!data || !data.exam) {
        showScreen("notFound");
        return;
      }

      state.exam = data.exam;
      state.tests = Array.isArray(data.tests) ? data.tests : [];
      state.earlierPage = 1;

      document.title = (data.exam.displayName || data.exam.name) + " — PrepareKora.in";

      renderHero();
      renderTestGroups();
      showScreen("content");

    } catch (e) {
      showScreen("notFound");
    }
  }

  /* Pagination */
  const earlierPrev = $("examEarlierPrev");
  if (earlierPrev) {
    earlierPrev.addEventListener("click", function () {
      if (state.earlierPage > 1) {
        state.earlierPage--;
        renderTestGroups();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  const earlierNext = $("examEarlierNext");
  if (earlierNext) {
    earlierNext.addEventListener("click", function () {
      if (state.earlierPage < state.earlierTotalPages) {
        state.earlierPage++;
        renderTestGroups();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });
  }

  /* Search overlay — reuse same logic as main.js */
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

  /* Language change */
  document.addEventListener("pk:langchange", function () {
    if (state.exam) {
      renderTestGroups();
      if (searchOverlay && searchOverlay.classList.contains("open")) {
        renderSearchResults(searchInput ? searchInput.value : "");
      }
    }
  });

  document.addEventListener("pk:student-auth-changed", function () {
    if (state.exam) {
      renderTestGroups();
      if (searchOverlay && searchOverlay.classList.contains("open")) {
        renderSearchResults(searchInput ? searchInput.value : "");
      }
    }
  });

  /* Year */
  const yearEl = $("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* Init */
  loadExam();

})();
