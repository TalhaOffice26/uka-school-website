/**
 * UKA Collegiate School - Zero-Delay High-Performance Bilingual Engine
 * 1. Instantaneous 0.0s Translation (No 1-second lag, no FOUC).
 * 2. 100% Offline & In-Memory Dictionary (2,550+ Curated Academic Phrases).
 * 3. 100% Smooth Animation, Lenis, & Counter Synchronization.
 * 4. 1-Click Toggle between Bengali and English across the entire website.
 * 5. Safe non-recursive MutationObserver for dynamic notices, events, and gallery cards.
 */

(function () {
  'use strict';

  const STORAGE_KEY = 'uka_lang';
  const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
  const EN_DIGITS = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  function convertBnDigitsToEn(str) {
    if (!str) return str;
    let res = str;
    for (let i = 0; i < 10; i++) {
      res = res.replaceAll(BN_DIGITS[i], EN_DIGITS[i]);
    }
    return res;
  }

  function getActiveLang() {
    try {
      const p = new URLSearchParams(window.location.search).get('lang');
      if (p === 'en' || p === 'bn') {
        localStorage.setItem(STORAGE_KEY, p);
        return p;
      }
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored === 'en' || stored === 'bn') return stored;
    } catch (e) {}
    return 'bn';
  }

  let currentLang = getActiveLang();
  let isApplying = false;

  // Master translation lookup
  function translateText(text) {
    if (!text) return text;

    // Multi-line / multi-paragraph split (e.g. speeches, long text blocks)
    if (text.includes('\n')) {
      const lines = text.split(/\r?\n/);
      const translatedLines = lines.map(line => {
        if (!line.trim()) return line;
        return translateText(line);
      });
      return translatedLines.join('\n');
    }

    const clean = text.replace(/\s+/g, ' ').trim();
    if (!clean) return text;

    const dict = window.UKA_TRANSLATIONS;
    if (!dict) return text;

    // 1. Direct exact match
    if (dict[clean]) {
      return text.replace(clean, dict[clean]);
    }

    // 2. Check without trailing punctuation (like colon, exclamation, or dash)
    const punctMatch = clean.match(/^(.*?)([:!?।]+)$/);
    if (punctMatch && dict[punctMatch[1].trim()]) {
      const enPunct = punctMatch[2] === '।' ? '.' : punctMatch[2];
      return text.replace(clean, dict[punctMatch[1].trim()] + enPunct);
    }

    // 3. Multi-sentence translation (split by '।' or '\n')
    if (clean.includes('।') || text.includes('\n')) {
      const sentences = clean.split('।');
      let allFound = true;
      let translatedSentences = [];
      for (let s of sentences) {
        const sTrim = s.trim();
        if (!sTrim) continue;
        if (dict[sTrim]) {
          translatedSentences.push(dict[sTrim]);
        } else if (dict[sTrim + '।']) {
          translatedSentences.push(dict[sTrim + '।']);
        } else {
          allFound = false;
          break;
        }
      }
      if (allFound && translatedSentences.length > 0) {
        return text.replace(clean, translatedSentences.join('. ') + '.');
      }
    }

    // 4. Currency and digit conversion for phone numbers, prices, or standalone numbers
    if (/[০-৯৳]/.test(clean)) {
      let converted = convertBnDigitsToEn(clean);
      converted = converted.replace(/৳\s*/g, 'BDT ');
      if (dict[converted]) {
        return text.replace(clean, dict[converted]);
      }
      // If it only contained digits, symbols, spaces, phone prefixes (+880)
      if (/^[+\-–—\(\)\/.,\s0-9BDTtk]+$/i.test(converted)) {
        return text.replace(clean, converted);
      }
    }

    return text;
  }

  // Fast In-Memory DOM Walker
  function applyLanguage(lang) {
    if (isApplying) return;
    isApplying = true;

    const isEn = (lang === 'en');
    document.documentElement.lang = lang;

    if (isEn) {
      document.documentElement.classList.add('uka-lang-en');
      document.documentElement.classList.remove('uka-lang-bn');
    } else {
      document.documentElement.classList.add('uka-lang-bn');
      document.documentElement.classList.remove('uka-lang-en');
    }

    // Document Title Translation
    if (isEn) {
      if (document._ukaBnTitle === undefined) {
        document._ukaBnTitle = document.title;
      }
      let trTitle = translateText(document._ukaBnTitle);
      trTitle = trTitle.replace(/ইউকা কলেজিয়েট স্কুল/g, 'UKA Collegiate School');
      trTitle = trTitle.replace(/ইউকা স্কুল/g, 'UKA School');
      trTitle = trTitle.replace(/ইউকা/g, 'UKA');
      document.title = trTitle;
    } else {
      if (document._ukaBnTitle !== undefined) {
        document.title = document._ukaBnTitle;
      }
    }

    try {
      const walker = document.createTreeWalker(
        document.body || document.documentElement,
        NodeFilter.SHOW_TEXT,
        {
          acceptNode: function (node) {
            if (!node || !node.parentNode) return NodeFilter.FILTER_REJECT;
            const tag = node.parentNode.nodeName.toLowerCase();
            if (tag === 'script' || tag === 'style' || tag === 'noscript' || tag === 'svg' || tag === 'path') {
              return NodeFilter.FILTER_REJECT;
            }
            // Skip language toggle buttons themselves
            if (node.parentNode.closest && node.parentNode.closest('.uka-lang-toggle')) {
              return NodeFilter.FILTER_REJECT;
            }
            return NodeFilter.FILTER_ACCEPT;
          }
        }
      );

      let node;
      while ((node = walker.nextNode())) {
        const val = node.nodeValue;
        if (!val || !val.trim()) continue;

        if (isEn) {
          if (node._ukaBnOriginal === undefined) {
            node._ukaBnOriginal = val;
          }
          const translated = translateText(val);
          if (translated !== val) {
            node.nodeValue = translated;
          }
        } else {
          if (node._ukaBnOriginal !== undefined) {
            node.nodeValue = node._ukaBnOriginal;
          }
        }
      }

      // Translate common attributes (placeholders, titles, aria-labels)
      document.querySelectorAll('input[placeholder], textarea[placeholder]').forEach(el => {
        if (isEn) {
          if (el._ukaBnPlaceholder === undefined) el._ukaBnPlaceholder = el.getAttribute('placeholder');
          const trans = translateText(el._ukaBnPlaceholder);
          if (trans) el.setAttribute('placeholder', trans);
        } else {
          if (el._ukaBnPlaceholder !== undefined) el.setAttribute('placeholder', el._ukaBnPlaceholder);
        }
      });

      // Update counters if on page
      if (typeof window.syncUkaCounters === 'function') {
        window.syncUkaCounters(lang);
      }

      // Synchronize Lenis smooth scroll document height
      if (window.lenis && typeof window.lenis.resize === 'function') {
        window.lenis.resize();
      }

      // Re-observe animations so reveals trigger smoothly
      if (typeof window.reobserveScrollElements === 'function') {
        window.reobserveScrollElements();
      }
    } catch (err) {
      console.warn('i18n apply error:', err);
    } finally {
      isApplying = false;
    }

    updateToggleButtons();

    try {
      window.dispatchEvent(new CustomEvent('uka-lang-changed', { detail: { lang: currentLang } }));
    } catch (_) {}
  }

  // Update UI of all language toggle buttons
  function updateToggleButtons() {
    const isEn = (currentLang === 'en');
    document.querySelectorAll('.uka-lang-toggle').forEach(btn => {
      const textSpan = btn.querySelector('.lang-toggle-text');
      if (textSpan) {
        if (btn.classList.contains('mobile-toggle-btn')) {
          textSpan.textContent = isEn ? 'বাংলায় দেখুন' : 'Switch to English';
        } else {
          textSpan.innerHTML = isEn
            ? '<span class="opacity-75">বাং</span> / <span class="font-extrabold text-amber-300">EN</span>'
            : '<span class="font-extrabold text-amber-300">বাং</span> / <span class="opacity-75">EN</span>';
        }
      }
      btn.setAttribute('data-lang', currentLang);
      btn.setAttribute('title', isEn ? 'বাংলায় দেখুন / Switch to Bengali' : 'Switch to English / ইংরেজিতে দেখুন');
    });
  }

  // 1-Click Instant Toggle Handler
  function toggleLanguage() {
    currentLang = (currentLang === 'en') ? 'bn' : 'en';
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (e) {}

    // Instant in-page translation (zero reload delay!)
    applyLanguage(currentLang);
  }

  function bindToggleButtons() {
    document.querySelectorAll('.uka-lang-toggle').forEach(btn => {
      if (!btn._ukaBound) {
        btn._ukaBound = true;
        btn.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          toggleLanguage();
        });
      }
    });
    updateToggleButtons();

    try {
      window.dispatchEvent(new CustomEvent('uka-lang-changed', { detail: { lang: currentLang } }));
    } catch (_) {}
  }

  // Safe MutationObserver for dynamically injected elements (e.g. site-data.js, notice grids, gallery)
  let observerDebounce = null;
  const observer = new MutationObserver(mutations => {
    if (isApplying || currentLang !== 'en') return;
    let hasRelevantNodes = false;
    for (let m of mutations) {
      if (m.type === 'childList' && m.addedNodes.length > 0) {
        for (let n of m.addedNodes) {
          if (n.nodeType === 1 && !n.closest('.uka-lang-toggle')) {
            hasRelevantNodes = true;
            break;
          }
        }
      }
      if (hasRelevantNodes) break;
    }
    if (hasRelevantNodes) {
      if (observerDebounce) clearTimeout(observerDebounce);
      observerDebounce = setTimeout(() => {
        if (currentLang === 'en') applyLanguage('en');
      }, 50);
    }
  });

  // Public API
  window.UKALanguageEngine = {
    getLanguage: () => currentLang,
    setLanguage: (lang) => {
      currentLang = lang;
      localStorage.setItem(STORAGE_KEY, lang);
      applyLanguage(lang);
    },
    toggle: toggleLanguage,
    refresh: () => applyLanguage(currentLang),
    applyLanguage: applyLanguage
  };

  // Immediate Synchronous Execution
  function initEngine() {
    if (currentLang === 'en') {
      applyLanguage('en');
    }
    bindToggleButtons();
    if (document.body) {
      observer.observe(document.body, { childList: true, subtree: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initEngine);
  } else {
    initEngine();
  }

  window.addEventListener('load', () => {
    if (currentLang === 'en') {
      applyLanguage('en');
    }
    bindToggleButtons();
    setTimeout(() => {
      if (currentLang === 'en') applyLanguage('en');
      bindToggleButtons();
    }, 150);
  });
})();
