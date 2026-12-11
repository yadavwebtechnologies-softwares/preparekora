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

  const CACHE_KEY = "pk_homepage_cache_v2";
  const CACHE_TTL_MS = 5 * 60 * 1000;
  const CA_LANG_KEY = "pk_ca_lang";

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

  /* ---------- CA language state ---------- */
  let caLang = "en";
  try { caLang = localStorage.getItem(CA_LANG_KEY) || "en"; } catch (e) {}
  if (caLang !== "en" && caLang !== "as") caLang = "en";
  let caData = null;

  function applyCaLangClass() {
    document.body.classList.toggle("lang-as", caLang === "as");
    document.body.classList.toggle("lang-en", caLang === "en");
  }

  function setCaLang(lang) {
    if (lang !== "en" && lang !== "as") return;
    caLang = lang;
    try { localStorage.setItem(CA_LANG_KEY, lang); } catch (e) {}
    document.querySelectorAll(".lang-tab").forEach(function (t) {
      const active = t.getAttribute("data-lang") === lang;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-pressed", String(active));
    });
    applyCaLangClass();
    if (caData) renderCurrentAffairs(caData);
  }

  function pickLang(enVal, asVal) {
    if (caLang === "as" && asVal && String(asVal).trim()) return asVal;
    return enVal || "";
  }

  /* ---------- Assamese font (admin-controlled) ---------- */
  async function loadAssameseFont() {
    try {
      const settings = await apiFetch("/settings");
      const font = settings && settings.assameseFont === "rangmon" ? "rangmon" : "jyotirupa";
      document.body.classList.remove("font-as-jyotirupa", "font-as-rangmon");
      document.body.classList.add("font-as-" + font);
    } catch (e) {
      document.body.classList.add("font-as-jyotirupa");
    }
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

  /* ---------- Subjects ---------- */
  function renderSubjects(subjects) {
    const grid = $id("subjectsGrid");
    if (!grid || !Array.isArray(subjects)) return;
    grid.innerHTML = "";
    subjects.forEach(function (s) {
      if (!s) return;
      const a = document.createElement("a");
      a.className = "subject-card";
      a.href = typeof s.href === "string" ? s.href : "#";

      const icon = document.createElement("div");
      icon.className = "subject-icon";
      icon.textContent = String(s.icon || "").slice(0, 2).toUpperCase();
      a.appendChild(icon);

      const body = document.createElement("div");
      body.className = "subject-body";
      const h3 = document.createElement("h3");
      h3.textContent = String(s.name || "");
      const p = document.createElement("p");
      const count = Number(s.testCount) || 0;
      p.textContent = count + " test" + (count === 1 ? "" : "s");
      body.appendChild(h3);
      body.appendChild(p);
      a.appendChild(body);

      const arrow = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      arrow.setAttribute("class", "subject-arrow");
      arrow.setAttribute("viewBox", "0 0 24 24");
      const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
      path.setAttribute("d", "M9 18l6-6-6-6");
      arrow.appendChild(path);
      a.appendChild(arrow);

      grid.appendChild(a);
    });
  }

  /* ---------- Current Affairs (bilingual, dates row optional) ---------- */
  function renderCurrentAffairs(data) {
    if (!data) return;
    caData = data;

    const datesRow = $id("caDatesRow"); // may be null
    const cardsGrid = $id("caCardsGrid");
    if (!cardsGrid) return;

    const dates = Array.isArray(data.dates) ? data.dates : [];
    const activeDate = data.activeDate || (dates[0] && dates[0].date) || "";

    if (datesRow) {
      datesRow.innerHTML = "";
      dates.forEach(function (d) {
        if (!d || !d.date) return;
        const a = document.createElement("a");
        a.href = "#";
        a.setAttribute("data-date", d.date);
        if (d.date === activeDate) a.className = "on";

        const label = pickLang(d.label || d.date, d.labelAs);
        a.appendChild(document.createTextNode(label));

        const small = document.createElement("small");
        small.textContent = pickLang(d.dateLabel || "", d.dateLabelAs);
        a.appendChild(small);

        a.addEventListener("click", function (e) {
          e.preventDefault();
          datesRow.querySelectorAll("a").forEach(function (x) { x.classList.remove("on"); });
          a.classList.add("on");
          renderCACards(cardsGrid, d.cards || []);
        });
        datesRow.appendChild(a);
      });
    }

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
        let cls = "badge";
        if (c.badgeType === "primary" || c.badgeType === "red") cls += " badge-primary";
        else if (c.badgeType === "soft" || c.badgeType === "gold") cls += " badge-soft";
        badge.className = cls;
        badge.textContent = c.badge;
        article.appendChild(badge);
      }

      const h3 = document.createElement("h3");
      h3.textContent = pickLang(c.titleEn || c.title, c.titleAs);
      article.appendChild(h3);

      const p = document.createElement("p");
      p.textContent = pickLang(c.descEn || c.description, c.descAs);
      article.appendChild(p);

      const foot = document.createElement("div");
      foot.className = "foot";
      const time = document.createElement("span");
      time.textContent = pickLang(c.readTimeEn || c.readTime, c.readTimeAs);
      foot.appendChild(time);

      const read = document.createElement("a");
      read.className = "more";
      read.href = "current-affairs-reader.html?id=" + encodeURIComponent(c.id || "") + "&lang=" + caLang;
      read.textContent = caLang === "as" ? "পঢ়ক" : "Read";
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

  /* ---------- Why PrepareKora ---------- */
  function renderWhy(items) {
    const grid = $id("whyGrid");
    if (!grid || !Array.isArray(items)) return;
    grid.innerHTML = "";

    const defaultIcons = [
      '<svg viewBox="0 0 24 24"><path d="M4 7V4h16v3"/><path d="M9 20h6"/><path d="M12 4v16"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><path d="M22 4L12 14.01l-3-3"/></svg>',
      '<svg viewBox="0 0 24 24"><path d="M3 3v18h18"/><path d="M7 14l4-4 4 4 5-6"/></svg>'
    ];

    items.forEach(function (w, i) {
      if (!w) return;
      const card = document.createElement("div");
      card.className = "why-mini-card";

      const icon = document.createElement("div");
      icon.className = "why-mini-icon";
      icon.innerHTML = String(w.iconSvg || defaultIcons[i % defaultIcons.length]);
      card.appendChild(icon);

      const body = document.createElement("div");
      body.className = "why-mini-body";

      const h4 = document.createElement("h4");
      h4.textContent = String(w.title || "");
      body.appendChild(h4);

      const p = document.createElement("p");
      p.textContent = String(w.description || "");
      body.appendChild(p);

      card.appendChild(body);
      grid.appendChild(card);
    });
  }

  /* ---------- WhatsApp CTA ---------- */
  function renderWhatsapp(wa) {
    if (!wa) return;
    const h = $id("waHeading");
    const s = $id("waSubtext");
    const b = $id("waBtn");
    if (h && typeof wa.heading === "string") h.textContent = wa.heading;
    if (s && typeof wa.subtext === "string") s.textContent = wa.subtext;
    if (b) {
      if (typeof wa.btnText === "string") b.textContent = wa.btnText;
      if (typeof wa.btnHref === "string") b.href = wa.btnHref;
    }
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
    if (data.subjects) renderSubjects(data.subjects);
    if (data.currentAffairs) renderCurrentAffairs(data.currentAffairs);
    if (data.tests) renderTests(data.tests);
    if (data.why) renderWhy(data.why);
    if (data.whatsapp) renderWhatsapp(data.whatsapp);
    if (data.ebooks) renderEbooks(data.ebooks);
    if (data.cta) renderCta(data.cta);
    if (data.footer) renderFooter(data.footer);
  }

  /* ---------- Lang toggle wiring ---------- */
  function wireCaLangTabs() {
    document.querySelectorAll(".lang-tab").forEach(function (tab) {
      const active = tab.getAttribute("data-lang") === caLang;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
      tab.addEventListener("click", function () {
        setCaLang(tab.getAttribute("data-lang"));
      });
    });
  }

  /* ---------- Init ---------- */
  async function init() {
    applyCaLangClass();
    wireCaLangTabs();
    loadAssameseFont();

    const cached = readCache();
    if (cached) renderAll(cached);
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
