"use strict";
(function () {
  const API_BASE = (function () {
    const h = window.location.hostname;
    const isLocal = h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" || h === "" || h.endsWith(".local");
    return isLocal ? "http://localhost:8787/api" : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  function $(id) { return document.getElementById(id); }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[c])); }

  const state = { item: null, lang: "en" };
  const FADE_OUT_MS = 100;
  let languageSwitchTimer = null;
  let languageSwitchToken = 0;

  function showScreen(name) {
    ["caLoading", "caNotFound", "caContent"].forEach(id => {
      const el = $(id);
      if (el) el.hidden = (id !== name);
    });
  }

  function fmtDate(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "—";
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
  }

  function updateLanguageTabs() {
    document.querySelectorAll("[data-ca-lang]").forEach(btn => {
      const active = btn.getAttribute("data-ca-lang") === state.lang;
      btn.classList.toggle("is-active", active);
      btn.style.background = active ? "#fff" : "transparent";
      btn.style.color = active ? "var(--text)" : "var(--muted)";
      btn.setAttribute("aria-selected", String(active));
    });
  }

  function render() {
    const item = state.item;
    if (!item) return;

    const useAs = state.lang === "as";
    const title = useAs ? (item.titleAs || item.titleEn || "") : (item.titleEn || item.titleAs || "");

    const titleEl = $("caTitle");
    if (titleEl) titleEl.textContent = title || "Current Affairs";

    const category = item.category || "assam";
    const formattedCategory = category.charAt(0).toUpperCase() + category.slice(1);
    const catEl = $("caCategory");
    if (catEl) catEl.textContent = formattedCategory;

    const sideCat = $("caSideCategory");
    if (sideCat) sideCat.textContent = formattedCategory;

    const sideUpd = $("caSideUpdated");
    if (sideUpd) sideUpd.textContent = fmtDate(item.updatedAt || item.publishedAt || item.createdAt);

    const bodyEn = $("caBodyEn");
    const bodyAs = $("caBodyAs");
    if (bodyEn) bodyEn.textContent = item.bodyEn || "(No English content)";
    if (bodyAs) bodyAs.textContent = item.bodyAs || "(No Assamese content)";

    // Show only the selected language; the content no longer slides horizontally.
    document.querySelectorAll("#caSlides .ca-slide").forEach(slide => {
      const active = slide.getAttribute("data-lang") === state.lang;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
    });

    updateLanguageTabs();
    document.title = (title || "Current Affairs") + " — PrepareKora.in";
  }

  function switchLang(lang) {
    if (lang !== "en" && lang !== "as") return;

    const content = $("caContent");
    const hasPendingSwitch = languageSwitchTimer !== null;
    if (lang === state.lang && !hasPendingSwitch) {
      updateLanguageTabs();
      return;
    }

    state.lang = lang;
    updateLanguageTabs();

    if (!state.item || !content || content.hidden) {
      render();
      return;
    }

    if (languageSwitchTimer !== null) {
      window.clearTimeout(languageSwitchTimer);
      languageSwitchTimer = null;
    }

    const token = ++languageSwitchToken;
    content.classList.add("ca-is-fading");
    content.setAttribute("aria-busy", "true");

    languageSwitchTimer = window.setTimeout(function () {
      if (token !== languageSwitchToken) return;

      render();

      window.requestAnimationFrame(function () {
        if (token !== languageSwitchToken) return;
        content.classList.remove("ca-is-fading");
        content.removeAttribute("aria-busy");
        languageSwitchTimer = null;
      });
    }, FADE_OUT_MS);
  }

  // Current Affairs language tabs.
  document.addEventListener("click", e => {
    const tab = e.target.closest("[data-ca-lang]");
    if (tab) switchLang(tab.getAttribute("data-ca-lang"));
  });

  // Keep swipe navigation, but use the same fade transition instead of a slide.
  let touchStartX = 0;
  const wrap = $("caSwipeWrap");
  if (wrap) {
    wrap.addEventListener("touchstart", e => {
      if (e.changedTouches && e.changedTouches.length) touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });
    wrap.addEventListener("touchend", e => {
      if (!e.changedTouches || !e.changedTouches.length) return;
      const diff = e.changedTouches[0].screenX - touchStartX;
      if (Math.abs(diff) < 50) return;
      if (diff < 0) switchLang("as");
      else switchLang("en");
    }, { passive: true });
  }

  // Sync with the site's global language selector.
  document.addEventListener("pk:langchange", () => {
    const lang = (window.PK && window.PK.lang) || "en";
    switchLang(lang);
  });

  async function load() {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("id") || "").trim();
    if (!id) { showScreen("caNotFound"); return; }

    try {
      const res = await fetch(API_BASE + "/current-affairs/" + encodeURIComponent(id), {
        headers: { Accept: "application/json" }
      });
      if (!res.ok) { showScreen("caNotFound"); return; }

      const data = await res.json();
      if (!data || !data.item) { showScreen("caNotFound"); return; }

      state.item = data.item;
      state.lang = (window.PK && window.PK.lang === "as") ? "as" : "en";
      render();
      showScreen("caContent");
    } catch (e) {
      showScreen("caNotFound");
    }
  }

  const year = $("currentYear");
  if (year) year.textContent = new Date().getFullYear();

  load();
})();
