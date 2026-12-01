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

  const section = document.getElementById("ebooksHomeSection");
  const grid = document.getElementById("ebooksHomeGrid");

  if (!section || !grid) return;

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined && text !== null) element.textContent = String(text);
    return element;
  }

  function safeImageURL(value) {
    const raw = String(value || "").trim();
    if (!raw) return "";

    try {
      const url = /^https?:\/\//i.test(raw)
        ? new URL(raw)
        : new URL(raw.replace(/^\/+/, ""), document.baseURI);

      if (url.protocol !== "https:" && url.protocol !== "http:") return "";
      return url.href;
    } catch (e) {
      return "";
    }
  }

  function formatPrice(value) {
    const price = Number(value);
    if (!Number.isFinite(price) || price <= 0) return "Free";
    return "₹" + new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0
    }).format(price);
  }

  function makeCover(ebook) {
    const src = safeImageURL(ebook.coverPath);
    if (src) {
      const image = makeElement("img", "pk-ebook-cover");
      image.src = src;
      image.alt = String(ebook.title || "Ebook") + " cover";
      image.loading = "lazy";
      image.decoding = "async";
      image.addEventListener("error", function () {
        const fallback = makeCoverFallback(ebook);
        image.replaceWith(fallback);
      });
      return image;
    }
    return makeCoverFallback(ebook);
  }

  function makeCoverFallback(ebook) {
    const cover = makeElement("div", "pk-ebook-cover-fallback");
    cover.setAttribute("role", "img");
    cover.setAttribute("aria-label", String(ebook.title || "Ebook") + " cover");
    const title = String(ebook.title || "PK").trim();
    const initials = title.split(/\s+/).slice(0, 2).map(function (part) {
      return part.charAt(0);
    }).join("").toUpperCase() || "PK";
    cover.appendChild(makeElement("strong", "", initials));
    cover.appendChild(makeElement("span", "", "PrepareKora"));
    return cover;
  }

  function makeCard(ebook) {
    const id = String(ebook.id || "").trim();
    if (!/^[A-Za-z0-9_-]{2,60}$/.test(id)) return null;

    const card = makeElement("article", "pk-ebook-card");
    card.appendChild(makeCover(ebook));

    const body = makeElement("div", "pk-ebook-card-body");
    if (ebook.category) {
      body.appendChild(makeElement("span", "pk-ebook-category", ebook.category));
    }
    body.appendChild(makeElement("h3", "pk-ebook-card-title", ebook.title || "Untitled ebook"));
    if (ebook.description) {
      body.appendChild(makeElement("p", "pk-ebook-card-description", ebook.description));
    }
    card.appendChild(body);

    const side = makeElement("div", "pk-ebook-card-side");
    const price = makeElement("div", "pk-ebook-price");
    const originalPrice = Number(ebook.originalPrice);
    const currentPrice = Number(ebook.price);

    if (Number.isFinite(originalPrice) && originalPrice > currentPrice && currentPrice >= 0) {
      price.appendChild(makeElement("span", "pk-ebook-original-price", formatPrice(originalPrice)));
    }
    price.appendChild(document.createTextNode(formatPrice(currentPrice)));
    side.appendChild(price);

    const actions = makeElement("div", "pk-ebook-card-actions");
    const details = makeElement("a", "pk-ebook-link pk-ebook-link-primary", "View details");
    details.href = "ebook.html?id=" + encodeURIComponent(id);
    details.setAttribute("aria-label", "View details for " + String(ebook.title || "ebook"));

    const sample = makeElement("a", "pk-ebook-link", "Sample");
    sample.href = "ebook.html?id=" + encodeURIComponent(id) + "#sample";
    sample.setAttribute("aria-label", "View sample for " + String(ebook.title || "ebook"));

    actions.appendChild(details);
    actions.appendChild(sample);
    side.appendChild(actions);
    card.appendChild(side);

    return card;
  }

  function showMessage(className, message) {
    grid.replaceChildren(makeElement("div", className, message));
    section.hidden = false;
  }

  async function loadEbooks() {
    try {
      const response = await fetch(API_BASE + "/ebooks", {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store"
      });

      if (!response.ok) {
        throw new Error("Unable to load ebooks (" + response.status + ").");
      }

      const data = await response.json();
      const ebooks = Array.isArray(data.ebooks) ? data.ebooks : [];

      if (ebooks.length === 0) {
        grid.replaceChildren();
        section.hidden = true;
        return;
      }

      const fragment = document.createDocumentFragment();
      ebooks.forEach(function (ebook) {
        const card = makeCard(ebook);
        if (card) fragment.appendChild(card);
      });

      if (!fragment.childNodes.length) {
        section.hidden = true;
        return;
      }

      grid.replaceChildren(fragment);
      section.hidden = false;
    } catch (error) {
      showMessage(
        "pk-ebook-error",
        "Ebooks are temporarily unavailable. Please refresh the page."
      );
      console.error("PrepareKora ebook list:", error);
    }
  }

  loadEbooks();
})();
