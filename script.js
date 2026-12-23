/**
 * UNIVERSAL HUB — Script
 * Reads CONFIG from config.js and renders the whole page.
 * No frameworks, no dependencies.
 */

(function () {
  "use strict";

  var cfg = window.CONFIG || {};

  // ---------- Helpers ----------
  function $(id) {
    return document.getElementById(id);
  }

  function setText(id, value) {
    var el = $(id);
    if (el) el.textContent = value;
  }

  function setHref(id, value) {
    var el = $(id);
    if (el) el.setAttribute("href", value);
  }

  function show(id, visible) {
    var el = $(id);
    if (!el) return;
    el.classList.toggle("is-hidden", !visible);
  }

  function safeStr(value, fallback) {
    if (value === null || value === undefined) return fallback || "";
    var s = String(value).trim();
    return s ? s : (fallback || "");
  }

  function hasValue(value) {
    return safeStr(value, "") !== "";
  }

  function normalizePhoneForTel(phone) {
    var s = safeStr(phone, "");
    if (!s) return "";
    // Keep leading + and digits only
    var cleaned = s.replace(/[^\d+]/g, "");
    // Avoid a lone "+"
    if (cleaned === "+") return "";
    return cleaned;
  }

  function buildWhatsAppLink(number, message) {
    var num = safeStr(number, "").replace(/[^\d]/g, ""); // wa.me expects digits only
    if (!num) return "";
    var text = safeStr(message, "");
    var base = "https://wa.me/" + num;
    return text ? base + "?text=" + encodeURIComponent(text) : base;
  }

  function isSafeHttpUrl(url) {
    var s = safeStr(url, "");
    if (!s) return false;
    try {
      var u = new URL(s, window.location.href);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getInitial(name) {
    var n = safeStr(name, "B");
    return n.charAt(0).toUpperCase();
  }

  // ---------- Theme color ----------
  function applyThemeColor(color) {
    var c = safeStr(color, "#7C5C3E");
    // Apply the color and derive a few variants.
    // We use a tiny helper to parse hex/rgb; for other CSS colors we apply directly.
    var root = document.documentElement;
    root.style.setProperty("--primary", c);

    var rgb = parseColorToRGB(c);
    if (rgb) {
      root.style.setProperty("--primary-rgb", rgb.r + ", " + rgb.g + ", " + rgb.b);
      root.style.setProperty("--primary-dark", darken(rgb, 0.18));
      root.style.setProperty("--primary-soft", mixWithWhite(rgb, 0.90));
      root.style.setProperty("--primary-soft-2", mixWithWhite(rgb, 0.84));
      root.style.setProperty("--on-primary", idealTextColor(rgb));
    } else {
      // Fallback: let CSS defaults handle variants; just set the primary.
      root.style.setProperty("--primary-dark", c);
    }

    // Update meta theme-color
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute("content", c);
  }

  function parseColorToRGB(input) {
    var c = String(input).trim();

    // Hex #rgb, #rrggbb, #rrggbbaa
    var hex = c.match(/^#([0-9a-f]{3,8})$/i);
    if (hex) {
      var h = hex[1];
      if (h.length === 3) {
        return {
          r: parseInt(h[0] + h[0], 16),
          g: parseInt(h[1] + h[1], 16),
          b: parseInt(h[2] + h[2], 16)
        };
      }
      if (h.length === 6 || h.length === 8) {
        return {
          r: parseInt(h.slice(0, 2), 16),
          g: parseInt(h.slice(2, 4), 16),
          b: parseInt(h.slice(4, 6), 16)
        };
      }
    }

    // rgb/rgba
    var rgbMatch = c.match(/^rgba?\(\s*([0-9.]+)[,\s]+([0-9.]+)[,\s]+([0-9.]+)/i);
    if (rgbMatch) {
      return {
        r: clamp255(rgbMatch[1]),
        g: clamp255(rgbMatch[2]),
        b: clamp255(rgbMatch[3])
      };
    }

    // Try letting the browser resolve named/hsl colors
    try {
      var temp = document.createElement("span");
      temp.style.color = c;
      // Needs to be in the document for some browsers to compute
      temp.style.display = "none";
      document.body.appendChild(temp);
      var computed = getComputedStyle(temp).color;
      document.body.removeChild(temp);
      var m = computed.match(/^rgba?\(\s*(\d+),\s*(\d+),\s*(\d+)/i);
      if (m) {
        return { r: parseInt(m[1], 10), g: parseInt(m[2], 10), b: parseInt(m[3], 10) };
      }
    } catch (e) {
      /* ignore */
    }
    return null;
  }

  function clamp255(v) {
    var n = Math.round(Number(v));
    if (isNaN(n)) return 0;
    return Math.max(0, Math.min(255, n));
  }

  function toHex(n) {
    var s = clamp255(n).toString(16);
    return s.length === 1 ? "0" + s : s;
  }

  function rgbToHex(rgb) {
    return "#" + toHex(rgb.r) + toHex(rgb.g) + toHex(rgb.b);
  }

  function darken(rgb, amount) {
    // amount 0..1
    return rgbToHex({
      r: rgb.r * (1 - amount),
      g: rgb.g * (1 - amount),
      b: rgb.b * (1 - amount)
    });
  }

  function mixWithWhite(rgb, amount) {
    // amount 0..1 (how much white)
    return rgbToHex({
      r: rgb.r + (255 - rgb.r) * amount,
      g: rgb.g + (255 - rgb.g) * amount,
      b: rgb.b + (255 - rgb.b) * amount
    });
  }

  function idealTextColor(rgb) {
    // YIQ contrast
    var yiq = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return yiq >= 150 ? "#1f1a17" : "#ffffff";
  }

  // ---------- Rendering ----------
  function renderBrand() {
    var name = safeStr(cfg.businessName, "Your Business");
    setText("brandNameText", name);
    setText("brandInitial", getInitial(name));
    setText("footerName", name);
    setText("footerCopyName", name);

    // Title & meta
    document.title = name + (hasValue(cfg.category) ? " | " + safeStr(cfg.category, "") : "");
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute("content", safeStr(cfg.description, name + " - " + safeStr(cfg.tagline, "")));
    }

    // Brand link aria
    var brand = $("brandName");
    if (brand) brand.setAttribute("aria-label", name + " home");
  }

  function renderHero() {
    var name = safeStr(cfg.businessName, "Your Business");
    var tagline = safeStr(cfg.tagline, "Quality you can count on.");
    var desc = safeStr(cfg.description, "We offer great products and friendly service. Get in touch to learn more.");
    var category = safeStr(cfg.category, "Welcome");

    setText("heroTitle", name);
    setText("heroTagline", tagline);
    setText("heroDescription", desc);
    setText("heroCategoryText", category);

    // Hero photo from galleryImages[0] (fallback to existing src)
    var heroPhoto = $("heroPhoto");
    if (heroPhoto) {
      var images = Array.isArray(cfg.galleryImages) ? cfg.galleryImages : [];
      var first = images.find(function (url) { return isSafeHttpUrl(url); });
      if (first) heroPhoto.src = first;
      heroPhoto.alt = name + " – " + category;
    }

    // Trust items
    setText("heroHours", hasValue(cfg.workingHours) ? safeStr(cfg.workingHours, "") : "Hours available on request");
    var shortAddress = safeStr(cfg.address, "");
    setText("heroAddress", shortAddress ? shortAddress : "Get in touch for details");
  }

  function renderPrimaryActions() {
    var label = safeStr(cfg.primaryActionLabel, "Get in touch");
    var waLink = buildWhatsAppLink(cfg.whatsappNumber, cfg.whatsappMessage);
    var tel = normalizePhoneForTel(cfg.phoneNumber);
    var telLink = tel ? "tel:" + tel : "";
    var email = safeStr(cfg.email, "");
    var mailLink = email ? "mailto:" + email : "";

    // Decide primary destination: WhatsApp > phone > email > #contact
    var primaryHref = waLink || telLink || mailLink || "#contact";

    setText("heroPrimaryLabel", label);
    setHref("heroPrimaryBtn", primaryHref);
    setText("mobilePrimaryLabel", label);
    setHref("mobilePrimaryBtn", primaryHref);

    // If primary goes to WhatsApp, open in new tab safely
    var heroPrimary = $("heroPrimaryBtn");
    var mobilePrimary = $("mobilePrimaryBtn");
    [heroPrimary, mobilePrimary].forEach(function (el) {
      if (!el) return;
      if (waLink && primaryHref === waLink) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    });

    // Call buttons
    var callHref = telLink || (waLink ? waLink : "#contact");
    setHref("topCallBtn", callHref);
    setHref("mobileCallBtn", callHref);

    var topCall = $("topCallBtn");
    var mobileCall = $("mobileCallBtn");
    [topCall, mobileCall].forEach(function (el) {
      if (!el) return;
      if (!telLink && waLink && callHref === waLink) {
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.removeAttribute("target");
        el.removeAttribute("rel");
      }
    });

    // If there's no phone number at all, hide the explicit call buttons but keep primary
    var hasPhone = !!telLink;
    // Show call buttons anyway (they fall back to WhatsApp/contact) but label makes sense when phone exists.
    // For the topbar/mobile call icon, if no phone, point to contact as a fallback.
    if (!hasPhone && !waLink) {
      setHref("topCallBtn", "#contact");
      setHref("mobileCallBtn", "#contact");
    }
  }

  function renderServices() {
    var grid = $("servicesGrid");
    if (!grid) return;

    var items = Array.isArray(cfg.services) ? cfg.services : [];
    var valid = items.filter(function (s) {
      return s && hasValue(s.name);
    });

    // Customize heading based on category
    var category = safeStr(cfg.category, "").toLowerCase();
    var eyebrow = "What we offer";
    var title = "Our services";
    var lead = "Quality offerings tailored to your needs. Pick what suits you best.";
    var navLabel = "Services";

    if (category.indexOf("restaurant") !== -1 || category.indexOf("cafe") !== -1 || category.indexOf("food") !== -1 || category.indexOf("bakery") !== -1 || category.indexOf("bar") !== -1) {
      eyebrow = "Our menu";
      title = "What we're serving";
      lead = "Freshly made and full of flavor. Here are some of our favorites.";
      navLabel = "Menu";
    } else if (category.indexOf("shop") !== -1 || category.indexOf("store") !== -1 || category.indexOf("boutique") !== -1) {
      eyebrow = "Our collection";
      title = "Featured products";
      lead = "Handpicked items you'll love. Browse our selection below.";
      navLabel = "Products";
    } else if (category.indexOf("freelanc") !== -1 || category.indexOf("portfolio") !== -1 || category.indexOf("design") !== -1 || category.indexOf("photo") !== -1) {
      eyebrow = "What I do";
      title = "Services & work";
      lead = "A selection of what I can help you with.";
      navLabel = "Services";
    } else if (category.indexOf("clinic") !== -1 || category.indexOf("health") !== -1 || category.indexOf("dental") !== -1 || category.indexOf("salon") !== -1 || category.indexOf("spa") !== -1) {
      eyebrow = "Our treatments";
      title = "Services we provide";
      lead = "Professional care tailored to you.";
      navLabel = "Services";
    }

    setText("servicesEyebrow", eyebrow);
    setText("servicesTitle", title);
    setText("servicesLead", lead);
    setText("navServicesLink", navLabel);

    // Also adjust the hero secondary button label
    var heroSecondary = $("heroSecondaryBtn");
    if (heroSecondary) {
      heroSecondary.innerHTML = "<span>" + escapeHtml(navLabel === "Menu" ? "See the menu" : navLabel === "Products" ? "Browse products" : "View Services") + "</span>";
    }

    grid.innerHTML = "";

    if (valid.length === 0) {
      grid.innerHTML = '<div class="services-empty">Add your services in <strong>config.js</strong> to show them here.</div>';
      return;
    }

    valid.forEach(function (item) {
      var name = safeStr(item.name, "Service");
      var price = safeStr(item.price, "");
      var desc = safeStr(item.description, "");

      var card = document.createElement("article");
      card.className = "service-card";

      var priceHtml = price ? '<span class="service-price">' + escapeHtml(price) + '</span>' : "";
      var descHtml = desc ? '<p class="service-desc">' + escapeHtml(desc) + '</p>' : "";

      card.innerHTML =
        '<div class="service-icon" aria-hidden="true">' +
          '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2l2.9 5.88 6.5.94-4.7 4.58 1.1 6.47L12 16.9 6.2 19.87l1.1-6.47L2.6 8.82l6.5-.94L12 2z"/></svg>' +
        '</div>' +
        '<div class="service-top">' +
          '<h3 class="service-name">' + escapeHtml(name) + '</h3>' +
          priceHtml +
        '</div>' +
        descHtml;

      grid.appendChild(card);
    });
  }

  function renderGallery() {
    var section = $("gallery");
    var grid = $("galleryGrid");
    if (!section || !grid) return;

    var images = Array.isArray(cfg.galleryImages) ? cfg.galleryImages : [];
    var valid = images.filter(function (url) { return isSafeHttpUrl(url); });

    if (valid.length === 0) {
      section.classList.add("is-hidden");
      show("navGalleryLink", false);
      return;
    }

    section.classList.remove("is-hidden");
    show("navGalleryLink", true);
    grid.innerHTML = "";
    grid.classList.toggle("single", valid.length === 1);

    var name = safeStr(cfg.businessName, "Business");

    valid.forEach(function (url, index) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "gallery-item";
      btn.setAttribute("aria-label", "Open image " + (index + 1));

      var img = document.createElement("img");
      img.className = "gallery-img";
      img.src = url;
      img.alt = name + " photo " + (index + 1);
      img.loading = "lazy";
      img.decoding = "async";

      var overlay = document.createElement("span");
      overlay.className = "gallery-overlay";
      overlay.setAttribute("aria-hidden", "true");
      overlay.innerHTML =
        '<span class="gallery-zoom">' +
          '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>' +
        '</span>';

      btn.appendChild(img);
      btn.appendChild(overlay);

      btn.addEventListener("click", function () {
        openLightbox(url, img.alt);
      });

      grid.appendChild(btn);
    });
  }

  function renderReviews() {
    var section = $("reviews");
    var grid = $("reviewsGrid");
    if (!section || !grid) return;

    var items = Array.isArray(cfg.reviews) ? cfg.reviews : [];
    var valid = items.filter(function (r) {
      return r && (hasValue(r.name) || hasValue(r.text));
    });

    if (valid.length === 0) {
      section.classList.add("is-hidden");
      show("navReviewsLink", false);
      return;
    }

    section.classList.remove("is-hidden");
    show("navReviewsLink", true);
    grid.innerHTML = "";

    var total = 0;
    var count = 0;

    valid.forEach(function (r) {
      var name = safeStr(r.name, "Customer");
      var text = safeStr(r.text, "");
      var rating = clampRating(r.rating);

      if (rating > 0) {
        total += rating;
        count += 1;
      }

      var card = document.createElement("article");
      card.className = "review-card";

      var stars = buildStars(rating);

      card.innerHTML =
        '<div class="review-stars" aria-label="' + rating + ' out of 5 stars">' + stars + '</div>' +
        (text ? '<p class="review-text">“' + escapeHtml(text) + '”</p>' : '') +
        '<div class="review-author">' +
          '<div class="review-avatar" aria-hidden="true">' + escapeHtml(getInitial(name)) + '</div>' +
          '<p class="review-name">' + escapeHtml(name) + '</p>' +
        '</div>';

      grid.appendChild(card);
    });

    // Average rating badge
    var avg = count > 0 ? (total / count) : 5;
    var avgRounded = Math.round(avg * 10) / 10;
    setText("ratingScore", avgRounded.toFixed(1));
    var ratingBadge = $("ratingBadge");
    if (ratingBadge) {
      var roundedStars = Math.round(avg);
      $("ratingStars").textContent = buildStarsText(roundedStars);
      ratingBadge.setAttribute("aria-label", "Average rating " + avgRounded.toFixed(1) + " out of 5");
    }
  }

  function clampRating(value) {
    var n = Number(value);
    if (isNaN(n)) return 5;
    n = Math.round(n);
    if (n < 1) return 1;
    if (n > 5) return 5;
    return n;
  }

  function buildStars(rating) {
    var out = "";
    for (var i = 1; i <= 5; i++) {
      if (i <= rating) {
        out += '<span class="star" aria-hidden="true">★</span>';
      } else {
        out += '<span class="star star-empty" aria-hidden="true">★</span>';
      }
    }
    return out;
  }

  function buildStarsText(rating) {
    var out = "";
    for (var i = 1; i <= 5; i++) out += i <= rating ? "★" : "☆";
    return out;
  }

  function renderLocation() {
    var address = safeStr(cfg.address, "");
    var hours = safeStr(cfg.workingHours, "");
    var mapLink = safeStr(cfg.mapLink, "");

    setText("locationAddress", address || "Contact us for our location.");
    setText("locationHours", hours || "Contact us for our hours.");

    var mapBtn = $("mapBtn");
    if (mapBtn) {
      if (isSafeHttpUrl(mapLink)) {
        mapBtn.href = mapLink;
        mapBtn.classList.remove("is-hidden");
        mapBtn.setAttribute("target", "_blank");
        mapBtn.setAttribute("rel", "noopener noreferrer");
      } else {
        mapBtn.href = "#";
        mapBtn.classList.add("is-hidden");
      }
    }

    var label = safeStr(cfg.businessName, "Find us here");
    setText("mapCardLabel", label);
  }

  function renderContact() {
    var waLink = buildWhatsAppLink(cfg.whatsappNumber, cfg.whatsappMessage);
    var tel = normalizePhoneForTel(cfg.phoneNumber);
    var email = safeStr(cfg.email, "");

    // WhatsApp
    var waBtn = $("contactWhatsapp");
    if (waBtn) {
      if (waLink) {
        waBtn.href = waLink;
        waBtn.classList.remove("is-hidden");
      } else {
        waBtn.href = "#";
        waBtn.classList.add("is-hidden");
      }
    }

    // Call
    var callBtn = $("contactCall");
    setText("contactCallNumber", safeStr(cfg.phoneNumber, "Not available"));
    if (callBtn) {
      if (tel) {
        callBtn.href = "tel:" + tel;
        callBtn.classList.remove("is-hidden");
      } else {
        callBtn.href = "#";
        callBtn.classList.add("is-hidden");
      }
    }

    // Email
    var emailBtn = $("contactEmail");
    setText("contactEmailValue", email || "Not available");
    if (emailBtn) {
      if (email) {
        emailBtn.href = "mailto:" + email;
        emailBtn.classList.remove("is-hidden");
      } else {
        emailBtn.href = "#";
        emailBtn.classList.add("is-hidden");
      }
    }

    // If no contact methods at all, show a helpful note
    var note = $("contactNote");
    if (note) {
      if (!waLink && !tel && !email) {
        note.textContent = "Add your contact details in config.js to show contact options here.";
      } else {
        note.textContent = "We usually reply within a few hours.";
      }
    }
  }

  function renderSocials() {
    var container = $("footerSocials");
    if (!container) return;
    container.innerHTML = "";

    var socials = cfg.socialLinks && typeof cfg.socialLinks === "object" ? cfg.socialLinks : {};
    var items = [
      { key: "instagram", label: "Instagram", icon: iconInstagram() },
      { key: "facebook", label: "Facebook", icon: iconFacebook() },
      { key: "tiktok", label: "TikTok", icon: iconTiktok() },
      { key: "website", label: "Website", icon: iconWebsite() }
    ];

    var count = 0;
    items.forEach(function (item) {
      var url = safeStr(socials[item.key], "");
      if (!isSafeHttpUrl(url)) return;

      var a = document.createElement("a");
      a.className = "social-link";
      a.href = url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", item.label);
      a.innerHTML = item.icon;
      container.appendChild(a);
      count++;
    });

    container.style.display = count > 0 ? "" : "none";
  }

  function iconInstagram() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>';
  }
  function iconFacebook() {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>';
  }
  function iconTiktok() {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.3 0 .59.04.88.1V9.01a6.33 6.33 0 0 0-.88-.06 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.75a4.85 4.85 0 0 1-1.02-.06z"/></svg>';
  }
  function iconWebsite() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"></circle><line x1="2" y1="12" x2="22" y2="12"></line><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"></path></svg>';
  }

  // ---------- Lightbox ----------
  function setupLightbox() {
    var lightbox = $("lightbox");
    var closeBtn = $("lightboxClose");
    if (!lightbox || !closeBtn) return;

    closeBtn.addEventListener("click", closeLightbox);

    lightbox.addEventListener("click", function (e) {
      // Close when clicking the backdrop (but not the image)
      if (e.target === lightbox) closeLightbox();
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lightbox.classList.contains("is-open")) {
        closeLightbox();
      }
    });
  }

  var lastFocusEl = null;

  function openLightbox(src, caption) {
    var lightbox = $("lightbox");
    var img = $("lightboxImg");
    var cap = $("lightboxCaption");
    var closeBtn = $("lightboxClose");
    if (!lightbox || !img) return;

    lastFocusEl = document.activeElement;
    img.src = src;
    img.alt = caption || "Gallery image";
    cap.textContent = caption || "";
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("no-scroll");
    if (closeBtn) closeBtn.focus();
  }

  function closeLightbox() {
    var lightbox = $("lightbox");
    var img = $("lightboxImg");
    var cap = $("lightboxCaption");
    if (!lightbox || !img) return;

    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("no-scroll");
    img.src = "";
    img.alt = "";
    cap.textContent = "";

    if (lastFocusEl && typeof lastFocusEl.focus === "function") {
      lastFocusEl.focus();
      lastFocusEl = null;
    }
  }

  // ---------- Footer year ----------
  function renderFooter() {
    setText("footerYear", String(new Date().getFullYear()));
    setText("footerTagline", safeStr(cfg.tagline, ""));
  }

  // ---------- Init ----------
  function init() {
    applyThemeColor(cfg.themeColor);
    renderBrand();
    renderHero();
    renderPrimaryActions();
    renderServices();
    renderGallery();
    renderReviews();
    renderLocation();
    renderContact();
    renderSocials();
    renderFooter();
    setupLightbox();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
