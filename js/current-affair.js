"use strict";
(function () {
  const API_BASE = (function () {
    const h = window.location.hostname;
    const isLocal = h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0" || h === "" || h.endsWith(".local");
    return isLocal ? "http://localhost:8787/api" : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  function $(id) { return document.getElementById(id); }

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

    const updEl = $("caSideUpdated");
    if (updEl) updEl.textContent = "Updated " + fmtDate(item.updatedAt || item.publishedAt || item.createdAt);

    const bodyEl = $("caBody");
    if (bodyEl) bodyEl.textContent = body || "(No content available)";

    document.querySelectorAll("[data-ca-lang]").forEach(btn => {
      const active = btn.getAttribute("data-ca-lang") === state.lang;
      btn.style.background = active ? "#fff" : "transparent";
      btn.style.color = active ? "var(--text)" : "var(--muted)";
      btn.style.fontWeight = active ? "700" : "600";
      btn.style.boxShadow = active ? "0 1px 2px rgba(0,0,0,.06)" : "none";
      btn.setAttribute("aria-selected", String(active));
    });

    document.title = (title || "Current Affairs") + " — PrepareKora.in";
  }

  function switchLang(lang) {
    if (lang !== "en" && lang !== "as") return;
    state.lang = lang;
    render();
  }

  document.addEventListener("click", e => {
    const tab = e.target.closest("[data-ca-lang]");
    if (tab) switchLang(tab.getAttribute("data-ca-lang"));
  });

  document.addEventListener("pk:langchange", () => {
    const l = (window.PK && window.PK.lang) || "en";
    switchLang(l);
  });

  async function load() {
    const params = new URLSearchParams(window.location.search);
    const id = (params.get("id") || "").trim();
    if (!id) { showScreen("caNotFound"); return; }
    try {
      const res = await fetch(API_BASE + "/current-affairs/" + encodeURIComponent(id), { headers: { Accept: "application/json" } });
      if (!res.ok) { showScreen("caNotFound"); return; }
      const data = await res.json();
      if (!data || !data.item) { showScreen("caNotFound"); return; }
      state.item = data.item;
      state.lang = (window.PK && window.PK.lang === "as") ? "as" : "en";
      render();
      showScreen("caContent");
    } catch (e) { showScreen("caNotFound"); }
  }

  const y = $("currentYear");
  if (y) y.textContent = new Date().getFullYear();

  load();
})();
