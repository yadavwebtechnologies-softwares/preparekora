"use strict";
(function () {
  const API_BASE = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const TOKEN_KEY = "pk_admin_id_token";
  const REFRESH_KEY = "pk_admin_refresh_token";

  function $(id) { return document.getElementById(id); }
  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, c => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    }[c]));
  }
  function getToken() { try { return localStorage.getItem(TOKEN_KEY) || ""; } catch (e) { return ""; } }
  function getRefresh() { try { return localStorage.getItem(REFRESH_KEY) || ""; } catch (e) { return ""; } }

  let refreshing = null;
  async function refreshAccess() {
    if (refreshing) return refreshing;
    refreshing = (async () => {
      const rt = getRefresh();
      if (!rt) throw new Error("No refresh token");
      const res = await fetch(API_BASE + "/refresh", {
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
    const headers = Object.assign({ Accept: "application/json" }, opts.headers || {});
    if (opts.body) headers["Content-Type"] = "application/json";
    let token = getToken();
    if (token) headers["Authorization"] = "Bearer " + token;
    let res = await fetch(API_BASE + path, { method: opts.method || "GET", headers, body: opts.body });
    if (res.status === 401) {
      try {
        token = await refreshAccess();
        headers["Authorization"] = "Bearer " + token;
        res = await fetch(API_BASE + path, { method: opts.method || "GET", headers, body: opts.body });
      } catch (e) { throw new Error("Session expired"); }
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error((data && data.error) || ("HTTP " + res.status));
    return data;
  }

  function toast(msg, kind) {
    const c = document.getElementById("toastContainer");
    if (!c) return;
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = msg;
    c.appendChild(el);
    setTimeout(() => el.remove(), 3200);
  }

  const state = {
    items: [],
    page: 1,
    pageSize: 10,
    editing: null
  };

  function showListScreen() {
    const list = $("panelCurrentAffairs");
    const editor = $("caEditorScreen");
    if (list) list.hidden = false;
    if (editor) editor.hidden = true;
    // Hide other dashboard panels
    ["panelTests","panelUsers","panelLive","panelPremium","panelEbooks","panelHome","panelSettings"].forEach(id => {
      const p = document.getElementById(id);
      if (p) p.hidden = true;
    });
  }

  function showEditorScreen() {
    const list = $("panelCurrentAffairs");
    const editor = $("caEditorScreen");
    if (list) list.hidden = true;
    if (editor) editor.hidden = false;
    document.getElementById("dashboardScreen").hidden = true;
    ["panelTests","panelUsers","panelLive","panelPremium","panelEbooks","panelHome","panelSettings"].forEach(id => {
      const p = document.getElementById(id);
      if (p) p.hidden = true;
    });
  }

  async function loadList() {
    const loading = $("caLoading");
    const empty = $("caEmpty");
    const list = $("caList");
    const pagination = $("caPagination");
    if (!list) return;
    if (loading) loading.classList.remove("is-hidden");
    if (empty) empty.hidden = true;
    if (list) list.hidden = true;
    if (pagination) pagination.hidden = true;

    try {
      const res = await api("/admin/current-affairs");
      state.items = Array.isArray(res.items) ? res.items : [];
      if (loading) loading.classList.add("is-hidden");
      if (state.items.length === 0) {
        if (empty) empty.hidden = false;
        return;
      }
      renderPage();
    } catch (e) {
      if (loading) loading.classList.add("is-hidden");
      if (empty) { empty.hidden = false; empty.textContent = e.message || "Failed to load"; }
    }
  }

  function renderPage() {
    const list = $("caList");
    const pagination = $("caPagination");
    if (!list) return;
    const total = state.items.length;
    const totalPages = Math.max(1, Math.ceil(total / state.pageSize));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;
    const start = (state.page - 1) * state.pageSize;
    const pageItems = state.items.slice(start, start + state.pageSize);

    list.innerHTML = "";
    list.hidden = false;

    pageItems.forEach(item => {
      const card = document.createElement("div");
      card.className = "admin-test-card";
      const isPub = item.status === "published";
      const title = item.titleEn || item.titleAs || "(untitled)";
      card.innerHTML =
        '<div class="admin-test-info">' +
          '<p class="admin-test-title">' + esc(title) + '</p>' +
          '<div class="admin-test-meta">' +
            '<span class="status-badge ' + (isPub ? "published" : "draft") + '">' + (isPub ? "Published" : "Draft") + '</span>' +
            '<span>' + esc(item.category) + '</span>' +
            '<span>Order: ' + (item.displayOrder || 0) + '</span>' +
            (item.titleAs ? '<span>অসমীয়া ✓</span>' : '<span>অসমীয়া ✗</span>') +
          '</div>' +
        '</div>' +
        '<div class="admin-test-actions">' +
          '<button class="btn btn-sm" data-act="edit" data-id="' + esc(item.id) + '" type="button">Edit</button>' +
          (isPub
            ? '<button class="btn btn-sm" data-act="unpublish" data-id="' + esc(item.id) + '" type="button">Unpublish</button>'
            : '<button class="btn btn-sm btn-primary" data-act="publish" data-id="' + esc(item.id) + '" type="button">Publish</button>') +
          '<button class="btn btn-sm" data-act="delete" data-id="' + esc(item.id) + '" type="button">Delete</button>' +
        '</div>';
      list.appendChild(card);
    });

    list.querySelectorAll("[data-act]").forEach(btn => {
      btn.addEventListener("click", () => {
        const act = btn.getAttribute("data-act");
        const id = btn.getAttribute("data-id");
        if (act === "edit") openEditor(id);
        else if (act === "delete") deleteItem(id);
        else if (act === "publish") publishItem(id);
        else if (act === "unpublish") unpublishItem(id);
      });
    });

    if (pagination) {
      if (totalPages <= 1) pagination.hidden = true;
      else {
        pagination.hidden = false;
        const info = $("caPageInfo");
        if (info) info.textContent = "Page " + state.page + " of " + totalPages;
        const prev = $("caPrev");
        const next = $("caNext");
        if (prev) prev.disabled = state.page <= 1;
        if (next) next.disabled = state.page >= totalPages;
      }
    }
  }

  async function openEditor(id) {
    try {
      if (!id) {
        state.editing = {
          id: null,
          titleEn: "", titleAs: "", bodyEn: "", bodyAs: "",
          category: "assam", displayOrder: 0, status: "draft"
        };
      } else {
        const res = await api("/admin/current-affairs");
        const found = (res.items || []).find(x => x.id === id);
        if (!found) throw new Error("Not found");
        const full = await api("/current-affairs/" + encodeURIComponent(id));
        state.editing = Object.assign({}, full.item || found);
      }
      renderEditor();
      showEditorScreen();
    } catch (e) {
      toast(e.message || "Failed to open", "error");
    }
  }

  function renderEditor() {
    const d = state.editing;
    if (!d) return;
    $("caEditorHeading").textContent = d.id ? "Edit Current Affairs" : "New Current Affairs";
    $("caFieldTitleEn").value = d.titleEn || "";
    $("caFieldTitleAs").value = d.titleAs || "";
    $("caFieldBodyEn").value = d.bodyEn || "";
    $("caFieldBodyAs").value = d.bodyAs || "";
    $("caFieldCategory").value = d.category || "assam";
    $("caFieldOrder").value = d.displayOrder || 0;
    $("caEditorError").hidden = true;
    const pubBtn = $("caPublishBtn");
    if (pubBtn) {
      const isPub = d.status === "published";
      pubBtn.textContent = isPub ? "Update & Publish" : "Publish";
      pubBtn.className = isPub ? "btn btn-primary btn-sm" : "btn btn-primary btn-sm";
    }
  }

  function collectEditor() {
    const titleEn = $("caFieldTitleEn").value.trim();
    const titleAs = $("caFieldTitleAs").value.trim();
    const bodyEn = $("caFieldBodyEn").value;
    const bodyAs = $("caFieldBodyAs").value;
    const category = $("caFieldCategory").value;
    const displayOrder = Number($("caFieldOrder").value) || 0;

    if (!titleEn && !titleAs) return { error: "Enter at least one title" };
    if (!bodyEn.trim() && !bodyAs.trim()) return { error: "Enter at least one body" };

    return { payload: { titleEn, titleAs, bodyEn, bodyAs, category, displayOrder } };
  }

  async function save(action) {
    const err = $("caEditorError");
    if (err) err.hidden = true;
    const col = collectEditor();
    if (col.error) { if (err) { err.textContent = col.error; err.hidden = false; } return; }

    const payload = Object.assign({}, col.payload, {
      status: action === "publish" ? "published" : "draft"
    });

    const btn = action === "publish" ? $("caPublishBtn") : $("caSaveDraftBtn");
    if (btn) btn.disabled = true;

    try {
      if (state.editing.id) {
        await api("/admin/current-affairs/" + encodeURIComponent(state.editing.id), {
          method: "PUT", body: JSON.stringify(payload)
        });
      } else {
        await api("/admin/current-affairs", { method: "POST", body: JSON.stringify(payload) });
      }
      toast(action === "publish" ? "Published" : "Draft saved", "success");
      state.editing = null;
      document.getElementById("dashboardScreen").hidden = false;
      showListScreen();
      await loadList();
    } catch (e) {
      if (err) { err.textContent = e.message || "Save failed"; err.hidden = false; }
    } finally {
      if (btn) btn.disabled = false;
    }
  }

  async function deleteItem(id) {
    if (!window.confirm("Delete this entry permanently?")) return;
    try {
      await api("/admin/current-affairs/" + encodeURIComponent(id), { method: "DELETE" });
      toast("Deleted", "success");
      await loadList();
    } catch (e) {
      toast(e.message || "Delete failed", "error");
    }
  }

  async function publishItem(id) {
    try {
      await api("/admin/current-affairs/" + encodeURIComponent(id) + "/publish", { method: "POST" });
      toast("Published", "success");
      await loadList();
    } catch (e) {
      toast(e.message || "Publish failed", "error");
    }
  }

  async function unpublishItem(id) {
    try {
      await api("/admin/current-affairs/" + encodeURIComponent(id) + "/unpublish", { method: "POST" });
      toast("Unpublished", "success");
      await loadList();
    } catch (e) {
      toast(e.message || "Unpublish failed", "error");
    }
  }

  /* Wiring */
  document.addEventListener("click", e => {
    const caTab = e.target.closest("#tabCurrentAffairs");
    if (caTab) {
      document.getElementById("dashboardScreen").hidden = false;
      showListScreen();
      loadList();
      document.querySelectorAll(".admin-tab[id]").forEach(t => {
        const active = t.id === "tabCurrentAffairs";
        t.classList.toggle("is-active", active);
        t.setAttribute("aria-selected", String(active));
      });
      return;
    }
  });

  document.addEventListener("DOMContentLoaded", () => {
    const newBtn = $("caNewBtn");
    if (newBtn) newBtn.addEventListener("click", () => openEditor(null));
    const backBtn = $("caEditorBackBtn");
    if (backBtn) backBtn.addEventListener("click", () => {
      state.editing = null;
      document.getElementById("dashboardScreen").hidden = false;
      showListScreen();
      loadList();
    });
    const saveDraftBtn = $("caSaveDraftBtn");
    if (saveDraftBtn) saveDraftBtn.addEventListener("click", () => save("draft"));
    const pubBtn = $("caPublishBtn");
    if (pubBtn) pubBtn.addEventListener("click", () => save("publish"));
    const prev = $("caPrev");
    if (prev) prev.addEventListener("click", () => {
      if (state.page > 1) { state.page--; renderPage(); }
    });
    const next = $("caNext");
    if (next) next.addEventListener("click", () => {
      const total = Math.ceil(state.items.length / state.pageSize);
      if (state.page < total) { state.page++; renderPage(); }
    });
  });
})();
