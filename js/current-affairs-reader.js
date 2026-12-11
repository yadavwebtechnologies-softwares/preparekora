"use strict";

(function () {

  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" || host === "127.0.0.1" ||
      host === "0.0.0.0" || host === "" || host.endsWith(".local");
    return isLocal
      ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  const CA_LANG_KEY = "pk_ca_lang";
  const PAGE_SIZE = 9;

  let lang = "en";
  try { lang = localStorage.getItem(CA_LANG_KEY) || "en"; } catch (e) {}
  if (lang !== "en" && lang !== "as") lang = "en";

  let currentPage = 1;
  let totalPages = 1;
  let loading = false;

  function $id(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function pick(enVal, asVal) {
    if (lang === "as" && asVal && String(asVal).trim()) return asVal;
    return enVal || "";
  }

  function formatDate(dateStr) {
    if (!dateStr) return "";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
  }

  function updateLangTabs() {
    document.querySelectorAll("#caLangToggle .lang-tab").forEach(function (t) {
      const active = t.getAttribute("data-lang") === lang;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(newLang) {
    if (newLang !== "en" && newLang !== "as") return;
    if (newLang === lang) return;
    lang = newLang;
    try { localStorage.setItem(CA_LANG_KEY, lang); } catch (e) {}
    document.body.classList.toggle("lang-as", lang === "as");
    updateLangTabs();
    loadArchive(currentPage, true);
  }

  async function apiFetch(path) {
    const res = await fetch(API_BASE + path, {
      headers: { "Accept": "application/json" }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  function buildCard(card) {
    const a = document.createElement("a");
    a.className = "ca-archive-card";
    a.href = "article.html?id=" + encodeURIComponent(card.id) + "&lang=" + lang;

    // Badge row
    const top = document.createElement("div");
    top.className = "ca-card-top";

    if (card.badge) {
      const badge = document.createElement("span");
      let cls = "badge";
      if (card.badgeType === "primary" || card.badgeType === "red") cls += " badge-primary";
      else if (card.badgeType === "soft" || card.badgeType === "gold") cls += " badge-soft";
      badge.className = cls;
      badge.textContent = card.badge;
      top.appendChild(badge);
    }

    const date = document.createElement("span");
    date.className = "ca-card-date";
    date.textContent = formatDate(card.date);
    top.appendChild(date);

    a.appendChild(top);

    // Title
    const title = pick(card.titleEn || card.title, card.titleAs);
    if (title) {
      const h3 = document.createElement("h3");
      h3.className = "ca-card-title";
      h3.textContent = title;
      a.appendChild(h3);
    }

    // Desc
    const desc = pick(card.descEn || card.description, card.descAs);
    if (desc) {
      const p = document.createElement("p");
      p.className = "ca-card-desc";
      p.textContent = desc;
      a.appendChild(p);
    }

    // Footer
    const foot = document.createElement("div");
    foot.className = "ca-card-foot";

    const readTime = pick(card.readTimeEn || card.readTime, card.readTimeAs);
    const timeEl = document.createElement("span");
    timeEl.className = "ca-card-time";
    timeEl.textContent = readTime || "";
    foot.appendChild(timeEl);

    const readMore = document.createElement("span");
    readMore.className = "more";
    readMore.textContent = lang === "as" ? "পঢ়ক →" : "Read →";
    foot.appendChild(readMore);

    a.appendChild(foot);

    return a;
  }

  function renderArchive(cards) {
    const grid = $id("caArchiveGrid");
    const empty = $id("caArchiveEmpty");
    if (!grid) return;

    grid.innerHTML = "";

    if (!Array.isArray(cards) || cards.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;
    cards.forEach(function (card) {
      if (card && card.id) grid.appendChild(buildCard(card));
    });
  }

  function renderPagination() {
    const nav = $id("caArchivePagination");
    const info = $id("caArchivePageInfo");
    const prev = $id("caArchivePrev");
    const next = $id("caArchiveNext");

    if (!nav) return;

    if (totalPages <= 1) {
      nav.hidden = true;
      return;
    }
    nav.hidden = false;

    if (info) info.textContent = "Page " + currentPage + " of " + totalPages;
    if (prev) prev.disabled = currentPage <= 1;
    if (next) next.disabled = currentPage >= totalPages;
  }

  async function loadArchive(page, silent) {
    if (loading) return;
    loading = true;

    const loadingEl = $id("caArchiveLoading");
    const errorEl = $id("caArchiveError");
    const grid = $id("caArchiveGrid");

    if (!silent) {
      if (loadingEl) loadingEl.hidden = false;
      if (errorEl) errorEl.hidden = true;
      if (grid) grid.innerHTML = "";
    }

    try {
      const data = await apiFetch(
        "/current-affairs/list?page=" + page + "&limit=" + PAGE_SIZE
      );

      const cards = Array.isArray(data.cards) ? data.cards : [];
      currentPage = Number(data.page) || page;
      totalPages = Number(data.totalPages) || 1;

      renderArchive(cards);
      renderPagination();

      if (loadingEl) loadingEl.hidden = true;
      if (errorEl) errorEl.hidden = true;

      window.scrollTo({ top: 0, behavior: "smooth" });
    } catch (e) {
      if (loadingEl) loadingEl.hidden = true;
      if (errorEl) errorEl.hidden = false;
      if (grid) grid.innerHTML = "";
      const emptyEl = $id("caArchiveEmpty");
      if (emptyEl) emptyEl.hidden = true;
    } finally {
      loading = false;
    }
  }

  function wirePagination() {
    const prev = $id("caArchivePrev");
    const next = $id("caArchiveNext");
    if (prev) {
      prev.addEventListener("click", function () {
        if (currentPage > 1) loadArchive(currentPage - 1, true);
      });
    }
    if (next) {
      next.addEventListener("click", function () {
        if (currentPage < totalPages) loadArchive(currentPage + 1, true);
      });
    }
  }

  function wireLangTabs() {
    document.querySelectorAll("#caLangToggle .lang-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        setLang(t.getAttribute("data-lang"));
      });
    });
  }

  function wireRetry() {
    const btn = $id("caArchiveRetry");
    if (!btn) return;
    btn.addEventListener("click", function () {
      loadArchive(currentPage, false);
    });
  }

  function init() {
    document.body.classList.toggle("lang-as", lang === "as");
    updateLangTabs();
    wireLangTabs();
    wirePagination();
    wireRetry();
    const year = $id("year");
    if (year) year.textContent = new Date().getFullYear();
    loadArchive(1, false);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
