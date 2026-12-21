"use strict";

(function () {

  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "" ||
      host.endsWith(".local");
    return isLocal
      ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  /* ========== EXAM-SUBJECT DROPDOWN (Task 2) ========== */
  let __editorHomeCache = null;

  async function loadEditorHomeContent() {
    if (__editorHomeCache) return __editorHomeCache;
    try {
      const res = await fetch("https://preparekora-home-api.yadavsubba2003.workers.dev/home/content", { headers: { Accept: "application/json" } });
      if (!res.ok) return { exams: [], subjects: [] };
      const data = await res.json();
      __editorHomeCache = {
        exams: Array.isArray(data.exams) ? data.exams : [],
        subjects: Array.isArray(data.subjects) ? data.subjects : []
      };
      return __editorHomeCache;
    } catch (e) { return { exams: [], subjects: [] }; }
  }

  function __escVal(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      return { "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#039;" }[c];
    });
  }

  async function populateExamSelect(currentExam) {
    const sel = document.getElementById("editorExam");
    if (!sel) return;
    const data = await loadEditorHomeContent();
    const active = data.exams.filter(function (e) { return e && e.active !== false; });
    let opts = '<option value="">— Select exam —</option>';
    let found = false;
    active.forEach(function (ex) {
      const val = (ex.name || "").trim();
      if (!val) return;
      const lbl = ex.displayName || ex.name || "";
      if (val === currentExam) found = true;
      opts += '<option value="' + __escVal(val) + '"' + (val === currentExam ? " selected" : "") + '>' + __escVal(lbl) + '</option>';
    });
    if (currentExam && !found) {
      opts += '<option value="' + __escVal(currentExam) + '" selected>' + __escVal(currentExam) + ' (legacy — not in Home)</option>';
    }
    sel.innerHTML = opts;
    sel.value = currentExam || "";
  }

  async function populateSubjectSelect(currentSubjectId, examName) {
    const sel = document.getElementById("editorSubjectId");
    if (!sel) return;
    const data = await loadEditorHomeContent();
    const examObj = examName ? data.exams.find(function (e) { return e.name === examName; }) : null;
    const examId = examObj ? examObj.id : null;

    const active = data.subjects.filter(function (s) { return s && s.active !== false; });
    let opts = '<option value="">— Select subject —</option>';
    let found = false;

    active.forEach(function (sub) {
      if (Array.isArray(sub.examIds) && sub.examIds.length > 0) {
        if (examId && sub.examIds.indexOf(examId) === -1) return;
      }
      const val = sub.slug || (sub.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
      if (!val) return;
      const lbl = sub.name || "";
      if (val === currentSubjectId) found = true;
      opts += '<option value="' + __escVal(val) + '"' + (val === currentSubjectId ? " selected" : "") + '>' + __escVal(lbl) + '</option>';
    });

    if (currentSubjectId && !found) {
      opts += '<option value="' + __escVal(currentSubjectId) + '" selected>' + __escVal(currentSubjectId) + ' (legacy — not in Home)</option>';
    }
    sel.innerHTML = opts;
    sel.value = currentSubjectId || "";
  }

  function autoFillExamAs(force) {
    const sel = document.getElementById("editorExam");
    const asEl = document.getElementById("editorExamAs");
    if (!sel || !asEl) return;
    const currentValue = sel.value;
    if (!currentValue) { if (force) asEl.value = ""; return; }
    if (!force && asEl.value.trim()) return;
    const exams = (__editorHomeCache && __editorHomeCache.exams) || [];
    const exam = exams.find(function (e) { return e.name === currentValue; });
    if (exam) asEl.value = (exam.displayNameAs || "").trim();
  }

  document.addEventListener("change", function (e) {
    if (e.target && e.target.id === "editorExam") {
      autoFillExamAs(true);
      const subSel = document.getElementById("editorSubjectId");
      const currentSubj = subSel ? subSel.value : "";
      populateSubjectSelect(currentSubj, e.target.value);
    }
  });

  const TOKEN_KEY = "pk_admin_id_token";
  const REFRESH_KEY = "pk_admin_refresh_token";
  const EXPIRES_KEY = "pk_admin_expires_at";

  function storeTokens(idToken, refreshToken, expiresIn) {
    try {
      if (idToken) localStorage.setItem(TOKEN_KEY, idToken);
      if (refreshToken) localStorage.setItem(REFRESH_KEY, refreshToken);
      if (expiresIn) localStorage.setItem(EXPIRES_KEY, String(Date.now() + Number(expiresIn) * 1000));
    } catch (e) {}
  }

  function getIdToken() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function getRefreshToken() { try { return localStorage.getItem(REFRESH_KEY) || ""; } catch (e) { return ""; } }
  function getExpiresAt() { try { return parseInt(localStorage.getItem(EXPIRES_KEY) || "0", 10) || 0; } catch (e) { return 0; } }

  function clearTokens() {
    try {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(REFRESH_KEY);
      localStorage.removeItem(EXPIRES_KEY);
    } catch (e) {}
  }

  let refreshingPromise = null;

  async function refreshTokens() {
    if (refreshingPromise) return refreshingPromise;
    refreshingPromise = (async function () {
      const rt = getRefreshToken();
      if (!rt) throw new Error("No refresh token");
      const res = await fetch(API_BASE + "/refresh", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: rt })
      });
      if (!res.ok) { clearTokens(); throw new Error("Session expired"); }
      const data = await res.json();
      storeTokens(data.idToken, data.refreshToken, data.expiresIn);
      return data.idToken;
    })();
    try { return await refreshingPromise; } finally { refreshingPromise = null; }
  }

  async function ensureFreshToken() {
    const token = getIdToken();
    const expiresAt = getExpiresAt();
    if (token && expiresAt && expiresAt - Date.now() < 60000) {
      try { return await refreshTokens(); } catch (e) { return token; }
    }
    return token;
  }

  async function request(path, opts) {
    opts = opts || {};
    const headers = Object.assign({}, opts.headers || {});
    if (opts.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

    if (!opts.noAuth) {
      const token = await ensureFreshToken();
      if (token) headers["Authorization"] = "Bearer " + token;
    }

    let res;
    try {
      res = await fetch(API_BASE + path, {
        method: opts.method || "GET",
        headers: headers,
        body: opts.body
      });
    } catch (err) {
      const e = new Error("Network error. Check your connection.");
      e.status = 0;
      throw e;
    }

    if (res.status === 401 && !opts.noAuth) {
      try { await refreshTokens(); } catch (e) { clearTokens(); showLogin(); throw new Error("Session expired"); }
      headers["Authorization"] = "Bearer " + getIdToken();
      res = await fetch(API_BASE + path, {
        method: opts.method || "GET",
        headers: headers,
        body: opts.body
      });
    }

    let data = null;
    try { data = await res.json(); } catch (e) {}

    if (!res.ok) {
      const e = new Error((data && data.error) || ("HTTP " + res.status));
      e.status = res.status;
      throw e;
    }

    return data;
  }

  const api = {
    login: function (email, password) {
      return request("/login", { method: "POST", noAuth: true, body: JSON.stringify({ email: email, password: password }) });
    },
    me: function () { return request("/me"); },
    updateMe: function (name) {
      return request("/me", { method: "PUT", body: JSON.stringify({ displayName: name }) });
    },
    listOwn: function () { return request("/admin/tests"); },
    getOwn: function (id) { return request("/admin/tests/" + encodeURIComponent(id)); },
    createTest: function (payload) {
      return request("/admin/tests", { method: "POST", body: JSON.stringify(payload) });
    },
    updateTest: function (id, payload) {
      return request("/admin/tests/" + encodeURIComponent(id), { method: "PUT", body: JSON.stringify(payload) });
    },
    deleteTest: function (id) { return request("/admin/tests/" + encodeURIComponent(id), { method: "DELETE" }); },
    publish: function (id) { return request("/admin/tests/" + encodeURIComponent(id) + "/publish", { method: "POST" }); },
    unpublish: function (id) { return request("/admin/tests/" + encodeURIComponent(id) + "/unpublish", { method: "POST" }); }
  };

  function t(key, vars) { return (window.PK && window.PK.t) ? window.PK.t(key, vars) : key; }
  function esc(v) { return String(v).replace(/[&<>"']/g, function (c) { const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }; return m[c]; }); }
  function $id(id) { return document.getElementById(id); }

  function showOverlay(el) {
    if (!el) return;
    el.classList.remove("is-hidden");
    el.setAttribute("aria-hidden", "false");
  }

  function hideOverlay(el) {
    if (!el) return;
    el.classList.add("is-hidden");
    el.setAttribute("aria-hidden", "true");
  }

  function toast(message, kind) {
    const container = $id("toastContainer");
    if (!container) return;
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = message;
    container.appendChild(el);
    setTimeout(function () { el.remove(); }, 3200);
  }
  let confirmCallback = null;

  function openConfirmModal(opts) {
    const overlay = $id("confirmOverlay");
    if (!overlay) {
      if (window.confirm(opts.message || "Are you sure?")) {
        if (typeof opts.onConfirm === "function") opts.onConfirm();
      }
      return;
    }
    if (overlay.classList.contains("open")) return;
    const title = $id("confirmTitle");
    const msg = $id("confirmMessage");
    const okBtn = $id("confirmOk");
    if (title) title.textContent = opts.title || "Are you sure?";
    if (msg) msg.textContent = opts.message || "";
    if (okBtn) okBtn.textContent = opts.confirmLabel || "Confirm";
    confirmCallback = typeof opts.onConfirm === "function" ? opts.onConfirm : null;
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");
    setTimeout(function () { const c = $id("confirmCancel"); if (c) c.focus(); }, 40);
  }

  function closeConfirmModal() {
    const overlay = $id("confirmOverlay");
    if (!overlay) return;
    overlay.classList.remove("open");
    overlay.setAttribute("aria-hidden", "true");
    confirmCallback = null;
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(text);
    return new Promise(function (resolve, reject) {
      const ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); resolve(); } catch (e) { reject(e); } finally { document.body.removeChild(ta); }
    });
  }

  function publicTestUrl(id) {
    const base = window.location.origin + window.location.pathname.replace(/admin\.html$/, "");
    return base + "mock-test.html?test=" + encodeURIComponent(id);
  }

  function formatDuration(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function formatDate(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "—";
    const day = String(d.getDate()).padStart(2, "0");
    const mon = d.toLocaleString("en-IN", { month: "short" });
    const yr = d.getFullYear();
    const hr = String(d.getHours()).padStart(2, "0");
    const mn = String(d.getMinutes()).padStart(2, "0");
    return day + " " + mon + " " + yr + " " + hr + ":" + mn;
  }

  function csvEsc(v) {
    const s = String(v == null ? "" : v);
    if (s.indexOf(",") !== -1 || s.indexOf('"') !== -1 || s.indexOf("\n") !== -1) {
      return '"' + s.replace(/"/g, '""') + '"';
    }
    return s;
  }

  const state = { admin: null, tests: [], editing: null, currentTab: "tests" };
  const screens = {
    loading: $id("adminLoading"),
    login: $id("loginScreen"),
    dashboard: $id("dashboardScreen"),
    editor: $id("editorScreen"),
    submissions: $id("submissionsScreen"),
    analysis: $id("analysisScreen")
  };

  function showScreen(name) {
    Object.keys(screens).forEach(function (k) { if (screens[k]) screens[k].hidden = (k !== name); });
    window.scrollTo({ top: 0, behavior: "auto" });
    if (name === "editor" || name === "submissions" || name === "analysis") stopLivePolling();
    else if (name === "dashboard" && state.admin) startLivePolling();
  }

  function showLogin() {
    stopLivePolling();
    stopAnalyticsPolling();

    state.admin = null;
    state.tests = [];
    state.editing = null;

    const u = $id("loginUser");
    const p = $id("loginPass");
    const e = $id("loginError");

    if (u) u.value = "";
    if (p) p.value = "";
    if (e) e.hidden = true;

    showScreen("login");
  }

  document.addEventListener("pk:admin-session-ended", function () {
    showLogin();
  });

  const loginForm = $id("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const email = $id("loginUser").value.trim();
      const password = $id("loginPass").value;
      const errEl = $id("loginError");
      const btn = $id("loginSubmit");
      errEl.hidden = true;
      if (!email || !password) { errEl.textContent = t("fillAllFields"); errEl.hidden = false; return; }
      btn.disabled = true;
      try {
        const res = await api.login(email, password);
        storeTokens(res.idToken, res.refreshToken, res.expiresIn);
        state.admin = res.admin;
        await enterDashboard();
      } catch (err) {
        errEl.textContent =
          err.status === 401 ? t("invalidLogin") :
          err.status === 403 ? (err.message || "Not authorized") :
          (err.message || "Error");
        errEl.hidden = false;
      } finally { btn.disabled = false; }
    });
  }

  const signOutBtn = $id("signOutBtn");
  const logoutOverlay = $id("logoutOverlay");
  const logoutCancel = $id("logoutCancel");
  const logoutConfirm = $id("logoutConfirm");

  function openLogoutModal() {
    if (!logoutOverlay) { clearTokens(); showLogin(); return; }
    logoutOverlay.classList.add("open");
    logoutOverlay.setAttribute("aria-hidden", "false");
    setTimeout(function () { if (logoutCancel) logoutCancel.focus(); }, 40);
  }

  function closeLogoutModal() {
    if (!logoutOverlay) return;
    logoutOverlay.classList.remove("open");
    logoutOverlay.setAttribute("aria-hidden", "true");
  }

  if (signOutBtn) signOutBtn.addEventListener("click", openLogoutModal);
  if (logoutCancel) logoutCancel.addEventListener("click", closeLogoutModal);
  if (logoutConfirm) logoutConfirm.addEventListener("click", function () {
    closeLogoutModal();
    clearTokens();
    showLogin();
  });
  if (logoutOverlay) {
    logoutOverlay.addEventListener("click", function (e) {
      if (e.target === logoutOverlay) closeLogoutModal();
    });
  }

  const confirmOverlay = $id("confirmOverlay");
  const confirmCancel = $id("confirmCancel");
  const confirmOk = $id("confirmOk");

  if (confirmCancel) confirmCancel.addEventListener("click", closeConfirmModal);
  if (confirmOk) {
    confirmOk.addEventListener("click", function () {
      const cb = confirmCallback;
      closeConfirmModal();
      if (cb) cb();
    });
  }
  if (confirmOverlay) {
    confirmOverlay.addEventListener("click", function (e) {
      if (e.target === confirmOverlay) closeConfirmModal();
    });
  }

  const tabTests = $id("tabTests"), tabSettings = $id("tabSettings");
  const tabUsersEl = $id("tabUsers");
  const panelTests = $id("panelTests"), panelSettings = $id("panelSettings");
  const panelUsers = $id("panelUsers");

  const tabLiveEl = $id("tabLive");
  const panelLive = $id("panelLive");

  const tabPremiumEl = $id("tabPremium");
  const panelPremium = $id("panelPremium");

  const tabEbooksElTop = $id("tabEbooks");
  const panelEbooks = $id("panelEbooks");

  function setTab(tab) {
    state.currentTab = tab;
    if (tabTests) { const a = tab === "tests"; tabTests.classList.toggle("is-active", a); tabTests.setAttribute("aria-selected", String(a)); }
    if (tabUsersEl) { const a = tab === "users"; tabUsersEl.classList.toggle("is-active", a); tabUsersEl.setAttribute("aria-selected", String(a)); }
    if (tabLiveEl) { const a = tab === "live"; tabLiveEl.classList.toggle("is-active", a); tabLiveEl.setAttribute("aria-selected", String(a)); }
    if (tabPremiumEl) { const a = tab === "premium"; tabPremiumEl.classList.toggle("is-active", a); tabPremiumEl.setAttribute("aria-selected", String(a)); }
    if (tabSettings) { const a = tab === "settings"; tabSettings.classList.toggle("is-active", a); tabSettings.setAttribute("aria-selected", String(a)); }
    if (panelTests) panelTests.hidden = tab !== "tests";
    if (panelUsers) panelUsers.hidden = tab !== "users";
    if (panelLive) panelLive.hidden = tab !== "live";
    if (panelPremium) panelPremium.hidden = tab !== "premium";
    if (panelSettings) panelSettings.hidden = tab !== "settings";
    if (tab === "settings") loadSettings();
    if (tab === "users") loadUsers();
    if (tab === "premium") loadPremiumPanel();
    if (tab === "live") startAnalyticsPolling();
    if (tab !== "live") stopAnalyticsPolling();
    if (tab === "tests") startLivePolling();
    if (tab !== "tests") stopLivePolling();
  }

  if (tabTests) tabTests.addEventListener("click", function () { setTab("tests"); });
  if (tabSettings) tabSettings.addEventListener("click", function () { setTab("settings"); });
  if (tabUsersEl) tabUsersEl.addEventListener("click", function () { setTab("users"); });
  if (tabLiveEl) tabLiveEl.addEventListener("click", function () { setTab("live"); });
  if (tabPremiumEl) tabPremiumEl.addEventListener("click", function () { setTab("premium"); });

  const TESTS_PAGE_SIZE = 5;
  let testsCurrentPage = 1;
  let testsSearchQuery = "";
  let testsFilteredList = [];

  async function enterDashboard() {
    if (!state.admin) return;
    const nameEl = $id("adminDisplayName");
    if (nameEl) nameEl.textContent = state.admin.displayName || "";
    showScreen("dashboard");
    setTab("tests");
    await loadTests();
  }

  async function loadTests() {
    const loading = $id("testsLoading"), empty = $id("testsEmpty"), list = $id("testsList");
    if (!list) return;
    showOverlay(loading);
    if (empty) empty.hidden = true;
    list.hidden = true; list.innerHTML = "";
    const pagination = $id("testsPagination");
    if (pagination) pagination.hidden = true;

    try {
      const res = await api.listOwn();
      state.tests = Array.isArray(res.tests) ? res.tests : [];
      hideOverlay(loading);
      if (state.tests.length === 0) { if (empty) empty.hidden = false; return; }
      renderTestsPage();
    } catch (err) {
      hideOverlay(loading);
      if (err.status === 401) { showLogin(); return; }
      if (empty) { empty.hidden = false; empty.textContent = err.message || t("loadFailed"); }
    }
  }

  function renderTestsPage() {
    const list = $id("testsList");
    const empty = $id("testsEmpty");
    const pagination = $id("testsPagination");
    if (!list) return;

    const q = testsSearchQuery.trim().toLowerCase();
    testsFilteredList = q
      ? state.tests.filter(function (test) {
          const hay = [
            test.title || "",
            test.status || "",
            String(test.questionCount || ""),
            String(test.minutes || "")
          ].join(" ").toLowerCase();
          return hay.indexOf(q) !== -1;
        })
      : state.tests.slice();

    list.innerHTML = "";
    list.hidden = false;

    if (testsFilteredList.length === 0) {
      list.hidden = true;
      if (empty) {
        empty.hidden = false;
        empty.textContent = q ? t("noMatches") : t("noTests");
      }
      if (pagination) pagination.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;

    const totalPages = Math.max(1, Math.ceil(testsFilteredList.length / TESTS_PAGE_SIZE));
    if (testsCurrentPage > totalPages) testsCurrentPage = totalPages;
    if (testsCurrentPage < 1) testsCurrentPage = 1;

    const start = (testsCurrentPage - 1) * TESTS_PAGE_SIZE;
    const pageItems = testsFilteredList.slice(start, start + TESTS_PAGE_SIZE);

    pageItems.forEach(function (test) { list.appendChild(renderTestCard(test)); });
    if (liveLastData) updateTestCardBadges();

    if (pagination) {
      if (totalPages <= 1) {
        pagination.hidden = true;
      } else {
        pagination.hidden = false;
        const info = $id("testsPageInfo");
        if (info) info.textContent = t("pageOf", { a: testsCurrentPage, b: totalPages });
        const prev = $id("testsPrev");
        const next = $id("testsNext");
        if (prev) prev.disabled = testsCurrentPage <= 1;
        if (next) next.disabled = testsCurrentPage >= totalPages;
      }
    }
  }

  function renderTestCard(test) {
    const card = document.createElement("div");
    card.className = "admin-test-card";
    card.setAttribute("data-test-id", test.id);
    const isPublished = test.status === "published";

    card.innerHTML =
      '<div class="admin-test-info">' +
        '<p class="admin-test-title">' + esc(test.title) + '</p>' +
        '<div class="admin-test-meta">' +
          '<span class="status-badge ' + (isPublished ? "published" : "draft") + '">' +
            esc(isPublished ? t("published") : t("draft")) +
          '</span>' +
          '<span>' + Number(test.questionCount || 0) + " " + esc(t("questionsUnit")) + '</span>' +
          '<span>' + Number(test.minutes || 0) + " " + esc(t("minutesUnit")) + '</span>' +
        '</div>' +
      '</div>' +
      '<div class="admin-test-actions"></div>';

    const actions = card.querySelector(".admin-test-actions");

    if (isPublished) {
      const copyBtn = document.createElement("button");
      copyBtn.type = "button"; copyBtn.className = "btn btn-sm"; copyBtn.textContent = t("copyUrl");
      copyBtn.addEventListener("click", function () {
        copyText(publicTestUrl(test.id)).then(function () { toast(t("urlCopied"), "success"); })
          .catch(function () { toast("Copy failed", "error"); });
      });
      actions.appendChild(copyBtn);
    }

    const editBtn = document.createElement("button");
    editBtn.type = "button"; editBtn.className = "btn btn-sm"; editBtn.textContent = t("edit");
    editBtn.addEventListener("click", function () { openEditor(test.id); });
    actions.appendChild(editBtn);

    const subsBtn = document.createElement("button");
    subsBtn.type = "button"; subsBtn.className = "btn btn-sm"; subsBtn.textContent = "Submissions";
    subsBtn.addEventListener("click", function () { openSubmissions(test.id); });
    actions.appendChild(subsBtn);

    const analysisBtn = document.createElement("button");
    analysisBtn.type = "button"; analysisBtn.className = "btn btn-sm"; analysisBtn.textContent = "Analysis";
    analysisBtn.addEventListener("click", function () { openAnalysis(test.id); });
    actions.appendChild(analysisBtn);

    const pubBtn = document.createElement("button");
    pubBtn.type = "button";
    pubBtn.className = "btn btn-sm" + (isPublished ? "" : " btn-primary");
    pubBtn.textContent = isPublished ? t("unpublish") : t("publish");
    pubBtn.addEventListener("click", function () {
      const doAction = async function () {
        pubBtn.disabled = true;
        try {
          if (isPublished) await api.unpublish(test.id);
          else await api.publish(test.id);
          toast(isPublished ? t("testUnpublished") : t("testPublished"), "success");
          await loadTests();
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Error", "error");
        } finally { pubBtn.disabled = false; }
      };
      if (isPublished) {
        openConfirmModal({
          title: "Unpublish test?",
          message: t("confirmUnpublish"),
          confirmLabel: t("unpublish"),
          onConfirm: doAction
        });
      } else {
        doAction();
      }
    });
    actions.appendChild(pubBtn);

    const delBtn = document.createElement("button");
    delBtn.type = "button"; delBtn.className = "btn btn-sm"; delBtn.textContent = t("delete");
    delBtn.addEventListener("click", function () {
      openConfirmModal({
        title: "Delete test?",
        message: t("confirmDelete"),
        confirmLabel: t("delete"),
        onConfirm: async function () {
          delBtn.disabled = true;
          try {
            await api.deleteTest(test.id);
            toast(t("testDeleted"));
            await loadTests();
          } catch (err) {
            if (err.status === 401) return showLogin();
            toast(err.message || "Error", "error");
          } finally { delBtn.disabled = false; }
        }
      });
    });
    actions.appendChild(delBtn);

    return card;
  }

  const testsSearchInput = $id("testsSearchInput");
  if (testsSearchInput) {
    testsSearchInput.addEventListener("input", function () {
      testsSearchQuery = testsSearchInput.value;
      testsCurrentPage = 1;
      renderTestsPage();
    });
  }

  const testsPrev = $id("testsPrev");
  if (testsPrev) {
    testsPrev.addEventListener("click", function () {
      if (testsCurrentPage > 1) { testsCurrentPage--; renderTestsPage(); }
    });
  }
  const testsNext = $id("testsNext");
  if (testsNext) {
    testsNext.addEventListener("click", function () {
      const totalPages = Math.max(1, Math.ceil(testsFilteredList.length / TESTS_PAGE_SIZE));
      if (testsCurrentPage < totalPages) { testsCurrentPage++; renderTestsPage(); }
    });
  }

  async function loadSettings() {
    const input = $id("displayNameInput");
    if (!input) return;
    const loading = $id("settingsLoading");
    showOverlay(loading);
    try {
      const me = await api.me();
      state.admin = me;
      const nameEl = $id("adminDisplayName");
      if (nameEl) nameEl.textContent = me.displayName || "";
      input.value = me.displayName || "";
      const errEl = $id("displayNameError"); if (errEl) errEl.hidden = true;
      await loadTrialQuota();
      await loadFreeTestsSettings();
      await loadPremiumStyleAdmin();
    } catch (err) {
      if (err.status === 401) showLogin();
    } finally {
      hideOverlay(loading);
    }
  }

async function loadTrialQuota() {
  const input = $id("trialQuotaInput");
  const fontSelect = $id("assameseFontSelect");

  try {
    const res = await fetch(API_BASE + "/settings", {
      headers: { Accept: "application/json" }
    });

    if (!res.ok) return;

    const data = await res.json();

    if (input && Number.isInteger(data.trialQuota)) {
      input.value = String(data.trialQuota);
    }

    if (fontSelect) {
      fontSelect.value =
        data.assameseFont === "rangmon" ? "rangmon" : "jyotirupa";

      updateAssameseFontPreview();
    }
  } catch (e) {}
}

function updateAssameseFontPreview() {
  const select = $id("assameseFontSelect");
  const preview = $id("assameseFontPreview");

  if (!select || !preview) return;

  preview.style.fontFamily =
    select.value === "rangmon"
      ? '"Rangmon", sans-serif'
      : '"Jyotirupa", sans-serif';

  preview.style.fontWeight = "400";
}
  async function saveAssameseFontAdmin() {
  const select = $id("assameseFontSelect");
  const errEl = $id("assameseFontError");
  const btn = $id("saveAssameseFontBtn");

  if (!select || !btn) return;
  if (errEl) errEl.hidden = true;

  const font = select.value;

  if (font !== "jyotirupa" && font !== "rangmon") {
    if (errEl) {
      errEl.textContent = "Invalid font selection.";
      errEl.hidden = false;
    }
    return;
  }

  btn.disabled = true;

  try {
    const token = getIdToken();

    const res = await fetch(API_BASE + "/settings", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
        "Authorization": "Bearer " + token
      },
      body: JSON.stringify({ assameseFont: font })
    });

    const data = await res.json().catch(function () {
      return null;
    });

    if (!res.ok) {
      throw new Error((data && data.error) || ("HTTP " + res.status));
    }

if (typeof window.PK_APPLY_ASSAMESE_FONT === "function") {
  window.PK_APPLY_ASSAMESE_FONT(font);
}

updateAssameseFontPreview();

toast("Assamese font saved", "success");
    
  } catch (err) {
    if (errEl) {
      errEl.textContent = err.message || "Save failed";
      errEl.hidden = false;
    }
  } finally {
    btn.disabled = false;
  }
}

  async function saveTrialQuota() {
    const input = $id("trialQuotaInput");
    const errEl = $id("trialQuotaError");
    const btn = $id("saveTrialQuotaBtn");
    if (!input || !btn) return;
    if (errEl) errEl.hidden = true;
    const n = Number(input.value);
    if (!Number.isInteger(n) || n < 0 || n > 20) {
      if (errEl) { errEl.textContent = "Enter a whole number 0-20"; errEl.hidden = false; }
      return;
    }
    btn.disabled = true;
    try {
      const token = getIdToken();
      const res = await fetch(API_BASE + "/settings", {
        method: "PUT",
        headers: { "Content-Type": "application/json", "Authorization": "Bearer " + token },
        body: JSON.stringify({ dailyTrialQuota: n })
      });
      const data = await res.json().catch(function () { return null; });
      if (!res.ok) throw new Error((data && data.error) || ("HTTP " + res.status));
      toast("Trial quota saved", "success");
    } catch (err) {
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally { btn.disabled = false; }
  }

  async function loadPremiumStyleAdmin() {
    try {
      const res = await request("/admin/premium/style");
      const style = res.style || {};
      const notif = res.notifications || {};
      const modes = document.querySelectorAll('input[name="premMode"]');
      modes.forEach(function (m) { m.checked = (m.value === (style.mode || "auto")); });
      const c1 = $id("premColor1"), c2 = $id("premColor2"), c3 = $id("premColor3");
      const colors = Array.isArray(style.colors) && style.colors.length === 3 ? style.colors : ["#FFD700", "#FFF8DC", "#DAA520"];
      if (c1) c1.value = colors[0];
      if (c2) c2.value = colors[1];
      if (c3) c3.value = colors[2];
      const sp = $id("premSpeedSelect");
      if (sp) sp.value = style.speed || "medium";
      const pal = $id("premPalette"); if (pal) pal.value = style.palette || "gold";
      const rot = $id("premRotationEnabled"); if (rot) rot.checked = style.rotationEnabled !== false;
      const rs = $id("premRotationSpeed"); if (rs) rs.value = String(style.rotationSpeed || 4);
      const ts = $id("premTransitionSpeed"); if (ts) ts.value = String(style.transitionSpeed || 0.8);
      const intel = $id("premIntensity"); if (intel) intel.value = String(style.intensity || 1);
      const intval = $id("premIntensityVal"); if (intval) intval.textContent = (style.intensity || 1).toFixed(1);
      updateStylePreview();
      const nEn = $id("premNotifEnabled");
      const nAdv = $id("premNotifAdvance");
      const nMax = $id("premNotifMax");
      if (nEn) nEn.checked = notif.enabled === true;
      if (nAdv) nAdv.value = String(notif.advanceDays || 3);
      if (nMax) nMax.value = String(notif.maxPerDay || 1);
    } catch (e) {}
  }

  function updateStylePreview() {
    const av = $id("premPreviewAvatar");
    const nm = $id("premPreviewName");
    if (!av || !nm) return;
    const mode = (document.querySelector('input[name="premMode"]:checked') || {}).value || "auto";
    const c1 = ($id("premColor1") || {}).value || "#FFD700";
    const c2 = ($id("premColor2") || {}).value || "#FFF8DC";
    const c3 = ($id("premColor3") || {}).value || "#DAA520";
    const speed = ($id("premSpeedSelect") || {}).value || "medium";
    const dur = speed === "slow" ? "8s" : (speed === "fast" ? "2s" : "4s");
    const grad = "linear-gradient(90deg," + c1 + "," + c2 + "," + c3 + "," + c2 + "," + c1 + ")";
    av.style.background = grad;
    av.style.backgroundSize = "200% auto";
    av.style.color = "#111111";
    av.style.border = "2px solid " + c1;
    nm.style.background = grad;
    nm.style.backgroundSize = "200% auto";
    nm.style.webkitBackgroundClip = "text";
    nm.style.backgroundClip = "text";
    nm.style.color = "transparent";
    if (mode === "auto") {
      av.style.animation = "premShimmer " + dur + " linear infinite";
      nm.style.animation = "premShimmer " + dur + " linear infinite";
    } else {
      av.style.animation = "none";
      nm.style.animation = "none";
    }
  }

  async function savePremiumStyleAdmin() {
    const err = $id("premStyleError");
    if (err) err.hidden = true;
    const btn = $id("savePremStyleBtn");
    if (btn) btn.disabled = true;
    try {
      const mode = (document.querySelector('input[name="premMode"]:checked') || {}).value || "auto";
      const colors = [($id("premColor1") || {}).value || "#FFD700", ($id("premColor2") || {}).value || "#FFF8DC", ($id("premColor3") || {}).value || "#DAA520"];
      const speed = ($id("premSpeedSelect") || {}).value || "medium";
      const palette = ($id("premPalette") || {}).value || "gold";
      const rotationEnabled = ($id("premRotationEnabled") || {}).checked !== false;
      const rotationSpeed = Number(($id("premRotationSpeed") || {}).value) || 4;
      const transitionSpeed = Number(($id("premTransitionSpeed") || {}).value) || 0.8;
      const intensity = Number(($id("premIntensity") || {}).value) || 1;
      await request("/admin/premium/style", { method: "PUT", body: JSON.stringify({ style: {
        mode: mode, colors: colors, speed: speed, theme: "custom",
        palette: palette, rotationEnabled: rotationEnabled, rotationSpeed: rotationSpeed,
        transitionSpeed: transitionSpeed, intensity: intensity
      } }) });
      toast("Premium style saved", "success");
    } catch (e) {
      if (err) { err.textContent = e.message || "Save failed"; err.hidden = false; }
    } finally { if (btn) btn.disabled = false; }
  }

  async function savePremiumNotifAdmin() {
    const err = $id("premNotifError");
    if (err) err.hidden = true;
    const btn = $id("savePremNotifBtn");
    if (btn) btn.disabled = true;
    try {
      const enabled = ($id("premNotifEnabled") || {}).checked === true;
      const advanceDays = Number(($id("premNotifAdvance") || {}).value) || 3;
      const maxPerDay = Number(($id("premNotifMax") || {}).value) || 1;
      await request("/admin/premium/style", { method: "PUT", body: JSON.stringify({ notifications: { enabled: enabled, advanceDays: advanceDays, maxPerDay: maxPerDay } }) });
      toast("Notifications saved", "success");
    } catch (e) {
      if (err) { err.textContent = e.message || "Save failed"; err.hidden = false; }
    } finally { if (btn) btn.disabled = false; }
  }

  async function loadFreeTestsSettings() {
    const panel = $id("panelSettings");
    if (!panel) return;

    let published = [];
    try {
      const listRes = await api.listOwn();
      published = (Array.isArray(listRes.tests) ? listRes.tests : [])
        .filter(function (x) { return x.status === "published"; });
    } catch (e) { published = []; }

    let freeTestIds = [];
    let gatingEnabled = false;
    try {
      const res = await fetch(API_BASE + "/settings", { headers: { Accept: "application/json" } });
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.freeTestIds)) freeTestIds = data.freeTestIds;
        if (data.gatingEnabled === true) gatingEnabled = true;
      }
    } catch (e) {}

    let card = $id("freeTestsCard");
    if (!card) {
      card = document.createElement("div");
      card.className = "card";
      card.id = "freeTestsCard";
      card.style.maxWidth = "480px";
      card.style.marginTop = "16px";
      panel.appendChild(card);
    }

    let html = '<h2 style="margin: 0 0 16px; font-size: 15px; font-weight: 600;">Free tests</h2>';
    html += '<p class="form-hint" style="margin: 0 0 14px;">Select which published tests can be taken without login.</p>';

    if (published.length === 0) {
      html += '<div class="empty-state" style="padding: 16px; font-size: 12px;">No published tests yet. Publish a test first.</div>';
    } else {
      html += '<div id="freeTestsList" style="display: flex; flex-direction: column; gap: 8px; margin-bottom: 16px;">';
      published.forEach(function (test) {
        const checked = freeTestIds.indexOf(test.id) !== -1 ? " checked" : "";
        html += '<label class="editor-option" style="cursor: pointer;">' +
          '<input type="checkbox" class="freeTestCheckbox" value="' + esc(test.id) + '"' + checked + ' style="width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer;">' +
          '<span class="editor-option-text" style="font-size: 13px;">' + esc(test.title) + '</span>' +
        '</label>';
      });
      html += '</div>';
    }

    html += '<label style="display: flex; align-items: center; gap: 10px; padding: 12px 0; border-top: 1px solid var(--border); cursor: pointer;">' +
      '<input type="checkbox" id="gatingEnabledCheckbox"' + (gatingEnabled ? " checked" : "") + ' style="width: 18px; height: 18px; accent-color: var(--accent); cursor: pointer;">' +
      '<span style="font-size: 13px; font-weight: 500;">Require login for non-free tests</span>' +
    '</label>';

    html += '<p class="form-hint" style="margin: 0 0 12px;">When OFF, all tests are free (default). When ON, only checked tests are free — others require sign-in.</p>';
    html += '<div class="form-error" id="freeTestsError" hidden></div>';
    html += '<div class="form-actions" style="margin-top: 12px;">' +
      '<button class="btn btn-primary" id="saveFreeTestsBtn" type="button">Save</button>' +
    '</div>';

    card.innerHTML = html;

    const saveBtn = $id("saveFreeTestsBtn");
    if (saveBtn) saveBtn.addEventListener("click", saveFreeTestsSettings);
  }

  async function saveFreeTestsSettings() {
    const errEl = $id("freeTestsError");
    if (errEl) errEl.hidden = true;

    const checkboxes = document.querySelectorAll(".freeTestCheckbox");
    const freeTestIds = [];
    checkboxes.forEach(function (cb) { if (cb.checked) freeTestIds.push(cb.value); });

    const gatingEl = $id("gatingEnabledCheckbox");
    const gatingEnabled = !!(gatingEl && gatingEl.checked);

    const saveBtn = $id("saveFreeTestsBtn");
    if (saveBtn) saveBtn.disabled = true;

    try {
      const token = getIdToken();
      const res = await fetch(API_BASE + "/settings", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": "Bearer " + token
        },
        body: JSON.stringify({ freeTestIds: freeTestIds, gatingEnabled: gatingEnabled })
      });
      const data = await res.json().catch(function () { return null; });
      if (!res.ok) throw new Error((data && data.error) || ("HTTP " + res.status));
      toast("Free test settings saved", "success");
    } catch (err) {
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (saveBtn) saveBtn.disabled = false;
    }
  }
    const assameseFontSelect = $id("assameseFontSelect");
  const saveAssameseFontBtn = $id("saveAssameseFontBtn");

  if (assameseFontSelect) {
    assameseFontSelect.addEventListener("change", updateAssameseFontPreview);
  }

  if (saveAssameseFontBtn) {
    saveAssameseFontBtn.addEventListener("click", saveAssameseFontAdmin);
  }

  const settingsForm = $id("settingsForm");
  if (settingsForm) {
    settingsForm.addEventListener("submit", async function (e) {
      e.preventDefault();
      const input = $id("displayNameInput");
      const errEl = $id("displayNameError");
      const btn = $id("saveNameBtn");
      const value = input.value.trim();
      errEl.hidden = true;
      if (!value || value.length < 2) { errEl.textContent = t("nameTooShort"); errEl.hidden = false; return; }
      if (value.length > 60) { errEl.textContent = t("nameTooLong"); errEl.hidden = false; return; }
      btn.disabled = true;
      try {
        const res = await api.updateMe(value);
        state.admin = res;
        const nameEl = $id("adminDisplayName");
        if (nameEl) nameEl.textContent = res.displayName;
        toast(t("nameUpdated"), "success");
      } catch (err) {
        if (err.status === 401) return showLogin();
        errEl.textContent = err.message || "Error"; errEl.hidden = false;
      } finally { btn.disabled = false; }
    });
  }

  const newTestBtn = $id("newTestBtn");
  if (newTestBtn) {
    newTestBtn.addEventListener("click", function () {
      state.editing = {
        id: null,
        status: "draft",
        title: "",
        titleAs: "",
        minutes: 10,
        exam: "",
        examAs: "",
        subjectId: "",
        subjectAs: "",
        hideResult: false,
        questions: [blankQuestion()]
      };
      renderEditor();
      showScreen("editor");
    });
  }

  const editorBackBtn = $id("editorBackBtn");
  if (editorBackBtn) {
    editorBackBtn.addEventListener("click", function () {
      state.editing = null;
      showScreen("dashboard");
      loadTests();
    });
  }

  async function openEditor(id) {
    try {
      const res = await api.getOwn(id);
      if (!res || !res.test) throw new Error("Test not found");
      state.editing = {
        id: res.test.id,
        status: res.test.status,
        title: res.test.title,
        titleAs: typeof res.test.titleAs === "string" ? res.test.titleAs : "",
        minutes: res.test.minutes,
        exam: typeof res.test.exam === "string" ? res.test.exam : "",
        examAs: typeof res.test.examAs === "string" ? res.test.examAs : "",
        subjectId: typeof res.test.subjectId === "string" ? res.test.subjectId : "",
        subjectAs: typeof res.test.subjectAs === "string" ? res.test.subjectAs : "",
        hideResult: res.test.hideResult === true,
        questions: (res.test.questions || []).map(function (q) {
        const out = { q: q.q, options: q.options.slice(), answer: q.answer, hint: "", direction: "" };
        if (typeof q.hint === "string" && q.hint.trim()) out.hint = q.hint;
        if (typeof q.direction === "string" && q.direction.trim()) out.direction = q.direction;
                  if (typeof q.qAs === "string" && q.qAs.trim()) out.qAs = q.qAs;
        if (Array.isArray(q.optionsAs) && q.optionsAs.length === 4) out.optionsAs = q.optionsAs.slice();
        if (typeof q.hintAs === "string" && q.hintAs.trim()) out.hintAs = q.hintAs;
        if (typeof q.directionAs === "string" && q.directionAs.trim()) out.directionAs = q.directionAs;
        if (typeof q.explanation === "string" && q.explanation.trim()) out.explanation = q.explanation;
        if (typeof q.explanationAs === "string" && q.explanationAs.trim()) out.explanationAs = q.explanationAs;
        if (q.type === "math" || q.type === "reasoning") out.type = q.type;
        if (typeof q.latex === "string" && q.latex.length) out.latex = q.latex;
        if (typeof q.imageBase64 === "string" && q.imageBase64.indexOf("data:image/") === 0) {
          out.imageBase64 = q.imageBase64;
        }
        return out;
      })
      };
      renderEditor();
      showScreen("editor");
    } catch (err) {
      if (err.status === 401) return showLogin();
      toast(err.message || "Error", "error");
    }
  }
  function blankQuestion() {
    return { q: "", options: ["", "", "", ""], answer: 0, hint: "", direction: "", qAs: "", optionsAs: ["", "", "", ""], hintAs: "", directionAs: "" };
  }

  function renderEditor() {
    if (!state.editing) return;
    const isPublished = state.editing.status === "published";
    $id("editorHeading").textContent = state.editing.id ? (isPublished ? "Edit test" : "Edit draft") : "New test";
    $id("editorTitle").value = state.editing.title || "";
    $id("editorMinutes").value = state.editing.minutes || 10;

    // Populate exam/subject dropdowns from homeContent (async)
    populateExamSelect(state.editing.exam || "").then(function () {
      return populateSubjectSelect(state.editing.subjectId || "", state.editing.exam || "");
    }).then(function () {
      // Auto-fill Assamese name if it was empty and exam has displayNameAs
      if (!state.editing.examAs || !String(state.editing.examAs).trim()) {
        autoFillExamAs(false);
      }
    });

    const titleAsEl = $id("editorTitleAs");
    if (titleAsEl) titleAsEl.value = state.editing.titleAs || "";
    const examAsEl = $id("editorExamAs");
    if (examAsEl) examAsEl.value = state.editing.examAs || "";
    const subjectAsEl = $id("editorSubjectAs");
    if (subjectAsEl) subjectAsEl.value = state.editing.subjectAs || "";
    const hideResultEl = $id("editorHideResult");
    if (hideResultEl) hideResultEl.checked = state.editing.hideResult === true;
    $id("editorError").hidden = true;
    const saveDraftBtn = $id("saveDraftBtn");
    const publishBtn = $id("publishBtn");
    if (saveDraftBtn) { saveDraftBtn.removeAttribute("data-i18n"); saveDraftBtn.textContent = isPublished ? "Save changes" : t("saveDraft"); }
    if (publishBtn) { publishBtn.removeAttribute("data-i18n"); publishBtn.textContent = isPublished ? t("unpublish") : t("publishNow"); publishBtn.className = isPublished ? "btn btn-sm" : "btn btn-primary btn-sm"; }
    renderQuestionsList();
  }

  function renderQuestionsList() {
    const container = $id("questionsContainer");
    if (!container || !state.editing) return;
    container.innerHTML = "";

    state.editing.questions.forEach(function (question, qi) {
      const block = document.createElement("div");
      block.className = "editor-question";

      const head = document.createElement("div");
      head.className = "editor-question-head";

      const numWrap = document.createElement("div");
      numWrap.className = "editor-question-num-wrap";
      const num = document.createElement("span");
      num.className = "editor-question-number";
      num.textContent = String(qi + 1);
      const label = document.createElement("span");
      label.className = "editor-question-label";
      label.textContent = "Question " + (qi + 1);
      numWrap.appendChild(num);
      numWrap.appendChild(label);

      const removeBtn = document.createElement("button");
      removeBtn.type = "button";
      removeBtn.className = "editor-remove-btn";
      removeBtn.textContent = "Remove";
      removeBtn.addEventListener("click", function () {
        if (state.editing.questions.length <= 1) {
          toast(t("atLeastOneQuestion"), "error"); return;
        }
        state.editing.questions.splice(qi, 1);
        renderQuestionsList();
      });

      head.appendChild(numWrap);
      head.appendChild(removeBtn);
      block.appendChild(head);

      // Direction (EN)
      const dirField = document.createElement("div");
      dirField.className = "form-field";
      const dirLabel = document.createElement("label");
      dirLabel.className = "form-label";
      dirLabel.textContent = "Direction (optional — shown above the question)";
      const dirInput = document.createElement("textarea");
      dirInput.className = "form-textarea";
      dirInput.rows = 2;
      dirInput.maxLength = 500;
      dirInput.placeholder = "e.g. Select the one-word substitute for the given expression.";
      dirInput.value = question.direction || "";
      dirInput.addEventListener("input", function () { question.direction = dirInput.value; });
      dirField.appendChild(dirLabel);
      dirField.appendChild(dirInput);
      block.appendChild(dirField);

      // Direction (AS)
      const dirAsField = document.createElement("div");
      dirAsField.className = "form-field";
      dirAsField.style.marginTop = "10px";
      const dirAsLabel = document.createElement("label");
      dirAsLabel.className = "form-label";
      dirAsLabel.textContent = "Direction (অসমীয়া — optional)";
      const dirAsInput = document.createElement("textarea");
      dirAsInput.className = "form-textarea";
      dirAsInput.rows = 2;
      dirAsInput.maxLength = 500;
      dirAsInput.value = question.directionAs || "";
      dirAsInput.addEventListener("input", function () { question.directionAs = dirAsInput.value; });
      dirAsField.appendChild(dirAsLabel);
      dirAsField.appendChild(dirAsInput);
      block.appendChild(dirAsField);

      // Question (EN)
      const qField = document.createElement("div");
      qField.className = "form-field";
      const qLabel = document.createElement("label");
      qLabel.className = "form-label";
      qLabel.textContent = "Question";
      const qInput = document.createElement("textarea");
      qInput.className = "form-textarea";
      qInput.rows = 2;
      qInput.value = question.q;
      qInput.placeholder = "Type the question";
      qInput.addEventListener("input", function () { question.q = qInput.value; });
      qField.appendChild(qLabel);
      qField.appendChild(qInput);
      block.appendChild(qField);

      // Question (AS)
      const qAsField = document.createElement("div");
      qAsField.className = "form-field";
      qAsField.style.marginTop = "10px";
      const qAsLabel = document.createElement("label");
      qAsLabel.className = "form-label";
      qAsLabel.textContent = "Question (অসমীয়া — optional)";
      const qAsInput = document.createElement("textarea");
      qAsInput.className = "form-textarea";
      qAsInput.rows = 2;
      qAsInput.value = question.qAs || "";
      qAsInput.placeholder = "অসমীয়াত প্ৰশ্ন লিখক (ঐচ্ছিক)";
      qAsInput.addEventListener("input", function () { question.qAs = qAsInput.value; });
      qAsField.appendChild(qAsLabel);
      qAsField.appendChild(qAsInput);
      block.appendChild(qAsField);

      // Options (EN)
      const optLabel = document.createElement("div");
      optLabel.className = "form-label";
      optLabel.style.marginTop = "14px";
      optLabel.textContent = "Options — click the circle to mark the correct answer";
      block.appendChild(optLabel);

      const optWrap = document.createElement("div");
      optWrap.className = "editor-options";
      question.options.forEach(function (_, oi) {
        const row = document.createElement("div");
        row.className = "editor-option" + (question.answer === oi ? " is-answer" : "");

        const radio = document.createElement("input");
        radio.type = "radio";
        radio.name = "answer-q" + qi;
        radio.checked = question.answer === oi;
        radio.className = "editor-option-radio";
        radio.setAttribute("aria-label", "Mark option " + "ABCD".charAt(oi) + " as correct");
        radio.addEventListener("change", function () {
          question.answer = oi;
          block.querySelectorAll(".editor-option").forEach(function (r, idx) {
            r.classList.toggle("is-answer", idx === oi);
          });
        });

        const key = document.createElement("span");
        key.className = "editor-option-key";
        key.textContent = "ABCD".charAt(oi);

        const input = document.createElement("input");
        input.type = "text";
        input.className = "editor-option-input";
        input.placeholder = "Option " + "ABCD".charAt(oi);
        input.value = question.options[oi];
        input.addEventListener("input", function () { question.options[oi] = input.value; });

        row.appendChild(radio);
        row.appendChild(key);
        row.appendChild(input);
        optWrap.appendChild(row);
      });
      block.appendChild(optWrap);

      // Options (AS)
      const optAsLabel = document.createElement("div");
      optAsLabel.className = "form-label";
      optAsLabel.style.marginTop = "14px";
      optAsLabel.textContent = "Options — অসমীয়া (optional)";
      block.appendChild(optAsLabel);

      const optAsWrap = document.createElement("div");
      optAsWrap.className = "editor-options";
      if (!Array.isArray(question.optionsAs)) question.optionsAs = ["", "", "", ""];
      while (question.optionsAs.length < 4) question.optionsAs.push("");
      question.options.forEach(function (_, oi) {
        const row = document.createElement("div");
        row.className = "editor-option";
        const key = document.createElement("span");
        key.className = "editor-option-key";
        key.textContent = "ABCD".charAt(oi);
        const input = document.createElement("input");
        input.type = "text";
        input.className = "editor-option-input";
        input.placeholder = "অসমীয়া বিকল্প " + "ABCD".charAt(oi);
        input.value = question.optionsAs[oi] || "";
        input.addEventListener("input", function () { question.optionsAs[oi] = input.value; });
        row.appendChild(key);
        row.appendChild(input);
        optAsWrap.appendChild(row);
      });
      block.appendChild(optAsWrap);

      // Hint (EN)
      const hintField = document.createElement("div");
      hintField.className = "form-field";
      hintField.style.marginTop = "14px";
      const hintLabel = document.createElement("label");
      hintLabel.className = "form-label";
      hintLabel.textContent = "Hint (optional — English)";
      const hintInput = document.createElement("textarea");
      hintInput.className = "form-textarea";
      hintInput.rows = 2;
      hintInput.maxLength = 500;
      hintInput.placeholder = "One-line conceptual hint. Do not reveal the answer.";
      hintInput.value = question.hint || "";
      hintInput.addEventListener("input", function () { question.hint = hintInput.value; });
      hintField.appendChild(hintLabel);
      hintField.appendChild(hintInput);
      block.appendChild(hintField);

      // Hint (AS)
      const hintAsField = document.createElement("div");
      hintAsField.className = "form-field";
      hintAsField.style.marginTop = "10px";
      const hintAsLabel = document.createElement("label");
      hintAsLabel.className = "form-label";
      hintAsLabel.textContent = "Hint (অসমীয়া — optional)";
      const hintAsInput = document.createElement("textarea");
      hintAsInput.className = "form-textarea";
      hintAsInput.rows = 2;
      hintAsInput.maxLength = 500;
      hintAsInput.value = question.hintAs || "";
      hintAsInput.addEventListener("input", function () { question.hintAs = hintAsInput.value; });
      hintAsField.appendChild(hintAsLabel);
      hintAsField.appendChild(hintAsInput);
      block.appendChild(hintAsField);
            // Explanation (EN)
      const explanationField = document.createElement("div");
      explanationField.className = "form-field";
      explanationField.style.marginTop = "14px";

      const explanationLabel = document.createElement("label");
      explanationLabel.className = "form-label";
      explanationLabel.textContent = "Explanation (English — optional)";

      const explanationInput = document.createElement("textarea");
      explanationInput.className = "form-textarea";
      explanationInput.rows = 3;
      explanationInput.maxLength = 3000;
      explanationInput.value = question.explanation || "";
      explanationInput.placeholder = "Enter the answer explanation";
      explanationInput.addEventListener("input", function () {
        question.explanation = explanationInput.value;
      });

      explanationField.appendChild(explanationLabel);
      explanationField.appendChild(explanationInput);
      block.appendChild(explanationField);

      // Explanation (AS)
      const explanationAsField = document.createElement("div");
      explanationAsField.className = "form-field";
      explanationAsField.style.marginTop = "10px";

      const explanationAsLabel = document.createElement("label");
      explanationAsLabel.className = "form-label";
      explanationAsLabel.textContent = "Explanation (অসমীয়া — optional)";

      const explanationAsInput = document.createElement("textarea");
      explanationAsInput.className = "form-textarea";
      explanationAsInput.rows = 3;
      explanationAsInput.maxLength = 3000;
      explanationAsInput.value = question.explanationAs || "";
      explanationAsInput.placeholder = "অসমীয়াত উত্তৰৰ ব্যাখ্যা লিখক";
      explanationAsInput.addEventListener("input", function () {
        question.explanationAs = explanationAsInput.value;
      });

      explanationAsField.appendChild(explanationAsLabel);
      explanationAsField.appendChild(explanationAsInput);
      block.appendChild(explanationAsField);

      container.appendChild(block);
    });
  }

  const addQuestionBtn = $id("addQuestionBtn");
  if (addQuestionBtn) {
    addQuestionBtn.addEventListener("click", function () {
      if (!state.editing) return;
      state.editing.questions.push(blankQuestion());
      renderQuestionsList();
      const container = $id("questionsContainer");
      if (container && container.lastElementChild) {
        container.lastElementChild.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  }

    function collectEditor() {
    const title = $id("editorTitle").value.trim();
    const minutes = Number($id("editorMinutes").value);
    const examEl = $id("editorExam");
    const exam = examEl ? examEl.value.trim() : "";
          const titleAsEl = $id("editorTitleAs");
    const titleAs = titleAsEl ? titleAsEl.value.trim() : "";
    const examAsEl = $id("editorExamAs");
    const examAs = examAsEl ? examAsEl.value.trim() : "";
    const subjectIdEl = $id("editorSubjectId");
    const subjectId = subjectIdEl ? subjectIdEl.value.trim() : "";
    const subjectAsEl = $id("editorSubjectAs");
    const subjectAs = subjectAsEl ? subjectAsEl.value.trim() : "";
    const hideResultEl = $id("editorHideResult");
    const hideResult = !!(hideResultEl && hideResultEl.checked);
    if (!title) return { error: "Test title is required" };
    if (!Number.isInteger(minutes) || minutes < 1 || minutes > 180) return { error: "Duration must be between 1 and 180 minutes" };
    if (!exam) return { error: "Please select an exam" };
    if (!subjectId) return { error: "Please select a subject" };
    if (exam.length > 30) return { error: "Exam name is " + exam.length + " chars — max 30. Rename it in Home → Exams." };

    const questions = [];
    for (let i = 0; i < state.editing.questions.length; i++) {
      const raw = state.editing.questions[i];
      const cleaned = { q: raw.q.trim(), options: raw.options.map(function (o) { return o.trim(); }), answer: raw.answer };
      if (!cleaned.q) return { error: "Question " + (i + 1) + ": text is required" };
      if (cleaned.options.some(function (o) { return !o; })) return { error: "Question " + (i + 1) + ": all 4 options are required" };
      if (typeof cleaned.answer !== "number" || cleaned.answer < 0 || cleaned.answer > 3) return { error: "Question " + (i + 1) + ": select the correct answer" };
      if (raw.type === "math" || raw.type === "reasoning") cleaned.type = raw.type;
      if (typeof raw.latex === "string" && raw.latex.length) cleaned.latex = raw.latex;
      if (typeof raw.imageBase64 === "string" && raw.imageBase64.indexOf("data:image/") === 0) {
        cleaned.imageBase64 = raw.imageBase64;
      }
      if (typeof raw.hint === "string" && raw.hint.trim()) {
        if (raw.hint.trim().length > 500) return { error: "Question " + (i + 1) + ": hint too long (max 500 chars)" };
        cleaned.hint = raw.hint.trim();
      }
      if (typeof raw.direction === "string" && raw.direction.trim()) {
        if (raw.direction.trim().length > 500) return { error: "Question " + (i + 1) + ": direction too long (max 500 chars)" };
        cleaned.direction = raw.direction.trim();
      }
            if (typeof raw.qAs === "string" && raw.qAs.trim()) {
        if (raw.qAs.length > 2000) return { error: "Question " + (i + 1) + ": Assamese text too long" };
        cleaned.qAs = raw.qAs.trim();
      }
      if (Array.isArray(raw.optionsAs) && raw.optionsAs.length === 4) {
        const cleanedAs = raw.optionsAs.map(function (o) { return String(o || "").trim().slice(0, 500); });
        if (cleanedAs.some(function (o) { return o.length > 0; })) cleaned.optionsAs = cleanedAs;
      }
      if (typeof raw.hintAs === "string" && raw.hintAs.trim()) {
        if (raw.hintAs.trim().length > 500) return { error: "Question " + (i + 1) + ": Assamese hint too long" };
        cleaned.hintAs = raw.hintAs.trim();
      }
      if (typeof raw.directionAs === "string" && raw.directionAs.trim()) {
        if (raw.directionAs.trim().length > 500) return { error: "Question " + (i + 1) + ": Assamese direction too long" };
        cleaned.directionAs = raw.directionAs.trim();
      }
      if (typeof raw.explanation === "string" && raw.explanation.trim()) {
        cleaned.explanation = raw.explanation.trim().slice(0, 3000);
      }
      if (typeof raw.explanationAs === "string" && raw.explanationAs.trim()) {
        cleaned.explanationAs = raw.explanationAs.trim().slice(0, 3000);
      }
      questions.push(cleaned);
    }
    if (questions.length === 0) return { error: "Add at least one question" };
    return { payload: { title: title, titleAs: titleAs, minutes: minutes, exam: exam, examAs: examAs, subjectId: subjectId, subjectAs: subjectAs, hideResult: hideResult, questions: questions } };
  }

  async function saveEditor(action) {
    const errEl = $id("editorError");
    errEl.hidden = true;
    const collected = collectEditor();
    if (collected.error) { errEl.textContent = collected.error; errEl.hidden = false; errEl.scrollIntoView({ behavior: "smooth", block: "center" }); return; }

    const payload = collected.payload;
    const saveDraftBtn = $id("saveDraftBtn");
    const publishBtn = $id("publishBtn");
    saveDraftBtn.disabled = true; publishBtn.disabled = true;

    try {
      if (state.editing.id) await api.updateTest(state.editing.id, payload);
      else { const created = await api.createTest(payload); state.editing.id = created.test.id; }

      if (action === "publish") {
        await new Promise(function (r) { setTimeout(r, 250); });
        await api.publish(state.editing.id);
        toast(t("testPublished"), "success");
      } else if (action === "unpublish") {
        await api.unpublish(state.editing.id);
        toast(t("testUnpublished"));
      } else {
        toast(t("testUpdated"));
      }

      state.editing = null;
      showScreen("dashboard");
      await loadTests();
    } catch (err) {
      if (err.status === 401) return showLogin();
      errEl.textContent = err.message || "Save failed";
      errEl.hidden = false;
      errEl.scrollIntoView({ behavior: "smooth", block: "center" });
    } finally { saveDraftBtn.disabled = false; publishBtn.disabled = false; }
  }

  const saveDraftBtn = $id("saveDraftBtn");
  if (saveDraftBtn) saveDraftBtn.addEventListener("click", function () { saveEditor("save"); });

  const publishBtn = $id("publishBtn");
  if (publishBtn) {
    publishBtn.addEventListener("click", function () {
      const isPublished = state.editing && state.editing.status === "published";
      if (isPublished) {
        openConfirmModal({
          title: "Unpublish test?",
          message: t("confirmUnpublish"),
          confirmLabel: t("unpublish"),
          onConfirm: function () { saveEditor("unpublish"); }
        });
      } else {
        if (!window.confirm(t("confirmPublish"))) return;
        saveEditor("publish");
      }
    });
  }

  const LIVE_POLL_MS = 30000;
  let livePollId = null;
  let liveTickerId = null;
  let liveLastUpdated = 0;
  let liveLastData = null;

  async function fetchLiveSessions() {
    try {
      const res = await request("/admin/sessions/active");
      liveLastData = (res && typeof res === "object") ? res : { total: 0, sessions: [] };
      liveLastUpdated = Date.now();
      renderLivePill(false);
      updateTestCardBadges();
      return true;
    } catch (err) {
      if (err.status === 401) { stopLivePolling(); showLogin(); return false; }
      renderLivePill(true);
      return false;
    }
  }

  function startLivePolling() {
    if (livePollId) return;
    if (!state.admin) return;
    fetchLiveSessions();
    livePollId = setInterval(function () {
      if (document.hidden) return;
      if (screens.editor && !screens.editor.hidden) return;
      if (screens.submissions && !screens.submissions.hidden) return;
      if (screens.analysis && !screens.analysis.hidden) return;
      fetchLiveSessions();
    }, LIVE_POLL_MS);
    if (!liveTickerId) {
      liveTickerId = setInterval(function () {
        if (!liveLastUpdated) return;
        const pill = $id("livePill");
        if (!pill) return;
        const el = pill.querySelector(".live-updated");
        if (!el) return;
        const secs = Math.max(0, Math.round((Date.now() - liveLastUpdated) / 1000));
        el.textContent = "Updated " + secs + "s ago";
      }, 1000);
    }
  }

  function stopLivePolling() {
    if (livePollId) { clearInterval(livePollId); livePollId = null; }
    if (liveTickerId) { clearInterval(liveTickerId); liveTickerId = null; }
  }

  function renderLivePill(failed) {
    const pill = $id("livePill");
    if (!pill) return;
    const dot = pill.querySelector(".live-dot");
    const countEl = pill.querySelector(".live-count");
    const updatedEl = pill.querySelector(".live-updated");

    if (failed) {
      pill.classList.add("is-failed");
      if (dot) dot.classList.add("is-idle");
      if (countEl) countEl.textContent = "Live count unavailable";
      if (updatedEl) updatedEl.textContent = "";
      return;
    }

    pill.classList.remove("is-failed");
    const total = liveLastData ? (Number(liveLastData.total) || 0) : 0;
    if (dot) dot.classList.toggle("is-idle", total === 0);
    if (countEl) countEl.textContent = total === 1 ? "1 live now" : total + " live now";
    if (updatedEl && liveLastUpdated) {
      const secs = Math.max(0, Math.round((Date.now() - liveLastUpdated) / 1000));
      updatedEl.textContent = "Updated " + secs + "s ago";
    }
  }

  function updateTestCardBadges() {
    if (!liveLastData || !Array.isArray(liveLastData.sessions)) return;
    const map = {};
    liveLastData.sessions.forEach(function (s) {
      if (s && s.testId) map[s.testId] = Number(s.activeCount) || 0;
    });

    const list = $id("testsList");
    if (!list) return;

    list.querySelectorAll(".admin-test-card").forEach(function (card) {
      const testId = card.getAttribute("data-test-id");
      if (!testId) return;
      const count = map[testId] || 0;

      let badge = card.querySelector(".live-badge");
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "live-badge";
        badge.innerHTML = '<span class="live-dot"></span><span class="live-badge-text"></span>';
        const info = card.querySelector(".admin-test-info");
        if (info) info.appendChild(badge);
      }
      const dot = badge.querySelector(".live-dot");
      const text = badge.querySelector(".live-badge-text");
      if (dot) dot.classList.toggle("is-idle", count === 0);
      if (text) text.textContent = count + " live";
    });
  }

  const liveRefreshBtn = $id("liveRefreshBtn");
  if (liveRefreshBtn) {
    liveRefreshBtn.addEventListener("click", function () {
      liveRefreshBtn.disabled = true;
      fetchLiveSessions().finally(function () { liveRefreshBtn.disabled = false; });
    });
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && state.admin && screens.dashboard && !screens.dashboard.hidden) {
      fetchLiveSessions();
    }
  });

  let currentSubmissionsTestId = null;
  const SUBMISSIONS_PAGE_SIZE = 10;
  let submittedAllRows = [];
  let submittedPage = 1;
  let pendingAllRows = [];
  let pendingPage = 1;

  function setSubmissionsTab(tab) {
    const tabSubmitted = $id("tabSubmitted");
    const tabPending = $id("tabPending");
    const panelSubmitted = $id("panelSubmitted");
    const panelPending = $id("panelPending");
    if (tabSubmitted) { const a = tab === "submitted"; tabSubmitted.classList.toggle("is-active", a); tabSubmitted.setAttribute("aria-selected", String(a)); }
    if (tabPending) { const a = tab === "pending"; tabPending.classList.toggle("is-active", a); tabPending.setAttribute("aria-selected", String(a)); }
    if (panelSubmitted) panelSubmitted.hidden = tab !== "submitted";
    if (panelPending) panelPending.hidden = tab !== "pending";
  }

  async function openSubmissions(id) {
    currentSubmissionsTestId = id;
    const heading = $id("submissionsHeading");
    const test = state.tests.find(function (x) { return x.id === id; });
    if (heading) heading.textContent = test ? ("Submissions — " + test.title) : "Submissions";
    showScreen("submissions");
    setSubmissionsTab("submitted");
    await Promise.all([loadSubmitted(), loadPending()]);
  }

  async function loadSubmitted() {
    const loading = $id("submittedLoading");
    const empty = $id("submittedEmpty");
    const wrap = $id("submittedTableWrap");
    const body = $id("submittedTableBody");
    const pagination = $id("submittedPagination");
    if (!body) return;
    showOverlay(loading);
    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = true;
    if (pagination) pagination.hidden = true;
    body.innerHTML = "";
    submittedAllRows = [];
    submittedPage = 1;

    try {
      const res = await request("/admin/tests/" + encodeURIComponent(currentSubmissionsTestId) + "/submissions");
      const list = (res && Array.isArray(res.submissions)) ? res.submissions : [];
      hideOverlay(loading);
      submittedAllRows = list;
      if (list.length === 0) { if (empty) empty.hidden = false; return; }
      renderSubmittedPage();
    } catch (err) {
      hideOverlay(loading);
      if (err.status === 401) return showLogin();
      if (empty) { empty.hidden = false; empty.textContent = err.message || "Failed to load"; }
    }
  }

  function renderSubmittedPage() {
    const wrap = $id("submittedTableWrap");
    const body = $id("submittedTableBody");
    const pagination = $id("submittedPagination");
    if (!body) return;

    const totalPages = Math.max(1, Math.ceil(submittedAllRows.length / SUBMISSIONS_PAGE_SIZE));
    if (submittedPage > totalPages) submittedPage = totalPages;
    if (submittedPage < 1) submittedPage = 1;

    const start = (submittedPage - 1) * SUBMISSIONS_PAGE_SIZE;
    const pageRows = submittedAllRows.slice(start, start + SUBMISSIONS_PAGE_SIZE);

    body.innerHTML = "";
    pageRows.forEach(function (sub) { body.appendChild(renderSubmissionRow(sub)); });
    if (wrap) wrap.hidden = false;

    if (pagination) {
      if (totalPages <= 1) {
        pagination.hidden = true;
      } else {
        pagination.hidden = false;
        const info = $id("submittedPageInfo");
        if (info) info.textContent = t("pageOf", { a: submittedPage, b: totalPages });
        const prev = $id("submittedPrev");
        const next = $id("submittedNext");
        if (prev) prev.disabled = submittedPage <= 1;
        if (next) next.disabled = submittedPage >= totalPages;
      }
    }
  }

  function renderSubmissionRow(sub) {
    const tr = document.createElement("tr");
    const total = Number(sub.total) || 0;
    const correct = Number(sub.correct) || 0;
    const unattempted = Number(sub.unattempted) || 0;
    const attempted = total - unattempted;
    const scoreCell =
      '<div class="sub-score-cell">' +
        '<span class="sub-score-main">' + correct + ' / ' + total + '</span>' +
        '<span class="sub-score-sub">' + attempted + ' / ' + total + ' att.</span>' +
      '</div>';
    tr.innerHTML =
      '<td>' + esc(sub.userName || "—") + '</td>' +
      '<td>' + scoreCell + '</td>' +
      '<td>' + (Number(sub.percent) || 0) + '%</td>' +
      '<td>' + esc(formatDuration(sub.timeTaken)) + '</td>' +
      '<td>' + esc(formatDate(sub.submittedAt)) + '</td>';
    return tr;
  }

  async function loadPending() {
    const loading = $id("pendingLoading");
    const empty = $id("pendingEmpty");
    const wrap = $id("pendingTableWrap");
    const body = $id("pendingTableBody");
    const pagination = $id("pendingPagination");
    if (!body) return;
    showOverlay(loading);
    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = true;
    if (pagination) pagination.hidden = true;
    body.innerHTML = "";
    pendingAllRows = [];
    pendingPage = 1;

    try {
      const res = await request("/admin/tests/" + encodeURIComponent(currentSubmissionsTestId) + "/pending");
      const list = (res && Array.isArray(res.pending)) ? res.pending : [];
      hideOverlay(loading);
      pendingAllRows = list;
      if (list.length === 0) { if (empty) empty.hidden = false; return; }
      renderPendingPage();
    } catch (err) {
      hideOverlay(loading);
      if (err.status === 401) return showLogin();
      if (empty) { empty.hidden = false; empty.textContent = err.message || "Failed to load"; }
    }
  }

  function renderPendingPage() {
    const wrap = $id("pendingTableWrap");
    const body = $id("pendingTableBody");
    const pagination = $id("pendingPagination");
    if (!body) return;

    const totalPages = Math.max(1, Math.ceil(pendingAllRows.length / SUBMISSIONS_PAGE_SIZE));
    if (pendingPage > totalPages) pendingPage = totalPages;
    if (pendingPage < 1) pendingPage = 1;

    const start = (pendingPage - 1) * SUBMISSIONS_PAGE_SIZE;
    const pageRows = pendingAllRows.slice(start, start + SUBMISSIONS_PAGE_SIZE);

    body.innerHTML = "";
    pageRows.forEach(function (p) { body.appendChild(renderPendingRow(p)); });
    if (wrap) wrap.hidden = false;

    if (pagination) {
      if (totalPages <= 1) {
        pagination.hidden = true;
      } else {
        pagination.hidden = false;
        const info = $id("pendingPageInfo");
        if (info) info.textContent = t("pageOf", { a: pendingPage, b: totalPages });
        const prev = $id("pendingPrev");
        const next = $id("pendingNext");
        if (prev) prev.disabled = pendingPage <= 1;
        if (next) next.disabled = pendingPage >= totalPages;
      }
    }
  }

  function renderPendingRow(p) {
    const tr = document.createElement("tr");
    const isLive = p.status === "live";
    const statusHtml = '<span class="sub-status-badge ' + (isLive ? "live" : "left") + '">' +
      (isLive ? "In test" : "Left") + '</span>';
    tr.innerHTML =
      '<td>' + esc(p.userName || "—") + '</td>' +
      '<td>' + statusHtml + '</td>' +
      '<td>' + esc(formatDate(p.startedAt)) + '</td>' +
      '<td>' + esc(formatDuration(p.elapsedSeconds)) + '</td>';
    return tr;
  }

  const submissionsBackBtn = $id("submissionsBackBtn");
  if (submissionsBackBtn) {
    submissionsBackBtn.addEventListener("click", function () {
      currentSubmissionsTestId = null;
      showScreen("dashboard");
      loadTests();
    });
  }

  const tabSubmittedEl = $id("tabSubmitted");
  const tabPendingEl = $id("tabPending");
  if (tabSubmittedEl) tabSubmittedEl.addEventListener("click", function () { setSubmissionsTab("submitted"); });
  if (tabPendingEl) tabPendingEl.addEventListener("click", function () { setSubmissionsTab("pending"); });

  const submittedPrev = $id("submittedPrev");
  if (submittedPrev) {
    submittedPrev.addEventListener("click", function () {
      if (submittedPage > 1) { submittedPage--; renderSubmittedPage(); }
    });
  }
  const submittedNext = $id("submittedNext");
  if (submittedNext) {
    submittedNext.addEventListener("click", function () {
      const totalPages = Math.max(1, Math.ceil(submittedAllRows.length / SUBMISSIONS_PAGE_SIZE));
      if (submittedPage < totalPages) { submittedPage++; renderSubmittedPage(); }
    });
  }

  const pendingPrev = $id("pendingPrev");
  if (pendingPrev) {
    pendingPrev.addEventListener("click", function () {
      if (pendingPage > 1) { pendingPage--; renderPendingPage(); }
    });
  }
  const pendingNext = $id("pendingNext");
  if (pendingNext) {
    pendingNext.addEventListener("click", function () {
      const totalPages = Math.max(1, Math.ceil(pendingAllRows.length / SUBMISSIONS_PAGE_SIZE));
      if (pendingPage < totalPages) { pendingPage++; renderPendingPage(); }
    });
  }

  const ANALYSIS_PAGE_SIZE = 10;
  let analysisTestId = null;
  let analysisData = null;
  let analysisQuestionsPage = 1;

  function formatClock(sec) {
    sec = Math.max(0, Math.round(Number(sec) || 0));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, "0") + ":" + String(s).padStart(2, "0");
  }

  function difficultyLabel(d) {
    if (d === "easy") return "Easy";
    if (d === "medium") return "Medium";
    return "Hard";
  }

  async function openAnalysis(id) {
    analysisTestId = id;
    analysisData = null;
    analysisQuestionsPage = 1;
    const heading = $id("analysisHeading");
    const test = state.tests.find(function (x) { return x.id === id; });
    if (heading) heading.textContent = test ? ("Analysis — " + test.title) : "Analysis";
    showScreen("analysis");
    showOverlay($id("analysisLoading"));
    try {
      const res = await request("/admin/tests/" + encodeURIComponent(id) + "/analysis");
      analysisData = res || null;
      renderAnalysis();
    } catch (err) {
      if (err.status === 401) return showLogin();
      toast(err.message || "Failed to load analysis", "error");
    } finally {
      hideOverlay($id("analysisLoading"));
    }
  }

  function renderAnalysis() {
    if (!analysisData) return;
    renderAnalysisOverview();
    renderAnalysisBuckets();
    renderAnalysisTopPerformers();
    renderAnalysisToughest();
    renderAnalysisQuestions();
  }

  function renderAnalysisOverview() {
    const d = analysisData;
    const s1 = $id("anStatSubs"); if (s1) s1.textContent = String(d.totalSubmissions || 0);
    const s2 = $id("anStatAvg"); if (s2) s2.textContent = (d.avgPercent || 0) + "%";
    const s3 = $id("anStatPass"); if (s3) s3.textContent = (d.passRate || 0) + "%";
    const s4 = $id("anStatTime"); if (s4) s4.textContent = formatClock(d.avgTime || 0);
  }

  function renderAnalysisBuckets() {
    const wrap = $id("analysisBuckets");
    if (!wrap) return;
    wrap.innerHTML = "";
    const labels = ["0–20%", "21–40%", "41–60%", "61–80%", "81–100%"];
    const buckets = Array.isArray(analysisData.scoreBuckets) ? analysisData.scoreBuckets : [0,0,0,0,0];
    const maxCount = Math.max.apply(null, buckets.concat([1]));

    buckets.forEach(function (count, i) {
      const row = document.createElement("div");
      row.className = "analysis-bucket";
      row.innerHTML =
        '<span class="analysis-bucket-label">' + labels[i] + '</span>' +
        '<div class="analysis-bucket-bar"><span style="width:' + Math.round((count / maxCount) * 100) + '%"></span></div>' +
        '<span class="analysis-bucket-count">' + count + ' student' + (count === 1 ? "" : "s") + '</span>';
      wrap.appendChild(row);
    });
  }

  function renderAnalysisTopPerformers() {
    const wrap = $id("analysisTopPerformers");
    if (!wrap) return;
    wrap.innerHTML = "";
    const list = Array.isArray(analysisData.topPerformers) ? analysisData.topPerformers : [];
    if (list.length === 0) { wrap.innerHTML = '<div class="empty-state">No submissions yet.</div>'; return; }

    list.forEach(function (p, i) {
      const row = document.createElement("div");
      row.className = "analysis-performer";
      row.innerHTML =
        '<span class="analysis-performer-rank">#' + (i + 1) + '</span>' +
        '<span class="analysis-performer-name">' + esc(p.name) + '</span>' +
        '<span class="analysis-performer-score">' + p.percent + '%</span>' +
        '<span class="analysis-performer-time">' + esc(formatClock(p.time)) + '</span>';
      wrap.appendChild(row);
    });
  }

  function renderAnalysisToughest() {
    const wrap = $id("analysisToughest");
    if (!wrap) return;
    wrap.innerHTML = "";
    const list = Array.isArray(analysisData.toughest) ? analysisData.toughest : [];
    if (list.length === 0) { wrap.innerHTML = '<div class="empty-state">No data yet.</div>'; return; }

    list.forEach(function (tv, i) {
      const row = document.createElement("div");
      row.className = "analysis-tough";
      row.innerHTML =
        '<div class="analysis-tough-head">' +
          '<span class="analysis-tough-rank">#' + (i + 1) + ' · Q' + (tv.index + 1) + '</span>' +
          '<span class="analysis-badge ' + tv.difficulty + '">' + difficultyLabel(tv.difficulty) + '</span>' +
          '<span class="analysis-tough-pct">' + tv.wrongPercent + '% wrong</span>' +
        '</div>' +
        '<div class="analysis-tough-q">' + esc(tv.q) + '</div>' +
        '<div class="analysis-tough-bar"><span style="width:' + tv.wrongPercent + '%"></span></div>';
      row.addEventListener("click", function () {
        analysisQuestionsPage = Math.floor(tv.index / ANALYSIS_PAGE_SIZE) + 1;
        renderAnalysisQuestions();
        const target = document.querySelector('[data-an-qindex="' + tv.index + '"]');
        if (target) target.scrollIntoView({ behavior: "smooth", block: "center" });
      });
      wrap.appendChild(row);
    });
  }

  function renderAnalysisQuestions() {
    const wrap = $id("analysisQuestions");
    const pagination = $id("analysisPagination");
    if (!wrap) return;
    wrap.innerHTML = "";
    const all = Array.isArray(analysisData.questions) ? analysisData.questions : [];
    if (all.length === 0) {
      wrap.innerHTML = '<div class="empty-state">No questions.</div>';
      if (pagination) pagination.hidden = true;
      return;
    }

    const totalPages = Math.max(1, Math.ceil(all.length / ANALYSIS_PAGE_SIZE));
    if (analysisQuestionsPage > totalPages) analysisQuestionsPage = totalPages;
    if (analysisQuestionsPage < 1) analysisQuestionsPage = 1;
    const start = (analysisQuestionsPage - 1) * ANALYSIS_PAGE_SIZE;
    const pageItems = all.slice(start, start + ANALYSIS_PAGE_SIZE);

    pageItems.forEach(function (q) { wrap.appendChild(renderAnalysisQuestionCard(q)); });

    if (pagination) {
      if (totalPages <= 1) { pagination.hidden = true; }
      else {
        pagination.hidden = false;
        const info = $id("analysisPageInfo");
        if (info) info.textContent = "Page " + analysisQuestionsPage + " of " + totalPages;
        const prev = $id("analysisPrev");
        const next = $id("analysisNext");
        if (prev) prev.disabled = analysisQuestionsPage <= 1;
        if (next) next.disabled = analysisQuestionsPage >= totalPages;
      }
    }
  }

  function renderAnalysisQuestionCard(q) {
    const card = document.createElement("div");
    card.className = "analysis-q-card";
    card.setAttribute("data-an-qindex", q.index);

    const letters = ["A", "B", "C", "D"];
    const statsLine = q.correctPercent + "% correct · " + q.wrongPercent + "% wrong · " + q.skippedPercent + "% skipped";

    const head = document.createElement("div");
    head.className = "analysis-q-head";
    head.innerHTML =
      '<span class="analysis-q-num">Q' + (q.index + 1) + '</span>' +
      '<span class="analysis-badge ' + q.difficulty + '">' + difficultyLabel(q.difficulty) + '</span>' +
      '<span class="analysis-q-stats">' + statsLine + '</span>';
    card.appendChild(head);

    const qText = document.createElement("div");
    qText.className = "analysis-q-text";
    qText.textContent = q.q;
    card.appendChild(qText);

    const opts = document.createElement("div");
    opts.className = "analysis-options";
    const totalAns = (q.correct + q.wrong + q.skipped) || 1;

    q.options.forEach(function (optText, oi) {
      const count = q.counts[oi] || 0;
      const pct = Math.round((count / totalAns) * 100);
      const row = document.createElement("div");
      row.className = "analysis-option";
      if (oi === q.correctIndex) row.classList.add("is-correct");
      if (oi === q.trapIndex && q.trapIndex !== q.correctIndex) row.classList.add("is-trap");

      let tag = "";
      if (oi === q.correctIndex) tag = '<span class="analysis-opt-tag correct">CORRECT</span>';
      else if (oi === q.trapIndex) tag = '<span class="analysis-opt-tag trap">TRAP</span>';

      row.innerHTML =
        '<span class="analysis-opt-key">' + letters[oi] + '</span>' +
        '<span class="analysis-opt-text">' + esc(optText) + '</span>' +
        tag +
        '<span class="analysis-opt-count">' + count + ' (' + pct + '%)</span>' +
        '<div class="analysis-opt-bar"><span style="width:' + pct + '%"></span></div>';
      opts.appendChild(row);
    });

    if (q.skipped > 0) {
      const skippedRow = document.createElement("div");
      skippedRow.className = "analysis-option is-skipped";
      const pct = Math.round((q.skipped / totalAns) * 100);
      skippedRow.innerHTML =
        '<span class="analysis-opt-key">—</span>' +
        '<span class="analysis-opt-text">Not answered</span>' +
        '<span class="analysis-opt-count">' + q.skipped + ' (' + pct + '%)</span>' +
        '<div class="analysis-opt-bar"><span style="width:' + pct + '%"></span></div>';
      opts.appendChild(skippedRow);
    }

    card.appendChild(opts);

    const actions = document.createElement("div");
    actions.className = "analysis-q-actions";
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm";
    btn.textContent = "Who chose what";
    btn.addEventListener("click", function () { openAnalysisUsers(q.index); });
    actions.appendChild(btn);
    card.appendChild(actions);

    return card;
  }

  const analysisUsersOverlay = $id("analysisUsersOverlay");
  const analysisUsersBody = $id("analysisUsersBody");
  const analysisUsersSearch = $id("analysisUsersSearch");
  const analysisUsersClose = $id("analysisUsersClose");
  const analysisUsersSub = $id("analysisUsersSub");
  let analysisUsersCache = null;

  async function openAnalysisUsers(qIndex) {
    if (!analysisUsersOverlay) return;
    if (analysisUsersSub) analysisUsersSub.textContent = "Loading…";
    if (analysisUsersBody) analysisUsersBody.innerHTML = "";
    if (analysisUsersSearch) analysisUsersSearch.value = "";
    analysisUsersOverlay.classList.add("open");
    analysisUsersOverlay.setAttribute("aria-hidden", "false");
    try {
      const res = await request("/admin/tests/" + encodeURIComponent(analysisTestId) + "/analysis/question/" + qIndex);
      analysisUsersCache = res || null;
      if (analysisUsersSub) analysisUsersSub.textContent = res ? ("Q" + (qIndex + 1) + " — " + res.question) : "";
      renderAnalysisUsers("");
    } catch (err) {
      if (err.status === 401) { closeAnalysisUsers(); return showLogin(); }
      if (analysisUsersSub) analysisUsersSub.textContent = err.message || "Failed to load";
    }
  }

  function closeAnalysisUsers() {
    if (!analysisUsersOverlay) return;
    analysisUsersOverlay.classList.remove("open");
    analysisUsersOverlay.setAttribute("aria-hidden", "true");
    analysisUsersCache = null;
  }

  function renderAnalysisUsers(query) {
    if (!analysisUsersBody || !analysisUsersCache) return;
    const q = (query || "").trim().toLowerCase();
    analysisUsersBody.innerHTML = "";
    const letters = ["A", "B", "C", "D"];
    const correct = analysisUsersCache.correctIndex;

    function renderGroup(label, users, isCorrect) {
      const filtered = q ? users.filter(function (u) { return u.toLowerCase().indexOf(q) !== -1; }) : users;
      if (q && filtered.length === 0) return;
      const group = document.createElement("div");
      group.className = "analysis-users-group";
      if (isCorrect) group.classList.add("is-correct");
      const head = document.createElement("div");
      head.className = "analysis-users-group-head";
      head.innerHTML = '<strong>' + esc(label) + '</strong> · ' + filtered.length + ' user' + (filtered.length === 1 ? "" : "s");
      group.appendChild(head);
      if (filtered.length > 0) {
        const list = document.createElement("div");
        list.className = "analysis-users-list";
        filtered.forEach(function (u) {
          const chip = document.createElement("span");
          chip.className = "analysis-user-chip";
          chip.textContent = u;
          list.appendChild(chip);
        });
        group.appendChild(list);
      }
      analysisUsersBody.appendChild(group);
    }

    analysisUsersCache.grouped.forEach(function (g) {
      renderGroup(letters[g.index] + ". " + analysisUsersCache.options[g.index], g.users, g.index === correct);
    });
    renderGroup("Not answered", analysisUsersCache.notAnswered, false);
  }

  if (analysisUsersSearch) {
    analysisUsersSearch.addEventListener("input", function () {
      renderAnalysisUsers(analysisUsersSearch.value);
    });
  }
  if (analysisUsersClose) analysisUsersClose.addEventListener("click", closeAnalysisUsers);
  if (analysisUsersOverlay) {
    analysisUsersOverlay.addEventListener("click", function (e) {
      if (e.target === analysisUsersOverlay) closeAnalysisUsers();
    });
  }

  const analysisPrev = $id("analysisPrev");
  if (analysisPrev) analysisPrev.addEventListener("click", function () {
    if (analysisQuestionsPage > 1) { analysisQuestionsPage--; renderAnalysisQuestions(); }
  });
  const analysisNext = $id("analysisNext");
  if (analysisNext) analysisNext.addEventListener("click", function () {
    const all = analysisData && Array.isArray(analysisData.questions) ? analysisData.questions : [];
    const totalPages = Math.max(1, Math.ceil(all.length / ANALYSIS_PAGE_SIZE));
    if (analysisQuestionsPage < totalPages) { analysisQuestionsPage++; renderAnalysisQuestions(); }
  });

  const analysisBackBtn = $id("analysisBackBtn");
  if (analysisBackBtn) analysisBackBtn.addEventListener("click", function () {
    analysisTestId = null;
    analysisData = null;
    showScreen("dashboard");
    loadTests();
  });

  const analysisExportBtn = $id("analysisExportBtn");
  if (analysisExportBtn) analysisExportBtn.addEventListener("click", function () {
    if (!analysisData || !Array.isArray(analysisData.questions)) { toast("Nothing to export", "error"); return; }
    const rows = ["Q#,Question,A,B,C,D,Correct,Correct %,Wrong,Skipped,Difficulty"];
    analysisData.questions.forEach(function (q) {
      const o = q.options || ["", "", "", ""];
      const row = [
        "Q" + (q.index + 1),
        csvEsc(q.q),
        csvEsc(o[0]), csvEsc(o[1]), csvEsc(o[2]), csvEsc(o[3]),
        csvEsc(o[q.correctIndex]),
        q.correctPercent + "%",
        q.wrongPercent + "%",
        q.skippedPercent + "%",
        q.difficulty
      ].join(",");
      rows.push(row);
    });
    const blob = new Blob([rows.join("\n")], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "analysis-" + (analysisTestId || "test") + "-" + new Date().toISOString().slice(0, 10) + ".csv";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    toast("CSV downloaded");
  });

  const importOverlay = $id("importOverlay");
  const importInput = $id("importInput");
  const importError = $id("importError");
  const importConfirm = $id("importConfirm");
  const importCancel = $id("importCancel");
  const importJsonBtn = $id("importJsonBtn");

  const BANNED_KEYS = [
    "numericAnswer", "tolerance",
    "explanationLatex", "explanationImageBase64"
  ];

  function setImportError(msg) {
    if (!importError) return;
    if (!msg) { importError.hidden = true; importError.textContent = ""; return; }
    importError.textContent = msg;
    importError.hidden = false;
  }

  function openImportModal() {
    if (!importOverlay) return;
    if (!state.editing) { toast("Open a test first", "error"); return; }
    if (importInput) importInput.value = "";
    setImportError(null);
    importOverlay.classList.add("open");
    importOverlay.setAttribute("aria-hidden", "false");
    setTimeout(function () { if (importInput) importInput.focus(); }, 40);
  }

  function closeImportModal() {
    if (!importOverlay) return;
    importOverlay.classList.remove("open");
    importOverlay.setAttribute("aria-hidden", "true");
  }

  function validateImportQuestion(raw, index) {
    const where = "Question " + (index + 1) + ": ";
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
      return { error: where + "must be an object" };
    }
    BANNED_KEYS.forEach(function (k) {
      if (Object.prototype.hasOwnProperty.call(raw, k)) delete raw[k];
    });
    const q = typeof raw.q === "string" ? raw.q.trim() : "";
    if (!q) return { error: where + "text is required" };
    if (!Array.isArray(raw.options) || raw.options.length !== 4) {
      return { error: where + "exactly 4 options required" };
    }
    const options = raw.options.map(function (o) {
      return (typeof o === "string") ? o.trim() : String(o == null ? "" : o).trim();
    });
    if (options.some(function (o) { return !o; })) {
      return { error: where + "all 4 options must be non-empty" };
    }
    const answer = raw.answer;
    if (typeof answer !== "number" || !Number.isInteger(answer) || answer < 0 || answer > 3) {
      return { error: where + "answer must be 0, 1, 2, or 3" };
    }
    const cleaned = { q: q, options: options, answer: answer };
    if (typeof raw.qAs === "string" && raw.qAs.trim()) cleaned.qAs = raw.qAs.trim();
    if (Array.isArray(raw.optionsAs) && raw.optionsAs.length === 4) {
      const optsAs = raw.optionsAs.map(function (o) { return String(o == null ? "" : o).trim(); });
      if (optsAs.some(function (o) { return o.length > 0; })) cleaned.optionsAs = optsAs;
    }
    if (typeof raw.hintAs === "string" && raw.hintAs.trim()) cleaned.hintAs = raw.hintAs.trim();
    if (typeof raw.directionAs === "string" && raw.directionAs.trim()) cleaned.directionAs = raw.directionAs.trim();
    if (typeof raw.explanation === "string" && raw.explanation.trim()) cleaned.explanation = raw.explanation.trim();
    if (typeof raw.explanationAs === "string" && raw.explanationAs.trim()) cleaned.explanationAs = raw.explanationAs.trim();
    if (raw.type === "math" || raw.type === "reasoning") cleaned.type = raw.type;
    if (typeof raw.latex === "string" && raw.latex.length) cleaned.latex = raw.latex;
    if (typeof raw.imageBase64 === "string" && raw.imageBase64.indexOf("data:image/") === 0) {
      cleaned.imageBase64 = raw.imageBase64;
    }
    if (raw.hint != null) {
      if (typeof raw.hint !== "string") return { error: where + "hint must be a string" };
      if (raw.hint.trim().length > 500) return { error: where + "hint too long (max 500 chars)" };
      if (raw.hint.trim()) cleaned.hint = raw.hint.trim();
    }
    if (raw.direction != null) {
      if (typeof raw.direction !== "string") return { error: where + "direction must be a string" };
      if (raw.direction.trim().length > 500) return { error: where + "direction too long (max 500 chars)" };
      if (raw.direction.trim()) cleaned.direction = raw.direction.trim();
    }
    return { question: cleaned };
  }

  function handleImport() {
    if (!state.editing) return;
    setImportError(null);
    const rawText = importInput ? importInput.value.trim() : "";
    if (!rawText) return setImportError("Paste JSON first.");

    let parsed;
    try { parsed = JSON.parse(rawText); }
    catch (e) { return setImportError("Invalid JSON — check the syntax and try again."); }

    let questions = null, title = null, minutes = null, exam = null, hideResult = null;

    if (Array.isArray(parsed)) {
      questions = parsed;
    } else if (parsed && typeof parsed === "object" && Array.isArray(parsed.questions)) {
      questions = parsed.questions;
      if (typeof parsed.title === "string") title = parsed.title.trim();
      if (parsed.exam != null) {
        if (typeof parsed.exam !== "string") return setImportError("exam must be a string");
        const ex = parsed.exam.trim();
        if (ex.length > 30) return setImportError("Exam name too long (max 30 chars)");
        if (ex.length > 0) exam = ex;
      }
      if (parsed.hideResult != null) {
        if (typeof parsed.hideResult !== "boolean") return setImportError("hideResult must be true or false");
        hideResult = parsed.hideResult;
      }
      if (parsed.minutes != null) {
        const m = Number(parsed.minutes);
        if (Number.isInteger(m) && m >= 1 && m <= 180) minutes = m;
      }
    } else {
      return setImportError("Provide a question array or a test object with a questions array.");
    }

    if (!questions.length) return setImportError("No questions found in the JSON.");

    const cleaned = [];
    for (let i = 0; i < questions.length; i++) {
      const res = validateImportQuestion(questions[i], i);
      if (res.error) return setImportError(res.error);
      cleaned.push(res.question);
    }

    const isFullTest = (title !== null) || (minutes !== null) || (exam !== null) || (hideResult !== null);

    if (isFullTest) {
      if (title !== null) $id("editorTitle").value = title;
      if (minutes !== null) $id("editorMinutes").value = minutes;
      if (exam !== null) {
        const examEl = $id("editorExam");
        if (examEl) examEl.value = exam;
      }
      if (hideResult !== null) {
        const hrEl = $id("editorHideResult");
        if (hrEl) hrEl.checked = hideResult;
      }
      // Bilingual test-level fields
      if (typeof parsed.titleAs === "string") {
        const tAs = $id("editorTitleAs");
        if (tAs) tAs.value = parsed.titleAs.trim();
      }
      if (typeof parsed.examAs === "string") {
        const eAs = $id("editorExamAs");
        if (eAs) eAs.value = parsed.examAs.trim();
      }
      if (typeof parsed.subjectId === "string") {
        const sEl = $id("editorSubjectId");
        if (sEl) sEl.value = parsed.subjectId.trim();
      }
      if (typeof parsed.subjectAs === "string") {
        const sAsEl = $id("editorSubjectAs");
        if (sAsEl) sAsEl.value = parsed.subjectAs.trim();
      }
      // Also update in-memory state.editing so downstream code reads them
      state.editing.titleAs = typeof parsed.titleAs === "string" ? parsed.titleAs.trim() : "";
      state.editing.examAs = typeof parsed.examAs === "string" ? parsed.examAs.trim() : "";
      state.editing.subjectId = typeof parsed.subjectId === "string" ? parsed.subjectId.trim() : "";
      state.editing.subjectAs = typeof parsed.subjectAs === "string" ? parsed.subjectAs.trim() : "";
      state.editing.questions = cleaned;
    } else {
      const onlyOne = state.editing.questions.length === 1;
      const blank = onlyOne && state.editing.questions[0];
      const isBlank = blank && !blank.q && blank.options.every(function (o) { return !o; });
      state.editing.questions = isBlank ? cleaned : state.editing.questions.concat(cleaned);
    }

    renderQuestionsList();
    closeImportModal();
    toast("Imported " + cleaned.length + " question(s).", "success");
  }

  if (importJsonBtn) importJsonBtn.addEventListener("click", openImportModal);
  if (importCancel)  importCancel.addEventListener("click", closeImportModal);
  if (importConfirm) importConfirm.addEventListener("click", handleImport);

  if (importOverlay) {
    importOverlay.addEventListener("click", function (e) {
      if (e.target === importOverlay) closeImportModal();
    });
  }

  const menuToggle = $id("menuToggle"), menuPanel = $id("menuPanel"), menuIcon = $id("menuIcon");
  const hamburgerSVG = '<path d="M4 7h16"></path><path d="M4 12h16"></path><path d="M4 17h16"></path>';
  const closeSVG = '<path d="m6 6 12 12"></path><path d="M18 6 6 18"></path>';

  function closeMenu() {
    if (!menuPanel || !menuToggle || !menuIcon) return;
    menuPanel.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuIcon.innerHTML = hamburgerSVG;
  }

  if (menuToggle && menuPanel && menuIcon) {
    menuToggle.addEventListener("click", function (e) {
      e.stopPropagation();
      if (menuPanel.classList.contains("open")) closeMenu();
      else { menuPanel.classList.add("open"); menuToggle.setAttribute("aria-expanded", "true"); menuIcon.innerHTML = closeSVG; }
    });
    document.addEventListener("click", function (e) {
      if (menuPanel.classList.contains("open") && !menuPanel.contains(e.target) && !menuToggle.contains(e.target)) closeMenu();
    });
    menuPanel.querySelectorAll("a").forEach(function (link) { link.addEventListener("click", closeMenu); });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeMenu();
      if (importOverlay && importOverlay.classList.contains("open")) closeImportModal();
      if (logoutOverlay && logoutOverlay.classList.contains("open")) closeLogoutModal();
      if (analysisUsersOverlay && analysisUsersOverlay.classList.contains("open")) closeAnalysisUsers();
      if (confirmOverlay && confirmOverlay.classList.contains("open")) closeConfirmModal();
    }
  });

  document.addEventListener("pk:langchange", function () {
    if (screens.dashboard && !screens.dashboard.hidden && state.tests.length) {
      renderTestsPage();
    }
    if (state.editing && screens.editor && !screens.editor.hidden) renderEditor();
  });

  const USERS_PAGE_SIZE = 20;
  let allUsersCache = [];
  let usersFiltered = [];
  let usersCurrentPage = 1;
  let usersSearchQuery = "";
  let usersStatusFilter = "";

  function formatShortDate(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "—";
    const day = String(d.getDate()).padStart(2, "0");
    const mon = d.toLocaleString("en-IN", { month: "short" });
    return day + " " + mon + " " + d.getFullYear();
  }

  function formatDateTime(ts) {
    if (!ts) return "—";
    const d = new Date(ts);
    if (isNaN(d.getTime())) return "—";
    const day = String(d.getDate()).padStart(2, "0");
    const mon = d.toLocaleString("en-IN", { month: "short" });
    const hr = String(d.getHours()).padStart(2, "0");
    const mn = String(d.getMinutes()).padStart(2, "0");
    return day + " " + mon + " " + d.getFullYear() + " · " + hr + ":" + mn;
  }

  async function loadUsers() {
    const loading = $id("usersLoading");
    const empty = $id("usersEmpty");
    const wrap = $id("usersTableWrap");
    const tbody = $id("usersTableBody");
    if (!tbody) return;

    showOverlay(loading);
    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = true;
    tbody.innerHTML = "";

    try {
      const res = await request("/admin/users");
      allUsersCache = Array.isArray(res.users) ? res.users : [];
      hideOverlay(loading);
      renderUsers();
    } catch (err) {
      hideOverlay(loading);
      if (err.status === 401) return showLogin();
      if (empty) { empty.hidden = false; empty.textContent = err.message || "Failed to load users"; }
    }
  }

  function renderUsers() {
    const empty = $id("usersEmpty");
    const wrap = $id("usersTableWrap");
    const tbody = $id("usersTableBody");
    const pagination = $id("usersPagination");
    if (!tbody) return;

    const q = usersSearchQuery.trim().toLowerCase();
    const now = Date.now();
    const NEW_MS = 24 * 60 * 60 * 1000;

    usersFiltered = allUsersCache.filter(function (u) {
      if (usersStatusFilter === "active" && u.disabled) return false;
      if (usersStatusFilter === "disabled" && !u.disabled) return false;
      if (usersStatusFilter === "new" && (now - u.createdAt) >= NEW_MS) return false;
      if (q) {
        const hay = [u.name, u.email, u.whatsapp].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    if (usersFiltered.length === 0) {
      if (empty) { empty.hidden = false; empty.textContent = allUsersCache.length === 0 ? "No users yet." : "No matching users."; }
      if (wrap) wrap.hidden = true;
      if (pagination) pagination.hidden = true;
      return;
    }

    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = false;

    const totalPages = Math.max(1, Math.ceil(usersFiltered.length / USERS_PAGE_SIZE));
    if (usersCurrentPage > totalPages) usersCurrentPage = totalPages;
    if (usersCurrentPage < 1) usersCurrentPage = 1;
    const start = (usersCurrentPage - 1) * USERS_PAGE_SIZE;
    const pageItems = usersFiltered.slice(start, start + USERS_PAGE_SIZE);

    tbody.innerHTML = "";
    pageItems.forEach(function (u) {
      const tr = document.createElement("tr");
      const isNew = (now - u.createdAt) < NEW_MS;
      const statusBadge = u.disabled
        ? '<span class="user-status disabled">Disabled</span>'
        : '<span class="user-status active">Active</span>';
      const newBadge = isNew ? '<span class="user-new-badge">NEW</span>' : "";
      tr.innerHTML =
        '<td><div class="user-name-cell"><span class="user-name-text">' + esc(u.name || "—") + '</span>' + newBadge + '</div></td>' +
        '<td>' + esc(u.email || "—") + '</td>' +
        '<td>' + esc(u.whatsapp || "—") + '</td>' +
        '<td>' + esc(formatShortDate(u.createdAt)) + '</td>' +
        '<td>' + statusBadge + '</td>' +
        '<td><div class="user-action-row"></div></td>';
      const actions = tr.querySelector(".user-action-row");

      const viewBtn = document.createElement("button");
      viewBtn.type = "button"; viewBtn.className = "btn btn-sm"; viewBtn.textContent = "View";
      viewBtn.addEventListener("click", function () { openUserDetails(u.uid); });
      actions.appendChild(viewBtn);

      if (u.canResetPassword) {
        const resetBtn = document.createElement("button");
        resetBtn.type = "button"; resetBtn.className = "btn btn-sm"; resetBtn.textContent = "Reset";
        resetBtn.addEventListener("click", function () { resetUserPassword(u); });
        actions.appendChild(resetBtn);
      }

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button"; toggleBtn.className = "btn btn-sm";
      toggleBtn.textContent = u.disabled ? "Enable" : "Disable";
      toggleBtn.addEventListener("click", function () { toggleUserStatus(u); });
      actions.appendChild(toggleBtn);

      const delBtn = document.createElement("button");
      delBtn.type = "button"; delBtn.className = "btn btn-sm"; delBtn.textContent = "Delete";
      delBtn.addEventListener("click", function () { deleteUserConfirm(u); });
      actions.appendChild(delBtn);

      tbody.appendChild(tr);
    });

    if (pagination) {
      if (totalPages <= 1) pagination.hidden = true;
      else {
        pagination.hidden = false;
        const info = $id("usersPageInfo");
        if (info) info.textContent = "Page " + usersCurrentPage + " of " + totalPages;
        const prev = $id("usersPrev");
        const next = $id("usersNext");
        if (prev) prev.disabled = usersCurrentPage <= 1;
        if (next) next.disabled = usersCurrentPage >= totalPages;
      }
    }
  }

  async function resetUserPassword(u) {
    openConfirmModal({
      title: "Send password reset?",
      message: "A reset link will be emailed to " + (u.email || "this user") + ".",
      confirmLabel: "Send",
      onConfirm: async function () {
        try {
          await request("/admin/users/" + encodeURIComponent(u.uid) + "/reset-password", { method: "POST" });
          toast("Reset email sent to " + u.email, "success");
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Failed to send reset email", "error");
        }
      }
    });
  }

  async function toggleUserStatus(u) {
    const willDisable = !u.disabled;
    openConfirmModal({
      title: willDisable ? "Disable this user?" : "Re-enable this user?",
      message: willDisable
        ? "They will not be able to sign in until re-enabled."
        : "They will be able to sign in again.",
      confirmLabel: willDisable ? "Disable" : "Enable",
      onConfirm: async function () {
        try {
          await request("/admin/users/" + encodeURIComponent(u.uid) + "/status", {
            method: "PUT",
            body: JSON.stringify({ disabled: willDisable })
          });
          toast(willDisable ? "User disabled" : "User re-enabled", "success");
          await loadUsers();
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Failed to update user", "error");
        }
      }
    });
  }

  function deleteUserConfirm(u) {
    openConfirmModal({
      title: "Delete this user permanently?",
      message: "This removes their Firebase account, profile, and login history. Cannot be undone.",
      confirmLabel: "Delete",
      onConfirm: async function () {
        try {
          await request("/admin/users/" + encodeURIComponent(u.uid), { method: "DELETE" });
          toast("User deleted", "success");
          await loadUsers();
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Failed to delete user", "error");
        }
      }
    });
  }

  function ensureUserDetailsModal() {
    if ($id("userDetailsOverlay")) return;
    const overlay = document.createElement("div");
    overlay.className = "modal-overlay";
    overlay.id = "userDetailsOverlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "userDetailsTitle");
    overlay.setAttribute("aria-hidden", "true");
    overlay.innerHTML =
      '<div class="modal user-details-modal">' +
        '<h2 id="userDetailsTitle">User details</h2>' +
        '<div id="userDetailsBody"></div>' +
        '<div class="modal-actions" style="margin-top: 16px;">' +
          '<button class="btn" id="userDetailsClose" type="button">Close</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(overlay);
    $id("userDetailsClose").addEventListener("click", function () {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
    });
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) {
        overlay.classList.remove("open");
        overlay.setAttribute("aria-hidden", "true");
      }
    });
  }

  async function openUserDetails(uid) {
    ensureUserDetailsModal();
    const overlay = $id("userDetailsOverlay");
    const body = $id("userDetailsBody");
    body.innerHTML = '<div class="loading-state"><div class="spinner"></div></div>';
    overlay.classList.add("open");
    overlay.setAttribute("aria-hidden", "false");

    try {
      const u = await request("/admin/users/" + encodeURIComponent(uid));
      const providerLabel = u.provider === "google.com" ? "Google" : (u.provider === "password" ? "Email / Password" : (u.provider || "—"));
      let html = '<div class="user-details-grid">';
      html += '<div><span class="user-details-label">Name</span><span class="user-details-value">' + esc(u.name || "—") + '</span></div>';
      html += '<div><span class="user-details-label">Email</span><span class="user-details-value">' + esc(u.email || "—") + '</span></div>';
      html += '<div><span class="user-details-label">WhatsApp</span><span class="user-details-value">' + esc(u.whatsapp || "—") + '</span></div>';
      html += '<div><span class="user-details-label">DOB</span><span class="user-details-value">' + esc(u.dob || "—") + '</span></div>';
      html += '<div><span class="user-details-label">PIN Code</span><span class="user-details-value">' + esc(u.pincode || "—") + '</span></div>';
      html += '<div><span class="user-details-label">Provider</span><span class="user-details-value">' + esc(providerLabel) + '</span></div>';
      html += '<div><span class="user-details-label">Account Status</span><span class="user-details-value">' + (u.disabled ? '<span class="user-status disabled">Disabled</span>' : '<span class="user-status active">Active</span>') + '</span></div>';
      html += '<div><span class="user-details-label">Email Verified</span><span class="user-details-value">' + (u.emailVerified ? "Yes" : "No") + '</span></div>';
      html += '<div><span class="user-details-label">Registered</span><span class="user-details-value">' + esc(formatDateTime(u.createdAt)) + '</span></div>';
      html += '<div><span class="user-details-label">Last Login</span><span class="user-details-value">' + esc(formatDateTime(u.lastLoginAt)) + '</span></div>';
      html += '</div>';

      html += '<h3 class="user-details-section-title">Login History</h3>';
      if (!u.loginHistory || u.loginHistory.length === 0) {
        html += '<p class="muted-text" style="font-size: 12px;">No login events recorded yet. Activity will appear here for future logins.</p>';
      } else {
        html += '<div class="user-login-history">';
        u.loginHistory.forEach(function (ev) {
          const prov = ev.provider === "google.com" ? "Google" : (ev.provider === "password" ? "Email" : (ev.provider || "—"));
          html += '<div class="user-login-event">' +
            '<span class="user-login-date">' + esc(formatDateTime(ev.at)) + '</span>' +
            '<span class="user-login-provider">' + esc(prov) + '</span>' +
          '</div>';
        });
        html += '</div>';
      }

      body.innerHTML = html;
    } catch (err) {
      if (err.status === 401) { overlay.classList.remove("open"); return showLogin(); }
      body.innerHTML = '<p class="form-error">' + esc(err.message || "Failed to load user") + '</p>';
    }
  }

  const usersSearchInput = $id("usersSearchInput");
  if (usersSearchInput) {
    usersSearchInput.addEventListener("input", function () {
      usersSearchQuery = usersSearchInput.value;
      usersCurrentPage = 1;
      renderUsers();
    });
  }

  const usersStatusFilterEl = $id("usersStatusFilter");
  if (usersStatusFilterEl) {
    usersStatusFilterEl.addEventListener("change", function () {
      usersStatusFilter = usersStatusFilterEl.value;
      usersCurrentPage = 1;
      renderUsers();
    });
  }

  const usersPrevEl = $id("usersPrev");
  if (usersPrevEl) {
    usersPrevEl.addEventListener("click", function () {
      if (usersCurrentPage > 1) { usersCurrentPage--; renderUsers(); }
    });
  }

  const usersNextEl = $id("usersNext");
  if (usersNextEl) {
    usersNextEl.addEventListener("click", function () {
      const totalPages = Math.max(1, Math.ceil(usersFiltered.length / USERS_PAGE_SIZE));
      if (usersCurrentPage < totalPages) { usersCurrentPage++; renderUsers(); }
    });
  }

  const saveTrialQuotaBtn = $id("saveTrialQuotaBtn");
  if (saveTrialQuotaBtn) saveTrialQuotaBtn.addEventListener("click", saveTrialQuota);

  const savePremStyleBtn = $id("savePremStyleBtn");
  if (savePremStyleBtn) savePremStyleBtn.addEventListener("click", savePremiumStyleAdmin);
  const savePremNotifBtn = $id("savePremNotifBtn");
  if (savePremNotifBtn) savePremNotifBtn.addEventListener("click", savePremiumNotifAdmin);

  document.querySelectorAll('input[name="premMode"]').forEach(function (r) {
    r.addEventListener("change", updateStylePreview);
  });
  ["premColor1", "premColor2", "premColor3", "premSpeedSelect", "premPalette", "premRotationSpeed", "premTransitionSpeed", "premIntensity", "premRotationEnabled"].forEach(function (id) {
    const el = $id(id);
    if (el) el.addEventListener("input", updateStylePreview);
    if (el) el.addEventListener("change", updateStylePreview);
  });
  const intelEl = $id("premIntensity");
  if (intelEl) intelEl.addEventListener("input", function () {
    const v = $id("premIntensityVal");
    if (v) v.textContent = Number(intelEl.value).toFixed(1);
  });

  const yearEl = $id("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  (async function init() {
    showScreen("loading");
    if (getIdToken() || getRefreshToken()) {
      try {
        const me = await api.me();
        state.admin = me;
        await enterDashboard();
        return;
      } catch (err) { clearTokens(); }
    }
    showLogin();
  })();

  /* ---------- LIVE ANALYTICS MODULE ---------- */

  const AN_POLL_MS = 60000;
  const AN_TODAY_MS = 60000;
