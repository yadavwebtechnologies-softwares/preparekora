"use strict";
(function () {
  const API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const CACHE_KEY = "pk_customization_v2";

  function safeStr(v) { return (typeof v === "string") ? v.trim() : ""; }
  function safeColor(v) { return /^#[0-9A-Fa-f]{3,8}$/.test(String(v)) ? String(v) : ""; }

  function applyCSS(custom) {
    if (!custom || typeof custom !== "object") return;
    let styleEl = document.getElementById("pk-customization-style");
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = "pk-customization-style";
      document.head.appendChild(styleEl);
    }

    const fontSize = safeStr(custom.fontSize);
    const fontWeight = safeStr(custom.fontWeight);
    const fontFamily = safeStr(custom.fontFamily);
    const fontBold = safeStr(custom.fontBold);

    let css = "";
    if (fontFamily) css += "body{font-family:" + fontFamily + " !important;}";
    if (fontSize) css += "body{font-size:" + fontSize + " !important;}";
    if (fontWeight) css += "body{font-weight:" + fontWeight + " !important;}";
    if (fontBold) css += "strong,b,h1,h2,h3,h4,h5,h6{font-weight:" + fontBold + " !important;}";

    styleEl.textContent = css;
  }

  function readCache() {
    try { const r = sessionStorage.getItem(CACHE_KEY); return r ? JSON.parse(r) : null; } catch (e) { return null; }
  }
  function writeCache(data) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  async function load() {
    const cached = readCache();
    if (cached) applyCSS(cached);
    try {
      const res = await fetch(API + "/settings", { headers: { Accept: "application/json" }, cache: "no-store" });
      if (res.ok) {
        const data = await res.json();
        if (data && data.customization) {
          applyCSS(data.customization);
          writeCache(data.customization);
        }
      }
    } catch (e) {}
  }

  load();

  document.addEventListener("pk:langchange", function () {
    const cached = readCache();
    if (cached) applyCSS(cached);
  });
})();
