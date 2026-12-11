"use strict";

/* PrepareKora — Homepage data loader.
   Populates Popular Tests / Latest Current Affairs / Featured E-books.
   All features degrade gracefully: if API fails or returns empty,
   the empty state is shown instead of a broken UI. */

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

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  async function fetchJSON(path) {
    try {
      const res = await fetch(API_BASE + path, { headers: { Accept: "application/json" } });
      if (!res.ok) return null;
      return await res.json();
    } catch (e) {
      return null;
    }
  }

  /* ---------- Popular mock tests ---------- */
  async function loadPopularTests() {
    const grid = document.getElementById("popularTestsGrid");
    const empty = document.getElementById("popularTestsEmpty");
    if (!grid) return;

    const data = await fetchJSON("/tests");
    const list = Array.isArray(data) ? data
      : (data && Array.isArray(data.tests) ? data.tests : []);

    // Only published tests, latest 3
    const published = list
      .filter(function (t) { return !t.status || t.status === "published"; })
      .sort(function (a, b) { return (b.publishedAt || 0) - (a.publishedAt || 0); })
      .slice(0, 3);

    if (published.length === 0) {
      grid.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    grid.innerHTML = "";
    published.forEach(function (t) {
      const card = document.createElement("article");
      card.className = "card test-card";
      const examBadge = t.exam
        ? '<span class="badge badge-amber">' + esc(t.exam) + '</span>'
        : '<span class="badge">Practice</span>';
      card.innerHTML =
        '<span class="test-label">' + esc(t.exam || "Mock test") + '</span>' +
        '<h3 class="card-title">' + esc(t.title || "Untitled test") + '</h3>' +
        '<p>' + esc(t.description || "Practice questions for exam preparation.") + '</p>' +
        '<div class="card-meta">' +
          '<span>◷ ' + (t.minutes || 0) + ' min</span>' +
          '<span>' + (t.questionCount || 0) + ' questions</span>' +
          '<span>MCQ</span>' +
        '</div>' +
        '<div class="card-footer">' +
          examBadge +
          '<a class="button button-small" href="test.html?test=' + encodeURIComponent(t.id) + '">Start test</a>' +
        '</div>';
      grid.appendChild(card);
    });
    grid.hidden = false;
    if (empty) empty.hidden = true;
  }

  /* ---------- Featured e-books ---------- */
  async function loadFeaturedBooks() {
    const grid = document.getElementById("featuredBooksGrid");
    const empty = document.getElementById("featuredBooksEmpty");
    if (!grid) return;

    const data = await fetchJSON("/ebooks");
    const list = Array.isArray(data) ? data
      : (data && Array.isArray(data.ebooks) ? data.ebooks : []);

    const published = list
      .filter(function (b) { return !b.status || b.status === "published"; })
      .sort(function (a, b) { return (a.displayOrder || 0) - (b.displayOrder || 0); })
      .slice(0, 4);

    if (published.length === 0) {
      grid.hidden = true;
      if (empty) empty.hidden = false;
      return;
    }

    grid.innerHTML = "";
    const coverColors = ["cover-amber", "cover-deep", "cover-rose", "cover-cream"];
    published.forEach(function (b, i) {
      const card = document.createElement("article");
      card.className = "card book-card";
      const coverClass = coverColors[i % coverColors.length];
      const price = Number(b.price) || 0;
      const orig = Number(b.originalPrice) || 0;
      const priceHtml = orig > price
        ? '<span class="price">₹' + price + '</span><span class="price-old">₹' + orig + '</span>'
        : '<span class="price">₹' + price + '</span>';
      card.innerHTML =
        '<div class="book-cover ' + coverClass + '">' +
          '<div class="book-cover-content">' +
            '<span class="book-cover-overline">PrepareKora study series</span>' +
            '<strong class="book-cover-title">' + esc(b.title || "Untitled") + '</strong>' +
            '<span class="book-cover-subtitle">' + esc(b.category || "Revision guide") + '</span>' +
          '</div>' +
        '</div>' +
        '<div class="card-body">' +
          '<h3 class="card-title">' + esc(b.title || "Untitled") + '</h3>' +
          '<p class="card-copy">' + esc(b.description || "") + '</p>' +
          '<div class="card-footer">' +
            priceHtml +
            '<a class="text-link" href="ebook.html?id=' + encodeURIComponent(b.id) + '">Details <span>→</span></a>' +
          '</div>' +
        '</div>';
      grid.appendChild(card);
    });
    grid.hidden = false;
    if (empty) empty.hidden = true;
  }

  /* ---------- Latest Current Affairs (placeholder until CMS built) ---------- */
  async function loadLatestCA() {
    const grid = document.getElementById("latestCAGrid");
    const featured = document.getElementById("featuredArticleSlot");
    if (!grid) return;

    const data = await fetchJSON("/current-affairs?limit=4");
    const list = Array.isArray(data) ? data
      : (data && Array.isArray(data.articles) ? data.articles : []);

    if (list.length === 0) {
      // Keep placeholder shown in featured slot, hide grid
      grid.hidden = true;
      return;
    }

    const [first, ...rest] = list;
    if (featured && first) {
      featured.innerHTML =
        (first.image
          ? '<img src="' + esc(first.image) + '" alt="' + esc(first.title || "") + '" loading="lazy">'
          : '') +
        '<div class="featured-article-copy">' +
          '<span class="badge badge-amber">Featured explainer</span>' +
          '<span class="article-date mt-14">' +
            esc(first.date || "") + (first.category ? ' · ' + esc(first.category) : '') +
          '</span>' +
          '<h3>' + esc(first.title || "") + '</h3>' +
          '<p>' + esc(first.excerpt || "") + '</p>' +
          '<a class="button button-small" href="current-affairs-reader.html?id=' +
            encodeURIComponent(first.id) + '">Read article <span>→</span></a>' +
        '</div>';
    }

    grid.innerHTML = "";
    rest.slice(0, 3).forEach(function (a) {
      const card = document.createElement("article");
      card.className = "card article-card";
      card.innerHTML =
        (a.image ? '<img class="article-image" src="' + esc(a.image) + '" alt="' + esc(a.title || "") + '" loading="lazy">' : '') +
        '<div class="article-content">' +
          '<span class="article-date">' + esc(a.date || "") + (a.category ? ' · ' + esc(a.category) : '') + '</span>' +
          '<h3>' + esc(a.title || "") + '</h3>' +
          '<p>' + esc(a.excerpt || "") + '</p>' +
          '<div class="card-footer">' +
            '<a class="text-link" href="current-affairs-reader.html?id=' +
              encodeURIComponent(a.id) + '">Read more <span>→</span></a>' +
          '</div>' +
        '</div>';
      grid.appendChild(card);
    });
    grid.hidden = rest.length === 0;
  }

  /* ---------- Announcements (placeholder until CMS built) ---------- */
  async function loadAnnouncement() {
    const el = document.getElementById("homeAnnouncement");
    if (!el) return;
    const data = await fetchJSON("/announcements?limit=1");
    const list = Array.isArray(data) ? data
      : (data && Array.isArray(data.announcements) ? data.announcements : []);
    if (list.length === 0) return;
    const a = list[0];
    el.querySelector("p").innerHTML =
      (a.title ? '<strong>' + esc(a.title) + ':</strong> ' : '') +
      esc(a.body || "");
  }

  /* ---------- Auth buttons ---------- */
  function wireAuthButtons() {
    ["signInBtn", "mobileSignInBtn", "createAccountBtn", "mobileCreateBtn"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", function (e) {
        e.preventDefault();
        document.dispatchEvent(new CustomEvent("pk:open-login-modal"));
      });
    });
  }

  /* ---------- Search overlay ---------- */
  function wireSearch() {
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
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) close();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.classList.contains("open")) close();
    });

    // On Enter in search input — go to mock-test listing with query
    if (input) {
      input.addEventListener("keydown", function (e) {
        if (e.key === "Enter") {
          const q = input.value.trim();
          window.location.href = "mock-test.html" + (q ? "?q=" + encodeURIComponent(q) : "");
        }
      });
    }
  }

  /* ---------- Year ---------- */
  function setYear() {
    const el = document.getElementById("currentYear");
    if (el) el.textContent = new Date().getFullYear();
  }

  /* ---------- Init ---------- */
  (async function init() {
    setYear();
    wireAuthButtons();
    wireSearch();

    await Promise.allSettled([
      loadPopularTests(),
      loadLatestCA(),
      loadFeaturedBooks(),
      loadAnnouncement()
    ]);
  })();

})();
