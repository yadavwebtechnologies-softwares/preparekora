"use strict";
(function () {
  const API = "https://preparekora-api.yadavsubba2003.workers.dev/api";
  const KEY = "pk_admin_id_token";
  const REF = "pk_admin_refresh_token";
  const $ = id => document.getElementById(id);

  function toast(msg, kind) {
    const c = $("toastContainer"); if (!c) return;
    const el = document.createElement("div");
    el.className = "toast" + (kind ? " " + kind : "");
    el.textContent = msg; c.appendChild(el);
    setTimeout(() => el.remove(), 3000);
  }

  async function api(path, opts) {
    opts = opts || {};
    const h = Object.assign({ "Content-Type": "application/json", Accept: "application/json" }, opts.headers || {});
    const tk = localStorage.getItem(KEY);
    if (tk) h.Authorization = "Bearer " + tk;
    let res = await fetch(API + path, { method: opts.method || "GET", headers: h, body: opts.body });
    if (res.status === 401) {
      const rt = localStorage.getItem(REF);
      if (rt) {
        const rr = await fetch(API + "/refresh", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ refreshToken: rt }) });
        if (rr.ok) {
          const d = await rr.json();
          if (d.idToken) localStorage.setItem(KEY, d.idToken);
          h.Authorization = "Bearer " + d.idToken;
          res = await fetch(API + path, { method: opts.method || "GET", headers: h, body: opts.body });
        }
      }
    }
    const data = await res.json().catch(() => null);
    if (!res.ok) throw new Error((data && data.error) || ("HTTP " + res.status));
    return data;
  }

  async function load() {
    try {
      const s = await fetch(API + "/settings", { cache: "no-store" }).then(r => r.json());
      const c = (s && s.customization) || {};
      if ($("custFontFamily")) $("custFontFamily").value = c.fontFamily || "";
      if ($("custFontSize")) $("custFontSize").value = c.fontSize || "";
      if ($("custFontWeight")) $("custFontWeight").value = c.fontWeight || "";
      if ($("custFontBold")) $("custFontBold").value = c.fontBold || "";
    } catch (e) {}
  }

  async function save() {
    const err = $("custError"); if (err) err.hidden = true;
    const btn = $("custSaveBtn"); if (btn) btn.disabled = true;
    try {
      const customization = {
        fontFamily: ($("custFontFamily")?.value || "").trim(),
        fontSize: ($("custFontSize")?.value || "").trim(),
        fontWeight: ($("custFontWeight")?.value || "").trim(),
        fontBold: ($("custFontBold")?.value || "").trim()
      };
      await api("/settings", { method: "PUT", body: JSON.stringify({ customization }) });
      try { sessionStorage.removeItem("pk_customization_v2"); } catch (e) {}
      toast("Typography saved", "success");
    } catch (e) {
      if (err) { err.textContent = e.message || "Save failed"; err.hidden = false; }
    } finally { if (btn) btn.disabled = false; }
  }

  document.addEventListener("DOMContentLoaded", () => {
    if ($("custSaveBtn")) $("custSaveBtn").addEventListener("click", save);
    load();
  });
})();
