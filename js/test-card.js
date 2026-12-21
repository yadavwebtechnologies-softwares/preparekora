"use strict";
(function () {

  function escapeHTML(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c];
    });
  }

  function t(key, vars) {
    return (window.PK && typeof window.PK.t === "function") ? window.PK.t(key, vars) : key;
  }

  const BOOK_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 4h7a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H2z"/><path d="M22 4h-7a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h8z"/></svg>';
  const ARROW_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6"/></svg>';

  /**
   * Unified test card.
   * opts = {
   *   free: boolean — show black FREE badge
   *   gated: boolean — click opens login modal instead of navigating
   *   onGated: function — callback for gated click (default: dispatch pk:open-login-modal)
   * }
   */
  function build(test, opts) {
    opts = opts || {};
    const href = "mock-test.html?test=" + encodeURIComponent(test.id);
    const gated = opts.gated === true;

    const titleText = (window.PK && window.PK.lang === "as" && test.titleAs && String(test.titleAs).trim())
      ? test.titleAs
      : (test.title || "");

    const freeChip = opts.free === true
      ? '<span class="free-chip">' + escapeHTML(t("freeTest")) + '</span>'
      : "";

    const card = document.createElement("a");
    card.href = href;
    card.className = "test-card";
    card.setAttribute("aria-label", titleText);

    card.innerHTML =
      '<span class="test-icon" aria-hidden="true">' + BOOK_ICON + '</span>' +
      '<div class="test-info">' +
        '<h3 class="test-title">' + escapeHTML(titleText) + '</h3>' +
        '<div class="test-meta">' +
          freeChip +
          '<span>' + (Number(test.questionCount) || 0) + ' ' + escapeHTML(t("questionsUnit")) + '</span>' +
          '<span>' + (Number(test.minutes) || 0) + ' ' + escapeHTML(t("minutesUnit")) + '</span>' +
        '</div>' +
      '</div>' +
      '<span class="test-arrow" aria-hidden="true">' + ARROW_ICON + '</span>';

    if (gated) {
      card.addEventListener("click", function (e) {
        e.preventDefault();
        if (typeof opts.onGated === "function") {
          opts.onGated();
        } else {
          try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e2) {}
        }
      });
    }

    return card;
  }

  window.PK_TEST_CARD = { build: build };
})();
