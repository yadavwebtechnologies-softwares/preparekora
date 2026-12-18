"use strict";
(function () {
  window.PK = window.PK || {};

  window.PK.pick = function (obj, key) {
    if (!obj || typeof obj !== "object") return "";
    var lang = (window.PK && window.PK.lang) || "en";
    if (lang === "as") {
      var v = obj[key + "As"];
      if (typeof v === "string" && v.trim()) return v;
      if (Array.isArray(v) && v.length > 0) return v;
    }
    var f = obj[key];
    return f == null ? "" : f;
  };

  window.PK.pickOptions = function (obj) {
    return window.PK.pick(obj, "options");
  };

  window.PK.pickTitle = function (obj) {
    return window.PK.pick(obj, "title");
  };
})();
