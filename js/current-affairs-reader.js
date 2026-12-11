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

  const CA_LANG_KEY = "pk_ca_lang";

  const params = new URLSearchParams(window.location.search);
  const cardId = params.get("id") || "";
  let lang = params.get("lang") || "";
  try {
    if (!lang) lang = localStorage.getItem(CA_LANG_KEY) || "en";
  } catch (e) { if (!lang) lang = "en"; }
  if (lang !== "en" && lang !== "as") lang = "en";

  let card = null;

  function $id(id) { return document.getElementById(id); }

  function esc(v) {
    return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) {
      const m = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" };
      return m[c];
    });
  }

  function pick(enVal, asVal) {
    if (lang === "as" && asVal && String(asVal).trim()) return asVal;
    return enVal || "";
  }

  function formatDate(dateStr) {
    if (!dateStr) return "—";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function updateLangTabs() {
    document.querySelectorAll("#readerLangToggle .lang-tab").forEach(function (t) {
      const active = t.getAttribute("data-lang") === lang;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(newLang) {
    if (newLang !== "en" && newLang !== "as") return;
    if (!card) return;

    // Only allow switching to a language that has content
    if (newLang === "as") {
      const hasAs = card.titleAs || card.descAs || card.contentAs;
      if (!hasAs) {
        newLang = "en";
      }
    }

    lang = newLang;
    try { localStorage.setItem(CA_LANG_KEY, lang); } catch (e) {}
    updateLangTabs();
    render();
  }

  function applyAssameseFont() {
    try {
      const raw = localStorage.getItem("pk_assamese_font");
      const font = raw === "rangmon" ? "rangmon" : "jyotirupa";
      document.body.classList.remove("font-as-jyotirupa", "font-as-rangmon");
      document.body.classList.add("font-as-" + font);
    } catch (e) {
      document.body.classList.add("font-as-jyotirupa");
    }
  }

  /* Parse multiline content into numbered points.
     Format: one point per line. Prefix [premium] for locked points. */
  function parsePoints(contentRaw) {
    if (!contentRaw || typeof contentRaw !== "string") return [];
    return contentRaw
      .split(/\r?\n/)
      .map(function (line) { return line.trim(); })
      .filter(function (line) { return line.length > 0; })
      .map(function (line) {
        let text = line;
        let premium = false;
        const m = text.match(/^\[premium\]\s*/i);
        if (m) {
          premium = true;
          text = text.slice(m[0].length);
        }
        return { text: text, premium: premium };
      });
  }

  function render() {
    if (!card) return;

    // --- Date-based header ---
    const dateEl = $id("readerDate");
    if (dateEl) dateEl.textContent = formatDate(card.date);

    // --- Bilingual indicator ---
    const hasAs = !!(card.titleAs && String(card.titleAs).trim()) ||
                  !!(card.contentAs && String(card.contentAs).trim());
    const bilingualEl = $id("readerBilingual");
    if (bilingualEl) {
      bilingualEl.textContent = hasAs ? "English / অসমীয়া" : "English only";
    }

    // --- Hide language toggle if not bilingual ---
    const langToggle = $id("readerLangToggle");
    if (langToggle) {
      langToggle.style.display = hasAs ? "" : "none";
    }

    // --- Pick content per language ---
    const title = pick(card.titleEn || card.title, card.titleAs) || "Untitled";
    const desc = pick(card.descEn || card.description, card.descAs);
    const content = pick(card.contentEn || card.content, card.contentAs);
    const readTime = pick(card.readTimeEn || card.readTime, card.readTimeAs);

    // --- Badge ---
    const badgeEl = $id("readerBadge");
    if (badgeEl) {
      if (card.badge) {
        let cls = "badge";
        if (card.badgeType === "primary" || card.badgeType === "red") cls += " badge-primary";
        else if (card.badgeType === "soft" || card.badgeType === "gold") cls += " badge-soft";
        badgeEl.className = cls;
        badgeEl.textContent = card.badge;
        badgeEl.hidden = false;
      } else {
        badgeEl.hidden = true;
      }
    }

    // --- Title + desc + read time ---
    const titleEl = $id("readerTitle");
    if (titleEl) titleEl.textContent = title;

    const descEl = $id("readerDesc");
    if (descEl) {
      descEl.textContent = desc;
      descEl.hidden = !desc;
    }

    const readTimeEl = $id("readerReadTime");
    if (readTimeEl) readTimeEl.textContent = readTime || "";

    // --- Parse points ---
    const points = parsePoints(content);

    // --- Update count ---
    const countEl = $id("readerCount");
    if (countEl) {
      const n = points.length;
      countEl.textContent = n + " update" + (n === 1 ? "" : "s");
    }

    // --- Render numbered points ---
    const pointsEl = $id("readerPoints");
    if (pointsEl) {
      pointsEl.innerHTML = "";

      if (points.length === 0) {
        const empty = document.createElement("li");
        empty.className = "reader-point-empty";
        empty.textContent = "No content available for this article.";
        pointsEl.appendChild(empty);
      } else {
        points.forEach(function (p, i) {
          const li = document.createElement("li");
          li.className = "reader-point" + (p.premium ? " is-premium" : "");

          const num = document.createElement("span");
          num.className = "reader-point-num";
          num.textContent = String(i + 1);
          li.appendChild(num);

          const body = document.createElement("div");
          body.className = "reader-point-body";

          const text = document.createElement("p");
          text.className = "reader-point-text";
          text.textContent = p.text;
          body.appendChild(text);

          if (p.premium) {
            const chip = document.createElement("span");
            chip.className = "premium-chip";
            chip.innerHTML = '<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg> Premium';
            body.appendChild(chip);
          }

          li.appendChild(body);
          pointsEl.appendChild(li);
        });
      }
    }

    // --- Locked banner ---
    const anyPremium = points.some(function (p) { return p.premium; });
    const lockedEl = $id("readerLocked");
    if (lockedEl) lockedEl.hidden = !anyPremium;

    // --- Reveal article ---
    $id("readerLoading").hidden = true;
    $id("readerError").hidden = true;
    $id("readerArticle").hidden = false;

    // --- Document title ---
    document.title = title + " — PrepareKora";

    // --- As body class for Assamese font ---
    document.body.classList.toggle("lang-as", lang === "as");
  }

  function wireLangTabs() {
    document.querySelectorAll("#readerLangToggle .lang-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        setLang(t.getAttribute("data-lang"));
      });
    });
  }

  async function loadArticle() {
    if (!cardId) {
      $id("readerLoading").hidden = true;
      $id("readerError").hidden = false;
      return;
    }
    try {
      const res = await fetch(API_BASE + "/current-affairs/card/" + encodeURIComponent(cardId), {
        headers: { "Accept": "application/json" }
      });
      if (!res.ok) throw new Error("HTTP " + res.status);
      const data = await res.json();
      card = data.card || data;

      if (!card) {
        $id("readerLoading").hidden = true;
        $id("readerError").hidden = false;
        return;
      }

      // If a URL lang was provided but Assamese content is empty, fall back to English
      if (lang === "as" && !card.titleAs && !card.contentAs) lang = "en";

      updateLangTabs();
      render();
    } catch (e) {
      $id("readerLoading").hidden = true;
      $id("readerError").hidden = false;
    }
  }

  function init() {
    applyAssameseFont();
    wireLangTabs();
    updateLangTabs();
    document.body.classList.toggle("lang-as", lang === "as");
    const year = $id("year");
    if (year) year.textContent = new Date().getFullYear();
    loadArticle();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }

})();
