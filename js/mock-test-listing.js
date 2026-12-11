"use strict";

/* PrepareKora — Mock Test listing.
   Fetches published tests from API and renders in the new design grid.
   Supports search, exam filter, category links, sort, pagination.
   Reads ?q= and ?exam= from URL (used by homepage search). */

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

  const PAGE_SIZE = 12;
  const state = {
    all: [],
    filtered: [],
    page: 1,
    search: "",
    exam: "",
    sort: "latest"
  };

  const els = {
    grid: document.getElementById("testGrid"),
    empty: document.getElementById("testEmpty"),
    pagination: document.getElementById("testPagination"),
    pageInfo: document.getElementById("pageInfo"),
    prev: document.getElementById("prevPageBtn"),
    next: document.getElementById("nextPageBtn"),
    search: document.getElementById("testSearch"),
    examFilter: document.getElementById("examFilter"),
    sortFilter: document.getElementById("sortFilter"),
    form: document.getElementById("mockTestFilter"),
    categoryList: document.getElementById("examCategoryList"),
    countBadge: document.getElementById("testCountBadge")
  };

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function readUrlParams() {
    const params = new URLSearchParams(window.location.search);
    const q = params.get("q");
    const exam = params.get("exam");
    if (q) state.search = q;
    if (exam) state.exam = exam;
  }

  async function fetchTests() {
    try {
      const res = await fetch(API_BASE + "/tests", { headers: { Accept: "application/json" } });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      const raw = Array.isArray(data) ? data : (data && Array.isArray(data.tests) ? data.tests : []);
      state.all = raw.filter(function (t) {
        return !t.status || t.status === "published";
      });
    } catch (err) {
      state.all = [];
    }
  }

  function populateExamFilters() {
    const exams = new Map();
    state.all.forEach(function (t) {
      const e = (t.exam || "").trim();
      if (e) exams.set(e, (exams.get(e) || 0) + 1);
    });

    if (els.examFilter) {
      const parts = ['<option value="">All categories</option>'];
      Array.from(exams.keys()).sort().forEach(function (e) {
        parts.push('<option value="' + esc(e) + '">' + esc(e) + " (" + exams.get(e) + ")</option>");
      });
      els.examFilter.innerHTML = parts.join("");
    }

    if (els.categoryList) {
      const parts = ['<a class="category-link' + (state.exam === "" ? " active" : "") + '" href="#" data-exam="">All tests</a>'];
      Array.from(exams.keys()).sort().forEach(function (e) {
        const active = state.exam === e ? " active" : "";
        parts.push('<a class="category-link' + active + '" href="#" data-exam="' + esc(e) + '">' + esc(e) + '</a>');
      });
      els.categoryList.innerHTML = parts.join("");
      wireCategoryLinks();
    }
  }

  function wireCategoryLinks() {
    if (!els.categoryList) return;
    els.categoryList.querySelectorAll(".category-link").forEach(function (link) {
      link.addEventListener("click", function (e) {
        e.preventDefault();
        const exam = link.getAttribute("data-exam") || "";
        state.exam = exam;
        if (els.examFilter) els.examFilter.value = exam;
        els.categoryList.querySelectorAll(".category-link").forEach(function (l) { l.classList.remove("active"); });
        link.classList.add("active");
        applyFilters();
      });
    });
  }

  function applyFilters() {
    const q = state.search.trim().toLowerCase();
    let list = state.all.filter(function (t) {
      if (state.exam && (t.exam || "") !== state.exam) return false;
      if (q) {
        const hay = [t.title || "", t.exam || "", t.publisherName || ""].join(" ").toLowerCase();
        if (hay.indexOf(q) === -1) return false;
      }
      return true;
    });

    switch (state.sort) {
      case "popular":
        list.sort(function (a, b) { return (b.questionCount || 0) - (a.questionCount || 0); });
        break;
      case "duration-asc":
        list.sort(function (a, b) { return (a.minutes || 0) - (b.minutes || 0); });
        break;
      case "duration-desc":
        list.sort(function (a, b) { return (b.minutes || 0) - (a.minutes || 0); });
        break;
      default:
        list.sort(function (a, b) { return (b.publishedAt || 0) - (a.publishedAt || 0); });
    }

    state.filtered = list;
    state.page = 1;
    render();
  }

  function buildCard(t) {
    const card = document.createElement("article");
    card.className = "card test-card";
    const examBadge = t.exam
      ? '<span class="badge badge-amber">' + esc(t.exam) + "</span>"
      : '<span class="badge">Practice</span>';
    card.innerHTML =
      '<span class="test-label">' + esc(t.exam || "Mock test") + "</span>" +
      '<h3 class="card-title">' + esc(t.title || "Untitled test") + "</h3>" +
      "<p>" + esc(t.description || "Practice questions for exam preparation.") + "</p>" +
      '<div class="card-meta">' +
        "<span>◷ " + (t.minutes || 0) + " min</span>" +
        "<span>" + (t.questionCount || 0) + " questions</span>" +
        "<span>MCQ</span>" +
      "</div>" +
      '<div class="card-footer">' +
        examBadge +
        '<a class="button button-small" href="test.html?test=' + encodeURIComponent(t.id) + '">Start test</a>' +
      "</div>";
    return card;
  }

  function render() {
    if (!els.grid) return;
    const total = state.filtered.length;
    if (els.countBadge) {
      els.countBadge.textContent = total + (total === 1 ? " test" : " tests");
    }

    if (total === 0) {
      els.grid.hidden = true;
      els.grid.innerHTML = "";
      if (els.empty) els.empty.hidden = false;
      if (els.pagination) els.pagination.hidden = true;
      return;
    }
    els.grid.hidden = false;
    if (els.empty) els.empty.hidden = true;

    const totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    const start = (state.page - 1) * PAGE_SIZE;
    const slice = state.filtered.slice(start, start + PAGE_SIZE);

    els.grid.innerHTML = "";
    slice.forEach(function (t) { els.grid.appendChild(buildCard(t)); });

    if (els.pagination) {
      if (totalPages <= 1) {
        els.pagination.hidden = true;
      } else {
        els.pagination.hidden = false;
        if (els.pageInfo) els.pageInfo.textContent = "Page " + state.page + " of " + totalPages;
        if (els.prev) els.prev.disabled = state.page <= 1;
        if (els.next) els.next.disabled = state.page >= totalPages;
      }
    }
  }

  if (els.form) {
    els.form.addEventListener("submit", function (e) {
      e.preventDefault();
      state.search = els.search ? els.search.value : "";
      state.exam = els.examFilter ? els.examFilter.value : "";
      state.sort = els.sortFilter ? els.sortFilter.value : "latest";
      if (els.categoryList) {
        els.categoryList.querySelectorAll(".category-link").forEach(function (l) {
          l.classList.toggle("active", (l.getAttribute("data-exam") || "") === state.exam);
        });
      }
      applyFilters();
    });
  }
  if (els.search) {
    els.search.addEventListener("input", function () {
      state.search = els.search.value;
      applyFilters();
    });
  }
  if (els.examFilter) {
    els.examFilter.addEventListener("change", function () {
      state.exam = els.examFilter.value;
      if (els.categoryList) {
        els.categoryList.querySelectorAll(".category-link").forEach(function (l) {
          l.classList.toggle("active", (l.getAttribute("data-exam") || "") === state.exam);
        });
      }
      applyFilters();
    });
  }
  if (els.sortFilter) {
    els.sortFilter.addEventListener("change", function () {
      state.sort = els.sortFilter.value;
      applyFilters();
    });
  }
  if (els.prev) {
    els.prev.addEventListener("click", function () {
      if (state.page > 1) { state.page--; render(); }
    });
  }
  if (els.next) {
    els.next.addEventListener("click", function () {
      const totalPages = Math.max(1, Math.ceil(state.filtered.length / PAGE_SIZE));
      if (state.page < totalPages) { state.page++; render(); }
    });
  }

  /* Auth buttons */
  ["signInBtn", "mobileSignInBtn", "createAccountBtn", "mobileCreateBtn"].forEach(function (id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.addEventListener("click", function (e) {
      e.preventDefault();
      document.dispatchEvent(new CustomEvent("pk:open-login-modal"));
    });
  });

  /* Search overlay */
  (function wireSearch() {
    const openBtn = document.getElementById("searchOpen");
    const overlay = document.getElementById("searchOverlay");
    const closeBtn = document.getElementById("searchClose");
    const input = document.getElementById("searchInput");
    if (!openBtn || !overlay) return;
    function open() {
      overlay.classList.add("open");
      overlay.setAttribute("aria-hidden", "false");
      setTimeout(function () { if (input) input.focus(); }, 60);
    }
    function close() {
      overlay.classList.remove("open");
      overlay.setAttribute("aria-hidden", "true");
    }
    openBtn.addEventListener("click", open);
    if (closeBtn) closeBtn.addEventListener("click", close);
    overlay.addEventListener("click", function (e) { if (e.target === overlay) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("open")) close();
    });
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          const q = input.value.trim();
          state.search = q;
          if (els.search) els.search.value = q;
          close();
          applyFilters();
        }
      });
    }
  })();

  (async function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();
    readUrlParams();
    if (els.search) els.search.value = state.search;
    await fetchTests();
    populateExamFilters();
    if (els.examFilter && state.exam) els.examFilter.value = state.exam;
    applyFilters();
  })();

})();
