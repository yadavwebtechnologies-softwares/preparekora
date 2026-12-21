"use strict";
(function () {
  const API_BASE = (function () {
    const h = window.location.hostname;
    const isLocal = h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" || h === "" || h.endsWith(".local");
    return isLocal ? "http://localhost:8787/api" : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  function $(id) { return document.getElementById(id); }

  const state = { subject: null, tests: [] };

  function groupFor(ts) {
    const d = new Date(ts); if (isNaN(d.getTime())) return "earlier";
    const now = new Date();
    const midnight = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
    const diff = Math.round((midnight(now) - midnight(d)) / 86400000);
    if (diff <= 0) return "today";
    if (diff === 1) return "yesterday";
    return "earlier";
  }

  /* Unified test card — shared builder from js/test-card.js */
  function buildCard(test) {
    return window.PK_TEST_CARD.build(test, {
      free: test.isFree === true
    });
  }

  function render() {
    const groups = { today: [], yesterday: [], earlier: [] };
    const freeTests = [];
    state.tests.forEach(test => {
      if (test.isFree === true) freeTests.push(test);
      else groups[groupFor(test.createdAt)].push(test);
    });

    const freeList = $("subjFree"); const freeSec = freeList ? freeList.closest(".archive-section") : null;
    if (freeList) { freeList.replaceChildren(); freeTests.forEach(x => freeList.appendChild(buildCard(x))); }
    if (freeSec) freeSec.hidden = freeTests.length === 0;

    ["today","yesterday","earlier"].forEach(k => {
      const el = $("subj" + k.charAt(0).toUpperCase() + k.slice(1));
      if (!el) return;
      el.replaceChildren();
      groups[k].forEach(x => el.appendChild(buildCard(x)));
      const sec = el.closest(".archive-section");
      if (sec) sec.hidden = groups[k].length === 0;
    });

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

    // Fetch subject metadata from home-content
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

    // Fetch tests for subject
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

  const y = $("currentYear"); if (y) y.textContent = new Date().getFullYear();

  document.addEventListener("pk:langchange", () => {
    if (state.subject) {
      const useAs = window.PK && window.PK.lang === "as";
      $("subjectHeading").textContent = (useAs && state.subject.nameAs) ? state.subject.nameAs : (state.subject.name || "Subject");
    }
    render();
  });

  load();
})();
