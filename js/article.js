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
  let relatedCards = [];

  let utterance = null;
  let ttsActive = false;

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
    if (!dateStr) return "";
    const parts = String(dateStr).split("-");
    if (parts.length !== 3) return dateStr;
    const d = new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
  }

  function updateLangTabs() {
    document.querySelectorAll("#articleLangToggle .lang-tab").forEach(function (t) {
      const active = t.getAttribute("data-lang") === lang;
      t.classList.toggle("is-active", active);
      t.setAttribute("aria-pressed", String(active));
    });
  }

  function setLang(newLang) {
    if (newLang !== "en" && newLang !== "as") return;
    if (newLang === "as") {
      const hasAs = card && (card.titleAs || card.contentAs);
      if (!hasAs) newLang = "en";
    }
    lang = newLang;
    try { localStorage.setItem(CA_LANG_KEY, lang); } catch (e) {}
    document.body.classList.toggle("lang-as", lang === "as");
    updateLangTabs();
    render();
    stopTts();
  }

  /* Parse multiline content into paragraphs/points.
     - One point per line
     - `[premium]` prefix → locked
     - `## heading` → subheading
     - Blank lines ignored
  */
  function parseContent(raw) {
    if (!raw || typeof raw !== "string") return [];
    return raw
      .split(/\r?\n/)
      .map(function (l) { return l.trim(); })
      .filter(function (l) { return l.length > 0; })
      .map(function (line) {
        let text = line;
        let premium = false;
        let type = "point";

        const p = text.match(/^\[premium\]\s*/i);
        if (p) {
          premium = true;
          text = text.slice(p[0].length);
        }
        if (text.indexOf("## ") === 0) {
          type = "heading";
          text = text.slice(3);
        }
        return { text: text, premium: premium, type: type };
      });
  }

  function render() {
    if (!card) return;

    document.title = pick(card.titleEn || card.title, card.titleAs) + " — PrepareKora";

    // Badge
    const badgeEl = $id("articleBadge");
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

    // Title + desc + meta
    $id("articleTitle").textContent = pick(card.titleEn || card.title, card.titleAs) || "Untitled";
    const descEl = $id("articleDesc");
    const desc = pick(card.descEn || card.description, card.descAs);
    if (descEl) {
      descEl.textContent = desc;
      descEl.hidden = !desc;
    }

    $id("articleDate").textContent = formatDate(card.date);
    const readTime = pick(card.readTimeEn || card.readTime, card.readTimeAs);
    const rtEl = $id("articleReadTime");
    if (rtEl) {
      rtEl.textContent = readTime || "";
      rtEl.hidden = !readTime;
    }

    // Body
    const bodyEl = $id("articleBody");
    bodyEl.innerHTML = "";

    const content = pick(card.contentEn || card.content, card.contentAs);
    const items = parseContent(content);

    if (items.length === 0) {
      const empty = document.createElement("p");
      empty.className = "article-body-empty";
      empty.textContent = "No content available for this article.";
      bodyEl.appendChild(empty);
    } else {
      let ol = null;

      items.forEach(function (it) {
        if (it.type === "heading") {
          const h2 = document.createElement("h2");
          h2.className = "article-h2";
          h2.textContent = it.text;
          bodyEl.appendChild(h2);
          ol = null;
          return;
        }

        if (!ol) {
          ol = document.createElement("ol");
          ol.className = "article-points";
          bodyEl.appendChild(ol);
        }

        const li = document.createElement("li");
        li.className = "article-point" + (it.premium ? " is-premium" : "");
        li.textContent = it.text;
        ol.appendChild(li);
      });
    }

    // Premium banner (if any premium point exists)
    const anyPremium = items.some(function (it) { return it.premium; });
    const locked = $id("articleLocked");
    if (locked) locked.hidden = !anyPremium;

    // Show TTS if browser supports
    const toolbar = $id("articleToolbar");
    if (toolbar) {
      toolbar.hidden = !("speechSynthesis" in window);
    }

    $id("articleLoading").hidden = true;
    $id("articleError").hidden = true;
    $id("articleContent").hidden = false;
  }

  /* ---------- TTS (optional feature, not primary) ---------- */
  function stopTts() {
    if ("speechSynthesis" in window) window.speechSynthesis.cancel();
    utterance = null;
    ttsActive = false;
    const stopBtn = $id("articleTtsStopBtn");
    const playBtn = $id("articleTtsBtn");
    if (stopBtn) stopBtn.hidden = true;
    if (playBtn) playBtn.disabled = false;
  }

  function playTts() {
    if (!("speechSynthesis" in window) || !card) return;
    stopTts();

    const title = pick(card.titleEn || card.title, card.titleAs);
    const body = pick(card.contentEn || card.content, card.contentAs);
    const plain = (title + ". " + (body || "")).replace(/\[premium\]/gi, "");
    if (!plain.trim()) return;

    utterance = new SpeechSynthesisUtterance(plain);
    utterance.lang = lang === "as" ? "as-IN" : "en-IN";
    utterance.rate = 0.95;

    const voices = window.speechSynthesis.getVoices();
    const targets = lang === "as" ? ["as", "hi", "bn"] : ["en-IN", "en"];
    for (let i = 0; i < targets.length; i++) {
      const v = voices.find(function (vv) {
        return vv.lang.toLowerCase().indexOf(targets[i]) === 0;
      });
      if (v) { utterance.voice = v; break; }
    }

    utterance.onend = stopTts;
    utterance.onerror = stopTts;

    ttsActive = true;
    const stopBtn = $id("articleTtsStopBtn");
    const playBtn = $id("articleTtsBtn");
    if (stopBtn) stopBtn.hidden = false;
    if (playBtn) playBtn.disabled = true;

    window.speechSynthesis.speak(utterance);
  }

  /* ---------- Related articles ---------- */
  async function loadRelated() {
    try {
      const res = await fetch(API_BASE + "/current-affairs/list?page=1&limit=4", {
        headers: { "Accept": "application/json" }
      });
      if (!res.ok) return;
      const data = await res.json();
      const cards = (Array.isArray(data.cards) ? data.cards : [])
        .filter(function (c) { return c.id !== cardId; })
        .slice(0, 3);

      if (cards.length === 0) return;
      relatedCards = cards;
      renderRelated();
    } catch (e) {}
  }

  function renderRelated() {
    const section = $id("articleRelated");
    const grid = $id("articleRelatedGrid");
    if (!section || !grid) return;

    grid.innerHTML = "";
    relatedCards.forEach(function (c) {
      const a = document.createElement("a");
      a.className = "ca-archive-card";
      a.href = "article.html?id=" + encodeURIComponent(c.id) + "&lang=" + lang;

      const top = document.createElement("div");
      top.className = "ca-card-top";
      if (c.badge) {
        const badge = document.createElement("span");
        badge.className = "badge";
        badge.textContent = c.badge;
        top.appendChild(badge);
      }
      const date = document.createElement("span");
      date.className = "ca-card-date";
      date.textContent = formatDate(c.date);
      top.appendChild(date);
      a.appendChild(top);

      const h3 = document.createElement("h3");
      h3.className = "ca-card-title";
      h3.textContent = pick(c.titleEn || c.title, c.titleAs);
      a.appendChild(h3);

      const foot = document.createElement("div");
      foot.className = "ca-card-foot";
      const readMore = document.createElement("span");
      readMore.className = "more";
      readMore.textContent = "Read →";
      foot.appendChild(readMore);
      a.appendChild(foot);

      grid.appendChild(a);
    });

    section.hidden = false;
  }

  /* ---------- Load article ---------- */
  async function loadArticle() {
    if (!cardId) {
      $id("articleLoading").hidden = true;
      $id("articleError").hidden = false;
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
        $id("articleLoading").hidden = true;
        $id("articleError").hidden = false;
        return;
      }

      // If Assamese requested but unavailable, fall back
      if (lang === "as" && !card.titleAs && !card.contentAs) lang = "en";

      document.body.classList.toggle("lang-as", lang === "as");
      updateLangTabs();
      render();
      loadRelated();
    } catch (e) {
      $id("articleLoading").hidden = true;
      $id("articleError").hidden = false;
    }
  }

  function init() {
    updateLangTabs();
    document.querySelectorAll("#articleLangToggle .lang-tab").forEach(function (t) {
      t.addEventListener("click", function () {
        setLang(t.getAttribute("data-lang"));
      });
    });

    const playBtn = $id("articleTtsBtn");
    if (playBtn) playBtn.addEventListener("click", playTts);
    const stopBtn = $id("articleTtsStopBtn");
    if (stopBtn) stopBtn.addEventListener("click", stopTts);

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
