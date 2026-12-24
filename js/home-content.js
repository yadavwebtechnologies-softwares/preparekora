"use strict";
(function () {
  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";
  const CA_API = "https://preparekora-api.yadavsubba2003.workers.dev";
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
    try {
      const r = sessionStorage.getItem(CACHE_KEY);
      return r ? JSON.parse(r) : null;
    } catch (e) {
      return null;
    }
  }

  function writeCache(data) {
    try {
      sessionStorage.setItem(CACHE_KEY, JSON.stringify(data));
    } catch (e) {}
  }

  function renderOrgs(orgs) {
    const section = $("homeOrgsSection"), grid = $("homeOrgsGrid");
    if (!section || !grid) return;

    if (!Array.isArray(orgs) || orgs.length === 0) {
      section.hidden = true;
      return;
    }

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

    if (!Array.isArray(exams) || exams.length === 0) {
      section.hidden = true;
      return;
    }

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

  // Current Affairs — language-aware homepage rendering
  function renderCA(items) {
    const section = $("homeCASection");
    const grid = $("homeCAGrid");

    if (!section || !grid) return;

    if (!Array.isArray(items) || items.length === 0) {
      grid.innerHTML = "";
      section.hidden = true;
      return;
    }

    const lang = (window.PK && window.PK.lang) || "en";

    const cards = items.map(it => {
      if (!it || it.id == null) return "";

      const title = lang === "as"
        ? (it.titleAs || it.titleEn || "")
        : (it.titleEn || it.titleAs || "");

      if (!title) return "";

      const cat = String(it.category || "").trim();

      return '<a href="current-affair.html?id=' +
        encodeURIComponent(String(it.id)) +
        '" class="home-ca-item">' +
          '<div class="home-ca-title">' + esc(title) + '</div>' +
          (cat
            ? '<div class="home-ca-sub">' +
                esc(cat.charAt(0).toUpperCase() + cat.slice(1)) +
              '</div>'
            : '') +
      '</a>';
    }).filter(Boolean);

    grid.innerHTML = cards.join("");
    section.hidden = cards.length === 0;
  }

  function renderSubjects(items) {
    const section = $("homeSubjectsSection");
    const grid = $("homeSubjectsGrid");

    if (!section || !grid) return;

    if (!Array.isArray(items) || items.length === 0) {
      section.hidden = true;
      return;
    }

    grid.innerHTML = items.map(it => {
      const name = it.name || "";
      const slug = it.slug || name.toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

      return '<a href="subjects.html?slug=' + encodeURIComponent(slug) + '" class="home-subject-item" style="text-decoration:none;color:inherit;">' +
        '<div class="home-subject-name">' + esc(name) + '</div>' +
        (it.subtitle ? '<div class="home-subject-sub">' + esc(it.subtitle) + '</div>' : '') +
      '</a>';
    }).join("");

    section.hidden = false;
  }

  function updateWhatsapp(url) {
    const section = $("homeWhatsappSection"), link = $("homeWhatsappLink");
    if (!section || !link) return;

    if (!url || !/^https?:\/\//i.test(url)) {
      section.hidden = true;
      return;
    }

    link.setAttribute("href", url);
    section.hidden = false;
  }

  function updateInstagram(url) {
    const link = $("homeInstagramLink");
    if (!link) return;
    const fallback = "https://www.instagram.com/preparekora.in/";
    link.setAttribute("href", (url && /^https?:\/\//i.test(url)) ? url : fallback);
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

  function renderPromo() {
    const section = $("homePromoSection");
    const cta = $("homePromoCta");
    if (!section || !cta) return;

    let cached = null;
    try {
      const raw = sessionStorage.getItem("pk_tests_cache_v1");
      if (raw) cached = JSON.parse(raw);
    } catch (e) {}

    const tests = cached && Array.isArray(cached.tests) ? cached.tests : [];
    const freeTest = tests.find(function (t) { return t && t.isFree === true; }) || null;

    if (!freeTest) {
      section.hidden = true;
      return;
    }

    const useAs = window.PK && window.PK.lang === "as";
    const titleEl = $("homePromoTitle");
    const subEl = $("homePromoSub");
    if (titleEl) titleEl.textContent = (useAs && freeTest.titleAs && String(freeTest.titleAs).trim()) ? freeTest.titleAs : (freeTest.title || "Today's Free Mock Test");
    if (subEl) subEl.textContent = (freeTest.questionCount || 0) + " Questions · " + (freeTest.minutes || 0) + " Minutes";
    cta.href = "mock-test.html?test=" + encodeURIComponent(freeTest.id);
    section.hidden = false;
  }

  function applyData(data) {
    if (!data) return;

    renderOrgs(data.organizations);
    renderExams(data.exams);
    renderPromo();
    renderCA(data.currentAffairs);
    renderSubjects(data.subjects);
    updateWhatsapp(data.whatsappGroupUrl);
    updateInstagram(data.instagramUrl);
    updateAbout(data.homeAboutText);
    updateHeroDate(data.heroDateText);
  }

  // Fetch latest published Current Affairs directly from the API.
  async function fetchCurrentAffairs(existingItems) {
    let caItems = Array.isArray(existingItems) ? existingItems : [];

    try {
      const caRes = await fetch(
        CA_API + "/api/current-affairs",
        {
          headers: { Accept: "application/json" }
        }
      );

      if (caRes.ok) {
        const caData = await caRes.json();
        caItems = Array.isArray(caData.items) ? caData.items : [];
      }
    } catch (e) {
      // Keep existing homepage Current Affairs if the API is unavailable.
    }

    return caItems;
  }

  async function loadContent() {
    // 1. Instantly render cached homepage content.
    const cached = readCache();

    if (cached) {
      applyData(cached);
    }

    // 2. Fetch latest homepage content.
    let data = null;

    try {
      if (window.__HOME_CONTENT__) {
        data = await window.__HOME_CONTENT__;
      }

      if (!data) {
        const res = await fetch(
          HOME_API + "/home/content",
          { headers: { Accept: "application/json" } }
        );

        if (res.ok) {
          data = await res.json();
        }
      }
    } catch (e) {
      // Retain cached homepage content if the request fails.
      return;
    }

    if (data) {
      // 3. Fetch Current Affairs independently.
      const caItems = await fetchCurrentAffairs(data.currentAffairs);

      // 4. Merge Current Affairs into homepage content.
      data.currentAffairs = caItems;

      // 5. Render all updated homepage sections.
      applyData(data);

      // 6. Save updated content in session cache.
      writeCache(data);
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", loadContent);
  } else {
    loadContent();
  }
})();
