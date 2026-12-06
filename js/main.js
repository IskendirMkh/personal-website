/* ============================================================
   Shared behaviour: language switching, mobile menu, contact form.
   Depends on I18N and I18N_META_KEY_BY_PAGE from js/i18n.js.
   ============================================================ */

(function () {
  "use strict";

  var STORAGE_KEY = "site-lang";
  var LANGS = ["kk", "ru", "en"];

  function getPageName() {
    var path = window.location.pathname.split("/").pop() || "index.html";
    return path === "" ? "index.html" : path;
  }

  function storedLang() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (err) {
      return null;
    }
  }

  function saveLang(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (err) {
      /* storage may be unavailable (private mode); ignore */
    }
  }

  function detectLang() {
    var saved = storedLang();
    if (saved && LANGS.indexOf(saved) !== -1) {
      return saved;
    }
    return "en";
  }

  function currentLang() {
    return document.documentElement.getAttribute("lang") || "en";
  }

  function translatePage(lang) {
    var dict = I18N[lang];
    if (!dict) {
      return;
    }

    var nodes = document.querySelectorAll("[data-i18n]");
    var i;
    for (i = 0; i < nodes.length; i += 1) {
      var node = nodes[i];
      var value = dict[node.getAttribute("data-i18n")];
      if (typeof value === "string") {
        node.textContent = value;
      }
    }

    var ariaNodes = document.querySelectorAll("[data-i18n-aria-label]");
    for (i = 0; i < ariaNodes.length; i += 1) {
      var ariaNode = ariaNodes[i];
      var ariaValue = dict[ariaNode.getAttribute("data-i18n-aria-label")];
      if (typeof ariaValue === "string") {
        ariaNode.setAttribute("aria-label", ariaValue);
      }
    }

    var titleKey = document.documentElement.getAttribute("data-title-key");
    if (titleKey && typeof dict[titleKey] === "string") {
      // Keep the site name in the tab title in every language
      var brand = dict["brand.name"];
      var title = dict[titleKey];
      document.title = title.indexOf(brand) === -1 ? title + " — " + brand : title;
    }

    var descKey = I18N_META_KEY_BY_PAGE[getPageName()];
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && descKey && typeof dict[descKey] === "string") {
      metaDesc.setAttribute("content", dict[descKey]);
    }

    document.documentElement.setAttribute("lang", lang);
  }

  function markActiveLangButton(lang) {
    var buttons = document.querySelectorAll("[data-lang-button]");
    for (var i = 0; i < buttons.length; i += 1) {
      var button = buttons[i];
      var isActive = button.getAttribute("data-lang-button") === lang;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    }
  }

  function setLang(lang, options) {
    var opts = options || {};
    translatePage(lang);
    markActiveLangButton(lang);
    if (opts.persist) {
      saveLang(lang);
    }
  }

  function initLanguage() {
    var lang = detectLang();
    setLang(lang, { persist: false });

    var buttons = document.querySelectorAll("[data-lang-button]");
    for (var i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function (event) {
        var chosen = event.currentTarget.getAttribute("data-lang-button");
        setLang(chosen, { persist: true });
      });
    }
  }

  /* ---------------- Mobile menu ---------------- */

  function initMenu() {
    var toggle = document.querySelector("[data-menu-toggle]");
    var nav = document.querySelector("[data-site-nav]");
    if (!toggle || !nav) {
      return;
    }

    function close() {
      nav.classList.remove("is-open");
      toggle.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    }

    function open() {
      nav.classList.add("is-open");
      toggle.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", function () {
      if (nav.classList.contains("is-open")) {
        close();
      } else {
        open();
      }
    });

    nav.addEventListener("click", function (event) {
      if (event.target && event.target.closest("a")) {
        close();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        close();
        toggle.focus();
      }
    });
  }

  /* ---------------- Contact form ---------------- */

  function validEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value);
  }

  function initContactForm() {
    var form = document.querySelector("[data-contact-form]");
    if (!form) {
      return;
    }

    var nameField = form.querySelector("#contact-name");
    var emailField = form.querySelector("#contact-email");
    var messageField = form.querySelector("#contact-message");
    var recipient = form.getAttribute("data-recipient") || "";

    function setError(input, errorNode, message) {
      errorNode.textContent = message;
      input.setAttribute("aria-invalid", message ? "true" : "false");
    }

    function validateField(input, errorNode, errorKey) {
      var value = (input.value || "").trim();
      var message = "";
      if (!value) {
        message = I18N[currentLang()][errorKey];
      } else if (input === emailField && !validEmail(value)) {
        message = I18N[currentLang()]["contact.form.error.email"];
      }
      setError(input, errorNode, message);
      return !message;
    }

    var fields = [
      { input: nameField, error: form.querySelector("[data-error-for='name']"), key: "contact.form.error.name" },
      { input: emailField, error: form.querySelector("[data-error-for='email']"), key: "contact.form.error.email" },
      { input: messageField, error: form.querySelector("[data-error-for='message']"), key: "contact.form.error.message" }
    ];

    fields.forEach(function (field) {
      field.input.addEventListener("blur", function () {
        validateField(field.input, field.error, field.key);
      });
      field.input.addEventListener("input", function () {
        if (field.error.textContent) {
          validateField(field.input, field.error, field.key);
        }
      });
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var firstInvalid = null;
      fields.forEach(function (field) {
        var ok = validateField(field.input, field.error, field.key);
        if (!ok && !firstInvalid) {
          firstInvalid = field.input;
        }
      });

      if (firstInvalid) {
        firstInvalid.focus();
        return;
      }

      var subject = I18N[currentLang()]["contact.form.title"] + " — " +
        I18N[currentLang()]["brand.name"];
      var body =
        nameField.value.trim() + " <" + emailField.value.trim() + ">\n\n" +
        messageField.value.trim();

      var href = "mailto:" + recipient +
        "?subject=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(body);

      window.location.href = href;
    });
  }

  /* ---------------- Reveal on scroll ---------------- */

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) {
      return;
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        !("IntersectionObserver" in window)) {
      for (var i = 0; i < items.length; i += 1) {
        items[i].classList.add("is-visible");
      }
      return;
    }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });
    for (var j = 0; j < items.length; j += 1) {
      observer.observe(items[j]);
    }
  }

  function init() {
    initLanguage();
    initMenu();
    initContactForm();
    initReveal();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
