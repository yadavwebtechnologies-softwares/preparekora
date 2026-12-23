"use strict";
(function () {
  if (window.innerWidth > 640) return;
  function inject() {
    if (document.querySelector(".mobile-bottom-nav")) return;
    const path = (window.location.pathname || "").split("/").pop() || "index.html";
    const items = [
      { href: "index.html", label: (window.PK && PK.t) ? PK.t("navHome") || "Home" : "Home", key: "index.html",
        icon: '<path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><path d="M9 22V12h6v10"/>' },
      { href: "exams.html", label: (window.PK && PK.t) ? PK.t("navExams") || "Exams" : "Exams", key: "exams.html",
        icon: '<path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/>' },
      { href: "mock-tests.html", label: (window.PK && PK.t) ? PK.t("navTests") || "Tests" : "Tests", key: "mock-tests.html",
        icon: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>' },
      { href: "current-affairs.html", label: (window.PK && PK.t) ? PK.t("navCA") || "News" : "News", key: "current-affairs.html",
        icon: '<path d="M4 22h16a2 2 0 0 0 2-2V4a2 2 0 0 0-2-2H8a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2Z"/><path d="M18 14h-8"/><path d="M15 18h-5"/><path d="M10 6h8v4h-8z"/>' },
      { href: "dashboard.html", label: (window.PK && PK.t) ? PK.t("navDashboard") || "Me" : "Me", key: "dashboard.html",
        icon: '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>' }
    ];
    const nav = document.createElement("nav");
    nav.className = "mobile-bottom-nav";
    nav.setAttribute("aria-label", "Primary mobile navigation");
    nav.innerHTML = items.map(function (it) {
      var active = path === it.key ? ' class="is-active" aria-current="page"' : "";
      return '<a href="' + it.href + '"' + active + '><svg viewBox="0 0 24 24" aria-hidden="true">' + it.icon + '</svg><span>' + it.label + '</span></a>';
    }).join("");
    document.body.appendChild(nav);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", inject);
  else inject();
  document.addEventListener("pk:langchange", function () {
    var n = document.querySelector(".mobile-bottom-nav");
    if (n) { n.remove(); inject(); }
  });
})();
