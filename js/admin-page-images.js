/**
 * UKA Admin — Per-Page Image Manager
 * Lets the admin replace / hide / restore EVERY image on EVERY page separately.
 * Data is stored in UKACMS data.pageImages[pageKey][imgKey] = { src, hidden }
 * and applied on the live site by UKACMS.applyPageImages() (js/site-data.js).
 */
(function () {
  'use strict';

  const PAGES = [
    { file: 'index.html', name: 'হোমপেজ' },
    { file: 'about.html', name: 'আমাদের সম্পর্কে' },
    { file: 'academics.html', name: 'একাডেমিক' },
    { file: 'admission.html', name: 'ভর্তি' },
    { file: 'campus.html', name: 'ক্যাম্পাস' },
    { file: 'chairman-message.html', name: 'সভাপতির বাণী' },
    { file: 'principal-message.html', name: 'অধ্যক্ষের বাণী' },
    { file: 'teachers.html', name: 'শিক্ষকমণ্ডলী' },
    { file: 'hostel.html', name: 'হোস্টেল' },
    { file: 'transport.html', name: 'পরিবহন' },
    { file: 'hifz-school.html', name: 'হিফয স্কুল' },
    { file: 'cultural-academy.html', name: 'কালচারাল একাডেমি' },
    { file: 'karate-club.html', name: 'কারাতে ক্লাব' },
    { file: 'publication.html', name: 'প্রকাশনা' },
    { file: 'notice.html', name: 'নোটিশ' },
    { file: 'contact.html', name: 'যোগাযোগ' }
  ];

  let working = {};        // working copy of pageImages
  let currentPage = null;
  let scanned = [];        // images found on current page

  function loadWorking(mergeOnly) {
    const d = (window.UKACMS && window.UKACMS.getData()) || {};
    const existing = d.pageImages || {};
    working = working || {};

    // 1. Merge existing stored/cloud images with working copy so NO page is ever dropped
    for (const p in existing) {
      if (!working[p]) {
        working[p] = JSON.parse(JSON.stringify(existing[p]));
      } else {
        for (const k in existing[p]) {
          if (!working[p][k]) {
            working[p][k] = Object.assign({}, existing[p][k]);
          }
        }
      }
    }

    // 2. Preserve any previously dirty working memory in window._adminPageImages
    if (window._adminPageImages && window._adminPageImages !== working) {
      for (const p in window._adminPageImages) {
        working[p] = Object.assign({}, working[p] || {}, window._adminPageImages[p]);
      }
    }

    window._adminPageImages = working;
    if (!mergeOnly) window._adminPageImagesDirty = false;
  }

  function flushCurrentPageInputs() {
    if (!currentPage) return;
    document.querySelectorAll('#pimgList [data-pimg-idx]').forEach(c => {
      const idx = parseInt(c.dataset.pimgIdx, 10);
      const im = scanned[idx];
      const inp = c.querySelector('.pimg-input');
      if (im && inp) {
        const v = inp.value.trim();
        if (v) {
          working[currentPage] = working[currentPage] || {};
          working[currentPage][im.key] = { src: v, hidden: false };
        }
      }
    });
    window._adminPageImages = working;
  }

  function markDirty() {
    window._adminPageImages = working;
    window._adminPageImagesDirty = true;
    const ind = document.getElementById('saveStatusIndicator');
    if (ind) {
      ind.textContent = '⚠️ অসংরক্ষিত পরিবর্তন আছে';
      ind.className = 'hidden sm:inline-block text-xs font-bold text-amber-600';
    }
    renderPageButtons();
  }

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }

  function countChanges(file) {
    const m = working[file];
    return m ? Object.keys(m).length : 0;
  }

  function renderPageButtons() {
    const wrap = document.getElementById('pimgPageList');
    if (!wrap) return;
    wrap.innerHTML = PAGES.map(p => {
      const c = countChanges(p.file);
      const active = p.file === currentPage;
      return `<button type="button" data-page="${p.file}" class="pimg-page-btn text-left px-3.5 py-3 rounded-2xl border text-xs font-bold transition-all ${active ? 'bg-cyan-700 text-white border-cyan-700 shadow-md' : 'bg-white text-slate-700 border-slate-200 hover:border-cyan-400 hover:bg-cyan-50'}">
        <div class="flex items-center justify-between gap-2">
          <span>${esc(p.name)}</span>
          ${c ? `<span class="px-1.5 py-0.5 rounded-md text-[10px] ${active ? 'bg-white/20 text-white' : 'bg-amber-100 text-amber-800'}">${c} পরিবর্তন</span>` : ''}
        </div>
        <div class="text-[10px] font-mono mt-0.5 ${active ? 'text-cyan-100' : 'text-slate-400'}">${esc(p.file)}</div>
      </button>`;
    }).join('');
    wrap.querySelectorAll('.pimg-page-btn').forEach(b => b.addEventListener('click', () => scanPage(b.dataset.page)));
  }

  function setStatus(html) {
    const el = document.getElementById('pimgStatus');
    if (el) el.innerHTML = html;
  }

  function scanPage(file) {
    flushCurrentPageInputs();
    loadWorking(true);
    currentPage = file;
    renderPageButtons();
    const list = document.getElementById('pimgList');
    if (list) list.innerHTML = '';
    const page = PAGES.find(p => p.file === file);
    setStatus(`<span class="inline-flex items-center gap-2 text-cyan-700"><span class="w-3 h-3 rounded-full border-2 border-cyan-600 border-t-transparent animate-spin"></span> "${esc(page ? page.name : file)}" পেজের সকল ছবি খোঁজা হচ্ছে...</span>`);

    const old = document.getElementById('pimgScanFrame');
    if (old) old.remove();
    const iframe = document.createElement('iframe');
    iframe.id = 'pimgScanFrame';
    iframe.setAttribute('aria-hidden', 'true');
    iframe.style.cssText = 'position:fixed;left:-20000px;top:0;width:1280px;height:900px;border:0;opacity:0;pointer-events:none;';
    iframe.src = file + '?cms_scan=' + Date.now();
    iframe.onload = function () {
      setTimeout(() => {
        try {
          const doc = iframe.contentDocument;
          if (doc && iframe.contentWindow.UKACMS) iframe.contentWindow.UKACMS.applyPageImages();
          const imgs = doc ? Array.from(doc.querySelectorAll('img[data-cms-key]')) : [];
          scanned = imgs.map(img => {
            const sec = img.closest('header, nav, footer, section, main');
            let section = 'অন্যান্য';
            if (sec) {
              const tag = sec.tagName.toLowerCase();
              if (tag === 'header' || tag === 'nav') section = 'নেভিগেশন / হেডার';
              else if (tag === 'footer') section = 'ফুটার';
              else {
                const h = sec.querySelector('h1, h2, h3');
                section = h ? h.textContent.replace(/\s+/g, ' ').trim().slice(0, 70) : 'সেকশন';
              }
            }
            const overridden = img.hasAttribute('data-cms-overridden') || img.hasAttribute('data-cms-hidden');
            return {
              key: img.getAttribute('data-cms-key'),
              orig: img.getAttribute('data-cms-orig-src'),
              base: overridden ? img.getAttribute('data-cms-orig-src') : (img.getAttribute('src') || img.getAttribute('data-cms-orig-src')),
              alt: img.getAttribute('alt') || '',
              section
            };
          });
        } catch (e) {
          console.error(e);
          scanned = [];
          setStatus('<span class="text-rose-600">পেজটি লোড করা যায়নি। অনুগ্রহ করে লোকাল সার্ভার (http://localhost:3000) থেকে অ্যাডমিন প্যানেল খুলুন।</span>');
          return;
        }
        iframe.remove();
        renderList();
      }, 2300);
    };
    document.body.appendChild(iframe);
  }

  function renderList() {
    const list = document.getElementById('pimgList');
    if (!list) return;
    const page = PAGES.find(p => p.file === currentPage);
    const map = working[currentPage] || {};
    if (!scanned.length) {
      setStatus(`<span class="text-slate-500">"${esc(page.name)}" পেজে কোনো ছবি পাওয়া যায়নি।</span>`);
      list.innerHTML = '';
      return;
    }
    setStatus(`<span class="text-emerald-700 font-bold">✅ "${esc(page.name)}" পেজে মোট ${scanned.length}টি ছবি পাওয়া গেছে।</span> <span class="text-slate-500">প্রতিটি ছবি আলাদাভাবে পরিবর্তন, মুছে ফেলা (লুকানো) বা মূল ছবিতে ফেরত নেওয়া যাবে।</span>`);

    const groups = {};
    scanned.forEach((im, idx) => { (groups[im.section] = groups[im.section] || []).push({ im, idx }); });

    list.innerHTML = Object.keys(groups).map(sec => `
      <div class="space-y-3">
        <h4 class="text-xs font-extrabold text-slate-500 uppercase tracking-wider flex items-center gap-2"><span class="w-1.5 h-4 rounded bg-cyan-600"></span>${esc(sec)} <span class="text-slate-400 font-semibold normal-case">(${groups[sec].length})</span></h4>
        <div class="grid grid-cols-1 xl:grid-cols-2 gap-4">
          ${groups[sec].map(({ im, idx }) => cardHtml(im, idx, map[im.key])).join('')}
        </div>
      </div>`).join('');

    list.querySelectorAll('[data-pimg-idx]').forEach(card => bindCard(card));
  }

  function cardHtml(im, idx, ov) {
    const hidden = ov && ov.hidden;
    const cur = ov && ov.src ? ov.src : im.base;
    const badge = hidden
      ? '<span class="px-2 py-0.5 rounded-md bg-rose-100 text-rose-700 text-[10px] font-bold">মুছে ফেলা (লুকানো)</span>'
      : (ov && ov.src ? '<span class="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-bold">পরিবর্তিত</span>'
        : '<span class="px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 text-[10px] font-bold">মূল ছবি</span>');
    return `
      <div data-pimg-idx="${idx}" class="p-4 rounded-2xl border ${hidden ? 'border-rose-200 bg-rose-50/40' : 'border-slate-200 bg-white'} shadow-xs flex gap-4">
        <div class="w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden bg-slate-100 border border-slate-200 shrink-0 flex items-center justify-center relative">
          <img src="${esc(cur)}" alt="" class="pimg-thumb w-full h-full object-cover ${hidden ? 'opacity-25 grayscale' : ''}" onerror="this.style.opacity='0.2'">
          ${hidden ? '<span class="absolute inset-0 flex items-center justify-center text-rose-600 text-[10px] font-bold">লুকানো</span>' : ''}
        </div>
        <div class="flex-1 min-w-0 space-y-2">
          <div class="flex items-center justify-between gap-2">
            <div class="text-xs font-bold text-slate-800 truncate" title="${esc(im.alt)}">#${idx + 1} · ${esc(im.alt || im.orig.split('/').pop().split('?')[0])}</div>
            ${badge}
          </div>
          <input type="text" class="pimg-input w-full px-3 py-2 rounded-xl bg-slate-50 border border-slate-200 text-[11px] font-mono text-slate-800 focus:outline-none focus:border-cyan-600 focus:bg-white" value="${esc(cur)}" placeholder="ছবির URL বা পাথ (যেমন: assets/photo.jpg বা https://...)" ${hidden ? 'disabled' : ''}>
          <div class="flex flex-wrap gap-1.5">
            <label class="px-2.5 py-1.5 rounded-lg bg-cyan-50 hover:bg-cyan-100 text-cyan-800 text-[11px] font-bold cursor-pointer border border-cyan-200 ${hidden ? 'opacity-40 pointer-events-none' : ''}">
              📁 ছবি আপলোড<input type="file" accept="image/*" class="pimg-file hidden">
            </label>
            <button type="button" class="pimg-hide px-2.5 py-1.5 rounded-lg text-[11px] font-bold border ${hidden ? 'bg-emerald-50 text-emerald-700 border-emerald-200 hover:bg-emerald-100' : 'bg-rose-50 text-rose-700 border-rose-200 hover:bg-rose-100'}">${hidden ? '↩ আবার দেখান' : '🗑 মুছুন'}</button>
            <button type="button" class="pimg-reset px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-700 text-[11px] font-bold border border-slate-200 ${ov ? '' : 'opacity-40 pointer-events-none'}">⟲ মূল ছবিতে ফেরত</button>
          </div>
          <div class="text-[10px] text-slate-400 font-mono truncate" title="${esc(im.orig)}">মূল: ${esc(im.orig)}</div>
        </div>
      </div>`;
  }

  function setOverride(im, value) {
    working[currentPage] = working[currentPage] || {};
    if (value === null) {
      delete working[currentPage][im.key];
      if (!Object.keys(working[currentPage]).length) delete working[currentPage];
    } else {
      working[currentPage][im.key] = value;
    }
    markDirty();
  }

  function bindCard(card) {
    const idx = parseInt(card.dataset.pimgIdx, 10);
    const im = scanned[idx];
    const input = card.querySelector('.pimg-input');
    const thumb = card.querySelector('.pimg-thumb');
    const file = card.querySelector('.pimg-file');

    input.addEventListener('input', () => {
      const v = input.value.trim();
      thumb.src = v || im.base;
      thumb.style.opacity = '';
      if (v) {
        setOverride(im, { src: v, hidden: false });
      }
    });
    input.addEventListener('change', () => {
      const v = input.value.trim();
      if (v) {
        setOverride(im, { src: v, hidden: false });
        rerenderCard(card, idx);
      }
    });

    file.addEventListener('change', () => {
      const f = file.files && file.files[0];
      if (!f) return;
      compressImage(f, (dataUrl) => {
        if (!dataUrl) { alert('ছবিটি প্রসেস করা যায়নি।'); return; }
        setOverride(im, { src: dataUrl, hidden: false });
        rerenderCard(card, idx);
      });
    });

    card.querySelector('.pimg-hide').addEventListener('click', () => {
      const ov = (working[currentPage] || {})[im.key];
      if (ov && ov.hidden) {
        if (ov.src) setOverride(im, { src: ov.src, hidden: false });
        else setOverride(im, null);
      } else {
        if (!confirm('এই ছবিটি ওয়েবসাইট থেকে মুছে ফেলতে (লুকাতে) চান? পরে "আবার দেখান" বাটনে ক্লিক করে ফিরিয়ে আনা যাবে।')) return;
        setOverride(im, { src: ov && ov.src ? ov.src : '', hidden: true });
      }
      rerenderCard(card, idx);
    });

    card.querySelector('.pimg-reset').addEventListener('click', () => {
      setOverride(im, null);
      rerenderCard(card, idx);
    });
  }

  function rerenderCard(card, idx) {
    const tmp = document.createElement('div');
    tmp.innerHTML = cardHtml(scanned[idx], idx, (working[currentPage] || {})[scanned[idx].key]).trim();
    const fresh = tmp.firstElementChild;
    card.replaceWith(fresh);
    bindCard(fresh);
  }

  // Resize & compress uploaded image (max 1600px, webp/jpeg) to keep browser storage small
  function compressImage(file, cb) {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const max = 1600;
        let w = img.naturalWidth, h = img.naturalHeight;
        if (w > max || h > max) {
          const r = Math.min(max / w, max / h);
          w = Math.round(w * r); h = Math.round(h * r);
        }
        const c = document.createElement('canvas');
        c.width = w; c.height = h;
        c.getContext('2d').drawImage(img, 0, 0, w, h);
        let out = c.toDataURL('image/webp', 0.82);
        if (out.indexOf('data:image/webp') !== 0) out = c.toDataURL('image/jpeg', 0.82);
        if (out.length > 900000) {
          alert('ছবিটি অনেক বড়। অনুগ্রহ করে ছোট সাইজের ছবি দিন অথবা ছবির অনলাইন URL ব্যবহার করুন।');
          cb(null);
          return;
        }
        cb(out);
      };
      img.onerror = () => cb(null);
      img.src = reader.result;
    };
    reader.onerror = () => cb(null);
    reader.readAsDataURL(file);
  }

  function init() {
    if (!window.UKACMS || !document.getElementById('tab-pageimages')) return;
    loadWorking();
    renderPageButtons();

    const saveBtn = document.getElementById('pimgSaveBtn');
    if (saveBtn) saveBtn.addEventListener('click', () => {
      flushCurrentPageInputs();
      window._adminPageImages = working;
      window._adminPageImagesDirty = true;
      const g = document.getElementById('saveAllChangesBtn');
      if (g) g.click();
    });
    const resetPageBtn = document.getElementById('pimgResetPageBtn');
    if (resetPageBtn) resetPageBtn.addEventListener('click', () => {
      if (!currentPage) { alert('প্রথমে একটি পেজ নির্বাচন করুন।'); return; }
      if (!confirm('এই পেজের সকল ছবির পরিবর্তন বাতিল করে মূল ছবিতে ফেরত নিতে চান?')) return;
      delete working[currentPage];
      markDirty();
      renderList();
    });

    // After a global save or cloud sync, refresh working copy from storage safely
    window.addEventListener('uka-data-updated', () => {
      setTimeout(() => {
        loadWorking(true);
        renderPageButtons();
      }, 0);
    });
    window.addEventListener('uka-cloud-synced', () => {
      setTimeout(() => {
        loadWorking(true);
        renderPageButtons();
        if (currentPage) renderList();
      }, 0);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
