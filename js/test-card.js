"use strict";
(function () {
  const PENDING_KEY = "pk_pending_test";

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#039;" }[c]));
  }
  function T(k, v) { return (window.PK && PK.t) ? PK.t(k, v) : k; }
  function isLoggedIn() {
    try { return !!(window.PK_STUDENT && typeof window.PK_STUDENT.isLoggedIn === "function" && window.PK_STUDENT.isLoggedIn()); }
    catch (e) { return false; }
  }
  function isFree(test) { return !!(test && test.isFree === true); }
  function isGated(test) {
    if (!test) return false;
    if (isFree(test)) return false;
    return !isLoggedIn();
  }
  function openLoginModal() {
    try { document.dispatchEvent(new CustomEvent("pk:open-login-modal")); } catch (e) {}
  }

  function build(test) {
    const card = document.createElement("article");
    card.className = "test-card";

    const useAs = (window.PK && window.PK.lang === "as");
    const titleText = (useAs && test.titleAs && String(test.titleAs).trim()) ? test.titleAs : (test.title || "");
    const freeChip = isFree(test) ? '<span class="free-chip">' + esc(T("freeTest") || "FREE") + '</span>' : "";
    const startLabel = T("start") || "Start";
    const startHref = "mock-test.html?test=" + encodeURIComponent(test.id);

    card.innerHTML =
      '<div class="test-icon" aria-hidden="true"></div>' +
      '<div class="test-info">' +
        '<h3 class="test-title">' + esc(titleText) + '</h3>' +
        '<div class="test-meta">' +
          '<span>' + (Number(test.questionCount) || 0) + ' ' + esc(T("questionsUnit") || "Questions") + '</span>' +
          '<span>' + (Number(test.minutes) || 0) + ' ' + esc(T("minutesUnit") || "Minutes") + '</span>' +
          freeChip +
        '</div>' +
      '</div>' +
      '<a class="test-arrow" href="' + startHref + '" aria-label="' + esc(startLabel) + ' ' + esc(titleText) + '"></a>';

    card.addEventListener("click", function (e) {
      e.preventDefault();
      if (isGated(test)) {
        try { sessionStorage.setItem(PENDING_KEY, test.id); } catch (err) {}
        openLoginModal();
      } else {
        window.location.href = startHref;
      }
    });

    return card;
  }

  window.PK_TEST_CARD = { build: build, isFree: isFree, isGated: isGated };
})();
