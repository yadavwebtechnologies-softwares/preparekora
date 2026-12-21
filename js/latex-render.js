"use strict";
(function () {
  const KATEX_CSS = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.css";
  const KATEX_JS = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/katex.min.js";
  const AUTO_RENDER_JS = "https://cdn.jsdelivr.net/npm/katex@0.16.9/dist/contrib/auto-render.min.js";

  let loadingPromise = null;
  let loaded = false;

  function loadCSS(href) {
    if (document.querySelector('link[data-pk-katex-css]')) return;
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.setAttribute("data-pk-katex-css", "1");
    document.head.appendChild(link);
  }

  function loadScript(src) {
    return new Promise(function (resolve, reject) {
      const existing = document.querySelector('script[src="' + src + '"]');
      if (existing) {
        if (existing.dataset.pkLoaded === "1") return resolve();
        existing.addEventListener("load", function () { resolve(); });
        existing.addEventListener("error", function () { reject(new Error("Script load failed")); });
        return;
      }
      const s = document.createElement("script");
      s.src = src;
      s.async = true;
      s.addEventListener("load", function () { s.dataset.pkLoaded = "1"; resolve(); });
      s.addEventListener("error", function () { reject(new Error("Script load failed")); });
      document.head.appendChild(s);
    });
  }

  function ensureKaTeX() {
    if (loaded) return Promise.resolve();
    if (loadingPromise) return loadingPromise;
    loadingPromise = (async function () {
      loadCSS(KATEX_CSS);
      await loadScript(KATEX_JS);
      await loadScript(AUTO_RENDER_JS);
      loaded = true;
    })();
    return loadingPromise;
  }

  function renderNow(el) {
    if (typeof window.renderMathInElement !== "function") return;
    try {
      window.renderMathInElement(el, {
        delimiters: [
          { left: "\\[", right: "\\]", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false,
        errorColor: "#dc2626",
        strict: "ignore"
      });
    } catch (e) {}
  }

  function render(el, testOrFlag) {
    if (!el) return;
    let latexMode = false;
    if (typeof testOrFlag === "boolean") latexMode = testOrFlag;
    else if (testOrFlag && typeof testOrFlag === "object") latexMode = testOrFlag.latexMode === true;
    if (!latexMode) return;
    ensureKaTeX().then(function () { renderNow(el); }).catch(function () {});
  }

  window.PK_LATEX = { render: render, ensureKaTeX: ensureKaTeX };
})();
