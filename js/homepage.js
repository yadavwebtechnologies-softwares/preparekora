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

  const CACHE_KEY = "pk_homepage_cache_v1";
  const CACHE_TTL_MS = 5 * 60 * 1000;

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || !parsed.ts || (Date.now() - parsed.ts) > CACHE_TTL_MS) return null;
      return parsed.data || null;
    } catch (e) { return null; }
  }

  function writeCache(data) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ ts: Date.now(), data: data }));
    } catch (e) {}
  }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function $id(id) { return document.getElementById(id); }

  async function apiFetch(path) {
    const res = await fetch(API_BASE + path, {
      method: "GET",
      headers: { "Accept": "application/json" }
    });
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.json();
  }

  /* ---------- Hero ---------- */
  function renderHero(hero) {
    if (!hero) return;
    const h = $id("heroHeading");
    const s = $id("heroSubtext");
    const b1 = $id("heroBtn1");
    const b2 = $id("heroBtn2");
    const qp = $id("heroQuickPoints");
    if (h && typeof hero.heading === "string") h.textContent = hero.heading;
    if (s && typeof hero.subtext === "string") s.textContent = hero.subtext;
    if (b1) {
      if (typeof hero.btn1Text === "string") b1.textContent = hero.btn1Text;
      if (typeof hero.btn1Href === "string") b1.href = hero.btn1Href;
    }
    if (b2) {
      if (typeof hero.btn2Text === "string") b2.textContent = hero.btn2Text;
      if (typeof hero.btn2Href === "string") b2.href = hero.btn2Href;
    }
    if (qp && Array.isArray(hero.quickPoints)) {
      const ol = qp.querySelector("ol");
      if (ol) {
        ol.innerHTML = "";
        hero.quickPoints.forEach(function (p) {
          const li = document.createElement("li");
          if (p && typeof p.label === "string" && typeof p.text === "string") {
            const strong = document.createElement("strong");
            strong.textContent = p.label + ":";
            li.appendChild(strong);
            li.appendChild(document.createTextNode(" " + p.text));
          } else if (typeof p === "string") {
            li.textContent = p;
          }
          ol.appendChild(li);
        });
      }
    }
  }

  /* ---------- Stats ---------- */
  function renderStats(stats) {
    const grid = $id("statsGrid");
    if (!grid || !Array.isArray(stats)) return;
    grid.innerHTML = "";
    stats.forEach(function (s) {
      if (!s) return;
      const div = document.createElement("div");
      const b = document.createElement("b");
      b.textContent = String(s.value == null ? "" : s.value);
      const span = document.createElement("span");
      span.textContent = String(s.label == null ? "" : s.label);
      div.appendChild(b);
      div.appendChild(span);
      grid.appendChild(div);
    });
  }

  /* ---------- Categories ---------- */
  function renderCategories(cats) {
    const grid = $id("categoriesGrid");
    if (!grid || !Array.isArray(cats)) return;
    grid.innerHTML = "";
    cats.forEach(function (c) {
      if (!c) return;
      const a = document.createElement("a");
      a.className = "cat";
      a.href = typeof c.href === "string" ? c.href : "#";
      const i = document.createElement("i");
      i.textContent = String(c.icon || "").slice(0, 2).toUpperCase();
      a.appendChild(i);
      a.appendChild(document.createTextNode(String(c.name || "")));
      grid.appendChild(a);
    });
  }

  /* ---------- Current Affairs ---------- */
  function renderCurrentAffairs(data) {
    if (!data) return;
    const datesRow = $id("caDatesRow");
    const cardsGrid = $id("caCardsGrid");
    if (!datesRow || !cardsGrid) return;

    const dates = Array.isArray(data.dates) ? data.dates : [];
    const activeDate = data.activeDate || (dates[0] && dates[0].date) || "";

    datesRow.innerHTML = "";
    dates.forEach(function (d) {
      if (!d || !d.date) return;
      const a = document.createElement("a");
      a.href = "#";
      a.setAttribute("data-date", d.date);
      if (d.date === activeDate) a.className = "on";
      a.appendChild(document.createTextNode(d.label || d.date));
      const small = document.createElement("small");
      small.textContent = d.dateLabel || "";
      a.appendChild(small);
      a.addEventListener("click", function (e) {
        e.preventDefault();
        datesRow.querySelectorAll("a").forEach(function (x) { x.classList.remove("on"); });
        a.classList.add("on");
        renderCACards(cardsGrid, d.cards || []);
      });
      datesRow.appendChild(a);
    });

    const activeGroup = dates.find(function (d) { return d.date === activeDate; });
    renderCACards(cardsGrid, activeGroup ? (activeGroup.cards || []) : []);
  }

  function renderCACards(grid, cards) {
    grid.innerHTML = "";
    (cards || []).forEach(function (c) {
      if (!c) return;
      const article = document.createElement("article");
      article.className = "card" + (c.wide ? " wide" : "");

      if (c.badge) {
        const badge = document.createElement("span");
        badge.className = "badge" + (c.badgeType === "red" ? " red" : c.badgeType === "gold" ? " gold" : "");
        badge.textContent = c.badge;
        article.appendChild(badge);
      }
      const h3 = document.createElement("h3");
      h3.textContent = String(c.title || "");
      article.appendChild(h3);

      const p = document.createElement("p");
      p.textContent = String(c.description || "");
      article.appendChild(p);

      const foot = document.createElement("div");
      foot.className = "foot";
      const time = document.createElement("span");
      time.textContent = String(c.readTime || "");
      foot.appendChild(time);
      const read = document.createElement("a");
      read.className = "more";
      read.href = typeof c.href === "string" ? c.href : "#";
      read.textContent = "Read";
      foot.appendChild(read);
      article.appendChild(foot);

      grid.appendChild(article);
    });
  }

  /* ---------- Tests ---------- */
  function renderTests(tests) {
    const grid = $id("testsGrid");
    if (!grid || !Array.isArray(tests)) return;
    grid.innerHTML = "";
    tests.forEach(function (t) {
      if (!t) return;
      const article = document.createElement("article");
      article.className = "card test";

      if (t.badge) {
        const badge = document.createElement("span");
        badge.className = "badge" + (t.badgeType === "red" ? " red" : t.badgeType === "gold" ? " gold" : "");
        badge.textContent = t.badge;
        article.appendChild(badge);
      }
      const h3 = document.createElement("h3");
      h3.textContent = String(t.title || "");
      article.appendChild(h3);

      const meta = document.createElement("div");
      meta.className = "test-meta";
      if (t.questions) {
        const s1 = document.createElement("span");
        s1.textContent = t.questions + " questions";
        meta.appendChild(s1);
      }
      if (t.minutes) {
        const s2 = document.createElement("span");
        s2.textContent = t.minutes + " min";
        meta.appendChild(s2);
      }
      if (t.negativeMarking != null) {
        const s3 = document.createElement("span");
        s3.textContent = "−" + t.negativeMarking;
        meta.appendChild(s3);
      }
      article.appendChild(meta);

      const p = document.createElement("p");
      p.textContent = String(t.description || "");
      article.appendChild(p);

      const go = document.createElement("a");
      go.className = "go" + (t.gated ? " alt" : "");
      go.href = typeof t.href === "string" ? t.href : "#";
      go.textContent = t.gated ? "Unlock test" : "Start test";
      article.appendChild(go);

      grid.appendChild(article);
    });
  }

  /* ---------- Ebooks ---------- */
  function renderEbooks(ebooks) {
    const grid = $id("ebooksGrid");
    if (!grid || !Array.isArray(ebooks)) return;
    grid.innerHTML = "";
    ebooks.forEach(function (e) {
      if (!e) return;
      const article = document.createElement("article");
      article.className = "book";

      const cover = document.createElement("div");
      const styleClass = (e.coverStyle === "c2" || e.coverStyle === "c3" || e.coverStyle === "c4") ? e.coverStyle : "c1";
      cover.className = "cover " + styleClass;
      const b = document.createElement("b");
      b.textContent = String(e.title || "");
      cover.appendChild(b);
      if (e.coverSubtitle) {
        const small = document.createElement("small");
        small.textContent = String(e.coverSubtitle);
        cover.appendChild(small);
      }
      article.appendChild(cover);

      const h3 = document.createElement("h3");
      h3.textContent = String(e.title || "");
      article.appendChild(h3);

      const p = document.createElement("p");
      p.textContent = String(e.description || "");
      article.appendChild(p);

      const price = document.createElement("p");
      price.className = "price";
      if (Number(e.originalPrice) > Number(e.price) && Number(e.price) > 0) {
        price.appendChild(document.createTextNode("₹" + e.price));
        const s = document.createElement("s");
        s.textContent = "₹" + e.originalPrice;
        price.appendChild(s);
      } else if (Number(e.price) > 0) {
        price.textContent = "₹" + e.price;
      } else {
        price.textContent = "Free";
      }
      article.appendChild(price);

      grid.appendChild(article);
    });
  }

  /* ---------- CTA ---------- */
  function renderCta(cta) {
    if (!cta) return;
    const h = $id("ctaHeading");
    const s = $id("ctaSubtext");
    const b = $id("ctaBtn");
    if (h && typeof cta.heading === "string") h.textContent = cta.heading;
    if (s && typeof cta.subtext === "string") s.textContent = cta.subtext;
    if (b) {
      if (typeof cta.btnText === "string") b.textContent = cta.btnText;
      if (typeof cta.btnHref === "string") b.href = cta.btnHref;
    }
  }

  /* ---------- Footer ---------- */
  function renderFooter(footer) {
    if (!footer) return;
    const brand = $id("footerBrand");
    const desc = $id("footerDesc");
    const copy = $id("footerCopy");
    if (brand && typeof footer.brand === "string") brand.textContent = footer.brand;
    if (desc && typeof footer.desc === "string") desc.textContent = footer.desc;
    if (copy && typeof footer.copy === "string") copy.textContent = footer.copy;
  }

  /* ---------- Render All ---------- */
  function renderAll(data) {
    if (!data) return;
    if (data.hero) renderHero(data.hero);
    if (data.stats) renderStats(data.stats);
    if (data.categories) renderCategories(data.categories);
    if (data.currentAffairs) renderCurrentAffairs(data.currentAffairs);
    if (data.tests) renderTests(data.tests);
    if (data.ebooks) renderEbooks(data.ebooks);
    if (data.cta) renderCta(data.cta);
    if (data.footer) renderFooter(data.footer);
  }

  /* ---------- Init ---------- */
  async function init() {
    const cached = readCache();
    if (cached) {
      renderAll(cached);
    }
    try {
      const fresh = await apiFetch("/homepage");
      renderAll(fresh);
      writeCache(fresh);
    } catch (e) {
      if (!cached) {
        console.warn("[PrepareKora] Homepage load failed:", e);
      }
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
