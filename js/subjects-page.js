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

  function isGated(test) {
    if (!test) return false;
    if (test.isFree === true) return false;
    return !isLoggedIn();
  }

  function openLoginModal() {
    try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e) {}
  }

  const state = { subject: null, tests: [] };

  function buildCard(test) {
    const useAs = window.PK && window.PK.lang === "as";
    const title = (useAs && test.titleAs && test.titleAs.trim()) ? test.titleAs : test.title;
    const freeChip = test.isFree === true ? '<span class="free-chip">' + esc(t("freeTest")) + '</span>' : "";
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
        openLoginModal();
      } else {
        window.location.href = startHref;
      }
    });

    return card;
  }

  function render() {
    const freeTests = [];
    const nonFreeTests = [];
    state.tests.forEach(test => {
      if (test.isFree === true) freeTests.push(test);
      else nonFreeTests.push(test);
    });

    const freeList = $("subjFree");
    const freeSec = freeList ? freeList.closest(".archive-section") : null;
    if (freeList) {
      freeList.replaceChildren();
      freeTests.sort((a, b) => b.createdAt - a.createdAt).forEach(x => freeList.appendChild(buildCard(x)));
    }
    if (freeSec) freeSec.hidden = freeTests.length === 0;

    const allList = $("subjAll");
    const allSec = allList ? allList.closest(".archive-section") : null;
    if (allList) {
      allList.replaceChildren();
      nonFreeTests.sort((a, b) => b.createdAt - a.createdAt).forEach(x => allList.appendChild(buildCard(x)));
    }
    if (allSec) allSec.hidden = nonFreeTests.length === 0;

    if (state.tests.length === 0) {
      $("subjEmpty").hidden = false;
      $("subjTestArchive").hidden = true;
    } else {
      $("subjEmpty").hidden = true;
      $("subjTestArchive").hidden = false;
    }
  }

  async function load() {
    const params = new URLSearchParams(window.location.search);
    const slug = (params.get("slug") || "").trim();
    if (!slug) { $("subjLoading").hidden = true; $("subjEmpty").hidden = false; return; }

    try {
      const homeRes = await fetch("https://preparekora-home-api.yadavsubba2003.workers.dev/home/content");
      if (homeRes.ok) {
        const data = await homeRes.json();
        const subjects = Array.isArray(data.subjects) ? data.subjects : [];
        const found = subjects.find(s => {
          const sSlug = s.slug || (s.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
          return sSlug === slug;
        });
        if (found) {
          state.subject = found;
          $("subjectHeading").textContent = found.name || "Subject";
          $("subjectSub").textContent = found.subtitle || "Browse tests by subject";
        }
      }
    } catch (e) {}

    try {
      const res = await fetch(API_BASE + "/subjects/" + encodeURIComponent(slug) + "/tests");
      if (res.ok) {
        const data = await res.json();
        state.tests = Array.isArray(data.tests) ? data.tests : [];
      }
    } catch (e) {}

    $("subjLoading").hidden = true;
    render();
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
    if (state.subject) {
      const useAs = window.PK && window.PK.lang === "as";
      $("subjectHeading").textContent = (useAs && state.subject.nameAs) ? state.subject.nameAs : (state.subject.name || "Subject");
      $("subjectSub").textContent = (useAs && state.subject.subtitleAs) ? state.subject.subtitleAs : (state.subject.subtitle || "Browse tests by subject");
    }
    render();
    if (searchOverlay && searchOverlay.classList.contains("open")) {
      renderSearchResults(searchInput ? searchInput.value : "");
    }
  });

  document.addEventListener("pk:student-auth-changed", function () {
    if (state.tests.length) render();
    if (searchOverlay && searchOverlay.classList.contains("open")) {
      renderSearchResults(searchInput ? searchInput.value : "");
    }
  });

  load();
})();
