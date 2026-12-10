"use strict";

(function () {

  const API_BASE = (window.PK_ADMIN_SESSION && window.PK_ADMIN_SESSION.API_BASE) ||
    (function () {
      const host = window.location.hostname;
      const isLocal =
        host === "localhost" || host === "127.0.0.1" ||
        host === "0.0.0.0" || host === "" || host.endsWith(".local");
      return isLocal
        ? "http://localhost:8787/api"
        : "https://preparekora-api.yadavsubba2003.workers.dev/api";
    })();

  const S = window.PK_ADMIN_SESSION || {};

  function $id(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function toast(msg, kind) {
    const c = $id("toastContainer");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(function () { el.remove(); }, 3200);
  }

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

  async function apiRequest(path, opts) {
    opts = opts || {};
    const headers = Object.assign({ "Accept": "application/json" }, opts.headers || {});
    if (opts.body && !headers["Content-Type"]) headers["Content-Type"] = "application/json";

    let token = (typeof S.ensureFreshToken === "function") ? await S.ensureFreshToken() : "";
    if (token) headers["Authorization"] = "Bearer " + token;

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

    if (res.status === 401 && typeof S.refreshTokens === "function") {
      try {
        token = await S.refreshTokens();
        headers["Authorization"] = "Bearer " + token;
        res = await fetch(API_BASE + path, {
          method: opts.method || "GET",
          headers: headers,
          body: opts.body
        });
      } catch (e) {
        if (typeof S.clearTokens === "function") S.clearTokens();
        throw new Error("Session expired");
      }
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

  const sections = {
    loading: $id("wsLoading"),
    auth: $id("wsAuthRequired"),
    main: $id("wsMain")
  };

  function showSection(name) {
    Object.keys(sections).forEach(function (k) {
      if (sections[k]) sections[k].hidden = (k !== name);
    });
  }

  /* ============================================================
     TAB SWITCHING
     ============================================================ */
  function setTab(tab) {
    document.querySelectorAll(".admin-nav-link").forEach(function (link) {
      const active = link.getAttribute("data-tab") === tab;
      link.classList.toggle("is-active", active);
      link.setAttribute("aria-selected", String(active));
    });

    document.querySelectorAll(".admin-panel").forEach(function (p) { p.hidden = true; });

    const panelMap = {
      "hero": "panelHero",
      "stats": "panelStats",
      "categories": "panelCategories",
      "current-affairs": "panelCurrentAffairs",
      "cta": "panelCta",
      "footer": "panelFooter"
    };
    const panelId = panelMap[tab];
    if (panelId) {
      const panel = $id(panelId);
      if (panel) panel.hidden = false;
    }

    if (tab === "hero") loadHero();
    if (tab === "stats") loadStats();
    if (tab === "categories") loadCategories();
    if (tab === "current-affairs") loadCurrentAffairs();
    if (tab === "cta") loadCta();
    if (tab === "footer") loadFooter();
  }

  document.querySelectorAll(".admin-nav-link").forEach(function (link) {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      setTab(link.getAttribute("data-tab"));
    });
  });

  /* ============================================================
     HERO
     ============================================================ */
  let heroCache = null;

  async function loadHero() {
    const loading = $id("heroLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/settings/hero");
      heroCache = data && data.hero ? data.hero : {};
      const h = $id("heroFieldHeading");
      const s = $id("heroFieldSubtext");
      const b1t = $id("heroFieldBtn1Text");
      const b1h = $id("heroFieldBtn1Href");
      const b2t = $id("heroFieldBtn2Text");
      const b2h = $id("heroFieldBtn2Href");
      const qp = $id("heroFieldQuickPoints");

      if (h) h.value = heroCache.heading || "";
      if (s) s.value = heroCache.subtext || "";
      if (b1t) b1t.value = heroCache.btn1Text || "";
      if (b1h) b1h.value = heroCache.btn1Href || "";
      if (b2t) b2t.value = heroCache.btn2Text || "";
      if (b2h) b2h.value = heroCache.btn2Href || "";
      if (qp) {
        const lines = Array.isArray(heroCache.quickPoints)
          ? heroCache.quickPoints.map(function (p) {
              if (p && typeof p.label === "string" && typeof p.text === "string") {
                return p.label + ": " + p.text;
              }
              return typeof p === "string" ? p : "";
            })
          : [];
        qp.value = lines.join("\n");
      }
      const errEl = $id("heroError");
      if (errEl) errEl.hidden = true;
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load hero", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  async function saveHero() {
    const errEl = $id("heroError");
    if (errEl) errEl.hidden = true;
    const btn = $id("heroSaveBtn");
    if (btn) btn.disabled = true;

    const quickPointsRaw = ($id("heroFieldQuickPoints").value || "").split("\n");
    const quickPoints = [];
    quickPointsRaw.forEach(function (line) {
      const t = line.trim();
      if (!t) return;
      const idx = t.indexOf(":");
      if (idx > 0) {
        quickPoints.push({ label: t.slice(0, idx).trim(), text: t.slice(idx + 1).trim() });
      } else {
        quickPoints.push({ label: "", text: t });
      }
    });

    const payload = {
      hero: {
        heading: $id("heroFieldHeading").value.trim(),
        subtext: $id("heroFieldSubtext").value.trim(),
        btn1Text: $id("heroFieldBtn1Text").value.trim(),
        btn1Href: $id("heroFieldBtn1Href").value.trim(),
        btn2Text: $id("heroFieldBtn2Text").value.trim(),
        btn2Href: $id("heroFieldBtn2Href").value.trim(),
        quickPoints: quickPoints
      }
    };

    try {
      await apiRequest("/admin/settings/hero", { method: "PUT", body: JSON.stringify(payload) });
      toast("Hero saved", "success");
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const heroSaveBtn = $id("heroSaveBtn");
  if (heroSaveBtn) heroSaveBtn.addEventListener("click", saveHero);

  /* ============================================================
     STATS
     ============================================================ */
  let statsCache = [];

  async function loadStats() {
    const loading = $id("statsLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/settings/stats");
      statsCache = Array.isArray(data && data.stats) ? data.stats : [];
      if (statsCache.length === 0) {
        statsCache = [
          { value: "", label: "" }, { value: "", label: "" },
          { value: "", label: "" }, { value: "", label: "" }
        ];
      }
      renderStatsFields();
      const errEl = $id("statsError");
      if (errEl) errEl.hidden = true;
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load stats", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  function renderStatsFields() {
    const wrap = $id("statsFieldsWrap");
    if (!wrap) return;
    wrap.innerHTML = "";
    statsCache.forEach(function (s, i) {
      const row = document.createElement("div");
      row.className = "editor-grid-2";
      row.innerHTML =
        '<div class="form-field">' +
          '<label class="form-label">Value ' + (i + 1) + '</label>' +
          '<input class="form-input" data-field="value" data-idx="' + i + '" maxlength="20" value="' + esc(s.value || "") + '">' +
        '</div>' +
        '<div class="form-field">' +
          '<label class="form-label">Label ' + (i + 1) + '</label>' +
          '<input class="form-input" data-field="label" data-idx="' + i + '" maxlength="60" value="' + esc(s.label || "") + '">' +
        '</div>';
      wrap.appendChild(row);
    });
    wrap.querySelectorAll("[data-field]").forEach(function (el) {
      el.addEventListener("input", function () {
        const idx = Number(el.getAttribute("data-idx"));
        const field = el.getAttribute("data-field");
        if (statsCache[idx]) statsCache[idx][field] = el.value;
      });
    });
  }

  async function saveStats() {
    const errEl = $id("statsError");
    if (errEl) errEl.hidden = true;
    const btn = $id("statsSaveBtn");
    if (btn) btn.disabled = true;
    try {
      await apiRequest("/admin/settings/stats", {
        method: "PUT",
        body: JSON.stringify({ stats: statsCache })
      });
      toast("Stats saved", "success");
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const statsSaveBtn = $id("statsSaveBtn");
  if (statsSaveBtn) statsSaveBtn.addEventListener("click", saveStats);

  /* ============================================================
     CATEGORIES
     ============================================================ */
  let catCache = [];

  async function loadCategories() {
    const loading = $id("catLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/exam-categories");
      catCache = Array.isArray(data && data.categories) ? data.categories : [];
      renderCatList();
      const errEl = $id("catError");
      if (errEl) errEl.hidden = true;
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load categories", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  function renderCatList() {
    const list = $id("catList");
    if (!list) return;
    list.innerHTML = "";
    catCache.forEach(function (c, i) {
      const row = document.createElement("div");
      row.className = "editor-question";
      row.style.marginBottom = "12px";
      row.innerHTML =
        '<div class="editor-question-head">' +
          '<div class="editor-question-num-wrap">' +
            '<span class="editor-question-number">' + (i + 1) + '</span>' +
            '<span class="editor-question-label">' + esc(c.name || "Category") + '</span>' +
          '</div>' +
          '<button type="button" class="editor-remove-btn" data-remove="' + i + '">Remove</button>' +
        '</div>' +
        '<div class="editor-grid-2" style="grid-template-columns: 100px 1fr; gap: 12px;">' +
          '<div class="form-field">' +
            '<label class="form-label">Icon (2 letters)</label>' +
            '<input class="form-input" data-field="icon" data-idx="' + i + '" maxlength="2" value="' + esc(c.icon || "") + '">' +
          '</div>' +
          '<div class="form-field">' +
            '<label class="form-label">Name</label>' +
            '<input class="form-input" data-field="name" data-idx="' + i + '" maxlength="40" value="' + esc(c.name || "") + '">' +
          '</div>' +
        '</div>' +
        '<div class="form-field">' +
          '<label class="form-label">Link</label>' +
          '<input class="form-input" data-field="href" data-idx="' + i + '" maxlength="200" value="' + esc(c.href || "") + '">' +
        '</div>';
      list.appendChild(row);
    });

    list.querySelectorAll("[data-field]").forEach(function (el) {
      el.addEventListener("input", function () {
        const idx = Number(el.getAttribute("data-idx"));
        const field = el.getAttribute("data-field");
        if (catCache[idx]) catCache[idx][field] = el.value;
      });
    });

    list.querySelectorAll("[data-remove]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const idx = Number(btn.getAttribute("data-remove"));
        catCache.splice(idx, 1);
        renderCatList();
      });
    });
  }

  async function saveCategories() {
    const errEl = $id("catError");
    if (errEl) errEl.hidden = true;
    const btn = $id("catSaveBtn");
    if (btn) btn.disabled = true;
    try {
      await apiRequest("/admin/exam-categories", {
        method: "PUT",
        body: JSON.stringify({ categories: catCache })
      });
      toast("Categories saved", "success");
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const catAddBtn = $id("catAddBtn");
  if (catAddBtn) catAddBtn.addEventListener("click", function () {
    catCache.push({ icon: "", name: "", href: "" });
    renderCatList();
  });
  const catSaveBtn = $id("catSaveBtn");
  if (catSaveBtn) catSaveBtn.addEventListener("click", saveCategories);

  /* ============================================================
     CURRENT AFFAIRS
     ============================================================ */
  let caCache = [];
  let caEditing = null;
  let caSelectedDate = new Date().toISOString().slice(0, 10);

  async function loadCurrentAffairs() {
    const loading = $id("caLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/current-affairs");
      caCache = Array.isArray(data && data.cards) ? data.cards : [];
      renderCACalendar();
      renderCACards();
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load current affairs", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  function renderCACalendar() {
    const cal = $id("caCalendar");
    if (!cal) return;
    cal.innerHTML = "";
    const dates = {};
    caCache.forEach(function (c) { if (c.date) dates[c.date] = (dates[c.date] || 0) + 1; });
    const sorted = Object.keys(dates).sort().reverse();
    if (sorted.length === 0) {
      const p = document.createElement("p");
      p.className = "form-hint";
      p.textContent = "No dates yet.";
      cal.appendChild(p);
      return;
    }
    sorted.forEach(function (d) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "ca-cal-btn" + (d === caSelectedDate ? " is-active" : "");
      btn.textContent = d + " (" + dates[d] + ")";
      btn.addEventListener("click", function () {
        caSelectedDate = d;
        renderCACalendar();
        renderCACards();
      });
      cal.appendChild(btn);
    });
  }

  function renderCACards() {
    const list = $id("caCardsList");
    const empty = $id("caEmpty");
    if (!list) return;
    list.innerHTML = "";
    const rows = caCache.filter(function (c) { return c.date === caSelectedDate; });
    if (rows.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;
    rows.forEach(function (c) {
      const card = document.createElement("div");
      card.className = "admin-test-card";
      card.innerHTML =
        '<div class="admin-test-info">' +
          '<p class="admin-test-title">' + esc(c.title || "Untitled") + '</p>' +
          '<div class="admin-test-meta">' +
            '<span class="status-badge ' + (c.published ? "published" : "draft") + '">' + (c.published ? "Published" : "Draft") + '</span>' +
            (c.badge ? '<span>' + esc(c.badge) + '</span>' : '') +
          '</div>' +
        '</div>' +
        '<div class="admin-test-actions"></div>';
      const actions = card.querySelector(".admin-test-actions");
      const editBtn = document.createElement("button");
      editBtn.type = "button";
      editBtn.className = "btn btn-sm";
      editBtn.textContent = "Edit";
      editBtn.addEventListener("click", function () { openCAEditor(c); });
      actions.appendChild(editBtn);
      const delBtn = document.createElement("button");
      delBtn.type = "button";
      delBtn.className = "btn btn-sm";
      delBtn.textContent = "Delete";
      delBtn.addEventListener("click", function () {
        if (!window.confirm("Delete this card?")) return;
        apiRequest("/admin/current-affairs/" + encodeURIComponent(c.id), { method: "DELETE" })
          .then(function () {
            toast("Deleted", "success");
            loadCurrentAffairs();
          })
          .catch(function (err) {
            if (err.status === 401) { showSection("auth"); return; }
            toast(err.message || "Delete failed", "error");
          });
      });
      actions.appendChild(delBtn);
      list.appendChild(card);
    });
  }

  function openCAEditor(card) {
    caEditing = card || {
      id: "", date: caSelectedDate, badge: "", badgeType: "",
      title: "", description: "", content: "", readTime: "",
      href: "", wide: false, published: false
    };
    $id("caFieldDate").value = caEditing.date || caSelectedDate;
    $id("caFieldBadgeType").value = caEditing.badgeType || "";
    $id("caFieldBadge").value = caEditing.badge || "";
    $id("caFieldTitle").value = caEditing.title || "";
    $id("caFieldDescription").value = caEditing.description || "";
    $id("caFieldContent").value = caEditing.content || "";
    $id("caFieldReadTime").value = caEditing.readTime || "";
    $id("caFieldHref").value = caEditing.href || "";
    $id("caFieldWide").checked = caEditing.wide === true;
    $id("caFieldPublished").checked = caEditing.published === true;
    $id("caEditorHeading").textContent = caEditing.id ? "Edit card" : "New card";
    $id("caEditPanel").hidden = false;
  }

  async function saveCA() {
    const errEl = $id("caEditorError");
    if (errEl) errEl.hidden = true;
    const btn = $id("caSaveBtn");
    if (btn) btn.disabled = true;

    const payload = {
      date: $id("caFieldDate").value,
      badgeType: $id("caFieldBadgeType").value,
      badge: $id("caFieldBadge").value.trim(),
      title: $id("caFieldTitle").value.trim(),
      description: $id("caFieldDescription").value.trim(),
      content: $id("caFieldContent").value.trim(),
      readTime: $id("caFieldReadTime").value.trim(),
      href: $id("caFieldHref").value.trim(),
      wide: $id("caFieldWide").checked,
      published: $id("caFieldPublished").checked
    };

    if (!payload.date || !payload.title) {
      if (errEl) { errEl.textContent = "Date and title required"; errEl.hidden = false; }
      if (btn) btn.disabled = false;
      return;
    }

    try {
      if (caEditing && caEditing.id) {
        await apiRequest("/admin/current-affairs/" + encodeURIComponent(caEditing.id), {
          method: "PUT",
          body: JSON.stringify(payload)
        });
      } else {
        await apiRequest("/admin/current-affairs", {
          method: "POST",
          body: JSON.stringify(payload)
        });
      }
      toast("Saved", "success");
      caSelectedDate = payload.date;
      $id("caEditPanel").hidden = true;
      await loadCurrentAffairs();
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const caNewBtn = $id("caNewBtn");
  if (caNewBtn) caNewBtn.addEventListener("click", function () { openCAEditor(null); });
  const caBackBtn = $id("caBackBtn");
  if (caBackBtn) caBackBtn.addEventListener("click", function () { $id("caEditPanel").hidden = true; });
  const caSaveBtn = $id("caSaveBtn");
  if (caSaveBtn) caSaveBtn.addEventListener("click", saveCA);

  /* ============================================================
     CTA
     ============================================================ */
  let ctaCache = null;

  async function loadCta() {
    const loading = $id("ctaLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/settings/cta");
      ctaCache = data && data.cta ? data.cta : {};
      $id("ctaFieldHeading").value = ctaCache.heading || "";
      $id("ctaFieldSubtext").value = ctaCache.subtext || "";
      $id("ctaFieldBtnText").value = ctaCache.btnText || "";
      $id("ctaFieldBtnHref").value = ctaCache.btnHref || "";
      const errEl = $id("ctaError");
      if (errEl) errEl.hidden = true;
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load CTA", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  async function saveCta() {
    const errEl = $id("ctaError");
    if (errEl) errEl.hidden = true;
    const btn = $id("ctaSaveBtn");
    if (btn) btn.disabled = true;
    const payload = {
      cta: {
        heading: $id("ctaFieldHeading").value.trim(),
        subtext: $id("ctaFieldSubtext").value.trim(),
        btnText: $id("ctaFieldBtnText").value.trim(),
        btnHref: $id("ctaFieldBtnHref").value.trim()
      }
    };
    try {
      await apiRequest("/admin/settings/cta", { method: "PUT", body: JSON.stringify(payload) });
      toast("CTA saved", "success");
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const ctaSaveBtn = $id("ctaSaveBtn");
  if (ctaSaveBtn) ctaSaveBtn.addEventListener("click", saveCta);

  /* ============================================================
     FOOTER
     ============================================================ */
  let footerCache = null;

  async function loadFooter() {
    const loading = $id("footerLoading");
    showOverlay(loading);
    try {
      const data = await apiRequest("/admin/settings/branding");
      footerCache = data && data.branding ? data.branding : {};
      $id("footerFieldBrand").value = footerCache.brand || "";
      $id("footerFieldDesc").value = footerCache.desc || "";
      $id("footerFieldCopy").value = footerCache.copy || "";
      const errEl = $id("footerError");
      if (errEl) errEl.hidden = true;
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      toast(err.message || "Failed to load footer", "error");
    } finally {
      hideOverlay(loading);
    }
  }

  async function saveFooter() {
    const errEl = $id("footerError");
    if (errEl) errEl.hidden = true;
    const btn = $id("footerSaveBtn");
    if (btn) btn.disabled = true;
    const payload = {
      branding: {
        brand: $id("footerFieldBrand").value.trim(),
        desc: $id("footerFieldDesc").value.trim(),
        copy: $id("footerFieldCopy").value.trim()
      }
    };
    try {
      await apiRequest("/admin/settings/branding", { method: "PUT", body: JSON.stringify(payload) });
      toast("Footer saved", "success");
    } catch (err) {
      if (err.status === 401) { showSection("auth"); return; }
      if (errEl) { errEl.textContent = err.message || "Save failed"; errEl.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  const footerSaveBtn = $id("footerSaveBtn");
  if (footerSaveBtn) footerSaveBtn.addEventListener("click", saveFooter);

  /* ============================================================
     INIT
     ============================================================ */
  (async function init() {
    showSection("loading");
    const token = (typeof S.getIdToken === "function") ? S.getIdToken() : "";
    const rt = (typeof S.getRefreshToken === "function") ? S.getRefreshToken() : "";
    if (!token && !rt) {
      showSection("auth");
      return;
    }
    try {
      const me = await apiRequest("/me");
      const nameEl = $id("wsAdminName");
      if (nameEl) nameEl.textContent = (me && me.displayName) || "Admin";
      showSection("main");
      setTab("hero");
    } catch (err) {
      showSection("auth");
    }
  })();

})();
