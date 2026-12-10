"use strict";

(function () {

  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal =
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "0.0.0.0" ||
      host === "" ||
      host.endsWith(".local");
    return isLocal
      ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  const SESSION_KEY = "pk_analytics_session";
  const VISIT_SENT_KEY = "pk_analytics_visit_sent";

  function getSessionId() {
    try {
      let id = sessionStorage.getItem(SESSION_KEY);
      if (!id) {
        id = "s_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem(SESSION_KEY, id);
      }
      return id;
    } catch (e) {
      return "s_" + Date.now().toString(36);
    }
  }

  function getLanguage() {
    try {
      if (window.PK && window.PK.lang) return window.PK.lang;
      return localStorage.getItem("pk_lang") || "en";
    } catch (e) { return "en"; }
  }

  function getDeviceType() {
    const ua = navigator.userAgent || "";
    if (/iPad|Tablet/i.test(ua)) return "tablet";
    if (/Mobi|Android|iPhone/i.test(ua)) return "mobile";
    return "desktop";
  }

  function getPageKey() {
    const path = window.location.pathname || "/";
    const file = path.split("/").pop() || "index.html";
    return file.split("?")[0].split("#")[0] || "index.html";
  }

  function send(payload) {
    try {
      const body = JSON.stringify(payload);
      if (navigator.sendBeacon) {
        const blob = new Blob([body], { type: "application/json" });
        navigator.sendBeacon(API_BASE + "/analytics/event", blob);
      } else {
        fetch(API_BASE + "/analytics/event", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: body,
          keepalive: true
        }).catch(function () {});
      }
    } catch (e) {}
  }

  function trackVisit() {
    try {
      if (sessionStorage.getItem(VISIT_SENT_KEY) === "1") return;
      sessionStorage.setItem(VISIT_SENT_KEY, "1");
    } catch (e) {}

    send({
      type: "visit",
      sessionId: getSessionId(),
      page: getPageKey(),
      language: getLanguage(),
      device: getDeviceType(),
      referrer: document.referrer || "",
      at: Date.now()
    });
  }

  function trackEvent(name, detail) {
    if (!name) return;
    send({
      type: "event",
      name: String(name),
      detail: detail || null,
      sessionId: getSessionId(),
      page: getPageKey(),
      language: getLanguage(),
      device: getDeviceType(),
      at: Date.now()
    });
  }

  function trackPageLeave() {
    try {
      send({
        type: "leave",
        sessionId: getSessionId(),
        page: getPageKey(),
        at: Date.now()
      });
    } catch (e) {}
  }

  window.PK_ANALYTICS = {
    trackVisit: trackVisit,
    trackEvent: trackEvent,
    getSessionId: getSessionId
  };

  function init() {
    trackVisit();

    document.addEventListener("pk:langchange", function (e) {
      trackEvent("lang_change", { lang: e && e.detail ? e.detail.lang : null });
    });

    document.addEventListener("pk:student-auth-changed", function (e) {
      trackEvent("auth_change", { loggedIn: !!(e && e.detail && e.detail.loggedIn) });
    });

    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") trackPageLeave();
    });

    window.addEventListener("pagehide", trackPageLeave);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
