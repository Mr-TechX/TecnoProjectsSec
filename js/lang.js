(() => {
  "use strict";

  const languages = {
    es: { name: "Español", flag: "🇲🇽" },
    en: { name: "English", flag: "🇺🇸" },
    de: { name: "Deutsch", flag: "🇩🇪" },
    fr: { name: "Français", flag: "🇫🇷" },
    zh: { name: "简体中文", flag: "🇨🇳" },
  };
  const storageKey = "tps-language";
  const normalize = (value) => value.trim().replace(/\s+/gu, " ");
  const catalog = new Map();
  const bindings = new Set();
  const attributes = "alt aria-label title placeholder data-text data-title data-alt".split(" ");
  const localizedAttributes = [
    ...attributes.map((attribute) => `[${attribute}]`),
    'meta[name="description"]',
    'meta[name="keywords"]',
  ].join(",");
  let selected;

  function supported(value) {
    const code = value?.toLowerCase().split(/[-_]/u)[0];
    return Object.hasOwn(languages, code) ? code : undefined;
  }

  function preferred() {
    try {
      const saved = supported(localStorage.getItem(storageKey));
      if (saved) return saved;
    } catch {
      // Browser storage can be disabled.
    }
    return supported(navigator.language || navigator.languages?.[0]) || "en";
  }

  function add(rows) {
    for (const row of rows.trim().split("\n")) {
      if (!row.trim()) continue;
      const [source, en, de, fr, zh, es] = row.trim().split(/(?<!\s)\|(?!\s)/u);
      catalog.set(source, { es: es || source, en, de, fr, zh });
    }
  }

  function translate(source) {
    const entry = catalog.get(normalize(source));
    return entry?.[selected] ?? source;
  }

  function bind(update) {
    bindings.add(update);
    update();
  }

  function track(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const source = node.data;
      if (!catalog.has(normalize(source)) ||
          node.parentElement.closest("script, style, noscript, [data-language-picker], [data-language-managed]")) continue;
      const leading = source.match(/^\s*/u)[0];
      const trailing = source.match(/\s*$/u)[0];
      const text = node;
      bind(() => { text.data = leading + translate(source) + trailing; });
    }

    for (const element of root.querySelectorAll(localizedAttributes)) {
      const names = element.matches("meta") ? ["content"] : attributes;
      for (const name of names) {
        const source = element.getAttribute(name);
        if (source === null || !catalog.has(normalize(source)) ||
            element.matches("[data-language-managed]")) continue;
        bind(() => element.setAttribute(name, translate(source)));
      }
    }
    for (const input of root.querySelectorAll('input[type="submit"][value], input[type="reset"][value]')) {
      const source = input.getAttribute("value");
      if (catalog.has(normalize(source))) bind(() => { input.value = translate(source); });
    }
  }

  function mount(picker) {
    const select = picker.querySelector("select");
    for (const [code, { name, flag }] of Object.entries(languages)) {
      const option = new Option(`${flag} ${code.toUpperCase()}`, code);
      option.lang = code;
      option.setAttribute("aria-label", name);
      select.add(option);
    }
    bind(() => {
      select.value = selected;
      select.setAttribute("aria-label", translate("Idioma del sitio"));
    });
    select.addEventListener("change", () => {
      selected = select.value;
      try {
        localStorage.setItem(storageKey, selected);
      } catch {
        // The choice still works on the current page.
      }
      apply();
    });
    picker.hidden = false;
  }

  function localizeValidation(control) {
    if (!control.willValidate || typeof control.setCustomValidity !== "function") return;
    const clear = () => control.setCustomValidity("");
    bind(clear);
    control.addEventListener("input", clear);
    control.addEventListener("change", clear);
    control.addEventListener("invalid", () => {
      const { valueMissing, typeMismatch, tooShort } = control.validity;
      if (valueMissing) {
        const source = control.tagName === "SELECT" ? "Selecciona una opción de la lista." : "Completa este campo.";
        control.setCustomValidity(translate(source));
      } else if (typeMismatch && control.type === "email") {
        control.setCustomValidity(translate("Introduce un correo electrónico válido."));
      } else if (tooShort) {
        control.setCustomValidity(translate("Introduce al menos {min} caracteres.").replace("{min}", control.minLength));
      }
    });
  }

  function apply() {
    document.documentElement.lang = selected === "zh" ? "zh-Hans" : selected;
    for (const update of bindings) update();
    document.dispatchEvent(new Event("tps-language-change"));
  }

  selected = preferred();
  document.documentElement.lang = selected === "zh" ? "zh-Hans" : selected;
  window.TPSLanguage = { add, bind, track, translate };

  window.addEventListener("storage", (event) => {
    if (event.key !== storageKey) return;
    selected = preferred();
    apply();
  });

  document.addEventListener("DOMContentLoaded", () => {
    track(document.documentElement);
    for (const picker of document.querySelectorAll("[data-language-picker]")) mount(picker);
    for (const control of document.querySelectorAll("form input, form textarea, form select")) {
      localizeValidation(control);
    }
  });

  document.addEventListener("tps-language-change", () => {
    // Owl re-creates slides on refresh, including the clones used for looping.
    window.jQuery?.(".owl-loaded").trigger("refresh.owl.carousel");
  });
})();
