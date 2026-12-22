"use strict";
(function () {
  const API_BASE = (function () {
    const h = window.location.hostname;
    const isLocal = h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" || h === "" || h.endsWith(".local");
    return isLocal ? "http://localhost:8787/api" : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  function $(id) { return document.getElementById(id); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[c])); }
  function t(k, v) { return (window.PK && window.PK.t) ? window.PK.t(k, v) : k; }

  function isLoggedIn() {
    try { return !!(window.PK_STUDENT && typeof window.PK_STUDENT.isLoggedIn === "function" && window.PK_STUDENT.isLoggedIn()); }
    catch (e) { return false; }
  }

  function openLoginModal() {
    try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e) {}
  }

    const state = { subject: null, tests: [] };

  const SUBJ_CACHE_PREFIX = "pk_subj_cache_v1_";
  function readSubjCache(slug) {
    try {
      const raw = sessionStorage.getItem(SUBJ_CACHE_PREFIX + slug);
      if (!raw) return null;
      const p = JSON.parse(raw);
      if (!p || Date.now() - (p.ts || 0) > 300000) return null;
      return p;
    } catch (e) { return null; }
  }
  function writeSubjCache(slug, subject, tests) {
    try {
      sessionStorage.setItem(SUBJ_CACHE_PREFIX + slug, JSON.stringify({
        subject: subject, tests: tests, ts: Date.now()
      }));
    } catch (e) {}
  }

  function isFreeTest(test) {
    return !!(test && test.isFree === true);
  }

  function isGated(test) {
    if (!test) return false;
    if (isFreeTest(test)) return false;
    return !isLoggedIn();
  }

  function buildCard(test) {
    const useAs = window.PK && window.PK.lang === "as";
    const title = (useAs && test.titleAs && test.titleAs.trim()) ? test.titleAs : test.title;
    const freeChip = isFreeTest(test) ? '<span class="free-chip">' + esc(t("freeTest")) + '</span>' : "";
    const startLabel = t("start");
    const startHref = "mock-test.html?test=" + encodeURIComponent(test.id);

    const card = document.createElement("article");
    card.className = "test-card";
    card.innerHTML =
      '<div class="test-icon" aria-hidden="true"></div>' +
      '<div class="test-info">' +
        '<div class="test-title-row">' +
          '<h3 class="test-title">' + esc(title) + '</h3>' +
          freeChip +
        '</div>' +
        '<div class="test-meta">' +
          '<span>' + (Number(test.questionCount) || 0) + ' ' + esc(t("questionsUnit")) + '</span>' +
          '<span>' + (Number(test.minutes) || 0) + ' ' + esc(t("minutesUnit")) + '</span>' +
        '</div>' +
      '</div>' +
      '<a class="test-arrow" href="' + startHref + '" aria-label="' + esc(startLabel) + ' ' + esc(title) + '"></a>';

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
    const hero = $("subjHero");
    if (!hero || !state.subject) return;
    const subj = state.subject;
    const count = state.tests.length;
    const totalMcqs = state.tests.reduce((sum, x) => sum + (Number(x.questionCount) || 0), 0);

    const useAs = window.PK && window.PK.lang === "as";
    const name = useAs && subj.nameAs && String(subj.nameAs).trim()
      ? subj.nameAs : (subj.name || "Subject");
    const sub = useAs && subj.subtitleAs && String(subj.subtitleAs).trim()
      ? subj.subtitleAs : (subj.subtitle || "");
    const desc = useAs && subj.descriptionAs && String(subj.descriptionAs).trim()
      ? subj.descriptionAs : (subj.description || "");

    hero.innerHTML =
      '<div class="subpage-hero-inner">' +
        '<h1 class="subpage-hero-title">' + esc(name) + '</h1>' +
        (sub ? '<p class="subpage-hero-subtitle">' + esc(sub) + '</p>' : '') +
        (desc ? '<p class="subpage-hero-desc">' + esc(desc) + '</p>' : '') +
        '<div class="subpage-hero-stats">' +
          '<span class="subpage-stat-chip">' + count + ' ' + esc(t("testsUnit")) + '</span>' +
          '<span class="subpage-stat-chip">' + totalMcqs + ' ' + esc(t("mcqsUnit")) + '</span>' +
        '</div>' +
      '</div>';
  }

  function renderTests() {
    const grid = $("subjAllTests");
    const emptyEl = $("subjEmpty");
    if (!grid) return;

    const freeTestId = state.subject && state.subject.freeTestId;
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
    const section = $("subjAboutSection");
    const headingEl = $("subjAboutHeading");
    const bodyEl = $("subjAboutBody");
    if (!section || !headingEl || !bodyEl || !state.subject) return;

    const subj = state.subject;
    const useAs = window.PK && window.PK.lang === "as";
    const name = useAs && subj.nameAs && String(subj.nameAs).trim()
      ? subj.nameAs : (subj.name || "Subject");
    const desc = useAs && subj.descriptionAs && String(subj.descriptionAs).trim()
      ? subj.descriptionAs : (subj.description || "");

    if (!desc || !desc.trim()) { section.hidden = true; return; }
    headingEl.textContent = t("aboutWord") + " " + name;
    bodyEl.textContent = desc;
    section.hidden = false;
  }

  async function load() {
    const params = new URLSearchParams(window.location.search);
    const slug = (params.get("slug") || "").trim();

    if (!slug) {
      $("subjLoading").hidden = true;
      $("subjContent").hidden = false;
      $("subjEmpty").hidden = false;
      return;
    }

    // Cache hit — instant paint + background refresh
    const cached = readSubjCache(slug);
    if (cached) {
      if (cached.subject) state.subject = cached.subject;
      state.tests = Array.isArray(cached.tests) ? cached.tests : [];
      $("subjLoading").hidden = true;
      $("subjContent").hidden = false;
      if (state.subject) document.title = (state.subject.name || "Subject") + " — PrepareKora.in";
      renderHero();
      renderTests();
      renderAbout();

      Promise.all([
        fetch("https://preparekora-home-api.yadavsubba2003.workers.dev/home/content")
          .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }),
        fetch(API_BASE + "/subjects/" + encodeURIComponent(slug) + "/tests")
          .then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; })
      ]).then(function (results) {
        const homeData = results[0];
        const testsData = results[1];
        if (homeData && Array.isArray(homeData.subjects)) {
          const found = homeData.subjects.find(function (s) {
            const sSlug = s.slug || (s.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
            return sSlug === slug;
          });
          if (found) state.subject = found;
        }
        if (testsData && Array.isArray(testsData.tests)) state.tests = testsData.tests;
        writeSubjCache(slug, state.subject, state.tests);
        renderHero();
        renderTests();
        renderAbout();
      }).catch(function () {});
      return;
    }

    // Cold visit — parallel fetches (was sequential)
    try {
      const results = await Promise.all([
        fetch("https://preparekora-home-api.yadavsubba2003.workers.dev/home/content").catch(function () { return null; }),
        fetch(API_BASE + "/subjects/" + encodeURIComponent(slug) + "/tests").catch(function () { return null; })
      ]);
      const homeRes = results[0];
      const testsRes = results[1];

      if (homeRes && homeRes.ok) {
        const data = await homeRes.json();
        const subjects = Array.isArray(data.subjects) ? data.subjects : [];
        const found = subjects.find(function (s) {
          const sSlug = s.slug || (s.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
          return sSlug === slug;
        });
        if (found) state.subject = found;
      }

      if (testsRes && testsRes.ok) {
        const data = await testsRes.json();
        state.tests = Array.isArray(data.tests) ? data.tests : [];
      }
    } catch (e) {}

    writeSubjCache(slug, state.subject, state.tests);

    $("subjLoading").hidden = true;
    $("subjContent").hidden = false;

    if (state.subject) {
      document.title = (state.subject.name || "Subject") + " — PrepareKora.in";
    }

    renderHero();
    renderTests();
    renderAbout();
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

  /* Mobile menu toggle */
  const menuToggle = $("menuToggle");
  const menuPanel = $("menuPanel");
  const menuIcon = $("menuIcon");
  const hamburgerSVG = '<path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path>';
  const closeSVG = '<path d="m6 6 12 12"></path><path d="M18 6 6 18"></path>';

  function closeMenu() {
    if (!menuPanel || !menuToggle || !menuIcon) return;
    menuPanel.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuIcon.innerHTML = hamburgerSVG;
  }
  function openMenu() {
    if (!menuPanel || !menuToggle || !menuIcon) return;
    menuPanel.classList.add("open");
    menuToggle.setAttribute("aria-expanded", "true");
    menuIcon.innerHTML = closeSVG;
  }
  if (menuToggle && menuPanel && menuIcon) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menuPanel.classList.contains("open")) closeMenu();
      else openMenu();
    });
    document.addEventListener("click", function (e) {
      if (menuPanel.classList.contains("open") && !menuPanel.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    menuPanel.addEventListener("click", function (e) {
      if (e.target.closest("a")) closeMenu();
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
      if (searchOverlay && searchOverlay.classList.contains("open")) closeSearch();
    }
  });

  const y = $("currentYear"); if (y) y.textContent = new Date().getFullYear();

  document.addEventListener("pk:langchange", () => {
    if (state.subject || state.tests.length) {
      renderHero();
      renderTests();
      renderAbout();
    }
    if (searchOverlay && searchOverlay.classList.contains("open")) {
      renderSearchResults(searchInput ? searchInput.value : "");
    }
  });

  document.addEventListener("pk:student-auth-changed", function () {
    if (state.tests.length) renderTests();
    if (searchOverlay && searchOverlay.classList.contains("open")) {
      renderSearchResults(searchInput ? searchInput.value : "");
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

  load();
})();
