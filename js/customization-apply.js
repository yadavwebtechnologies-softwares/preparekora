"use strict";
(function () {
  const API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const CACHE_KEY = "pk_customization_v1";

  function applyCSS(custom) {
    if (!custom || typeof custom !== "object") return;
    const styleId = "pk-customization-style";
    let styleEl = document.getElementById(styleId);
    if (!styleEl) {
      styleEl = document.createElement("style");
      styleEl.id = styleId;
      document.head.appendChild(styleEl);
    }
    let css = "";
    if (custom.fontSize) css += "html{font-size:" + custom.fontSize + ";} body{font-size:" + custom.fontSize + ";}";
    if (custom.fontFamily) css += "body{font-family:" + custom.fontFamily + ";}";
    if (custom.fontWeight) css += "body{font-weight:" + custom.fontWeight + ";}";
    if (custom.fontColor) css += "body{color:" + custom.fontColor + ";}";
    if (custom.headingFontSize) css += "h1{font-size:" + custom.headingFontSize + ";}";
    if (custom.paragraphAlign) css += "p{text-align:" + custom.paragraphAlign + ";}";
    if (custom.buttonBgColor) css += ".btn-primary{background:" + custom.buttonBgColor + ";border-color:" + custom.buttonBgColor + ";}";
    if (custom.linkColor) css += "a{color:" + custom.linkColor + ";}";
    styleEl.textContent = css;
  }

  function readCache() {
    try { const r = sessionStorage.getItem(CACHE_KEY); return r ? JSON.parse(r) : null; }
    catch (e) { return null; }
  }

  function writeCache(data) {
    try { sessionStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) {}
  }

  async function load() {
    const cached = readCache();
    if (cached) applyCSS(cached);
    try {
      const res = await fetch(API + "/settings", { headers: { Accept: "application/json" } });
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
})();