var anPollId = null;
var anTodayId = null;
var anTickerId = null;
  let anLastUpdated = 0;
  let anRefreshInFlight = false;

  async function fetchAnalyticsLive() {
    if (anRefreshInFlight) return;
    anRefreshInFlight = true;
    const loading = $id("anLoading");
    showOverlay(loading);
    try {
      const data = await request("/admin/analytics/live");
      anLastUpdated = Date.now();
      renderAnalyticsLive(data || {});
    } catch (err) {
      if (err.status === 401) { stopAnalyticsPolling(); showLogin(); return; }
      const countEl = $id("anLiveCount");
      if (countEl) countEl.textContent = "Unavailable";
    } finally {
      hideOverlay(loading);
      anRefreshInFlight = false;
    }
  }

  async function fetchAnalyticsToday() {
    try {
      const data = await request("/admin/analytics/today");
      renderAnalyticsToday(data || {});
    } catch (e) {}
  }

  function startAnalyticsPolling() {
    if (anPollId) return;
    if (!state.admin) return;
    fetchAnalyticsLive();
    fetchAnalyticsToday();
    anPollId = setInterval(function () {
      if (document.hidden) return;
      if (!screens.dashboard || screens.dashboard.hidden) return;
      if (state.currentTab !== "live") return;
      fetchAnalyticsLive();
    }, AN_POLL_MS);
    anTodayId = setInterval(function () {
      if (document.hidden) return;
      if (!screens.dashboard || screens.dashboard.hidden) return;
      if (state.currentTab !== "live") return;
      fetchAnalyticsToday();
    }, AN_TODAY_MS);
    if (!anTickerId) {
      anTickerId = setInterval(function () {
        if (!anLastUpdated) return;
        const el = $id("anUpdated");
        if (!el) return;
        const secs = Math.max(0, Math.round((Date.now() - anLastUpdated) / 1000));
        el.textContent = "Updated " + secs + "s ago";
      }, 1000);
    }
  }

  function stopAnalyticsPolling() {
    if (anPollId) { clearInterval(anPollId); anPollId = null; }
    if (anTodayId) { clearInterval(anTodayId); anTodayId = null; }
    if (anTickerId) { clearInterval(anTickerId); anTickerId = null; }
  }

  function renderAnalyticsLive(d) {
    const countEl = $id("anLiveCount");
    const pill = $id("anPill");
    const dot = pill ? pill.querySelector(".live-dot") : null;

    const total = Number(d.liveCount) || 0;
    if (countEl) countEl.textContent = total + (total === 1 ? " live tab" : " live tabs");
    if (dot) dot.classList.toggle("is-idle", total === 0);
    if (pill) pill.classList.remove("is-failed");

    const pagesWrap = $id("anPages");
    if (pagesWrap) {
      const pages = Array.isArray(d.pages) ? d.pages : [];
      if (pages.length === 0) {
        pagesWrap.innerHTML = '<p class="muted-text" style="font-size: 12px;">No active pages.</p>';
      } else {
        pagesWrap.innerHTML = pages.map(function (p) {
          return '<div class="an-row"><span class="an-row-key">' + esc(p.path) + '</span><span class="an-row-val">' + p.count + '</span></div>';
        }).join("");
      }
    }

    const devWrap = $id("anDevices");
    if (devWrap) {
      const dev = d.devices || {};
      const m = Number(dev.mobile) || 0;
      const ds = Number(dev.desktop) || 0;
      devWrap.innerHTML =
        '<div class="an-row"><span class="an-row-key">Mobile</span><span class="an-row-val">' + m + '</span></div>' +
        '<div class="an-row"><span class="an-row-key">Desktop</span><span class="an-row-val">' + ds + '</span></div>';
    }

    const langWrap = $id("anLanguages");
    if (langWrap) {
      const l = d.languages || {};
      const en = Number(l.en) || 0;
      const as = Number(l.as) || 0;
      langWrap.innerHTML =
        '<div class="an-row"><span class="an-row-key">English</span><span class="an-row-val">' + en + '</span></div>' +
        '<div class="an-row"><span class="an-row-key">অসমীয়া</span><span class="an-row-val">' + as + '</span></div>';
    }

    const evWrap = $id("anEvents");
    if (evWrap) {
      const events = Array.isArray(d.recentEvents) ? d.recentEvents.slice(0, 10) : [];
      if (events.length === 0) {
        evWrap.innerHTML = '<p class="muted-text" style="font-size: 12px;">No events yet.</p>';
      } else {
        const now = Date.now();
        evWrap.innerHTML = events.map(function (e) {
          const secs = Math.max(0, Math.round((now - (Number(e.at) || now)) / 1000));
          const ago = secs < 60 ? secs + "s ago" : Math.round(secs / 60) + "m ago";
          return '<div class="an-row"><span class="an-row-key">' + ago + ' · ' + esc(e.type || "event") + ' · ' + esc(e.page || "/") + '</span></div>';
        }).join("");
      }
    }
  }

  function renderAnalyticsToday(d) {
    const sub = $id("anTodaySub");
    if (sub) {
      const total = Number(d.totalViews) || 0;
      const dev = d.byDevice || {};
      const l = d.byLang || {};
      const devTotal = (Number(dev.mobile) || 0) + (Number(dev.desktop) || 0);
      const mobPct = devTotal > 0 ? Math.round(((Number(dev.mobile) || 0) / devTotal) * 100) : 0;
      const langTotal = (Number(l.en) || 0) + (Number(l.as) || 0);
      const enPct = langTotal > 0 ? Math.round(((Number(l.en) || 0) / langTotal) * 100) : 0;
      sub.textContent = total + " views · " + mobPct + "% mobile · " + enPct + "% EN";
    }

    const wrap = $id("anToday");
    if (wrap) {
      const byPath = d.byPath || {};
      const entries = Object.keys(byPath).map(function (k) { return { path: k, count: byPath[k] }; });
      entries.sort(function (a, b) { return b.count - a.count; });
      const top = entries.slice(0, 5);
      if (top.length === 0) {
        wrap.innerHTML = '<p class="muted-text" style="font-size: 12px;">No views today.</p>';
      } else {
        wrap.innerHTML = top.map(function (p) {
          return '<div class="an-row"><span class="an-row-key">' + esc(p.path) + '</span><span class="an-row-val">' + p.count + '</span></div>';
        }).join("");
      }
    }

    renderTodayChart(d.byHour || []);
  }

  function renderTodayChart(byHour) {
    const c = $id("anChartCanvas");
    if (!c) return;
    const ctx = c.getContext("2d");
    if (!ctx) return;
    const W = c.width, H = c.height;
    ctx.clearRect(0, 0, W, H);

    const hours = Array.isArray(byHour) ? byHour.slice(0, 24) : [];
    const maxVal = Math.max.apply(null, hours.concat([1]));
    const barW = W / 24;

    hours.forEach(function (v, i) {
      const h = Math.round((v / maxVal) * (H - 20));
      const x = i * barW + 2;
      const y = H - h - 4;
      ctx.fillStyle = "#e7e7e7";
      ctx.fillRect(x, 4, barW - 4, H - 8);
      if (h > 0) {
        ctx.fillStyle = "#222222";
        ctx.fillRect(x, y, barW - 4, h);
      }
    });
  }

  const anRefreshBtn = $id("anRefreshBtn");
  if (anRefreshBtn) {
    anRefreshBtn.addEventListener("click", function () {
      anRefreshBtn.disabled = true;
      Promise.all([fetchAnalyticsLive(), fetchAnalyticsToday()]).finally(function () {
        anRefreshBtn.disabled = false;
      });
    });
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && state.admin && state.currentTab === "live") {
      fetchAnalyticsLive();
    }
  });

  /* ========== PREMIUM MODULE ========== */

  let premTab = "pending";
  let premRequests = [];
  let premMembers = [];

  function setPremTab(tab) {
    premTab = tab;
    ["pending", "rejected", "members"].forEach(function (t) {
      const btn = $id("premTab" + t.charAt(0).toUpperCase() + t.slice(1));
      if (btn) {
        const active = t === tab;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      }
    });
    renderPremTable();
  }

  async function loadPremiumPanel() {
    setPremTab(premTab);
    await refreshPremData();
  }

  async function refreshPremData() {
    const loading = $id("premLoading");
    showOverlay(loading);
    try {
      if (premTab === "members") {
        const fEl = $id("premMembersFilter");
        const f = fEl ? fEl.value : "all";
        const res = await request("/admin/premium/members?status=" + encodeURIComponent(f));
        premMembers = Array.isArray(res.members) ? res.members : [];
      } else {
        const res = await request("/admin/premium/requests?status=" + encodeURIComponent(premTab));
        premRequests = Array.isArray(res.requests) ? res.requests : [];
      }
      renderPremTable();
    } catch (err) {
      if (err.status === 401) return showLogin();
      toast(err.message || "Failed to load", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  async function openPremiumRequestProfile(reqId, studentName) {
    try {
      const data = await request("/admin/premium/requests/" + encodeURIComponent(reqId) + "/profile");
      const r = data.request || {};
      const p = data.profile || {};
      const a = data.authUser || {};
      const prem = data.premium || {};
      const hist = Array.isArray(data.loginHistory) ? data.loginHistory : [];
      const reqs = Array.isArray(data.requestHistory) ? data.requestHistory : [];
      let html = '<div class="user-details-grid">';
      html += '<div><span class="user-details-label">Name</span><span class="user-details-value">' + esc(p.name || r.name || "—") + '</span></div>';
      html += '<div><span class="user-details-label">Email</span><span class="user-details-value">' + esc(a.email || r.email || p.email || "—") + '</span></div>';
      html += '<div><span class="user-details-label">WhatsApp</span><span class="user-details-value">' + esc(p.whatsapp || r.whatsapp || "—") + '</span></div>';
      html += '<div><span class="user-details-label">DOB</span><span class="user-details-value">' + esc(p.dob || "—") + '</span></div>';
      html += '<div><span class="user-details-label">PIN Code</span><span class="user-details-value">' + esc(p.pincode || "—") + '</span></div>';
      html += '<div><span class="user-details-label">Provider</span><span class="user-details-value">' + esc(a.provider || "—") + '</span></div>';
      html += '<div><span class="user-details-label">Registered</span><span class="user-details-value">' + esc(formatDate(a.createdAt)) + '</span></div>';
      html += '<div><span class="user-details-label">Last Login</span><span class="user-details-value">' + esc(formatDate(a.lastLoginAt)) + '</span></div>';
      html += '<div><span class="user-details-label">Current Premium</span><span class="user-details-value">' + (prem.expiresAt && prem.expiresAt > Date.now() ? "Active · expires " + formatDate(prem.expiresAt) : "None / Expired") + '</span></div>';
      html += '<div><span class="user-details-label">Requested Plan</span><span class="user-details-value">' + esc(r.planLabel) + ' · ₹' + (Number(r.planPrice) || 0) + ' · ' + (Number(r.planDays) || 0) + ' days</span></div>';
      html += '</div>';
      if (hist.length > 0) {
        html += '<h3 class="user-details-section-title">Login History</h3><div class="user-login-history">';
        hist.forEach(function (ev) {
          html += '<div class="user-login-event"><span class="user-login-date">' + esc(formatDate(ev.at)) + '</span><span class="user-login-provider">' + esc(ev.provider || "—") + '</span></div>';
        });
        html += '</div>';
      }
      if (reqs.length > 0) {
        html += '<h3 class="user-details-section-title">Request History</h3>';
        reqs.forEach(function (rh) {
          html += '<div class="user-login-event"><span class="user-login-date">' + esc(formatDate(rh.submittedAt)) + ' · ' + esc(rh.planLabel) + ' · ' + esc(rh.status) + '</span></div>';
        });
      }
      const overlay = $id("premProfileOverlay");
      if (!overlay) {
        const div = document.createElement("div");
        div.className = "modal-overlay";
        div.id = "premProfileOverlay";
        div.innerHTML = '<div class="modal user-details-modal"><h2>Applicant Profile</h2><div id="premProfileBody"></div><div class="modal-actions" style="margin-top:16px;"><button class="btn" id="premProfileClose" type="button">Close</button></div></div>';
        document.body.appendChild(div);
        $id("premProfileClose").addEventListener("click", function () { div.classList.remove("open"); });
        div.addEventListener("click", function (e) { if (e.target === div) div.classList.remove("open"); });
      }
      $id("premProfileBody").innerHTML = html;
      $id("premProfileOverlay").classList.add("open");
    } catch (e) {
      toast(e.message || "Failed to load profile", "error");
    }
  }

  function renderPremTable() {
    const head = $id("premTableHead");
    const body = $id("premTableBody");
    const wrap = $id("premTableWrap");
    const empty = $id("premEmpty");
    if (!head || !body) return;

    const fWrap = $id("premMembersFilterWrap");
    if (fWrap) fWrap.style.display = premTab === "members" ? "block" : "none";

    if (premTab === "members") {
      head.innerHTML = "<th>Name</th><th>Email</th><th>Plan</th><th>Started</th><th>Expires</th><th>Status</th>";
      body.innerHTML = "";
      if (premMembers.length === 0) {
        if (wrap) wrap.hidden = true;
        if (empty) { empty.hidden = false; empty.textContent = "No premium members yet."; }
        return;
      }
      if (empty) empty.hidden = true;
      if (wrap) wrap.hidden = false;
      head.innerHTML = "<th>Name</th><th>Email</th><th>Plan</th><th>Started</th><th>Expires</th><th>Status</th><th>Actions</th>";
      premMembers.forEach(function (m) {
        const tr = document.createElement("tr");
        const statusBadge = m.active
          ? '<span class="user-status active">Active · ' + m.remainingDays + 'd</span>'
          : '<span class="user-status disabled">Expired</span>';
        tr.innerHTML =
          "<td>" + esc(m.name || "—") + "</td>" +
          "<td>" + esc(m.email || "—") + "</td>" +
          "<td>" + esc(m.planLabel) + "</td>" +
          "<td>" + esc(formatShortDate(m.startedAt)) + "</td>" +
          "<td>" + esc(formatShortDate(m.expiresAt)) + "</td>" +
          "<td>" + statusBadge + "</td>" +
          "<td><div class='user-action-row'></div></td>";
        const actions = tr.querySelector(".user-action-row");

        const revokeBtn = document.createElement("button");
        revokeBtn.type = "button"; revokeBtn.className = "btn btn-sm"; revokeBtn.textContent = "Revoke";
        revokeBtn.addEventListener("click", function () {
          openConfirmModal({
            title: "Revoke premium?",
            message: "This will end premium for " + (m.name || "this user") + " immediately.",
            confirmLabel: "Revoke",
            onConfirm: async function () {
              try {
                await request("/admin/premium/members/" + encodeURIComponent(m.uid) + "/revoke", { method: "POST" });
                toast("Premium revoked", "success");
                await refreshPremData();
              } catch (err) {
                if (err.status === 401) return showLogin();
                toast(err.message || "Revoke failed", "error");
              }
            }
          });
        });
        actions.appendChild(revokeBtn);

        body.appendChild(tr);
      });
      return;
    }

    head.innerHTML = "<th>Name</th><th>Plan</th><th>WhatsApp</th><th>Submitted</th><th>Status</th><th>Actions</th>";
    body.innerHTML = "";
    if (premRequests.length === 0) {
      if (wrap) wrap.hidden = true;
      if (empty) { empty.hidden = false; empty.textContent = "No " + premTab + " requests."; }
      return;
    }
    if (empty) empty.hidden = true;
    if (wrap) wrap.hidden = false;

    premRequests.forEach(function (r) {
      const tr = document.createElement("tr");
      let statusHtml = "";
      if (r.status === "pending") statusHtml = '<span class="user-status" style="color:#737373;border-color:#e7e7e7;background:#f7f7f7;">Pending</span>';
      else if (r.status === "approved") statusHtml = '<span class="user-status active">Approved</span>';
      else statusHtml = '<span class="user-status disabled">Rejected</span>';

      tr.innerHTML =
        "<td>" + esc(r.name || "—") + "<br><span style='font-size:11px;color:#737373;'>" + esc(r.email || "") + "</span></td>" +
        "<td>" + esc(r.planLabel) + " · ₹" + r.planPrice + "<br><span style='font-size:11px;color:#737373;'>" + r.planDays + " days</span></td>" +
        "<td>" + esc(r.whatsapp || "—") + "</td>" +
        "<td>" + esc(formatShortDate(r.submittedAt)) + "</td>" +
        "<td>" + statusHtml + "</td>" +
        "<td><div class='user-action-row'></div></td>";
      const actions = tr.querySelector(".user-action-row");

      if (r.status === "pending") {
        const profBtn = document.createElement("button");
        profBtn.type = "button"; profBtn.className = "btn btn-sm"; profBtn.textContent = "View Profile";
        profBtn.addEventListener("click", function () { openPremiumRequestProfile(r.id, r.name); });
        actions.appendChild(profBtn);

        const approveBtn = document.createElement("button");
        approveBtn.type = "button"; approveBtn.className = "btn btn-sm"; approveBtn.textContent = "Approve";
        approveBtn.addEventListener("click", function () { approvePremiumRequest(r); });
        actions.appendChild(approveBtn);

        const rejectBtn = document.createElement("button");
        rejectBtn.type = "button"; rejectBtn.className = "btn btn-sm"; rejectBtn.textContent = "Reject";
        rejectBtn.addEventListener("click", function () { rejectPremiumRequest(r); });
        actions.appendChild(rejectBtn);
      } else if (r.status === "rejected" && r.rejectionReason) {
        actions.innerHTML = '<span style="font-size:11px;color:#737373;">' + esc(r.rejectionReason) + '</span>';
      } else {
        actions.innerHTML = '<span style="font-size:11px;color:#737373;">' + esc(formatShortDate(r.reviewedAt)) + '</span>';
      }
      body.appendChild(tr);
    });
  }

  function approvePremiumRequest(r) {
    openConfirmModal({
      title: "Approve " + r.planLabel + " plan?",
      message: "Premium will be activated for " + r.name + " for " + r.planDays + " days. User will appear in Members. Confirm after verifying payment.",
      confirmLabel: "Approve",
      onConfirm: async function () {
        try {
          await request("/admin/premium/requests/" + encodeURIComponent(r.id) + "/approve", { method: "POST" });
          toast("Premium activated — moved to Members", "success");
          setPremTab("members");
          await refreshPremData();
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Approve failed", "error");
        }
      }
    });
  }

  function rejectPremiumRequest(r) {
    const reason = prompt("Rejection reason (optional):", "");
    if (reason === null) return;
    (async function () {
      try {
        await request("/admin/premium/requests/" + encodeURIComponent(r.id) + "/reject", {
          method: "POST",
          body: JSON.stringify({ reason: reason.trim().slice(0, 300) })
        });
        toast("Request rejected", "success");
        await refreshPremData();
      } catch (err) {
        if (err.status === 401) return showLogin();
        toast(err.message || "Reject failed", "error");
      }
    })();
  }

  (function wirePremiumTabs() {
    ["pending", "approved", "rejected", "members"].forEach(function (t) {
      const id = "premTab" + t.charAt(0).toUpperCase() + t.slice(1);
      const btn = $id(id);
      if (btn) btn.addEventListener("click", function () { setPremTab(t); refreshPremData(); });
    });
    const mf = $id("premMembersFilter");
    if (mf) mf.addEventListener("change", refreshPremData);
  })();

  /* ========== END PREMIUM MODULE ========== */

  /* ========== EBOOK ADMIN MODULE ========== */

  let ebookList = [];
  let ebookEditing = null;
  let ebookTab = "list";

  function setEbookTab(tab) {
    ebookTab = tab;
    const listEl = $id("ebookListPanel");
    const editEl = $id("ebookEditPanel");
    if (listEl) listEl.hidden = tab !== "list";
    if (editEl) editEl.hidden = tab !== "edit";
  }

  async function loadEbooksAdmin() {
    const wrap = $id("ebookListWrap");
    const empty = $id("ebookListEmpty");
    if (!wrap) return;
    wrap.innerHTML = '<p class="muted-text">Loading…</p>';
    try {
      const res = await request("/admin/ebooks");
      ebookList = Array.isArray(res.ebooks) ? res.ebooks : [];
      renderEbookList();
    } catch (err) {
      if (err.status === 401) return showLogin();
      wrap.innerHTML = '<p class="form-error">' + esc(err.message || "Failed to load") + '</p>';
    }
  }

  function renderEbookList() {
    const wrap = $id("ebookListWrap");
    const empty = $id("ebookListEmpty");
    if (!wrap) return;
    wrap.innerHTML = "";
    if (ebookList.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    ebookList.forEach(function (e) {
      const row = document.createElement("div");
      row.className = "admin-test-card";
      row.style.marginBottom = "8px";
      const isPub = e.status === "published";
      row.innerHTML =
        '<div class="admin-test-info">' +
          '<p class="admin-test-title">' + esc(e.title) + '</p>' +
          '<div class="admin-test-meta">' +
            '<span class="status-badge ' + (isPub ? "published" : "draft") + '">' + (isPub ? "Published" : "Draft") + '</span>' +
            '<span>₹' + e.price + (e.originalPrice > e.price ? ' <s style="color:#737373;">₹' + e.originalPrice + '</s>' : '') + '</span>' +
            '<span>ID: ' + esc(e.id) + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="admin-test-actions">' +
          '<button class="btn btn-sm" data-act="edit" data-id="' + esc(e.id) + '">Edit</button>' +
          '<button class="btn btn-sm" data-act="' + (isPub ? 'unpublish' : 'publish') + '" data-id="' + esc(e.id) + '">' + (isPub ? 'Unpublish' : 'Publish') + '</button>' +
          '<button class="btn btn-sm" data-act="delete" data-id="' + esc(e.id) + '">Delete</button>' +
        '</div>';
      row.querySelectorAll("[data-act]").forEach(function (b) {
        b.addEventListener("click", function () {
          const act = b.getAttribute("data-act");
          const id = b.getAttribute("data-id");
          if (act === "edit") openEbookEditor(id);
          else if (act === "publish") ebookAction(id, "publish");
          else if (act === "unpublish") ebookAction(id, "unpublish");
          else if (act === "delete") ebookDelete(id);
        });
      });
      wrap.appendChild(row);
    });
  }

  async function ebookAction(id, action) {
    try {
      await request("/admin/ebooks/" + encodeURIComponent(id) + "/" + action, { method: "POST" });
      toast("Ebook " + action + "d", "success");
      loadEbooksAdmin();
    } catch (err) {
      if (err.status === 401) return showLogin();
      toast(err.message || "Action failed", "error");
    }
  }

  function ebookDelete(id) {
    openConfirmModal({
      title: "Delete ebook?",
      message: "This removes the ebook permanently.",
      confirmLabel: "Delete",
      onConfirm: async function () {
        try {
          await request("/admin/ebooks/" + encodeURIComponent(id), { method: "DELETE" });
          toast("Ebook deleted", "success");
          loadEbooksAdmin();
        } catch (err) {
          if (err.status === 401) return showLogin();
          toast(err.message || "Delete failed", "error");
        }
      }
    });
  }

  async function openEbookEditor(id) {
    setEbookTab("edit");
    const heading = $id("ebookEditorHeading");
    if (id) {
      try {
        const res = await request("/admin/ebooks/" + encodeURIComponent(id));
        ebookEditing = res.ebook;
        if (heading) heading.textContent = "Edit Ebook";
      } catch (err) {
        toast("Failed to load", "error");
        setEbookTab("list");
        return;
      }
    } else {
           ebookEditing = { id: "", title: "", slug: "", description: "", price: 0, originalPrice: 0, category: "", coverPath: "", features: [], sampleUrl: "", sections: [], displayOrder: 0 };
      if (heading) heading.textContent = "New Ebook";
    }
    renderEbookEditor();
  }

  function renderEbookEditor() {
    if (!ebookEditing) return;
    const e = ebookEditing;
    $id("ebookFieldId").value = e.id || "";
    $id("ebookFieldId").disabled = !!e.id;
    $id("ebookFieldTitle").value = e.title || "";
    $id("ebookFieldSlug").value = e.slug || "";
    $id("ebookFieldDesc").value = e.description || "";
    $id("ebookFieldPrice").value = Number(e.price) || 0;
    $id("ebookFieldOrigPrice").value = Number(e.originalPrice) || 0;
    $id("ebookFieldCategory").value = e.category || "";
    $id("ebookFieldCover").value = e.coverPath || "";
    $id("ebookFieldOrder").value = Number(e.displayOrder) || 0;
    const featuresEl = $id("ebookFieldFeatures");
    const sampleEl = $id("ebookFieldSampleUrl");
    if (featuresEl) featuresEl.value = Array.isArray(e.features) ? e.features.join("\n") : "";
    if (sampleEl) sampleEl.value = e.sampleUrl || "";
        const pdf = e.pdfOptions || {};
    const pa = pdf.assamese || {};
    const pe = pdf.english || {};
    const pc = pdf.combo || {};
    if ($id("ebookFieldAssameseAvail")) $id("ebookFieldAssameseAvail").checked = pa.available === true;
    if ($id("ebookFieldAssamesePrice")) $id("ebookFieldAssamesePrice").value = Number(pa.price) || 0;
    if ($id("ebookFieldAssameseOrig")) $id("ebookFieldAssameseOrig").value = Number(pa.originalPrice) || 0;
    if ($id("ebookFieldEnglishAvail")) $id("ebookFieldEnglishAvail").checked = pe.available === true;
    if ($id("ebookFieldEnglishPrice")) $id("ebookFieldEnglishPrice").value = Number(pe.price) || 0;
    if ($id("ebookFieldEnglishOrig")) $id("ebookFieldEnglishOrig").value = Number(pe.originalPrice) || 0;
    if ($id("ebookFieldComboAvail")) $id("ebookFieldComboAvail").checked = pc.available === true;
    if ($id("ebookFieldComboPrice")) $id("ebookFieldComboPrice").value = Number(pc.price) || 0;
    if ($id("ebookFieldComboOrig")) $id("ebookFieldComboOrig").value = Number(pc.originalPrice) || 0;
    renderEbookSections();
    renderEbookCoverPreview();
  }

  function renderEbookSections() {
    const wrap = $id("ebookSectionsWrap");
    if (!wrap || !ebookEditing) return;
    wrap.innerHTML = "";
    const sections = Array.isArray(ebookEditing.sections) ? ebookEditing.sections : [];
    if (sections.length === 0) {
      wrap.innerHTML = '<p class="muted-text" style="margin-bottom: 10px;">No sections yet. Click "Add Section".</p>';
      return;
    }
    sections.forEach(function (s, i) {
      const card = document.createElement("div");
      card.className = "editor-question";
      card.style.marginBottom = "10px";
      card.innerHTML =
        '<div class="editor-question-head">' +
          '<span class="editor-question-label">Section ' + (i + 1) + ' — ' + esc(s.type || "text") + '</span>' +
          '<button type="button" class="editor-remove-btn" data-rm="' + i + '">Remove</button>' +
        '</div>' +
        '<div class="form-field">' +
          '<label class="form-label">Type</label>' +
          '<select class="form-input" data-fld="type" data-idx="' + i + '">' +
            '<option value="h2"' + (s.type === "h2" ? " selected" : "") + '>Heading (H2)</option>' +
            '<option value="h3"' + (s.type === "h3" ? " selected" : "") + '>Subheading (H3)</option>' +
            '<option value="p"' + (s.type === "p" ? " selected" : "") + '>Paragraph</option>' +
            '<option value="list"' + (s.type === "list" ? " selected" : "") + '>Bullet list</option>' +
            '<option value="numlist"' + (s.type === "numlist" ? " selected" : "") + '>Numbered list</option>' +
            '<option value="highlight"' + (s.type === "highlight" ? " selected" : "") + '>Highlight box</option>' +
            '<option value="image"' + (s.type === "image" ? " selected" : "") + '>Image</option>' +
          '</select>' +
        '</div>' +
        '<div class="form-field">' +
          '<label class="form-label">Content' + (s.type === "list" || s.type === "numlist" ? " (one item per line)" : s.type === "image" ? " (image path)" : "") + '</label>' +
          '<textarea class="form-input" style="height: auto; min-height: 70px; padding: 8px 10px; font-size: 13px; line-height: 1.5; resize: vertical;" data-fld="content" data-idx="' + i + '">' + esc(s.content || "") + '</textarea>' +
        '</div>';
      wrap.appendChild(card);
    });
    wrap.querySelectorAll("[data-rm]").forEach(function (b) {
      b.addEventListener("click", function () {
        const idx = Number(b.getAttribute("data-rm"));
        ebookEditing.sections.splice(idx, 1);
        renderEbookSections();
      });
    });
    wrap.querySelectorAll("[data-fld]").forEach(function (el) {
      el.addEventListener("input", function () {
        const idx = Number(el.getAttribute("data-idx"));
        const fld = el.getAttribute("data-fld");
        if (ebookEditing.sections[idx]) {
          ebookEditing.sections[idx][fld] = el.value;
        }
      });
      el.addEventListener("change", function () {
        if (el.getAttribute("data-fld") === "type") renderEbookSections();
      });
    });
  }

  function renderEbookCoverPreview() {
    const wrap = $id("ebookCoverPreview");
    if (!wrap) return;
    const p = ebookEditing && ebookEditing.coverPath ? ebookEditing.coverPath : "";
    if (!p) { wrap.innerHTML = '<p class="muted-text" style="font-size: 12px;">No cover uploaded.</p>'; return; }
    wrap.innerHTML = '<img src="' + esc(p) + '" alt="Cover" style="max-width: 200px; border-radius: 8px; border: 1px solid #e7e7e7;" onerror="this.parentNode.innerHTML=\'<p class=form-error>Image not found at path</p>\';">';
  }

  async function uploadEbookCover(file) {
    if (!file) return;
    const allowed = ["image/jpeg", "image/jpg", "image/png", "image/webp"];
    if (allowed.indexOf(file.type) === -1) { toast("Only JPG, PNG, WebP allowed", "error"); return; }
    if (file.size > 120 * 1024) { toast("Image must be under 120KB (yours: " + Math.round(file.size / 1024) + "KB)", "error"); return; }

    const filenameInput = $id("ebookFieldCoverName");
    let filename = (filenameInput && filenameInput.value.trim()) || file.name.replace(/[^a-zA-Z0-9_.-]/g, "_");
    if (!/\.(jpg|jpeg|png|webp)$/i.test(filename)) filename += ".jpg";

    const progress = $id("ebookUploadProgress");
    if (progress) progress.textContent = "Uploading…";

    const reader = new FileReader();
    reader.onload = async function () {
      try {
        const b64 = String(reader.result).split(",")[1];
        const res = await request("/admin/github/upload", {
          method: "POST",
          body: JSON.stringify({ filename: filename, content: b64 })
        });
        ebookEditing.coverPath = res.path;
        const cf = $id("ebookFieldCover");
        if (cf) cf.value = res.path;
        renderEbookCoverPreview();
        if (progress) progress.textContent = "Uploaded: " + res.path + (res.overwritten ? " (overwritten)" : "");
        toast("Cover uploaded", "success");
      } catch (err) {
        if (progress) progress.textContent = "";
        toast(err.message || "Upload failed", "error");
      }
    };
    reader.readAsDataURL(file);
  }

  async function saveEbook() {
    const errEl = $id("ebookEditorError");
    if (errEl) errEl.hidden = true;
    const featuresEl = $id("ebookFieldFeatures");
    const sampleEl = $id("ebookFieldSampleUrl");
    const featuresArr = (featuresEl ? featuresEl.value : "")
      .split("\n").map(function (s) { return s.trim(); }).filter(function (s) { return s.length > 0; });
    const sampleUrlVal = (sampleEl ? sampleEl.value : "").trim();
    const payload = {
      id: $id("ebookFieldId").value.trim(),
      title: $id("ebookFieldTitle").value.trim(),
      slug: $id("ebookFieldSlug").value.trim(),
      description: $id("ebookFieldDesc").value.trim(),
      price: Number($id("ebookFieldPrice").value) || 0,
      originalPrice: Number($id("ebookFieldOrigPrice").value) || 0,
      category: $id("ebookFieldCategory").value.trim(),
      coverPath: $id("ebookFieldCover").value.trim(),
      displayOrder: Number($id("ebookFieldOrder").value) || 0,
      features: featuresArr,
      sampleUrl: sampleUrlVal,
      pdfOptions: {
        assamese: {
          available: $id("ebookFieldAssameseAvail") ? $id("ebookFieldAssameseAvail").checked : false,
          price: Number($id("ebookFieldAssamesePrice")?.value) || 0,
          originalPrice: Number($id("ebookFieldAssameseOrig")?.value) || 0
        },
        english: {
          available: $id("ebookFieldEnglishAvail") ? $id("ebookFieldEnglishAvail").checked : false,
          price: Number($id("ebookFieldEnglishPrice")?.value) || 0,
          originalPrice: Number($id("ebookFieldEnglishOrig")?.value) || 0
        },
        combo: {
          available: $id("ebookFieldComboAvail") ? $id("ebookFieldComboAvail").checked : false,
          price: Number($id("ebookFieldComboPrice")?.value) || 0,
          originalPrice: Number($id("ebookFieldComboOrig")?.value) || 0
        }
      },
      sections: ebookEditing.sections || []
    };
    if (!payload.id || !payload.title) {
      if (errEl) { errEl.textContent = "ID and Title required"; errEl.hidden = false; }
      return;
    }
    const btn = $id("ebookSaveBtn");
    if (btn) btn.disabled = true;
    try {
      const isNew = !ebookEditing.id;
      if (isNew) {
        await request("/admin/ebooks", { method: "POST", body: JSON.stringify(payload) });
      } else {
        await request("/admin/ebooks/" + encodeURIComponent(ebookEditing.id), { method: "PUT", body: JSON.stringify(payload) });
      }
      toast("Ebook saved", "success");
      ebookEditing = null;
      setEbookTab("list");
      loadEbooksAdmin();
    } catch (err) {
      if (err.status === 401) return showLogin();
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  (function wireEbookUI() {
    const newBtn = $id("ebookNewBtn");
    if (newBtn) newBtn.addEventListener("click", function () { openEbookEditor(null); });

    const backBtn = $id("ebookBackBtn");
    if (backBtn) backBtn.addEventListener("click", function () {
      ebookEditing = null;
      setEbookTab("list");
    });

    const saveBtn = $id("ebookSaveBtn");
    if (saveBtn) saveBtn.addEventListener("click", saveEbook);

    const addSec = $id("ebookAddSectionBtn");
    if (addSec) addSec.addEventListener("click", function () {
      if (!ebookEditing) return;
      ebookEditing.sections = ebookEditing.sections || [];
      ebookEditing.sections.push({ type: "p", content: "" });
      renderEbookSections();
    });

    const coverFile = $id("ebookCoverFile");
    if (coverFile) coverFile.addEventListener("change", function (e) {
      if (e.target.files && e.target.files[0]) uploadEbookCover(e.target.files[0]);
    });
  })();

  const tabEbooksEl = $id("tabEbooks");
  if (tabEbooksEl) {
    tabEbooksEl.addEventListener("click", function () {
      if (panelEbooks) panelEbooks.hidden = false;
      if (panelTests) panelTests.hidden = true;
      if (panelUsers) panelUsers.hidden = true;
      if (panelLive) panelLive.hidden = true;
      if (panelPremium) panelPremium.hidden = true;
      if (panelSettings) panelSettings.hidden = true;
      loadEbooksAdmin();
    });
  }

  /* ========== END EBOOK ADMIN MODULE ========== */
    /* ═══════════════════════════════════════════════════════════
     EBOOK WHATSAPP SETTINGS — load + save
     ═══════════════════════════════════════════════════════════ */

  async function loadEbookWhatsappSettings() {
    try {
      const res = await request("/admin/ebook-whatsapp");
      const numEl = $id("ebookWhatsappNumber");
      const tplEl = $id("ebookWhatsappTemplate");
      if (numEl && res.whatsapp) numEl.value = res.whatsapp;
      if (tplEl && res.messageTemplate) tplEl.value = res.messageTemplate;
    } catch (e) {}
  }

  async function saveEbookWhatsappSettings() {
    const errEl = $id("ebookWhatsappError");
    const btn = $id("saveEbookWhatsappBtn");
    if (errEl) errEl.hidden = true;
    const num = ($id("ebookWhatsappNumber")?.value || "").trim();
    const tpl = ($id("ebookWhatsappTemplate")?.value || "").trim();
    if (num && !/^[0-9]{10,15}$/.test(num)) {
      if (errEl) { errEl.textContent = "WhatsApp number must be 10-15 digits"; errEl.hidden = false; }
      return;
    }
    if (btn) btn.disabled = true;
    try {
      await request("/admin/ebook-whatsapp", {
        method: "PUT",
        body: JSON.stringify({ whatsapp: num, messageTemplate: tpl })
      });
      toast("WhatsApp settings saved", "success");
    } catch (e) {
      if (errEl) { errEl.textContent = e.message || "Save failed"; errEl.hidden = false; }
    } finally { if (btn) btn.disabled = false; }
  }

  // Load on settings tab open
  const __origLoadSettings = loadSettings;
  // (loadSettings is defined earlier as async function, can't reassign easily)
  // Instead, hook into DOMContentLoaded and tab click
  document.addEventListener("DOMContentLoaded", () => {
    const saveBtn = $id("saveEbookWhatsappBtn");
    if (saveBtn) saveBtn.addEventListener("click", saveEbookWhatsappSettings);
  });

  // Ensure load runs when Settings panel becomes visible
  if (typeof MutationObserver !== "undefined") {
    const panelSettings = $id("panelSettings");
    if (panelSettings) {
      const obs = new MutationObserver(() => {
        if (!panelSettings.hidden) loadEbookWhatsappSettings();
      });
      obs.observe(panelSettings, { attributes: true, attributeFilter: ["hidden"] });
    }
  }

})();
