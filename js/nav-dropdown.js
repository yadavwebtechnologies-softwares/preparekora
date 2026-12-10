"use strict";

(function () {
  const isMobile = function () {
    return window.matchMedia("(max-width: 780px)").matches;
  };

  function closeAll(except) {
    document.querySelectorAll(".nav-dropdown-menu.open").forEach(function (m) {
      if (m === except) return;
      m.classList.remove("open");
      m.setAttribute("aria-hidden", "true");
      const btn = m.parentElement ? m.parentElement.querySelector(".nav-dropdown-toggle") : null;
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  }

  function wireToggle(toggleId, menuId) {
    const toggle = document.getElementById(toggleId);
    const menu = document.getElementById(menuId);
    if (!toggle || !menu) return;

    toggle.addEventListener("click", function (e) {
      e.stopPropagation();
      const isOpen = menu.classList.contains("open");
      if (isOpen) {
        menu.classList.remove("open");
        menu.setAttribute("aria-hidden", "true");
        toggle.setAttribute("aria-expanded", "false");
      } else {
        closeAll(menu);
        menu.classList.add("open");
        menu.setAttribute("aria-hidden", "false");
        toggle.setAttribute("aria-expanded", "true");
      }
    });
  }

  wireToggle("desktopAboutToggle", "desktopAboutMenu");
  wireToggle("mobileAboutToggle", "mobileAboutMenu");

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".nav-dropdown")) {
      closeAll(null);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAll(null);
    }
  });

  document.querySelectorAll(".nav-dropdown-menu a").forEach(function (link) {
    link.addEventListener("click", function () {
      closeAll(null);
    });
  });
})();
