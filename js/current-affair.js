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

  function render() {
    const item = state.item;
    if (!item) return;
    const useAs = state.lang === "as";
    const title = useAs ? (item.titleAs || item.titleEn || "") : (item.titleEn || item.titleAs || "");
    const body = useAs ? (item.bodyAs || item.bodyEn || "") : (item.bodyEn || item.bodyAs || "");

    const titleEl = $("caTitle");
    if (titleEl) titleEl.textContent = title || "Current Affairs";

    const catEl = $("caCategory");
    if (catEl) catEl.textContent = (item.category || "assam").charAt(0).toUpperCase() + (item.category || "assam").slice(1);

    const sideCat = $("caSideCategory");
    if (sideCat) sideCat.textContent = (item.category || "assam").charAt(0).toUpperCase() + (item.category || "assam").slice(1);

    const sideUpd = $("caSideUpdated");
    if (sideUpd) sideUpd.textContent = fmtDate(item.updatedAt || item.publishedAt || item.createdAt);

    const bodyEn = $("caBodyEn");
    const bodyAs = $("caBodyAs");
    if (bodyEn) bodyEn.textContent = item.bodyEn || "(No English content)";
    if (bodyAs) bodyAs.textContent = item.bodyAs || "(No Assamese content)";

    // Slides transform
    const slides = $("caSlides");
    if (slides) {
      slides.style.transform = (state.lang === "as") ? "translateX(-100%)" : "translateX(0)";
    }

    // Tabs active state
    document.querySelectorAll("[data-ca-lang]").forEach(btn => {
      const active = btn.getAttribute("data-ca-lang") === state.lang;
      btn.style.background = active ? "#fff" : "transparent";
      btn.style.color = active ? "var(--text)" : "var(--muted)";
      btn.setAttribute("aria-selected", String(active));
    });

    document.title = (title || "Current Affairs") + " — PrepareKora.in";
  }

  function switchLang(lang) {
    if (lang !== "en" && lang !== "as") return;
    state.lang = lang;
    render();
  }

  // Tab click
  document.addEventListener("click", e => {
    const tab = e.target.closest("[data-ca-lang]");
    if (tab) switchLang(tab.getAttribute("data-ca-lang"));
  });

  // Swipe
  let touchStartX = 0, touchEndX = 0;
  const wrap = $("caSwipeWrap");
  if (wrap) {
    wrap.addEventListener("touchstart", e => { touchStartX = e.changedTouches[0].screenX; }, { passive: true });
    wrap.addEventListener("touchend", e => {
      touchEndX = e.changedTouches[0].screenX;
      const diff = touchEndX - touchStartX;
      if (Math.abs(diff) < 50) return;
      if (diff < 0) switchLang("as");
      else switchLang("en");
    }, { passive: true });
  }

  // Sync with PK.lang
  document.addEventListener("pk:langchange", () => {
    const l = (window.PK && window.PK.lang) || "en";
    switchLang(l);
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
      const initialLang = (window.PK && window.PK.lang === "as") ? "as" : "en";
      state.lang = initialLang;
      render();
      showScreen("caContent");
    } catch (e) {
      showScreen("caNotFound");
    }
  }

  const y = $("currentYear");
  if (y) y.textContent = new Date().getFullYear();

  load();
})();
