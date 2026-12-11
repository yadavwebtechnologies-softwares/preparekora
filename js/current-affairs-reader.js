"use strict";

/* PrepareKora — Current Affairs reader.
   Loads a single article by ?id= from /current-affairs/:id.
   Loads related articles from the same category. */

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

  function formatDate(d) {
    if (!d) return "";
    try {
      const date = new Date(d);
      if (isNaN(date.getTime())) return d;
      return date.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) { return d; }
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

  function renderNotFound() {
    const title = document.getElementById("readerTitle");
    const deck = document.getElementById("readerDeck");
    const content = document.getElementById("readerContent");
    const category = document.getElementById("readerCategory");
    const dateEl = document.getElementById("readerDate");
    if (title) title.textContent = "Article not found";
    if (deck) deck.textContent = "This article may have been moved or is no longer available.";
    if (category) category.textContent = "Article";
    if (dateEl) dateEl.textContent = "";
    if (content) {
      content.innerHTML = '<p>Try browsing the <a href="current-affairs.html">current affairs listing</a> to find other articles.</p>';
    }
  }

  function renderArticle(a) {
    document.title = (a.title || "Article") + " | PrepareKora.in";
    const category = document.getElementById("readerCategory");
    const dateEl = document.getElementById("readerDate");
    const title = document.getElementById("readerTitle");
    const deck = document.getElementById("readerDeck");
    const image = document.getElementById("readerImage");
    const content = document.getElementById("readerContent");

    if (category) category.textContent = a.category || "Article";
    if (dateEl) {
      const parts = [];
      if (a.date || a.publishedAt) parts.push(formatDate(a.date || a.publishedAt));
      if (a.readMinutes) parts.push(a.readMinutes + " min read");
      dateEl.textContent = parts.join(" · ");
    }
    if (title) title.textContent = a.title || "Untitled";
    if (deck) deck.textContent = a.excerpt || "";
    if (image) {
      if (a.image) {
        image.src = a.image;
        image.alt = a.title || "";
        image.style.display = "";
      } else {
        image.style.display = "none";
      }
    }
    if (content) {
      if (typeof a.content === "string" && a.content.trim()) {
        // If content contains HTML tags, trust it (admin-authored); otherwise wrap paragraphs
        if (/<[a-z][\s\S]*>/i.test(a.content)) {
          content.innerHTML = a.content;
        } else {
          const paragraphs = a.content.split(/\n{2,}/).map(function (p) {
            return "<p>" + esc(p.trim()) + "</p>";
          }).join("");
          content.innerHTML = paragraphs;
        }
      } else {
        content.innerHTML = "<p>" + esc(a.excerpt || "Content coming soon.") + "</p>";
      }
    }
  }

  function renderRelated(list, currentId, category) {
    const container = document.getElementById("relatedList");
    if (!container) return;
    const related = list
      .filter(function (a) { return a.id !== currentId; })
      .filter(function (a) { return !category || a.category === category; })
      .slice(0, 5);

    const pool = related.length > 0 ? related : list.filter(function (a) { return a.id !== currentId; }).slice(0, 5);

    if (pool.length === 0) {
      container.innerHTML = '<p class="muted small">No related articles yet.</p>';
      return;
    }
    container.innerHTML = pool.map(function (a) {
      return '<a class="aside-link" href="current-affairs-reader.html?id=' +
        encodeURIComponent(a.id) + '">' + esc(a.title || "Untitled") + '</a>';
    }).join("");
  }

  (async function init() {
    const yearEl = document.getElementById("currentYear");
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    ["signInBtn", "mobileSignInBtn", "createAccountBtn", "mobileCreateBtn"].forEach(function (id) {
      const el = document.getElementById(id);
      if (!el) return;
      el.addEventListener("click", function (e) {
        e.preventDefault();
        document.dispatchEvent(new CustomEvent("pk:open-login-modal"));
      });
    });

    const params = new URLSearchParams(window.location.search);
    const id = params.get("id");
    if (!id) { renderNotFound(); return; }

    const article = await fetchJSON("/current-affairs/" + encodeURIComponent(id));
    const data = article && article.article ? article.article : article;
    if (!data || !data.id) { renderNotFound(); return; }

    renderArticle(data);

    const allRes = await fetchJSON("/current-affairs?limit=20");
    const all = allRes && Array.isArray(allRes.articles)
      ? allRes.articles
      : (Array.isArray(allRes) ? allRes : []);
    renderRelated(all, data.id, data.category);
  })();

})();
