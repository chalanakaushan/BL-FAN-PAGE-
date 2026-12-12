/* ==========================================================================
   MOONLIT BL — Client-Side Multi-Language Translator & 1-Button Switcher
   Translates page UI, BL posts, stories, and comments while preserving
   exact original text for instant 1-click switch back.
   ========================================================================== */

(function (global) {
  const STORAGE_KEYS = {
    LANG: "moonlit_bl_target_lang_v1",
    ACTIVE: "moonlit_bl_tr_active_v1",
    CACHE: "moonlit_bl_tr_cache_v1",
  };

  const LANGUAGES = [
    { code: "si", label: "සිංහල (Sinhala)", short: "සිංහල" },
    { code: "ta", label: "தமிழ் (Tamil)", short: "தமிழ்" },
    { code: "ko", label: "한국어 (Korean)", short: "한국어" },
    { code: "th", label: "ภาษาไทย (Thai)", short: "ไทย" },
    { code: "zh-CN", label: "中文 (Chinese)", short: "中文" },
    { code: "ja", label: "日本語 (Japanese)", short: "日本語" },
    { code: "hi", label: "हिन्दी (Hindi)", short: "हिन्दी" },
    { code: "id", label: "Bahasa Indonesia", short: "Indo" },
    { code: "es", label: "Español (Spanish)", short: "Español" },
    { code: "fr", label: "Français (French)", short: "Français" },
    { code: "ar", label: "العربية (Arabic)", short: "العربية" },
  ];

  const originalNodeText = new WeakMap();
  const originalPlaceholders = new WeakMap();
  let isApplying = false;
  let pendingReapply = false;

  function loadCache() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.CACHE);
      return raw ? JSON.parse(raw) : {};
    } catch {
      return {};
    }
  }

  function saveCache(cache) {
    try {
      const keys = Object.keys(cache);
      if (keys.length > 550) {
        const trimmed = {};
        keys.slice(keys.length - 450).forEach((k) => {
          trimmed[k] = cache[k];
        });
        localStorage.setItem(STORAGE_KEYS.CACHE, JSON.stringify(trimmed));
        return;
      }
      localStorage.setItem(STORAGE_KEYS.CACHE, JSON.stringify(cache));
    } catch {
      // Ignore storage quota errors
    }
  }

  function getTargetLang() {
    const saved = localStorage.getItem(STORAGE_KEYS.LANG);
    return LANGUAGES.some((l) => l.code === saved) ? saved : "si";
  }

  function setTargetLang(code) {
    if (!LANGUAGES.some((l) => l.code === code)) return;
    localStorage.setItem(STORAGE_KEYS.LANG, code);
    syncControls();
  }

  function isActive() {
    return localStorage.getItem(STORAGE_KEYS.ACTIVE) === "true";
  }

  function setActive(val) {
    localStorage.setItem(STORAGE_KEYS.ACTIVE, val ? "true" : "false");
    syncControls();
  }

  function getLangMeta(code) {
    return LANGUAGES.find((l) => l.code === code) || LANGUAGES[0];
  }

  function isTranslatableText(str) {
    const trimmed = str.trim();
    if (!trimmed || trimmed.length < 2) return false;
    if (/^[\d\s.,:/+\-♥★☆💬🔍🌙✨🎬🔮💕🔓🔒📋🗑→←]+$/.test(trimmed)) return false;
    if (/^(Moonlit BL|KR · TH · CN · TW)$/i.test(trimmed)) return false;
    return true;
  }

  function collectTextNodes(root) {
    const nodes = [];
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        const parent = node.parentElement;
        if (!parent) return NodeFilter.FILTER_REJECT;
        if (parent.closest("script, style, noscript, textarea, select, option, .notranslate")) {
          return NodeFilter.FILTER_REJECT;
        }
        if (!isTranslatableText(node.nodeValue)) {
          return NodeFilter.FILTER_REJECT;
        }
        return NodeFilter.FILTER_ACCEPT;
      },
    });
    let current;
    while ((current = walker.nextNode())) {
      nodes.push(current);
    }
    return nodes;
  }

  function collectInputs(root) {
    return Array.from(root.querySelectorAll("input[placeholder], textarea[placeholder]")).filter(
      (el) => !el.closest(".notranslate") && isTranslatableText(el.getAttribute("placeholder") || "")
    );
  }

  function restoreOriginals() {
    const roots = [document.querySelector("header.navbar"), document.querySelector("main"), document.querySelector("footer.footer")].filter(Boolean);
    roots.forEach((root) => {
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node;
      while ((node = walker.nextNode())) {
        if (originalNodeText.has(node)) {
          node.nodeValue = originalNodeText.get(node);
        }
      }
      root.querySelectorAll("input[placeholder], textarea[placeholder]").forEach((el) => {
        if (originalPlaceholders.has(el)) {
          el.setAttribute("placeholder", originalPlaceholders.get(el));
        }
      });
    });
  }

  async function translateSingle(text, targetLang) {
    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=auto&tl=${encodeURIComponent(
        targetLang
      )}&dt=t&q=${encodeURIComponent(text)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data) && Array.isArray(data[0])) {
          const translated = data[0].map((part) => part[0] || "").join("");
          if (translated) return translated;
        }
      }
    } catch {
      // Fallback below
    }

    try {
      const mmUrl = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(
        text
      )}&langpair=en|${encodeURIComponent(targetLang)}`;
      const res = await fetch(mmUrl);
      if (res.ok) {
        const data = await res.json();
        const translated = data?.responseData?.translatedText;
        if (translated) return translated;
      }
    } catch {
      // Return original on total failure
    }
    return text;
  }

  async function translateUniqueStrings(strings, targetLang) {
    const cache = loadCache();
    const results = new Map();
    const missing = [];

    strings.forEach((raw) => {
      const trimmed = raw.trim();
      const key = `${targetLang}::${trimmed}`;
      if (cache[key]) {
        results.set(trimmed, cache[key]);
      } else if (!missing.includes(trimmed)) {
        missing.push(trimmed);
      }
    });

    if (missing.length > 0) {
      let idx = 0;
      const concurrency = 6;
      const worker = async () => {
        while (idx < missing.length) {
          const item = missing[idx++];
          const translated = await translateSingle(item, targetLang);
          results.set(item, translated);
          if (translated && translated !== item) {
            cache[`${targetLang}::${item}`] = translated;
          }
        }
      };
      await Promise.all(Array.from({ length: Math.min(concurrency, missing.length) }, worker));
      saveCache(cache);
    }

    return results;
  }

  async function applyTranslation(targetLang) {
    if (isApplying) {
      pendingReapply = true;
      return;
    }
    isApplying = true;
    setButtonsLoading(true);

    try {
      const roots = [
        document.querySelector("header.navbar"),
        document.querySelector("main"),
        document.querySelector("footer.footer"),
      ].filter(Boolean);

      const textNodes = [];
      const inputEls = [];

      roots.forEach((root) => {
        collectTextNodes(root).forEach((n) => {
          if (!originalNodeText.has(n)) {
            originalNodeText.set(n, n.nodeValue);
          }
          textNodes.push(n);
        });
        collectInputs(root).forEach((el) => {
          if (!originalPlaceholders.has(el)) {
            originalPlaceholders.set(el, el.getAttribute("placeholder") || "");
          }
          inputEls.push(el);
        });
      });

      const allStrings = [
        ...textNodes.map((n) => originalNodeText.get(n)),
        ...inputEls.map((el) => originalPlaceholders.get(el)),
      ];

      const map = await translateUniqueStrings(allStrings, targetLang);

      textNodes.forEach((node) => {
        const orig = originalNodeText.get(node);
        const trimmed = orig.trim();
        const translated = map.get(trimmed);
        if (translated) {
          const lead = orig.match(/^\s*/)[0];
          const trail = orig.match(/\s*$/)[0];
          node.nodeValue = `${lead}${translated}${trail}`;
        }
      });

      inputEls.forEach((el) => {
        const orig = originalPlaceholders.get(el).trim();
        const translated = map.get(orig);
        if (translated) {
          el.setAttribute("placeholder", translated);
        }
      });
    } finally {
      isApplying = false;
      setButtonsLoading(false);
      syncControls();
      if (pendingReapply) {
        pendingReapply = false;
        if (isActive()) {
          applyTranslation(getTargetLang());
        }
      }
    }
  }

  function setButtonsLoading(loading) {
    const homeBtn = document.getElementById("home-lang-switch");
    const navBtn = document.getElementById("nav-lang-switch");
    [homeBtn, navBtn].forEach((btn) => {
      if (!btn) return;
      btn.disabled = loading;
      if (loading) {
        btn.dataset.prevLabel = btn.textContent;
        btn.textContent = "⏳ Translating...";
      }
    });
  }

  function syncControls() {
    const lang = getTargetLang();
    const meta = getLangMeta(lang);
    const active = isActive();

    const homeSelect = document.getElementById("home-lang-select");
    if (homeSelect && homeSelect.value !== lang) {
      homeSelect.value = lang;
    }

    const homeBtn = document.getElementById("home-lang-switch");
    if (homeBtn && !homeBtn.disabled) {
      homeBtn.textContent = active
        ? "↩ Original Language"
        : `🌐 View in ${meta.short}`;
      homeBtn.classList.toggle("is-active", active);
    }

    const navBtn = document.getElementById("nav-lang-switch");
    if (navBtn && !navBtn.disabled) {
      navBtn.textContent = active ? "↩ Original" : `🌐 ${meta.short}`;
      navBtn.classList.toggle("is-active", active);
      navBtn.title = active
        ? "Switch back to Original Language"
        : `Translate page to ${meta.label}`;
    }
  }

  async function toggleTranslation() {
    if (isActive()) {
      setActive(false);
      restoreOriginals();
      syncControls();
    } else {
      setActive(true);
      await applyTranslation(getTargetLang());
    }
  }

  async function changeLanguageAndMaybeApply(newLang) {
    setTargetLang(newLang);
    if (isActive()) {
      restoreOriginals();
      await applyTranslation(newLang);
    }
  }

  function initHomeLanguageBar() {
    const select = document.getElementById("home-lang-select");
    const switchBtn = document.getElementById("home-lang-switch");
    if (!select || !switchBtn) return;

    select.innerHTML = LANGUAGES.map(
      (l) => `<option value="${l.code}">${l.label}</option>`
    ).join("");
    select.value = getTargetLang();

    select.addEventListener("change", () => {
      changeLanguageAndMaybeApply(select.value);
    });

    switchBtn.addEventListener("click", () => {
      toggleTranslation();
    });

    syncControls();
  }

  function reapplyIfActive() {
    syncControls();
    if (isActive()) {
      applyTranslation(getTargetLang());
    }
  }

  global.BLTranslator = {
    LANGUAGES,
    getTargetLang,
    isActive,
    toggleTranslation,
    initHomeLanguageBar,
    reapplyIfActive,
    syncControls,
  };
})(window);
