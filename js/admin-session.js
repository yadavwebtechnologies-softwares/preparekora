
"use strict";

(function () {

  const TIMEOUT_KEY = "pk_admin_session_timeout_min";
  const ACTIVITY_KEY = "pk_admin_last_activity_at";
  const TOKEN_KEY = "pk_admin_id_token";
  const REFRESH_KEY = "pk_admin_refresh_token";
  const EXPIRES_KEY = "pk_admin_expires_at";

  const DEFAULT_TIMEOUT_MIN = 3;
  const MIN_TIMEOUT = 1;
  const MAX_TIMEOUT = 60;
  const TICK_MS = 1000;
  const ACTIVITY_THROTTLE_MS = 1000;

  let lastActivityAt = Date.now();
  let lastRecordedAt = 0;
  let wasLoggedIn = false;
  let expiryTriggered = false;
  let tickId = null;
  let hasSavedSessionActivity = false;

  /* ---------- Safe storage ---------- */

  function getTimeoutMin() {
    try {
      const v = Number(localStorage.getItem(TIMEOUT_KEY));

      if (
        Number.isInteger(v) &&
        v >= MIN_TIMEOUT &&
        v <= MAX_TIMEOUT
      ) {
        return v;
      }
    } catch (e) {}

    return DEFAULT_TIMEOUT_MIN;
  }

  function setTimeoutMin(v) {
    try {
      localStorage.setItem(TIMEOUT_KEY, String(v));
      return true;
    } catch (e) {
      return false;
    }
  }

  function hasToken() {
    try {
      return !!(
        localStorage.getItem(TOKEN_KEY) ||
        localStorage.getItem(REFRESH_KEY)
      );
    } catch (e) {
      return false;
    }
  }

  function readActivity() {
    try {
      const value = Number(localStorage.getItem(ACTIVITY_KEY));
      const now = Date.now();

      if (!Number.isSafeInteger(value) || value <= 0) return 0;
      if (value > now + 5000) return 0;

      return Math.min(value, now);
    } catch (e) {
      return 0;
    }
  }

  function writeActivity() {
    if (!Number.isSafeInteger(lastActivityAt)) return false;

    try {
      localStorage.setItem(ACTIVITY_KEY, String(lastActivityAt));
      return true;
    } catch (e) {
      return false;
    }
  }

  function clearStoredSession() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      localStorage.removeItem(EXPIRES_KEY);
      localStorage.removeItem(ACTIVITY_KEY);
    } catch (e) {}
  }

  function isLoginVisible() {
    const el = document.getElementById("loginScreen");
    if (!el) return true;
    return !el.hidden;
  }

  function isLoadingVisible() {
    const el = document.getElementById("adminLoading");
    if (!el) return false;
    return !el.hidden;
  }

  function isLoggedInView() {
    if (!hasToken()) return false;
    if (isLoginVisible()) return false;
    if (isLoadingVisible()) return false;
    return true;
  }

  function isAdminScreenVisible() {
    const ids = [
      "dashboardScreen",
      "editorScreen",
      "submissionsScreen",
      "analysisScreen"
    ];

    return ids.some(function (id) {
      const el = document.getElementById(id);
      return !!(el && !el.hidden);
    });
  }

  /* ---------- Activity tracking ---------- */

  function recordActivity() {
    if (!isLoggedInView()) return;

    const now = Date.now();

    lastActivityAt = now;

    if (now - lastRecordedAt < ACTIVITY_THROTTLE_MS) return;

    lastRecordedAt = now;
    writeActivity();
  }

  [
    "mousemove",
    "mousedown",
    "keydown",
    "scroll",
    "touchstart",
    "click"
  ].forEach(function (ev) {
    document.addEventListener(ev, recordActivity, {
      passive: true,
      capture: true
    });
  });

  /* ---------- Cross-tab synchronization ---------- */

  window.addEventListener("storage", function (e) {

    if (e.key === ACTIVITY_KEY) {
      const sharedActivity = readActivity();

      if (sharedActivity > lastActivityAt) {
        lastActivityAt = sharedActivity;
        lastRecordedAt = Math.max(lastRecordedAt, sharedActivity);
      }

      return;
    }

    const tokenRemoved =
      (e.key === TOKEN_KEY || e.key === REFRESH_KEY) &&
      e.newValue === null;

    if (tokenRemoved && isAdminScreenVisible()) {
      forceLoginScreen("remote-signout");
    }
  });

  /* ---------- Session expired modal ---------- */

  function ensureExpiryModal() {
    if (document.getElementById("sessionExpiredOverlay")) return;
    if (!document.body) return;

    const overlay = document.createElement("div");

    overlay.className = "modal-overlay";
    overlay.id = "sessionExpiredOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "sessionExpiredTitle");
    overlay.setAttribute("aria-hidden", "true");

    overlay.innerHTML =
      '<div class="modal">' +
        '<h2 id="sessionExpiredTitle">Session expired</h2>' +
        '<p class="muted-text" id="sessionExpiredMessage"></p>' +
        '<div class="modal-actions">' +
          '<button class="btn btn-primary" id="sessionExpiredOk" type="button">Sign in again</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);

    const ok = document.getElementById("sessionExpiredOk");

    if (ok) {
      ok.addEventListener("click", function () {
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");

        setTimeout(function () {
          const u = document.getElementById("loginUser");
          if (u) u.focus();
        }, 60);
      });
    }
  }

  function showExpiryModal(minutes) {
    ensureExpiryModal();

    const overlay = document.getElementById("sessionExpiredOverlay");
    const msg = document.getElementById("sessionExpiredMessage");

    if (!overlay) return;

    if (msg) {
      msg.textContent =
        "You were signed out due to " +
        minutes +
        " minute" +
        (minutes === 1 ? "" : "s") +
        " of inactivity.";
    }

    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");

    setTimeout(function () {
      const ok = document.getElementById("sessionExpiredOk");
      if (ok) ok.focus();
    }, 40);
  }

  /* ---------- Force logout ---------- */

  function forceLoginScreen(reason) {
    clearStoredSession();

    lastActivityAt = Date.now();
    lastRecordedAt = 0;
    hasSavedSessionActivity = false;
    wasLoggedIn = false;

    if (reason !== "inactivity") {
      expiryTriggered = false;
    }

    [
      "adminLoading",
      "dashboardScreen",
      "editorScreen",
      "submissionsScreen",
      "analysisScreen"
    ].forEach(function (id) {
      const el = document.getElementById(id);
      if (el) el.hidden = true;
    });

    const login = document.getElementById("loginScreen");
    if (login) login.hidden = false;

    // Lets admin.js clear its in-memory state and stop polling.
    try {
      document.dispatchEvent(
        new CustomEvent("pk:admin-session-ended", {
          detail: { reason: reason || "logout" }
        })
      );
    } catch (e) {}
  }

  function triggerExpiry() {
    if (expiryTriggered) return;

    expiryTriggered = true;

    const minutes = getTimeoutMin();

    forceLoginScreen("inactivity");
    showExpiryModal(minutes);
  }

  /* ---------- Timer tick ---------- */

  function tick() {
    const loggedIn = isLoggedInView();

    if (loggedIn && !wasLoggedIn) {
      if (!hasSavedSessionActivity) {
        lastActivityAt = Date.now();
        lastRecordedAt = lastActivityAt;
        writeActivity();
        hasSavedSessionActivity = true;
      }
      
      expiryTriggered = false;
    }

    wasLoggedIn = loggedIn;

    if (!loggedIn) return;

    // Read activity shared by other open tabs.
    const sharedActivity = readActivity();

    if (sharedActivity > lastActivityAt) {
      lastActivityAt = sharedActivity;
    }

    const timeoutMs = getTimeoutMin() * 60 * 1000;

    if (Date.now() - lastActivityAt >= timeoutMs) {
      triggerExpiry();
    }
  }

  function start() {
    if (tickId) return;
    tickId = setInterval(tick, TICK_MS);
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden) tick();
  });

  /* ---------- Settings UI ---------- */

  function ensureSettingsUI() {
    const panel = document.getElementById("panelSettings");

    if (!panel) return;
    if (document.getElementById("sessionTimeoutForm")) return;

    const card = document.createElement("div");

    card.className = "card";
    card.style.maxWidth = "480px";
    card.style.marginTop = "16px";

    card.innerHTML =
      '<h2 style="margin: 0 0 16px; font-size: 15px; font-weight: 600;">Session</h2>' +
      '<form id="sessionTimeoutForm" novalidate>' +
        '<div class="form-field">' +
          '<label for="sessionTimeoutInput" class="form-label">Session timeout (minutes)</label>' +
          '<input id="sessionTimeoutInput" type="number" class="form-input" min="1" max="60" step="1">' +
          '<p class="form-hint">Auto sign-out after this many minutes of inactivity.</p>' +
          '<p class="form-error" id="sessionTimeoutError" hidden></p>' +
        '</div>' +
        '<div class="form-actions">' +
          '<button class="btn btn-primary" id="saveSessionBtn" type="submit">Save</button>' +
        '</div>' +
      '</form>';

    panel.appendChild(card);

    const input = document.getElementById("sessionTimeoutInput");
    const form = document.getElementById("sessionTimeoutForm");

    if (!input || !form) return;

    input.value = String(getTimeoutMin());

    form.addEventListener("submit", function (e) {
      e.preventDefault();

      const errEl = document.getElementById("sessionTimeoutError");
      const val = Number(input.value);

      if (errEl) errEl.hidden = true;

      if (
        !Number.isInteger(val) ||
        val < MIN_TIMEOUT ||
        val > MAX_TIMEOUT
      ) {
        if (errEl) {
          errEl.textContent =
            "Enter a whole number between " +
            MIN_TIMEOUT +
            " and " +
            MAX_TIMEOUT +
            ".";

          errEl.hidden = false;
        }

        return;
      }

      if (!setTimeoutMin(val)) {
        if (errEl) {
          errEl.textContent = "Unable to save settings in browser storage.";
          errEl.hidden = false;
        }

        return;
      }

      lastActivityAt = Date.now();
      lastRecordedAt = lastActivityAt;
      writeActivity();

      hasSavedSessionActivity = true;
      expiryTriggered = false;

      const container = document.getElementById("toastContainer");

      if (container) {
        const el = document.createElement("div");

        el.className = "toast success";
        el.textContent =
          "Session timeout updated to " +
          val +
          " minute" +
          (val === 1 ? "" : "s") +
          ".";

        container.appendChild(el);

        setTimeout(function () {
          el.remove();
        }, 3200);
      }
    });
  }

  /* ---------- Initialization ---------- */

  // Runs before admin.js initializes its authentication state.
  function initSyncCheck() {
    const now = Date.now();
    const lastSaved = readActivity();
    const hasTok = hasToken();

    hasSavedSessionActivity = false;

    if (hasTok && lastSaved > 0) {
      const elapsed = Math.max(0, now - lastSaved);
      const timeoutMs = getTimeoutMin() * 60 * 1000;

      if (elapsed >= timeoutMs) {
        clearStoredSession();

        lastActivityAt = now;
        lastRecordedAt = 0;

        setTimeout(function () {
          showExpiryModal(getTimeoutMin());
        }, 500);

        return;
      }

      // Preserve the previous activity time after page reload.
      lastActivityAt = lastSaved;
      lastRecordedAt = lastSaved;
      hasSavedSessionActivity = true;

    } else {
      lastActivityAt = now;
      lastRecordedAt = 0;

      if (!hasTok) {
        try {
          localStorage.removeItem(ACTIVITY_KEY);
        } catch (e) {}
      }
    }
  }

  function initAsync() {
    ensureSettingsUI();
    ensureExpiryModal();
    start();
  }

  // Re-inject settings card if the settings panel is re-rendered.
  document.addEventListener("click", function (e) {
    const target = e.target;

    if (
      target &&
      typeof target.closest === "function" &&
      target.closest("#tabSettings")
    ) {
      setTimeout(ensureSettingsUI, 50);
    }
  });

  initSyncCheck();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAsync);
  } else {
    initAsync();
  }

})();
