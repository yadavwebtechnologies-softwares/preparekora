"use strict";
(function () {
  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";
  const CACHE_KEY = "pk_home_content_v1";

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }
  function slugify(name) {
    return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }
  function readCache() {
    try { const r = sessionStorage.getItem(CACHE_KEY); return r ? JSON.parse(r) : null; }
    catch (e) { return null; }
  }
  function writeCache(data) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  function renderOrgs(orgs) {
    const section = $("homeOrgsSection"), grid = $("homeOrgsGrid");
    if (!section || !grid) return;
    if (!Array.isArray(orgs) || orgs.length === 0) { section.hidden = true; return; }
    grid.innerHTML = orgs.map(org => {
      const initial = (org.name || "?").charAt(0).toUpperCase();
      const slug = slugify(org.name);
      const href = slug ? "exam.html?slug=" + encodeURIComponent(slug) : "#";
      return '<a href="' + href + '" class="exam-card">' +
        '<div class="exam-icon">' + esc(initial) + '</div>' +
        '<div class="exam-info">' +
          '<h3 class="exam-name">' + esc(org.name) + '</h3>' +
          (org.subtitle ? '<p class="exam-meta">' + esc(org.subtitle) + '</p>' : '') +
        '</div>' +
      '</a>';
    }).join("");
    section.hidden = false;
  }

  function renderExams(exams) {
    const section = $("homeExamsSection"), grid = $("homeExamsGrid");
    if (!section || !grid) return;
    if (!Array.isArray(exams) || exams.length === 0) { section.hidden = true; return; }
    grid.innerHTML = exams.map(ex => {
      const initial = (ex.name || "?").charAt(0).toUpperCase();
      const count = ex.testCount || 0;
      const dn = ex.displayName || ex.name;
      return '<a href="exam.html?slug=' + encodeURIComponent(ex.slug) + '" class="exam-card">' +
        '<div class="exam-icon">' + esc(initial) + '</div>' +
        '<div class="exam-info">' +
          '<h3 class="exam-name">' + esc(dn) + '</h3>' +
          '<p class="exam-meta">' + count + ' test' + (count === 1 ? "" : "s") + '</p>' +
        '</div>' +
      '</a>';
    }).join("");
    section.hidden = false;
  }

  function renderCA(items) {
    const section = $("homeCASection"), grid = $("homeCAGrid");
    if (!section || !grid) return;
    if (!Array.isArray(items) || items.length === 0) { section.hidden = true; return; }
    grid.innerHTML = items.map(it => {
      const isLink = it.url && /^https?:\/\//i.test(it.url);
      const inner = '<div class="home-ca-title">' + esc(it.title) + '</div>' +
        (it.subtitle ? '<div class="home-ca-sub">' + esc(it.subtitle) + '</div>' : '');
      if (isLink) return '<a href="' + esc(it.url) + '" target="_blank" rel="noopener" class="home-ca-item">' + inner + '</a>';
      return '<div class="home-ca-item">' + inner + '</div>';
    }).join("");
    section.hidden = false;
  }

  function renderSubjects(items) {
    const section = $("homeSubjectsSection"), grid = $("homeSubjectsGrid");
    if (!section || !grid) return;
    if (!Array.isArray(items) || items.length === 0) { section.hidden = true; return; }
    grid.innerHTML = items.map(it => {
      return '<div class="home-subject-item">' +
        '<div class="home-subject-name">' + esc(it.name) + '</div>' +
        (it.subtitle ? '<div class="home-subject-sub">' + esc(it.subtitle) + '</div>' : '') +
      '</div>';
    }).join("");
    section.hidden = false;
  }

  function updateWhatsapp(url) {
    const section = $("homeWhatsappSection"), link = $("homeWhatsappLink");
    if (!section || !link) return;
    if (!url || !/^https?:\/\//i.test(url)) { section.hidden = true; return; }
    link.setAttribute("href", url);
    section.hidden = false;
  }
  function updateAbout(text) {
    if (!text || typeof text !== "string") return;
    const copyEl = document.querySelector(".home-about-section .about-copy");
    if (!copyEl) return;
    copyEl.innerHTML = "<p>" + esc(text) + "</p>";
  }
  function updateHeroDate(text) {
    if (!text || typeof text !== "string") return;
    const el = $("homeHeroDate");
    if (el) el.textContent = text;
  }
  function updateSingleColLayout() {
    const wrapper = document.querySelector(".home-two-col");
    const side = document.querySelector(".home-side-col");
    if (!wrapper || !side) return;
    const visible = side.querySelectorAll("section:not([hidden])");
    if (visible.length === 0) wrapper.classList.add("is-single");
    else wrapper.classList.remove("is-single");
  }

  function applyData(data) {
    if (!data) return;
    renderOrgs(data.organizations);
    renderExams(data.exams);
    renderCA(data.currentAffairs);
    renderSubjects(data.subjects);
    updateWhatsapp(data.whatsappGroupUrl);
    updateAbout(data.homeAboutText);
    updateHeroDate(data.heroDateText);
    updateSingleColLayout();
  }

  async function loadContent() {
    // 1. Instant render from sessionStorage cache (repeat visits — no delay)
    const cached = readCache();
    if (cached) applyData(cached);

    // 2. Await preload started in <head> (or fetch fresh if missing)
    let data = null;
    try {
      if (window.__HOME_CONTENT__) {
        data = await window.__HOME_CONTENT__;
      }
      if (!data) {
        const res = await fetch(HOME_API + "/home/content", { headers: { Accept: "application/json" } });
        if (res.ok) data = await res.json();
      }
    } catch (e) { return; }

    if (data) {
      applyData(data);
      writeCache(data);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }
})();
