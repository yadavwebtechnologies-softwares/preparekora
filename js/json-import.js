"use strict";
(function () {
  const MAIN_API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";
  const TOKEN_KEY = "pk_admin_id_token";
  const REFRESH_KEY = "pk_admin_refresh_token";

  function $(id) { return document.getElementById(id); }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function getRefresh() { try { return localStorage.getItem(REFRESH_KEY) || ""; } catch (e) { return ""; } }

  let refreshing = null;
  async function refreshToken() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const rt = getRefresh();
      if (!rt) throw new Error("No refresh token");
      const r = await fetch(MAIN_API + "/refresh", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refreshToken: rt }) });
      if (!r.ok) throw new Error("Refresh failed");
      const d = await r.json();
      if (d.idToken) try { localStorage.setItem(TOKEN_KEY, d.idToken); } catch (e) {}
      if (d.refreshToken) try { localStorage.setItem(REFRESH_KEY, d.refreshToken); } catch (e) {}
      return d.idToken;
    })();
    try { return await refreshing; } finally { refreshing = null; }
  }

  async function callApi(base, path, opts) {
    opts = opts || {};
    const h = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, opts.headers || {});
    const tk = getToken();
    if (tk) h.Authorization = "Bearer " + tk;
    let res = await fetch(base + path, { method: opts.method || "GET", headers: h, body: opts.body });
    if (res.status === 401) {
      try {
        const nt = await refreshToken();
        h.Authorization = "Bearer " + nt;
        res = await fetch(base + path, { method: opts.method || "GET", headers: h, body: opts.body });
      } catch (e) { throw new Error("Session expired"); }
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error((data && data.error) || ("HTTP " + res.status));
    return data;
  }

  /* ─── Schemas per module ─── */

  const SCHEMAS = {
    exams: {
      title: "Import Exams",
      endpoint: (item) => HOME_API + "/admin/home/exams",
      method: "POST",
      required: ["name"],
      example: [
        { name: "ADRE", displayName: "Assam Direct Recruitment", displayNameAs: "অসম প্ৰত্যক্ষ নিযুক্তি", subtitle: "Grade III & IV", subtitleAs: "শ্ৰেণী III আৰু IV", description: "Prepare with mock tests", descriptionAs: "মক টেষ্টৰ সৈতে প্ৰস্তুতি চলাওক", icon: "adre", order: 1, active: true }
      ],
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Item must be object";
        if (!item.name || !String(item.name).trim()) return "name required";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "exams" } }))
    },
    subjects: {
      title: "Import Subjects",
      endpoint: (item) => HOME_API + "/admin/home/subjects",
      method: "POST",
      required: ["name"],
      example: [
        { name: "Mathematics", subtitle: "Quantitative aptitude", icon: "math", order: 1, active: true }
      ],
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Item must be object";
        if (!item.name || !String(item.name).trim()) return "name required";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "subjects" } }))
    },
    organizations: {
      title: "Import Organizations",
      endpoint: (item) => HOME_API + "/admin/home/organizations",
      method: "POST",
      required: ["name"],
      example: [
        { name: "APSC", subtitle: "Exams and practice", icon: "apsc", order: 1, active: true }
      ],
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Item must be object";
        if (!item.name || !String(item.name).trim()) return "name required";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "organizations" } }))
    },
    currentAffairs: {
      title: "Import Current Affairs",
      endpoint: () => MAIN_API + "/admin/current-affairs",
      method: "POST",
      required: ["titleEn or titleAs", "bodyEn or bodyAs"],
      example: [
        { titleEn: "Assam Budget 2026", titleAs: "অসম বাজেট ২০২৬", bodyEn: "Full English body...", bodyAs: "সম্পূৰ্ণ অসমীয়া সমল...", category: "assam", displayOrder: 1, status: "draft" }
      ],
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Item must be object";
        const te = (item.titleEn || "").trim(), ta = (item.titleAs || "").trim();
        if (!te && !ta) return "titleEn or titleAs required";
        const be = (item.bodyEn || "").trim(), ba = (item.bodyAs || "").trim();
        if (!be && !ba) return "bodyEn or bodyAs required";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "currentAffairs" } }))
    },
    ebooks: {
      title: "Import Ebooks",
      endpoint: () => MAIN_API + "/admin/ebooks",
      method: "POST",
      required: ["id", "title"],
      example: [
        { id: "adre-guide-2027", title: "ADRE 3.0 Complete Study Material", titleAs: "ADRE ৩.০ সম্পূৰ্ণ অধ্যয়ন সামগ্ৰী", description: "Complete guide...", price: 49, originalPrice: 99, category: "ADRE", coverPath: "assets/images/ebooks/adre.webp", features: ["Complete mock tests", "Detailed solutions"], sampleUrl: "https://example.com/sample.pdf", pdfOptions: { assamese: { price: 49, originalPrice: 99, available: true }, english: { price: 49, originalPrice: 99, available: true }, combo: { price: 79, originalPrice: 198, available: true } }, status: "draft" }
      ],
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Item must be object";
        if (!item.id || !String(item.id).trim()) return "id required";
        if (!item.title || !String(item.title).trim()) return "title required";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "ebooks" } }))
    },
    tests: {
      title: "Import Tests",
      endpoint: () => MAIN_API + "/admin/tests",
      method: "POST",
      required: ["title", "minutes", "questions"],
      example: {
        title: "ADRE Mock Test 1",
        titleAs: "এডিআৰই মক টেষ্ট ১",
        exam: "ADRE",
        examAs: "এডিআৰই",
        minutes: 30,
        hideResult: false,
        questions: [
          {
            q: "What is the capital of Assam?",
            qAs: "অসমৰ ৰাজধানী কোন?",
            options: ["Guwahati", "Dispur", "Jorhat", "Tezpur"],
            optionsAs: ["গুৱাহাটী", "দিছপুৰ", "যোৰহাট", "তেজপুৰ"],
            answer: 1,
            hint: "The capital is a planned city.",
            hintAs: "ৰাজধানীখন এটা পৰিকল্পিত চহৰ।"
          }
        ]
      },
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Test must be object";
        if (!item.title || !String(item.title).trim()) return "title required";
        const m = Number(item.minutes);
        if (!Number.isInteger(m) || m < 1 || m > 180) return "minutes must be integer 1-180";
        if (!Array.isArray(item.questions) || item.questions.length === 0) return "questions array required";
        for (let i = 0; i < item.questions.length; i++) {
          const q = item.questions[i];
          if (!q.q || !String(q.q).trim()) return "Q" + (i + 1) + " text required";
          if (!Array.isArray(q.options) || q.options.length !== 4) return "Q" + (i + 1) + " 4 options required";
          if (q.options.some(o => !String(o || "").trim())) return "Q" + (i + 1) + " all options non-empty";
          if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer > 3) return "Q" + (i + 1) + " answer 0-3";
        }
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "tests" } }))
    },
    settings: {
      title: "Import Settings",
      endpoint: () => MAIN_API + "/settings",
      method: "PUT",
      single: true,
      required: [],
      example: {
        dailyTrialQuota: 3,
        assameseFont: "jyotirupa",
        gatingEnabled: true,
        analyticsEnabled: true,
        customization: { fontSize: "14px", fontWeight: "400", fontFamily: "", fontBold: "700" }
      },
      validate: (item) => {
        if (!item || typeof item !== "object" || Array.isArray(item)) return "Settings must be object";
        return null;
      },
      refresh: () => window.dispatchEvent(new CustomEvent("pk:import-refresh", { detail: { module: "settings" } }))
    }
  };

  /* ─── Modal ─── */

  function ensureModal() {
    if ($("pkJsonImportOverlay")) return;
    const o = document.createElement("div");
    o.className = "modal-overlay";
    o.id = "pkJsonImportOverlay";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-modal", "true");
    o.setAttribute("aria-hidden", "true");
    o.innerHTML =
      '<div class="modal import-modal">' +
        '<h2 id="pkJsonImportTitle" style="margin:0 0 12px;font-size:18px;font-weight:700;">Import JSON</h2>' +
        '<p class="muted-text" id="pkJsonImportSub" style="margin:0 0 14px;">Paste a JSON array or object matching the schema.</p>' +
        '<details class="import-format" open>' +
          '<summary>Example JSON</summary>' +
          '<pre class="import-format-code" id="pkJsonImportExample"></pre>' +
        '</details>' +
        '<div class="form-field" style="margin-top:16px;">' +
          '<label for="pkJsonImportInput" class="form-label">JSON</label>' +
          '<textarea id="pkJsonImportInput" class="import-textarea" rows="12" spellcheck="false" autocomplete="off"></textarea>' +
          '<p class="form-error" id="pkJsonImportError" hidden></p>' +
          '<p class="form-hint" id="pkJsonImportProgress" hidden></p>' +
        '</div>' +
        '<div class="modal-actions">' +
          '<button class="btn" id="pkJsonImportCancel" type="button">Cancel</button>' +
          '<button class="btn btn-primary" id="pkJsonImportConfirm" type="button">Import</button>' +
        '</div>' +
      '</div>';
    document.body.appendChild(o);
    o.addEventListener("click", e => { if (e.target === o) closeModal(); });
    $("pkJsonImportCancel").addEventListener("click", closeModal);
    $("pkJsonImportConfirm").addEventListener("click", handleImport);
  }

  /* ─── Mode picker (LaTeX / Non-LaTeX) ─── */

  let currentType = null;
  let currentLatexMode = false;
  let modePickerCallback = null;

  function ensureModePicker() {
    if ($("pkJsonImportModeOverlay")) return;
    const o = document.createElement("div");
    o.className = "modal-overlay";
    o.id = "pkJsonImportModeOverlay";
    o.setAttribute("role", "dialog");
    o.setAttribute("aria-modal", "true");
    o.setAttribute("aria-hidden", "true");
    o.innerHTML =
      '<div class="modal" style="max-width:520px;">' +
        '<h2 style="margin:0 0 8px;font-size:18px;font-weight:700;">Choose Import Mode</h2>' +
        '<p class="muted-text" style="margin:0 0 18px;">Select how mathematical expressions should be handled in this test.</p>' +
        '<div style="display:flex;flex-direction:column;gap:10px;margin-bottom:18px;">' +
          '<button class="btn" id="pkImportModeNonLatex" type="button" style="justify-content:flex-start;text-align:left;padding:14px 16px;height:auto;flex-direction:column;align-items:flex-start;gap:4px;display:flex;">' +
            '<span style="font-weight:700;font-size:14px;">Non-LaTeX (Existing Format)</span>' +
            '<span style="font-size:12px;color:var(--muted);font-weight:400;">Plain text — same as current behaviour</span>' +
          '</button>' +
          '<button class="btn" id="pkImportModeLatex" type="button" style="justify-content:flex-start;text-align:left;padding:14px 16px;height:auto;flex-direction:column;align-items:flex-start;gap:4px;display:flex;">' +
            '<span style="font-weight:700;font-size:14px;">LaTeX (Mathematical Rendering)</span>' +
            '<span style="font-size:12px;color:var(--muted);font-weight:400;">Supports inline \\(…\\) and display \\[…\\] via KaTeX</span>' +
          '</button>' +
        '</div>' +
        '<div class="modal-actions"><button class="btn" id="pkImportModeCancel" type="button">Cancel</button></div>' +
      '</div>';
    document.body.appendChild(o);
    o.addEventListener("click", function (e) { if (e.target === o) closeModePicker(); });
    $("pkImportModeCancel").addEventListener("click", function () {
      modePickerCallback = null;
      closeModePicker();
    });
    $("pkImportModeNonLatex").addEventListener("click", function () {
      currentLatexMode = false;
      closeModePicker();
      const cb = modePickerCallback;
      modePickerCallback = null;
      if (cb) { cb(false); return; }
      openModal("tests");
    });
    $("pkImportModeLatex").addEventListener("click", function () {
      currentLatexMode = true;
      closeModePicker();
      const cb = modePickerCallback;
      modePickerCallback = null;
      if (cb) { cb(true); return; }
      openModal("tests");
    });
  }

  function openModePicker() {
    ensureModePicker();
    $("pkJsonImportModeOverlay").classList.add("open");
    $("pkJsonImportModeOverlay").setAttribute("aria-hidden", "false");
  }

  function closeModePicker() {
    const o = $("pkJsonImportModeOverlay");
    if (o) { o.classList.remove("open"); o.setAttribute("aria-hidden", "true"); }
  }

  function openModal(type) {
    if (!SCHEMAS[type]) { alert("Unknown import type: " + type); return; }
    ensureModal();
    currentType = type;
    const schema = SCHEMAS[type];
    $("pkJsonImportTitle").textContent = schema.title;
    if (type === "tests") {
      const modeLabel = currentLatexMode ? "LaTeX (KaTeX rendering)" : "Non-LaTeX (plain text — existing behaviour)";
      $("pkJsonImportSub").textContent = "Paste a JSON " + (schema.single ? "object" : "array") + " matching the schema below. Mode: " + modeLabel + ".";
      if (currentLatexMode) {
        $("pkJsonImportExample").textContent = JSON.stringify({
          title: "ADRE Mock Test 1",
          titleAs: "এডিআৰই মক টেষ্ট ১",
          exam: "ADRE",
          examAs: "এডিআৰই",
          minutes: 30,
          hideResult: false,
          questions: [{
            direction: "",
            q: "Simplify: \\(\\frac{3}{4}+\\frac{5}{8}\\).",
            qAs: "সৰল কৰা: \\(\\frac{3}{4}+\\frac{5}{8}\\)।",
            options: ["\\(\\frac{7}{8}\\)", "\\(\\frac{9}{8}\\)", "\\(\\frac{11}{8}\\)", "\\(\\frac{13}{8}\\)"],
            optionsAs: ["\\(\\frac{7}{8}\\)", "\\(\\frac{9}{8}\\)", "\\(\\frac{11}{8}\\)", "\\(\\frac{13}{8}\\)"],
            answer: 2,
            hint: "Convert both fractions to a common denominator.",
            hintAs: "দুয়োটা ভগ্নাংশৰ হৰ একে কৰা।"
          }]
        }, null, 2);
      } else {
        $("pkJsonImportExample").textContent = JSON.stringify(schema.example, null, 2);
      }
    } else {
      $("pkJsonImportSub").textContent = "Paste a JSON " + (schema.single ? "object" : "array") + " matching the schema below.";
      $("pkJsonImportExample").textContent = JSON.stringify(schema.example, null, 2);
    }
    $("pkJsonImportInput").value = "";
    $("pkJsonImportError").hidden = true;
    $("pkJsonImportProgress").hidden = true;
    $("pkJsonImportOverlay").classList.add("open");
    $("pkJsonImportOverlay").setAttribute("aria-hidden", "false");
    setTimeout(() => $("pkJsonImportInput").focus(), 50);
  }

  function closeModal() {
    const o = $("pkJsonImportOverlay");
    if (o) { o.classList.remove("open"); o.setAttribute("aria-hidden", "true"); }
    currentType = null;
  }

  function showError(msg) {
    const e = $("pkJsonImportError");
    e.textContent = msg;
    e.hidden = false;
  }

  async function handleImport() {
    if (!currentType) return;
    const schema = SCHEMAS[currentType];
    $("pkJsonImportError").hidden = true;
    const raw = $("pkJsonImportInput").value.trim();
    if (!raw) return showError("Paste JSON first.");

    let parsed;
    try { parsed = JSON.parse(raw); }
    catch (e) { return showError("Invalid JSON — check syntax."); }

    let items;
    if (schema.single) {
      items = [parsed];
    } else if (Array.isArray(parsed)) {
      items = parsed;
    } else if (parsed && typeof parsed === "object" && Array.isArray(parsed.items)) {
      items = parsed.items;
    } else {
      items = [parsed];
    }

    if (items.length === 0) return showError("Nothing to import.");

    const validItems = [];
    const errors = [];
    items.forEach((item, i) => {
      const err = schema.validate(item);
      if (err) errors.push("Item " + (i + 1) + ": " + err);
      else validItems.push(item);
    });

    if (errors.length > 0) return showError("Validation errors:\n" + errors.slice(0, 5).join("\n"));

    const btn = $("pkJsonImportConfirm");
    const prog = $("pkJsonImportProgress");
    btn.disabled = true;
    prog.hidden = false;

    let success = 0, failed = 0;
    const failReasons = [];

    for (let i = 0; i < validItems.length; i++) {
      const item = validItems[i];
      prog.textContent = "Importing " + (i + 1) + " / " + validItems.length + "…";
      try {
        const ep = typeof schema.endpoint === "function" ? schema.endpoint(item) : schema.endpoint;
        const isHome = ep.indexOf("preparekora-home-api") !== -1;
        const apiBase = isHome ? HOME_API : MAIN_API;
        const path = isHome ? ep.replace(HOME_API, "") : ep.replace(MAIN_API, "");
        let payload = item;
        if (currentType === "tests") {
          payload = Object.assign({}, item);
          if (currentLatexMode === true) payload.latexMode = true;
          else delete payload.latexMode;
        }
        await callApi(apiBase, path, {
          method: schema.method,
          body: JSON.stringify(payload)
        });
        success++;
      } catch (e) {
        failed++;
        failReasons.push("Item " + (i + 1) + ": " + (e.message || "Error"));
      }
    }

    btn.disabled = false;
    prog.hidden = true;

    if (failed === 0) {
      alert("Imported " + success + " item(s) successfully.");
      try { schema.refresh && schema.refresh(); } catch (e) {}
      closeModal();
    } else {
      alert("Imported " + success + ", failed " + failed + ".\n\n" + failReasons.slice(0, 5).join("\n"));
    }
  }

  /* ─── Button injection into admin modules ─── */

  function injectButton(targetSelector, type, label) {
    const host = document.querySelector(targetSelector);
    if (!host) return;
    if (host.querySelector('[data-pk-json-import="' + type + '"]')) return;
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "btn btn-sm";
    btn.setAttribute("data-pk-json-import", type);
    btn.textContent = label || "Import JSON";
    btn.addEventListener("click", () => openModal(type));
    host.appendChild(btn);
  }

  function injectAllButtons() {
    function addImportButton(targetId, type, label, position) {
      const target = $(targetId);
      if (!target || !target.parentNode) return;
      const parent = target.parentNode;
      if (parent.querySelector('[data-pk-json-import="' + type + '"]')) return;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-sm";
      btn.setAttribute("data-pk-json-import", type);
      btn.textContent = label || "Import JSON";
      btn.addEventListener("click", () => openModal(type));
      if (position === "before") {
        parent.insertBefore(btn, target);
      } else {
        target.insertAdjacentElement("afterend", btn);
      }
    }

    // Home modules — dynamically rendered
    const homeArea = $("homeContentArea");
    if (homeArea) {
      const injectHomeButtons = () => {
        addImportButton("homeNewOrg", "organizations", "Import Orgs");
        addImportButton("homeNewSub", "subjects", "Import Subjects");
        addImportButton("homeNewExam", "exams", "Import Exams");
      };
      injectHomeButtons();
      const mo = new MutationObserver(injectHomeButtons);
      mo.observe(homeArea, { childList: true, subtree: true });
    }

    // Current Affairs
    addImportButton("caNewBtn", "currentAffairs", "Import CA");

    // Ebooks
    addImportButton("ebookNewBtn", "ebooks", "Import Ebooks");

    // Settings
    addImportButton("saveNameBtn", "settings", "Import Settings");
  }

  document.addEventListener("DOMContentLoaded", () => {
    setTimeout(injectAllButtons, 800);
  });

  window.PK_JSON_IMPORT = { open: function (type) {
    if (type === "tests") openModePicker();
    else openModal(type);
  }, chooseMode: function (cb) {
    modePickerCallback = cb;
    ensureModePicker();
    $("pkJsonImportModeOverlay").classList.add("open");
    $("pkJsonImportModeOverlay").setAttribute("aria-hidden", "false");
  } };
})();
