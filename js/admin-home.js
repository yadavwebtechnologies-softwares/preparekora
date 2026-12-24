"use strict";
(function () {
  const HOME_API = "https://preparekora-home-api.yadavsubba2003.workers.dev";
  const MAIN_API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const TOKEN_KEY = "pk_admin_id_token";
  const REFRESH_KEY = "pk_admin_refresh_token";
  const getToken = () => { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } };
  const getRefresh = () => { try { return localStorage.getItem(REFRESH_KEY) || ""; } catch (e) { return ""; } };

  let refreshing = null;
  async function refreshAccess() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const rt = getRefresh();
      if (!rt) throw new Error("No refresh token");
      const res = await fetch(MAIN_API + "/refresh", {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refreshToken: rt })
      }).catch(() => null);
      if (!res || !res.ok) throw new Error("Refresh failed");
      const data = await res.json();
      if (data.idToken) try { localStorage.setItem(TOKEN_KEY, data.idToken); } catch (e) {}
      if (data.refreshToken) try { localStorage.setItem(REFRESH_KEY, data.refreshToken); } catch (e) {}
      return data.idToken;
    })();
    try { return await refreshing; } finally { refreshing = null; }
  }

  async function api(path, opts) {
    opts = opts || {};
    const headers = Object.assign({ "Accept": "application/json" }, opts.headers || {});
    if (opts.body) headers["Content-Type"] = "application/json";
    let token = getToken();
    if (token && !opts.noAuth) headers["Authorization"] = "Bearer " + token;
    let res = await fetch(HOME_API + path, { method: opts.method || "GET", headers, body: opts.body });
    if (res.status === 401 && !opts.noAuth) {
      try {
        token = await refreshAccess();
        headers["Authorization"] = "Bearer " + token;
        res = await fetch(HOME_API + path, { method: opts.method || "GET", headers, body: opts.body });
      } catch (e) { throw { status: 401, message: "Session expired" }; }
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) throw { status: res.status, message: (data && data.error) || ("HTTP " + res.status) };
    return data;
  }

  async function fetchPublishedTests() {
    try {
      let res = await fetch(MAIN_API + "/admin/tests", {
        headers: { Authorization: "Bearer " + getToken(), Accept: "application/json" }
      });
      if (res.status === 401) {
        try {
          const newToken = await refreshAccess();
          res = await fetch(MAIN_API + "/admin/tests", {
            headers: { Authorization: "Bearer " + newToken, Accept: "application/json" }
          });
        } catch (e) { return []; }
      }
      if (!res.ok) return [];
      const data = await res.json().catch(() => null);
      return Array.isArray(data && data.tests) ? data.tests.filter(t => t.status === "published") : [];
    } catch (e) { return []; }
  }

  function slugifyName(name) {
    return String(name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  }

  function freeTestSelectHTML(id, currentId, tests, filterFn) {
    const opts = [{ value: "", label: "— None (no free test selected) —" }];
    const list = filterFn ? tests.filter(filterFn) : tests;
    list.forEach(t => {
      opts.push({ value: t.id, label: (t.title || "Untitled") + " (" + (t.questionCount || 0) + "Q)" });
    });
    if (currentId && !opts.some(o => o.value === currentId)) {
      opts.push({ value: currentId, label: "⚠ Current: " + currentId + " (missing/filtered)" });
    }
    return '<div class="form-field"><label class="form-label" for="' + id + '">Free Test (optional)</label>' +
      '<select class="form-input" id="' + id + '">' +
      opts.map(o => '<option value="' + esc(o.value) + '"' + (o.value === (currentId || "") ? " selected" : "") + '>' + esc(o.label) + '</option>').join("") +
      '</select>' +
      '<p class="form-hint">Selected test becomes FREE (no login). Other tests in this category stay premium.</p></div>';
  }

  const toast = (m, k) => {
    const c = document.getElementById("toastContainer");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast" + (k ? " " + k : "");
    el.textContent = m;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  };

  const esc = v => String(v == null ? "" : v).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[c]));
  const $ = id => document.getElementById(id);
  const loading = t => { t.innerHTML = '<div class="empty-state" style="padding:24px;text-align:center;color:var(--muted);">Loading…</div>'; };
  const errTpl = (t, m) => { t.innerHTML = '<div class="empty-state" style="padding:24px;color:#b91c1c;">' + esc(m) + '</div>'; };

  const sectionHeader = (title, actionId, actionLabel, count) =>
    '<div class="admin-header-actions" style="margin-bottom:16px;justify-content:space-between;flex-wrap:wrap;gap:8px;">' +
    '<div><h2 style="margin:0;font-size:15px;font-weight:600;">' + esc(title) + '</h2>' +
    (typeof count === "number" ? '<p class="form-hint" style="margin:4px 0 0;">' + count + ' item' + (count === 1 ? "" : "s") + '</p>' : '') +
    '</div><button class="btn btn-primary btn-sm" id="' + actionId + '" type="button">' + esc(actionLabel) + '</button></div>';

  const rowActions = id =>
    '<div class="admin-test-actions"><button class="btn btn-sm" data-action="edit" data-id="' + esc(id) + '" type="button">Edit</button>' +
    '<button class="btn btn-sm" data-action="delete" data-id="' + esc(id) + '" type="button">Delete</button></div>';

  const itemCard = (item, primary, secondary, isActive, extraMeta) =>
    '<div class="admin-test-card" data-item-id="' + esc(item.id) + '"><div class="admin-test-info">' +
    '<p class="admin-test-title">' + esc(primary) + '</p><div class="admin-test-meta">' +
    '<span class="status-badge ' + (isActive ? "published" : "draft") + '">' + (isActive ? "Active" : "Inactive") + '</span>' +
    (extraMeta || "") +
    (secondary ? '<span>' + esc(secondary) + '</span>' : "") +
    '<span>Order: ' + (Number(item.order) || 0) + '</span></div></div>' + rowActions(item.id) + '</div>';

  function ensureModal() {
    if ($("homeItemOverlay")) return;
    const o = document.createElement("div");
    o.className = "modal-overlay";
    o.id = "homeItemOverlay";
    o.innerHTML = '<div class="modal" style="max-width:520px;"><h2 id="homeItemTitle">Edit</h2><div id="homeItemBody"></div>' +
      '<div class="modal-actions" style="margin-top:16px;"><button class="btn" id="homeItemCancel" type="button">Cancel</button>' +
      '<button class="btn btn-primary" id="homeItemSave" type="button">Save</button></div></div>';
    document.body.appendChild(o);
    o.addEventListener("click", e => { if (e.target === o) closeModal(); });
    $("homeItemCancel").addEventListener("click", closeModal);
    $("homeItemSave").addEventListener("click", () => {
      if (!modalSave) return;
      const b = $("homeItemSave");
      b.disabled = true;
      Promise.resolve(modalSave()).then(closeModal).catch(e => toast((e && e.message) || "Save failed", "error")).finally(() => { b.disabled = false; });
    });
  }
  let modalSave = null;
  function openModal(title, html, onSave) {
    ensureModal();
    $("homeItemTitle").textContent = title;
    $("homeItemBody").innerHTML = html;
    modalSave = onSave;
    $("homeItemOverlay").classList.add("open");
  }
  function closeModal() { $("homeItemOverlay").classList.remove("open"); modalSave = null; }

  const field = (label, id, val, opts) => {
    opts = opts || {};
    return '<div class="form-field"><label class="form-label" for="' + id + '">' + esc(label) + '</label>' +
      '<input class="form-input" id="' + id + '" type="' + (opts.type || "text") + '" value="' + esc(val || "") + '"' +
      (opts.maxlength ? ' maxlength="' + opts.maxlength + '"' : "") +
      (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : "") +
      (opts.min != null ? ' min="' + opts.min + '"' : "") +
      (opts.max != null ? ' max="' + opts.max + '"' : "") + '>' +
      (opts.hint ? '<p class="form-hint">' + esc(opts.hint) + '</p>' : "") + '</div>';
  };
  const area = (label, id, val, opts) => {
    opts = opts || {};
    return '<div class="form-field"><label class="form-label" for="' + id + '">' + esc(label) + '</label>' +
      '<textarea class="form-input" id="' + id + '" rows="' + (opts.rows || 3) + '" style="height:auto;padding:10px 12px;font-size:13px;line-height:1.55;resize:vertical;"' +
      (opts.maxlength ? ' maxlength="' + opts.maxlength + '"' : "") +
      (opts.placeholder ? ' placeholder="' + esc(opts.placeholder) + '"' : "") + '>' + esc(val || "") + '</textarea>' +
      (opts.hint ? '<p class="form-hint">' + esc(opts.hint) + '</p>' : "") + '</div>';
  };
  const select = (label, id, val, choices) =>
    '<div class="form-field"><label class="form-label" for="' + id + '">' + esc(label) + '</label><select class="form-input" id="' + id + '">' +
    choices.map(c => '<option value="' + esc(c.value) + '"' + (c.value === val ? " selected" : "") + '>' + esc(c.label) + '</option>').join("") +
    '</select></div>';
  const checkbox = (label, id, checked) =>
    '<label class="form-field" style="display:flex;align-items:center;gap:10px;cursor:pointer;"><input type="checkbox" id="' + id + '"' +
    (checked ? " checked" : "") + ' style="width:18px;height:18px;accent-color:var(--accent);cursor:pointer;"><span style="font-size:13px;font-weight:500;">' + esc(label) + '</span></label>';

  async function loadOrgs(target) {
    loading(target);
    try {
      const res = await api("/admin/home/organizations");
      const items = Array.isArray(res.items) ? res.items : [];
      let html = sectionHeader("Organizations", "homeNewOrg", "+ New Organization", items.length);
      html += items.length === 0 ? '<div class="empty-state" style="padding:24px;">No organizations yet.</div>' : items.map(it => itemCard(it, it.name, it.subtitle, it.active !== false)).join("");
      target.innerHTML = html;
      $("homeNewOrg").addEventListener("click", () => editOrg(target, null));
      target.querySelectorAll('[data-action="edit"]').forEach(b => b.addEventListener("click", () => editOrg(target, items.find(x => x.id === b.getAttribute("data-id")))));
      target.querySelectorAll('[data-action="delete"]').forEach(b => b.addEventListener("click", () => del(target, "organizations", b.getAttribute("data-id"), loadOrgs)));
    } catch (e) { errTpl(target, e.message || "Load failed"); }
  }
  async function editOrg(target, item) {
    const isNew = !item;
    const d = item || { name: "", subtitle: "", icon: "", order: 0, active: true, freeTestId: "" };
    const tests = await fetchPublishedTests();
    const orgNameLower = (d.name || "").toLowerCase();
    const filterFn = orgNameLower ? (t => (t.exam || "").toLowerCase() === orgNameLower) : null;
    const html = field("Name", "hOrgName", d.name, { maxlength: 80, hint: "e.g. APSC" }) +
      field("Subtitle", "hOrgSub", d.subtitle, { maxlength: 200 }) +
      field("Icon key", "hOrgIcon", d.icon, { maxlength: 120, hint: "Optional" }) +
      field("Order", "hOrgOrder", d.order, { type: "number", min: 0, max: 999 }) +
      freeTestSelectHTML("hOrgFreeTest", d.freeTestId || "", tests, filterFn) +
      checkbox("Active", "hOrgActive", d.active !== false);
    openModal(isNew ? "New Organization" : "Edit Organization", html, async () => {
      const p = { name: $("hOrgName").value.trim(), subtitle: $("hOrgSub").value.trim(), icon: $("hOrgIcon").value.trim(), order: Number($("hOrgOrder").value) || 0, freeTestId: $("hOrgFreeTest").value.trim(), active: $("hOrgActive").checked };
      if (isNew) await api("/admin/home/organizations", { method: "POST", body: JSON.stringify(p) });
      else await api("/admin/home/organizations/" + encodeURIComponent(item.id), { method: "PUT", body: JSON.stringify(p) });
      toast("Saved", "success");
      loadOrgs(target);
    });
  }

  async function loadSubjects(target) {
    loading(target);
    try {
      const res = await api("/admin/home/subjects");
      const items = Array.isArray(res.items) ? res.items : [];
      let html = sectionHeader("Subjects", "homeNewSub", "+ New Subject", items.length);
      html += items.length === 0 ? '<div class="empty-state" style="padding:24px;">No subjects yet.</div>' : items.map(it => itemCard(it, it.name, it.subtitle, it.active !== false)).join("");
      target.innerHTML = html;
      $("homeNewSub").addEventListener("click", () => editSub(target, null));
      target.querySelectorAll('[data-action="edit"]').forEach(b => b.addEventListener("click", () => editSub(target, items.find(x => x.id === b.getAttribute("data-id")))));
      target.querySelectorAll('[data-action="delete"]').forEach(b => b.addEventListener("click", () => del(target, "subjects", b.getAttribute("data-id"), loadSubjects)));
    } catch (e) { errTpl(target, e.message || "Load failed"); }
  }
  async function editSub(target, item) {
    const isNew = !item;
    const d = item || { name: "", subtitle: "", icon: "", order: 0, active: true, freeTestId: "" };
    const tests = await fetchPublishedTests();
    const subSlug = slugifyName(d.name || "");
    const filterFn = subSlug ? (t => (t.subjectId || "") === subSlug) : null;
    const html = field("Name", "hSubName", d.name, { maxlength: 80 }) +
      field("Subtitle", "hSubSub", d.subtitle, { maxlength: 200 }) +
      field("Icon key", "hSubIcon", d.icon, { maxlength: 120 }) +
      field("Order", "hSubOrder", d.order, { type: "number", min: 0, max: 999 }) +
      freeTestSelectHTML("hSubFreeTest", d.freeTestId || "", tests, filterFn) +
      checkbox("Active", "hSubActive", d.active !== false);
    openModal(isNew ? "New Subject" : "Edit Subject", html, async () => {
      const p = { name: $("hSubName").value.trim(), subtitle: $("hSubSub").value.trim(), icon: $("hSubIcon").value.trim(), order: Number($("hSubOrder").value) || 0, freeTestId: $("hSubFreeTest").value.trim(), active: $("hSubActive").checked };
      if (isNew) await api("/admin/home/subjects", { method: "POST", body: JSON.stringify(p) });
      else await api("/admin/home/subjects/" + encodeURIComponent(item.id), { method: "PUT", body: JSON.stringify(p) });
      toast("Saved", "success");
      loadSubjects(target);
    });
  }

  async function loadExams(target) {
    loading(target);
    try {
      const res = await api("/admin/home/exams");
      const items = Array.isArray(res.items) ? res.items : [];
      let html = sectionHeader("Exams", "homeNewExam", "+ New Exam", items.length);
      html += '<p class="form-hint" style="margin:0 0 16px;">Each exam creates a homepage button. Click opens page showing published tests where <code>test.exam</code> matches.</p>';
      if (items.length === 0) html += '<div class="empty-state" style="padding:24px;">No exams yet.</div>';
      else html += items.map(it => {
        const c = typeof it.testCount === "number" ? it.testCount : 0;
        return itemCard(it, it.displayName || it.name, null, it.active !== false,
          '<span>' + c + ' test' + (c === 1 ? "" : "s") + '</span><span>slug: ' + esc(it.slug) + '</span>');
      }).join("");
      target.innerHTML = html;
      $("homeNewExam").addEventListener("click", () => editExam(target, null));
      target.querySelectorAll('[data-action="edit"]').forEach(b => b.addEventListener("click", () => editExam(target, items.find(x => x.id === b.getAttribute("data-id")))));
      target.querySelectorAll('[data-action="delete"]').forEach(b => b.addEventListener("click", () => del(target, "exams", b.getAttribute("data-id"), loadExams)));
    } catch (e) { errTpl(target, e.message || "Load failed"); }
  }
  async function editExam(target, item) {
    const isNew = !item;
    const d = item || { name: "", displayName: "", subtitle: "", description: "", icon: "default", order: 0, active: true, freeTestId: "" };
    const tests = await fetchPublishedTests();
    const examNameLower = (d.name || "").toLowerCase();
    const filterFn = examNameLower ? (t => (t.exam || "").toLowerCase() === examNameLower) : null;
    const html = field("Exam name (must match test.exam)", "hExamName", d.name, { maxlength: 80, hint: "Exact match. Case-insensitive." }) +
      field("Display name", "hExamDisplay", d.displayName, { maxlength: 80 }) +
      field("Subtitle", "hExamSub", d.subtitle, { maxlength: 200 }) +
      area("Description", "hExamDesc", d.description, { maxlength: 1000, rows: 3 }) +
      field("Display name (অসমীয়া)", "hExamDisplayAs", d.displayNameAs, { maxlength: 80 }) +
      field("Subtitle (অসমীয়া)", "hExamSubAs", d.subtitleAs, { maxlength: 200 }) +
      area("Description (অসমীয়া)", "hExamDescAs", d.descriptionAs, { maxlength: 1000, rows: 3 }) +
      field("Icon key", "hExamIcon", d.icon, { maxlength: 120 }) +
      field("Order", "hExamOrder", d.order, { type: "number", min: 0, max: 999 }) +
      freeTestSelectHTML("hExamFreeTest", d.freeTestId || "", tests, filterFn) +
      checkbox("Active", "hExamActive", d.active !== false);
    openModal(isNew ? "New Exam" : "Edit Exam", html, async () => {
      const p = { name: $("hExamName").value.trim(), displayName: $("hExamDisplay").value.trim(), subtitle: $("hExamSub").value.trim(), description: $("hExamDesc").value.trim(), displayNameAs: $("hExamDisplayAs")?.value.trim() || "", subtitleAs: $("hExamSubAs")?.value.trim() || "", descriptionAs: $("hExamDescAs")?.value.trim() || "", icon: $("hExamIcon").value.trim(), order: Number($("hExamOrder").value) || 0, freeTestId: $("hExamFreeTest").value.trim(), active: $("hExamActive").checked };
      if (isNew) await api("/admin/home/exams", { method: "POST", body: JSON.stringify(p) });
      else await api("/admin/home/exams/" + encodeURIComponent(item.id), { method: "PUT", body: JSON.stringify(p) });
      toast("Saved", "success");
      loadExams(target);
    });
  }

  async function loadGeneral(target) {
    loading(target);
    try {
      const d = await api("/admin/home/general");
      let html = '<div class="admin-header-actions" style="margin-bottom:16px;"><h2 style="margin:0;font-size:15px;font-weight:600;">General</h2></div>';
      html += '<div class="card" style="max-width:560px;">';
      html += field("WhatsApp group URL", "hGenWhatsApp", d.whatsappGroupUrl, { maxlength: 500, placeholder: "https://chat.whatsapp.com/..." });
      html += field("Instagram URL", "hGenInstagram", d.instagramUrl, { maxlength: 500, placeholder: "https://www.instagram.com/preparekora.in/" });
      html += area("Homepage About text", "hGenAbout", d.homeAboutText, { maxlength: 2000, rows: 4 });
      html += field("Hero date text", "hGenHero", d.heroDateText, { maxlength: 200, placeholder: "PrepareKora Online Platform" });
      html += '<div class="form-actions" style="margin-top:16px;"><button class="btn btn-primary" id="hGenSave" type="button">Save</button></div>';
      html += '<p class="form-error" id="hGenError" hidden style="margin-top:12px;"></p></div>';
      target.innerHTML = html;
      $("hGenSave").addEventListener("click", async () => {
        const btn = $("hGenSave"), err = $("hGenError");
        if (err) err.hidden = true;
        btn.disabled = true;
        try {
          await api("/admin/home/general", { method: "PUT", body: JSON.stringify({ whatsappGroupUrl: $("hGenWhatsApp").value.trim(), instagramUrl: $("hGenInstagram").value.trim(), homeAboutText: $("hGenAbout").value.trim(), heroDateText: $("hGenHero").value.trim() }) });
          toast("Saved", "success");
        } catch (e) { if (err) { err.textContent = e.message || "Save failed"; err.hidden = false; } }
        finally { btn.disabled = false; }
      });
    } catch (e) { errTpl(target, e.message || "Load failed"); }
  }

  async function del(target, kind, id, refresh) {
    if (!id || !window.confirm("Delete this item permanently?")) return;
    try {
      await api("/admin/home/" + kind + "/" + encodeURIComponent(id), { method: "DELETE" });
      toast("Deleted", "success");
      refresh(target);
    } catch (e) { toast(e.message || "Delete failed", "error"); }
  }

  const TABS = { orgs: loadOrgs, subjects: loadSubjects, exams: loadExams, general: loadGeneral };
  let cur = "orgs";
  function setSub(name) {
    if (!TABS[name]) return;
    cur = name;
    document.querySelectorAll("[data-home-tab]").forEach(b => {
      const a = b.getAttribute("data-home-tab") === name;
      b.classList.toggle("is-active", a);
      b.setAttribute("aria-selected", String(a));
    });
    const area = $("homeContentArea");
    if (area) TABS[name](area);
  }
  document.addEventListener("click", e => {
    const sub = e.target.closest("[data-home-tab]");
    if (sub) { setSub(sub.getAttribute("data-home-tab")); return; }
    const homeTab = e.target.closest("#tabHome");
    if (homeTab) {
      const ph = $("panelHome");
      if (!ph) return;
      ["panelTests","panelUsers","panelLive","panelPremium","panelEbooks","panelSettings"].forEach(id => {
        const p = document.getElementById(id);
        if (p) p.hidden = true;
      });
      ph.hidden = false;
      document.querySelectorAll(".admin-tab[id]").forEach(t => {
        if (t.hasAttribute("data-home-tab")) return;
        const active = t.id === "tabHome";
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      setSub(cur);
      return;
    }
    const otherTab = e.target.closest(".admin-tab[id]");
    if (otherTab && otherTab.id !== "tabHome" && !otherTab.hasAttribute("data-home-tab")) {
      const ph = $("panelHome");
      if (ph) ph.hidden = true;
      const tabHome = document.getElementById("tabHome");
      if (tabHome) {
        tabHome.classList.remove("is-active");
        tabHome.setAttribute("aria-selected", "false");
      }
    }
  });
})();
