"use strict";

(function () {

  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" || host === "127.0.0.1" ||
      host === "0.0.0.0" || host === "" || host.endsWith(".local");
    return isLocal
      ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  const CACHE_KEY_PREFIX = "pk_exam_cache_v1_";
  const CACHE_TTL_MS = 5 * 60 * 1000;

  const params = new URLSearchParams(window.location.search);
  const slug = (params.get("exam") || "").trim().toLowerCase();

  function $id(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function readCache(key) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.ts || (Date.now() - parsed.ts) > CACHE_TTL_MS) return null;
      return parsed.data;
    } catch (e) { return null; }
  }

  function writeCache(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify({ ts: Date.now(), data: data }));
    } catch (e) {}
  }

  async function apiFetch(path) {
    const res = await fetch(API_BASE + path, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (!res.ok) {
      const err = new Error("HTTP " + res.status);
      err.status = res.status;
      throw err;
    }
    return res.json();
  }

  /* ============================================================
     1. HERO
     ============================================================ */
  function renderHero(exam) {
    document.title = (exam.name || "Exam") + " — PrepareKora";

    const icon = $id("examIcon");
    if (icon) {
      icon.textContent = String(exam.icon || exam.name || "").slice(0, 2).toUpperCase();
    }

    const eyebrow = $id("examEyebrow");
    if (eyebrow) {
      eyebrow.textContent = exam.fullName || "Exam";
    }

    const name = $id("examName");
    if (name) name.textContent = exam.name || "Exam";

    const desc = $id("examDescription");
    if (desc) {
      desc.textContent = exam.description || "";
      desc.hidden = !exam.description;
    }

    // Stats
    const statsEl = $id("examStats");
    if (statsEl) {
      statsEl.innerHTML = "";
      const stats = Array.isArray(exam.stats) ? exam.stats : [];
      if (stats.length === 0) {
        // Derive stats from content if not provided
        const papers = (exam.previousPapers || []).length;
        const mocks = (exam.mockTests || []).length;
        const resources = (exam.resources || []).length;
        const list = [
          { value: papers, label: "Previous papers" },
          { value: mocks, label: "Mock tests" },
          { value: resources, label: "Resources" }
        ];
        list.forEach(function (s) {
          const div = document.createElement("div");
          const b = document.createElement("b");
          b.textContent = String(s.value);
          const span = document.createElement("span");
          span.textContent = s.label;
          div.appendChild(b);
          div.appendChild(span);
          statsEl.appendChild(div);
        });
      } else {
        stats.forEach(function (s) {
          if (!s) return;
          const div = document.createElement("div");
          const b = document.createElement("b");
          b.textContent = String(s.value == null ? "" : s.value);
          const span = document.createElement("span");
          span.textContent = String(s.label || "");
          div.appendChild(b);
          div.appendChild(span);
          statsEl.appendChild(div);
        });
      }
    }
  }

  /* ============================================================
     2. CHOOSE EXAM
     ============================================================ */
  function renderExamChooser(allExams, currentSlug) {
    const grid = $id("examChooser");
    if (!grid) return;
    grid.innerHTML = "";

    (allExams || []).forEach(function (e) {
      if (!e || !e.slug) return;
      const a = document.createElement("a");
      a.className = "cat" + (e.slug === currentSlug ? " is-active" : "");
      a.href = "exam.html?exam=" + encodeURIComponent(e.slug);

      const i = document.createElement("i");
      i.textContent = String(e.icon || e.name || "").slice(0, 2).toUpperCase();
      a.appendChild(i);

      a.appendChild(document.createTextNode(String(e.name || e.slug)));

      grid.appendChild(a);
    });
  }

  /* ============================================================
     3. PREVIOUS YEAR PAPERS
     ============================================================ */
  function renderPapers(papers) {
    const list = $id("examPapersList");
    const empty = $id("examPapersEmpty");
    if (!list) return;
    list.innerHTML = "";

    if (!Array.isArray(papers) || papers.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    papers.forEach(function (p) {
      if (!p) return;
      const row = document.createElement("div");
      row.className = "paper-row" + (p.premium ? " is-premium" : "");

      // Left: icon
      const iconWrap = document.createElement("div");
      iconWrap.className = "paper-icon";
      iconWrap.innerHTML =
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
          '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
          '<path d="M14 2v6h6"/>' +
        '</svg>';
      row.appendChild(iconWrap);

      // Body
      const body = document.createElement("div");
      body.className = "paper-body";

      const title = document.createElement("h3");
      title.className = "paper-title";
      title.textContent = String(p.title || "Untitled paper");
      body.appendChild(title);

      const meta = document.createElement("div");
      meta.className = "paper-meta";
      if (p.year) {
        const yearSpan = document.createElement("span");
        yearSpan.textContent = String(p.year);
        meta.appendChild(yearSpan);
      }
      if (p.fileSize) {
        const sizeSpan = document.createElement("span");
        sizeSpan.textContent = String(p.fileSize);
        meta.appendChild(sizeSpan);
      }
      if (p.premium) {
        const chip = document.createElement("span");
        chip.className = "premium-chip";
        chip.innerHTML =
          '<svg viewBox="0 0 24 24" width="11" height="11" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
            '<rect x="3" y="11" width="18" height="11" rx="2"/>' +
            '<path d="M7 11V7a5 5 0 0 1 10 0v4"/>' +
          '</svg> Premium';
        meta.appendChild(chip);
      }
      body.appendChild(meta);
      row.appendChild(body);

      // Action
      const action = document.createElement("div");
      action.className = "paper-action";
      if (p.pdfUrl) {
        const dl = document.createElement("a");
        dl.className = "btn btn-sm " + (p.premium ? "btn-secondary" : "btn-primary");
        dl.href = p.pdfUrl;
        dl.target = "_blank";
        dl.rel = "noopener";
        dl.textContent = p.premium ? "Unlock" : "Download";
        action.appendChild(dl);
      }
      row.appendChild(action);

      list.appendChild(row);
    });
  }

  /* ============================================================
     4. RELATED MOCK TESTS
     ============================================================ */
  function renderTests(tests) {
    const grid = $id("examTestsGrid");
    const empty = $id("examTestsEmpty");
    if (!grid) return;
    grid.innerHTML = "";

    if (!Array.isArray(tests) || tests.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    tests.forEach(function (t) {
      if (!t) return;
      const article = document.createElement("article");
      article.className = "card test";

      if (t.badge) {
        const badge = document.createElement("span");
        let cls = "badge";
        if (t.badgeType === "primary" || t.badgeType === "red") cls += " badge-primary";
        else if (t.badgeType === "soft" || t.badgeType === "gold") cls += " badge-soft";
        badge.className = cls;
        badge.textContent = t.badge;
        article.appendChild(badge);
      }

      const h3 = document.createElement("h3");
      h3.textContent = String(t.title || "");
      article.appendChild(h3);

      const meta = document.createElement("div");
      meta.className = "test-meta";
      if (t.questions) {
        const s = document.createElement("span");
        s.textContent = t.questions + " questions";
        meta.appendChild(s);
      }
      if (t.minutes) {
        const s = document.createElement("span");
        s.textContent = t.minutes + " min";
        meta.appendChild(s);
      }
      if (t.negativeMarking != null) {
        const s = document.createElement("span");
        s.textContent = "−" + t.negativeMarking;
        meta.appendChild(s);
      }
      article.appendChild(meta);

      if (t.description) {
        const p = document.createElement("p");
        p.textContent = String(t.description);
        article.appendChild(p);
      }

      const go = document.createElement("a");
      go.className = "go" + (t.gated ? " alt" : "");
      go.href = typeof t.href === "string" ? t.href : "#";
      go.textContent = t.gated ? "Unlock test" : "Start test";
      article.appendChild(go);

      grid.appendChild(article);
    });
  }

  /* ============================================================
     5. STUDY MATERIALS & RESOURCES
     ============================================================ */
  function renderResources(resources) {
    const grid = $id("examResourcesGrid");
    const empty = $id("examResourcesEmpty");
    if (!grid) return;
    grid.innerHTML = "";

    if (!Array.isArray(resources) || resources.length === 0) {
      if (empty) empty.hidden = false;
      return;
    }
    if (empty) empty.hidden = true;

    resources.forEach(function (r) {
      if (!r) return;
      const a = document.createElement("a");
      a.className = "resource-card";
      a.href = typeof r.href === "string" ? r.href : "#";
      if (r.href && r.href.indexOf("http") === 0) {
        a.target = "_blank";
        a.rel = "noopener";
      }

      // Icon
      const iconWrap = document.createElement("div");
      iconWrap.className = "resource-icon";
      const type = (r.type || "doc").toLowerCase();
      if (type === "pdf") {
        iconWrap.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>' +
            '<path d="M14 2v6h6"/>' +
            '<path d="M8 13h2a2 2 0 0 1 0 4H8v-4z"/>' +
          '</svg>';
      } else if (type === "link" || type === "web") {
        iconWrap.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>' +
            '<path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>' +
          '</svg>';
      } else if (type === "video") {
        iconWrap.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<polygon points="23 7 16 12 23 17 23 7"/>' +
            '<rect x="1" y="5" width="15" height="14" rx="2"/>' +
          '</svg>';
      } else {
        iconWrap.innerHTML =
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' +
            '<path d="M4 4h12a4 4 0 0 1 4 4v12H8a4 4 0 0 1-4-4z"/>' +
            '<path d="M8 4v16"/>' +
          '</svg>';
      }
      a.appendChild(iconWrap);

      // Body
      const body = document.createElement("div");
      body.className = "resource-body";

      const h3 = document.createElement("h3");
      h3.textContent = String(r.title || "Resource");
      body.appendChild(h3);

      if (r.description) {
        const p = document.createElement("p");
        p.textContent = String(r.description);
        body.appendChild(p);
      }

      a.appendChild(body);

      // Arrow
      const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      arrow.setAttribute("class", "resource-arrow");
      arrow.setAttribute("viewBox", "0 0 24 24");
      arrow.innerHTML = '<path d="M9 18l6-6-6-6"/>';
      a.appendChild(arrow);

      grid.appendChild(a);
    });
  }

  /* ============================================================
     RENDER ALL
     ============================================================ */
  function renderAll(data) {
    if (!data || !data.exam) return;

    const exam = data.exam;
    const allExams = Array.isArray(data.allExams) ? data.allExams : [];

    renderHero(exam);
    renderExamChooser(allExams, exam.slug || slug);
    renderPapers(exam.previousPapers || []);
    renderTests(exam.mockTests || []);
    renderResources(exam.resources || []);

    $id("examLoading").hidden = true;
    $id("examError").hidden = true;
    $id("examContent").hidden = false;
  }

  /* ============================================================
     INIT
     ============================================================ */
  async function init() {
    const year = $id("year");
    if (year) year.textContent = new Date().getFullYear();

    if (!slug) {
      $id("examLoading").hidden = true;
      $id("examError").hidden = false;
      return;
    }

    const cacheKey = CACHE_KEY_PREFIX + slug;
    const cached = readCache(cacheKey);
    if (cached) renderAll(cached);

    try {
      const fresh = await apiFetch("/exams/" + encodeURIComponent(slug));
      renderAll(fresh);
      writeCache(cacheKey, fresh);
    } catch (e) {
      if (!cached) {
        $id("examLoading").hidden = true;
        $id("examError").hidden = false;
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
