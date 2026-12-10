"use strict";

(function () {

  const STORAGE_KEY = "pk_lang";
  const DEFAULT_LANG = "en";

  const DICT = {
    en: {
      navAbout: "About",
      navFindUs: "Find Us",
      mockTestsHeading: "Mock Tests",
      mockTestsSub: "Explore mock tests and prepare for your next exam.",
      freeTests: "Free Tests",
      today: "Today",
      yesterday: "Yesterday",
      earlier: "Earlier",
      ebooksHeading: "Ebooks & Guidebooks",
      ebooksSub: "Curated guides to boost your exam preparation.",
      noMockTests: "No mock tests available.",
      loadFailed: "Could not load tests. Please refresh.",
      start: "Start",
      byLine: "By {name}",
      questionsUnit: "questions",
      minutesUnit: "minutes",
      freeTest: "Free",
      Previous: "Previous",
      Next: "Next",
      pageOf: "Page {a} of {b}",
      searchPlaceholder: "Search tests or teachers...",
      searchHint: "Search for a mock test or teacher.",
      noMatches: "No matches found.",
      loading: "Loading…"
    },
    as: {
      navAbout: "পৰিচয়",
      navFindUs: "আমাক লগ কৰক",
      mockTestsHeading: "মক টেষ্ট",
      mockTestsSub: "মক টেষ্ট চাওক আৰু পৰৱৰ্তী পৰীক্ষাৰ বাবে প্ৰস্তুতি চলাওক।",
      freeTests: "বিনামূলীয়া টেষ্ট",
      today: "আজি",
      yesterday: "কালি",
      earlier: "পূৰ্বতে",
      ebooksHeading: "ই-বুক আৰু গাইডবুক",
      ebooksSub: "পৰীক্ষাৰ প্ৰস্তুতি বঢ়াবলৈ নিৰ্বাচিত গাইড।",
      noMockTests: "কোনো মক টেষ্ট উপলব্ধ নাই।",
      loadFailed: "টেষ্ট লোড কৰিব পৰা নগ'ল। অনুগ্ৰহ কৰি ৰিফ্ৰেছ কৰক।",
      start: "আৰম্ভ",
      byLine: "{name} ৰ দ্বাৰা",
      questionsUnit: "প্ৰশ্ন",
      minutesUnit: "মিনিট",
      freeTest: "বিনামূলীয়া",
      Previous: "পূৰ্বৱৰ্তী",
      Next: "পৰৱৰ্তী",
      pageOf: "পৃষ্ঠা {a} ৰ {b}",
      searchPlaceholder: "টেষ্ট বা শিক্ষক সন্ধান কৰক...",
      searchHint: "মক টেষ্ট বা শিক্ষক সন্ধান কৰক।",
      noMatches: "কোনো মিল পোৱা নগ'ল।",
      loading: "লোড হৈ আছে…"
    }
  };

  function readLang() {
    try {
      const v = localStorage.getItem(STORAGE_KEY);
      if (v === "en" || v === "as") return v;
    } catch (e) {}
    return DEFAULT_LANG;
  }

  function writeLang(lang) {
    try { localStorage.setItem(STORAGE_KEY, lang); } catch (e) {}
  }

  function t(key, vars) {
    const lang = window.PK && window.PK.lang ? window.PK.lang : readLang();
    const dict = DICT[lang] || DICT.en;
    let str = dict[key];
    if (str == null) str = DICT.en[key];
    if (str == null) return key;
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        str = str.replace(new RegExp("\\{" + k + "\\}", "g"), String(vars[k]));
      });
    }
    return str;
  }

  function locale() {
    return (window.PK && window.PK.lang === "as") ? "as-IN" : "en-IN";
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = t(key);
      if (val !== key) el.textContent = val;
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
      const key = el.getAttribute("data-i18n-placeholder");
      const val = t(key);
      if (val !== key) el.setAttribute("placeholder", val);
    });
  }

  function updateLangButtons() {
    const lang = window.PK.lang;
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      const isActive = btn.getAttribute("data-lang") === lang;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  function setLang(lang, silent) {
    if (lang !== "en" && lang !== "as") return;
    window.PK.lang = lang;
    writeLang(lang);
    document.documentElement.setAttribute("lang", lang);
    applyTranslations();
    updateLangButtons();
    if (!silent) {
      try {
        document.dispatchEvent(new CustomEvent("pk:langchange", { detail: { lang: lang } }));
      } catch (e) {}
    }
  }

  function wireLangButtons() {
    document.querySelectorAll(".lang-btn").forEach(function (btn) {
      btn.addEventListener("click", function () {
        const lang = btn.getAttribute("data-lang");
        if (lang && lang !== window.PK.lang) setLang(lang);
      });
    });
  }

  window.PK = window.PK || {};
  window.PK.t = t;
  window.PK.locale = locale;
  window.PK.lang = readLang();
  window.PK.setLang = setLang;

  function init() {
    document.documentElement.setAttribute("lang", window.PK.lang);
    applyTranslations();
    updateLangButtons();
    wireLangButtons();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
