"use strict";

(function () {
  const API_BASE = (function () {
    const host = window.location.hostname;
    const isLocal = host === "localhost" || host === "127.0.0.1" ||
      host === "0.0.0.0" || host === "" || host.endsWith(".local");
    return isLocal ? "http://localhost:8787/api"
      : "https://preparekora-api.yadavsubba2003.workers.dev/api";
  })();

  const state = {
    ebook: null,
    whatsapp: "917896579939",
    messageTemplate: "",
    sampleSections: 3,
    selectedMedium: null
  };

  const pageState = document.getElementById("ebookPageState");
  const detail = document.getElementById("ebookDetail");
  const titleEl = document.getElementById("ebookTitle");
  const categoryEl = document.getElementById("ebookCategory");
  const descriptionEl = document.getElementById("ebookDescription");
  const outlineEl = document.getElementById("ebookOutline");
  const coverWrap = document.getElementById("ebookCoverWrap");
  const priceEl = document.getElementById("ebookPrice");
  const originalPriceEl = document.getElementById("ebookOriginalPrice");
  const requestButton = document.getElementById("ebookRequestButton");
  const buyBtn = document.getElementById("ebookBuyBtn");
  const buyHint = document.getElementById("ebookBuyHint");
  const mediumsEl = document.getElementById("ebookMediums");
  const custName = document.getElementById("custName");
  const custEmail = document.getElementById("custEmail");
  const custWhatsApp = document.getElementById("custWhatsApp");
  const sampleContent = document.getElementById("ebookSampleContent");
  const sampleNote = document.getElementById("ebookSampleNote");
  const sampleBtn = document.getElementById("ebookSampleBtn");
  const sampleMissing = document.getElementById("ebookSampleMissing");
  const descriptionPanel = document.getElementById("ebookDescriptionPanel");
  const includedPanel = document.getElementById("ebookIncludedPanel");
  const samplePanel = document.getElementById("ebookSamplePanel");
  const featuresList = document.getElementById("ebookFeaturesList");
  const featuresEmpty = document.getElementById("ebookFeaturesEmpty");
  const badgesRow = document.getElementById("ebookBadgesRow");
  const tabButtons = Array.from(document.querySelectorAll("[data-ebook-tab]"));
  const metaDescription = document.querySelector('meta[name="description"]');
  const canonical = document.querySelector('link[rel="canonical"]');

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
      const url = /^https?:\/\//i.test(raw) ? new URL(raw)
        : new URL(raw.replace(/^\/+/, ""), document.baseURI);
      if (url.protocol !== "https:" && url.protocol !== "http:") return "";
      return url.href;
    } catch (e) { return ""; }
  }

  function formatPrice(value) {
    const price = Number(value);
    if (!Number.isFinite(price) || price <= 0) return "Free";
    return "₹" + new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 }).format(price);
  }

  function showPageError(message) {
    if (detail) detail.hidden = true;
    if (pageState) {
      pageState.hidden = false;
      pageState.replaceChildren(
        makeElement("strong", "", "Ebook unavailable"),
        makeElement("span", "", message)
      );
    }
  }

  function makeFallbackCover(book) {
    const cover = makeElement("div", "ebook-detail-cover ebook-detail-cover-fallback");
    cover.setAttribute("role", "img");
    cover.setAttribute("aria-label", String(book.title || "Ebook") + " cover");
    const title = String(book.title || "PK").trim();
    const initials = title.split(/\s+/).slice(0, 2).map(p => p.charAt(0)).join("").toUpperCase() || "PK";
    cover.appendChild(makeElement("strong", "", initials));
    cover.appendChild(makeElement("span", "", "PREPAREKORA"));
    return cover;
  }

  function renderCover(book) {
    if (!coverWrap) return;
    coverWrap.replaceChildren();
    const src = safeImageURL(book.coverPath);
    if (!src) { coverWrap.appendChild(makeFallbackCover(book)); return; }
    const image = makeElement("img", "ebook-detail-cover");
    image.src = src;
    image.alt = String(book.title || "Ebook") + " cover";
    image.loading = "eager";
    image.decoding = "async";
    image.addEventListener("error", function () { image.replaceWith(makeFallbackCover(book)); });
    coverWrap.appendChild(image);
  }

  function splitLines(value) {
    return String(value || "").split(/\r?\n/).map(l => l.trim()).filter(Boolean);
  }

  function renderContentBlock(section) {
    if (!section || typeof section !== "object") return null;
    const type = String(section.type || "p").toLowerCase();
    const content = String(section.content || "").trim();
    if (!content) return null;
    const block = makeElement("div", "ebook-content-block");
    if (type === "h2" || type === "h3") { block.appendChild(makeElement(type, "", content)); return block; }
    if (type === "list" || type === "numlist") {
      const list = makeElement(type === "list" ? "ul" : "ol");
      splitLines(content).forEach(l => list.appendChild(makeElement("li", "", l)));
      block.appendChild(list);
      return block;
    }
    if (type === "highlight") { block.appendChild(makeElement("div", "ebook-content-highlight", content)); return block; }
    if (type === "image") {
      const src = safeImageURL(content);
      if (!src) return null;
      const image = makeElement("img", "ebook-content-image");
      image.src = src; image.alt = "Ebook sample illustration"; image.loading = "lazy";
      image.addEventListener("error", function () { block.remove(); });
      block.appendChild(image);
      return block;
    }
    block.appendChild(makeElement("p", "", content));
    return block;
  }

  function renderOutline(sections) {
    if (!outlineEl) return;
    outlineEl.replaceChildren();
    const headings = (Array.isArray(sections) ? sections : []).filter(s =>
      s && (s.type === "h2" || s.type === "h3") && String(s.content || "").trim()
    );
    if (headings.length === 0) {
      outlineEl.appendChild(makeElement("p", "ebook-purchase-note", "The ebook content outline has not been added yet."));
      return;
    }
    outlineEl.appendChild(makeElement("h2", "", "Inside this guide"));
    const list = makeElement("ul", "ebook-outline-list");
    headings.forEach(s => list.appendChild(makeElement("li", "", s.content)));
    outlineEl.appendChild(list);
  }

  function renderFeatures(features) {
    if (!featuresList) return;
    featuresList.replaceChildren();
    const list = Array.isArray(features) ? features.filter(f => typeof f === "string" && f.trim().length > 0) : [];
    if (list.length === 0) { if (featuresEmpty) featuresEmpty.hidden = false; return; }
    if (featuresEmpty) featuresEmpty.hidden = true;
    list.forEach(f => featuresList.appendChild(makeElement("li", "", f.trim())));
  }

  function renderSampleDownload(sampleUrl) {
    if (!sampleBtn) return;
    const raw = String(sampleUrl || "").trim();
    const valid = /^https?:\/\//i.test(raw);
    if (valid) {
      sampleBtn.setAttribute("href", raw);
      sampleBtn.hidden = false;
      if (sampleMissing) sampleMissing.hidden = true;
    } else {
      sampleBtn.hidden = true;
      if (sampleMissing) sampleMissing.hidden = false;
    }
  }

  function renderSample(sections) {
    if (!sampleContent) return;
    sampleContent.replaceChildren();
    const available = Array.isArray(sections) ? sections : [];
    const selected = available.slice(0, state.sampleSections);
    if (selected.length === 0) {
      if (sampleNote) sampleNote.textContent = "A sample preview has not been added for this ebook yet.";
      sampleContent.appendChild(makeElement("p", "ebook-purchase-note", "Please contact PrepareKora for sample availability."));
      return;
    }
    if (sampleNote) sampleNote.textContent = "Preview of the first " + selected.length + " section" + (selected.length === 1 ? "" : "s") + ".";
    selected.forEach(s => {
      const block = renderContentBlock(s);
      if (block) sampleContent.appendChild(block);
    });
    if (!sampleContent.childNodes.length) {
      sampleContent.appendChild(makeElement("p", "ebook-purchase-note", "No previewable content has been added yet."));
    }
  }

  /* ─── MEDIUM SELECTOR ─── */

  function renderMediums(book) {
    if (!mediumsEl) return;
    mediumsEl.innerHTML = "";

    let opts = book.pdfOptions || {};
    const hasAny = opts.assamese?.available || opts.english?.available || opts.combo?.available;

    // Backward compat: no pdfOptions → derive from book.price
    if (!hasAny) {
      const legacyPrice = Number(book.price) || 0;
      const legacyOriginal = Number(book.originalPrice) || 0;
      opts = {
        assamese: { price: legacyPrice, originalPrice: legacyOriginal, available: true },
        english: { price: legacyPrice, originalPrice: legacyOriginal, available: true },
        combo: { price: 0, originalPrice: 0, available: false }
      };
    }

    const defs = [
      { key: "assamese", label: "Assamese PDF", sub: "Complete book in Assamese" },
      { key: "english", label: "English PDF", sub: "Complete book in English" },
      { key: "combo", label: "Combo Pack", sub: "Both Assamese + English PDFs" }
    ];

    defs.forEach(def => {
      const opt = opts[def.key];
      if (!opt || !opt.available) return;
      const price = Number(opt.price) || 0;
      const orig = Number(opt.originalPrice) || 0;
      const hasDiscount = orig > price && price > 0;

      const el = document.createElement("label");
      el.className = "ebook-medium";
      el.dataset.medium = def.key;

      el.innerHTML =
        '<input type="radio" name="ebookMedium" value="' + def.key + '">' +
        '<div class="ebook-medium-info">' +
          '<div class="ebook-medium-label">' + def.label + '</div>' +
          '<div class="ebook-medium-sub">' + def.sub + '</div>' +
        '</div>' +
        '<div class="ebook-medium-price">' +
          '<span class="ebook-medium-price-now">' + formatPrice(price) + '</span>' +
          (hasDiscount ? '<span class="ebook-medium-price-orig">' + formatPrice(orig) + '</span>' : '') +
        '</div>';

      mediumsEl.appendChild(el);
    });

    if (mediumsEl.children.length === 0) {
      mediumsEl.innerHTML = '<p class="ebook-purchase-note">This ebook has no formats available yet.</p>';
    }

    mediumsEl.addEventListener("change", onMediumChange);
    validateBuyButton();
  }

  function onMediumChange() {
    const picked = mediumsEl.querySelector('input[name="ebookMedium"]:checked');
    state.selectedMedium = picked ? picked.value : null;
    mediumsEl.querySelectorAll(".ebook-medium").forEach(el => {
      el.classList.toggle("is-selected", el.dataset.medium === state.selectedMedium);
    });
    validateBuyButton();
  }

  /* ─── BUY BUTTON VALIDATION ─── */

  function validateBuyButton() {
    if (!buyBtn) return;
    const nameOk = custName && custName.value.trim().length >= 2;
    const emailOk = custEmail && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(custEmail.value.trim());
    const waVal = custWhatsApp ? custWhatsApp.value.replace(/\D/g, "") : "";
    const waOk = waVal.length >= 10 && waVal.length <= 15;

    custName?.classList.toggle("is-invalid", custName.value.trim() && !nameOk);
    custEmail?.classList.toggle("is-invalid", custEmail.value.trim() && !emailOk);
    custWhatsApp?.classList.toggle("is-invalid", waVal && !waOk);

    const mediumOk = !!state.selectedMedium;
    const allOk = nameOk && emailOk && waOk && mediumOk;

    buyBtn.disabled = !allOk;
    if (buyHint) {
      if (allOk) buyHint.textContent = "Ready — click to open WhatsApp";
      else if (!mediumOk) buyHint.textContent = "Select a format first";
      else buyHint.textContent = "Fill your name, email, and WhatsApp number";
    }
  }

  /* ─── WHATSAPP MESSAGE ─── */

  function buildMessage() {
    const book = state.ebook;
    if (!book) return "";

    const mediumNames = {
      assamese: "Assamese PDF",
      english: "English PDF",
      combo: "Combo Pack (Assamese + English PDFs)"
    };

    const opts = book.pdfOptions || {};
    const selectedOpt = opts[state.selectedMedium] || {};
    const price = Number(selectedOpt.price) || Number(book.price) || 0;

    const vars = {
      ebookName: String(book.title || "Ebook"),
      medium: mediumNames[state.selectedMedium] || state.selectedMedium,
      price: formatPrice(price),
      name: custName.value.trim(),
      email: custEmail.value.trim(),
      whatsapp: custWhatsApp.value.replace(/\D/g, "")
    };

    let template = state.messageTemplate || `Hi, I want to purchase:

📘 Ebook: {ebookName}
📄 Medium: {medium}
💰 Price: {price}

👤 Name: {name}
📧 Email: {email}
📱 WhatsApp: {whatsapp}

Please share delivery instructions.`;

    Object.keys(vars).forEach(key => {
      template = template.replace(new RegExp("\\{" + key + "\\}", "g"), vars[key]);
    });

    return template;
  }

  function openWhatsApp() {
    if (buyBtn && buyBtn.disabled) return;
    const msg = buildMessage();
    const num = String(state.whatsapp || "").replace(/\D/g, "");
    if (!num || num.length < 10) {
      alert("WhatsApp number not configured. Please contact admin.");
      return;
    }
    const url = "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
    const opened = window.open(url, "_blank", "noopener,noreferrer");
    if (!opened) window.location.href = url;
  }

  function activateTab(tabName, updateHash) {
    const valid = ["description", "included", "sample"];
    const selected = valid.indexOf(tabName) !== -1 ? tabName : "description";
    tabButtons.forEach(button => {
      const active = button.getAttribute("data-ebook-tab") === selected;
      button.setAttribute("aria-selected", active ? "true" : "false");
      button.tabIndex = active ? 0 : -1;
    });
    if (descriptionPanel) descriptionPanel.hidden = selected !== "description";
    if (includedPanel) includedPanel.hidden = selected !== "included";
    if (samplePanel) samplePanel.hidden = selected !== "sample";
    if (updateHash) {
      const hash = selected === "description" ? "#description" : selected === "included" ? "#included" : "#sample";
      window.history.replaceState(null, "", window.location.pathname + window.location.search + hash);
    }
  }

  function renderEbook(book) {
    state.ebook = book;
    state.selectedMedium = null;

    const title = String(book.title || "Ebook");
    const category = String(book.category || "Ebook");
    const description = String(book.description || "").trim();

    if (titleEl) titleEl.textContent = title;
    if (categoryEl) categoryEl.textContent = category;

    const shortDescription = description.length > 220
      ? description.slice(0, 217).trimEnd() + "..." : description;
    if (descriptionEl) descriptionEl.textContent = shortDescription || "A description for this ebook has not been added yet.";

    const longDescription = document.getElementById("ebookDescriptionLong");
    if (longDescription) longDescription.textContent = description || "A description for this ebook has not been added yet.";

    const breadcrumbTitle = document.getElementById("ebookBreadcrumbTitle");
    if (breadcrumbTitle) breadcrumbTitle.textContent = title;

    // Hide legacy price elements (medium selector now shows prices)
    if (priceEl) priceEl.textContent = "";
    if (originalPriceEl) originalPriceEl.hidden = true;

    renderCover(book);
    renderOutline(book.sections);
    renderFeatures(book.features);
    renderSampleDownload(book.sampleUrl);
    renderSample(book.sections);
    renderMediums(book);

    document.title = title + " | PrepareKora Ebooks";
    if (metaDescription) {
      metaDescription.content = description ? description.slice(0, 155) : "View ebook details and purchase via WhatsApp.";
    }
    if (canonical) canonical.href = window.location.href;

    if (detail) detail.hidden = false;
    if (pageState) pageState.hidden = true;

    const hash = window.location.hash;
    const initialTab = hash === "#sample" ? "sample" : hash === "#included" ? "included" : "description";
    activateTab(initialTab, false);

    validateBuyButton();
  }

  async function loadWhatsAppConfig() {
    try {
      const response = await fetch(API_BASE + "/ebook-whatsapp", {
        method: "GET",
        headers: { Accept: "application/json" },
        cache: "no-store"
      });
      if (!response.ok) return;
      const data = await response.json();
      const value = data && String(data.whatsapp || "").replace(/\D/g, "");
      if (value && /^[0-9]{10,15}$/.test(value)) state.whatsapp = value;
      if (data && typeof data.messageTemplate === "string" && data.messageTemplate.trim()) {
        state.messageTemplate = data.messageTemplate;
      }
    } catch (e) {}
  }

  function setupTabs() {
    tabButtons.forEach(button => {
      button.addEventListener("click", function () {
        activateTab(button.getAttribute("data-ebook-tab"), true);
      });
      button.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
        event.preventDefault();
        const currentIndex = tabButtons.indexOf(button);
        const nextIndex = event.key === "ArrowRight"
          ? (currentIndex + 1) % tabButtons.length
          : (currentIndex - 1 + tabButtons.length) % tabButtons.length;
        tabButtons[nextIndex].focus();
        activateTab(tabButtons[nextIndex].getAttribute("data-ebook-tab"), true);
      });
    });

    const viewSample = document.getElementById("ebookViewSample");
    if (viewSample) {
      viewSample.addEventListener("click", function () {
        activateTab("sample", true);
        const content = document.getElementById("ebookDetailContent");
        if (content) content.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    if (buyBtn) buyBtn.addEventListener("click", openWhatsApp);
    if (requestButton) requestButton.addEventListener("click", openWhatsApp);

    [custName, custEmail, custWhatsApp].forEach(el => {
      if (el) el.addEventListener("input", validateBuyButton);
    });
  }

  async function loadEbook() {
    const params = new URLSearchParams(window.location.search);
    const id = String(params.get("id") || "").trim();
    if (!/^[A-Za-z0-9_-]{2,60}$/.test(id)) {
      showPageError("The ebook link is missing a valid ebook ID. Return to the Ebooks page and select a guide.");
      return;
    }
    try {
      const response = await fetch(API_BASE + "/ebooks/" + encodeURIComponent(id), {
        method: "GET", headers: { Accept: "application/json" }, cache: "no-store"
      });
      if (!response.ok) {
        throw new Error(response.status === 404
          ? "This ebook may have been unpublished or the link is incorrect."
          : "The ebook could not be loaded. Please try again.");
      }
      const data = await response.json();
      if (!data || !data.ebook || data.ebook.status !== "published") {
        throw new Error("This ebook is not currently available.");
      }
      renderEbook(data.ebook);
    } catch (error) {
      showPageError(error.message || "Unable to load this ebook.");
    }
  }

  const yearEl = document.getElementById("currentYear");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  setupTabs();
  loadWhatsAppConfig();
  loadEbook();
})();
