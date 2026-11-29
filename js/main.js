/**
 * UKA Collegiate School - Homepage Main Interactive Scripts
 * Scroll Animations, Fee Calculator, Hifz Estimator, House Explorer, and Tab Switchers.
 */

document.addEventListener('DOMContentLoaded', function () {
  'use strict';

  // ----------------------------------------------------
  // 0. BUTTERY SMOOTH INERTIA SCROLL (LENIS ENGINE)
  // ----------------------------------------------------
  let lenis = null;
  if (typeof Lenis !== 'undefined') {
    lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 1.05,
      touchMultiplier: 1.15,
      syncTouch: false,
      infinite: false,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);
    window.lenis = lenis;

    // Auto-sync Lenis dimensions when dynamic cards or CMS content render
    if (window.ResizeObserver && document.body) {
      const resizeObserver = new ResizeObserver(() => {
        lenis.resize();
      });
      resizeObserver.observe(document.body);
    }

    // Smooth anchor navigation for all # hash links
    document.addEventListener('click', function (e) {
      const anchor = e.target.closest('a[href^="#"]');
      if (anchor) {
        const href = anchor.getAttribute('href');
        if (href && href !== '#' && href.length > 1) {
          const target = document.querySelector(href);
          if (target) {
            e.preventDefault();
            lenis.scrollTo(target, { offset: -70, duration: 1.0 });
          }
        }
      }
    });
  }

  // ----------------------------------------------------
  // 1. BIDIRECTIONAL CONTINUOUS SLIDING & REVEAL ANIMATIONS (MOBILE ENHANCED)
  // ----------------------------------------------------
  const revealSelector = '.reveal-on-scroll, .reveal-from-left, .reveal-from-right, .reveal-scale, .slide-in-left, .slide-in-right, .slide-in-up, .slide-from-left, .slide-from-right, .stagger-up, .isd-card-interactive, .isd-stat-card, .uka-landscape-card, .campus-pill-card, .campus-fac-card';
  const revealElements = document.querySelectorAll(revealSelector);

  if ('IntersectionObserver' in window) {
    const isMobile = window.innerWidth <= 768 || ('ontouchstart' in window);
    const scrollObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible', 'reveal-visible');
          }
        });
      },
      {
        threshold: 0.05,
        rootMargin: '0px 0px 60px 0px'
      }
    );

    revealElements.forEach(el => scrollObserver.observe(el));
    window.__ukaScrollObserver = scrollObserver;

    // Helper to observe dynamically injected elements
    window.__ukaObserveReveals = function(container) {
      const scope = container || document;
      scope.querySelectorAll(revealSelector).forEach(el => {
        scrollObserver.observe(el);
      });
    };

    // Immediately trigger reveals for elements already inside or near viewport on initial page load
    function checkViewportReveals() {
      const vh = window.innerHeight || document.documentElement.clientHeight;
      document.querySelectorAll(revealSelector).forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < vh + (isMobile ? 120 : 40) && rect.bottom > -40) {
          el.classList.add('is-visible', 'reveal-visible');
        }
      });
    }

    checkViewportReveals();
    window.addEventListener('load', checkViewportReveals);

    // Passive touch/scroll safety sync on mobile to ensure zero blank elements during rapid flicking
    if (isMobile) {
      let scrollTimer = null;
      window.addEventListener('scroll', function() {
        if (!scrollTimer) {
          scrollTimer = requestAnimationFrame(function() {
            checkViewportReveals();
            scrollTimer = null;
          });
        }
      }, { passive: true });
    }
  } else {
    // Fallback for older browsers
    revealElements.forEach(el => el.classList.add('is-visible', 'reveal-visible'));
  }

  // ----------------------------------------------------
  // 1.1 ISD-STYLE LIVE NUMERIC COUNTER (UKA IN NUMBERS)
  // ----------------------------------------------------
  const counterElements = document.querySelectorAll('.isd-counter-num');
  let countersAnimated = false;

  function toBengaliNumerals(n) {
    const isEn = (localStorage.getItem('uka_lang') === 'en');
    if (isEn) return String(n);
    const bnDigits = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];
    return String(n).replace(/\d/g, d => bnDigits[d]);
  }

  window.syncUkaCounters = function(lang) {
    const isEn = (lang === 'en');
    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      el.textContent = isEn ? String(target) : toBengaliNumerals(target);
    });
  };

  function animateCounters() {
    if (countersAnimated) return;
    countersAnimated = true;

    counterElements.forEach(el => {
      const target = parseInt(el.getAttribute('data-target'), 10) || 0;
      const duration = 2000; // 2 seconds relaxed count-up like ISD
      const startTime = performance.now();

      function updateCounter(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease out quadratic progression
        const easeProgress = 1 - (1 - progress) * (1 - progress);
        const currentValue = Math.floor(easeProgress * target);

        el.textContent = toBengaliNumerals(currentValue);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          el.textContent = toBengaliNumerals(target);
        }
      }

      requestAnimationFrame(updateCounter);
    });
  }

  const statsSection = document.getElementById('ukaStatsSection');
  if (statsSection && 'IntersectionObserver' in window) {
    const statsObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounters();
          statsObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.18 });
    statsObserver.observe(statsSection);
  } else {
    animateCounters();
  }

  // ----------------------------------------------------
  // 1.2 CAMPUS SCHOOL BUILDING ARCHITECTURAL SCROLL-REVEAL (DESKTOP & MOBILE)
  // ----------------------------------------------------
  const buildingWrapper = document.getElementById('campusSchoolBuildingWrapper');

  if (buildingWrapper && 'IntersectionObserver' in window) {
    const isMobile = window.innerWidth <= 768;
    const buildingObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          buildingWrapper.classList.add('is-revealed');
        } else {
          const rect = entry.boundingClientRect;
          const vh = window.innerHeight || document.documentElement.clientHeight;
          // Re-arm when scrolled out of view so scrolling up/down re-triggers smoothly
          if (rect.top > vh + (isMobile ? 120 : 60) || rect.bottom < (isMobile ? -120 : -60)) {
            buildingWrapper.classList.remove('is-revealed');
          }
        }
      });
    }, {
      threshold: isMobile ? 0.04 : 0.08,
      rootMargin: isMobile ? '0px 0px 60px 0px' : '0px 0px -25px 0px'
    });
    // Direct target observation ensures trigger fires right as the building enters mobile view
    buildingObserver.observe(buildingWrapper);
  } else if (buildingWrapper) {
    buildingWrapper.classList.add('is-revealed');
  }

  // Hero Kinetic Typography Entrance via GSAP
  if (typeof gsap !== 'undefined') {
    gsap.from('.isd-kinetic-text', {
      y: '105%',
      opacity: 0,
      duration: 1.4,
      stagger: 0.18,
      ease: 'power3.out',
      clearProps: 'all'
    });
  }

  window.reobserveScrollElements = function (scope) {
    const root = scope || document;
    const elements = root.querySelectorAll(
      '.reveal-on-scroll, .reveal-from-left, .reveal-from-right, .reveal-scale, .slide-in-left, .slide-in-right, .slide-in-up, .isd-card-interactive, .isd-stat-card, .uka-landscape-card, .campus-pill-card, .campus-fac-card'
    );
    if ('IntersectionObserver' in window && window.__ukaScrollObserver) {
      elements.forEach(el => window.__ukaScrollObserver.observe(el));
    } else {
      elements.forEach(el => el.classList.add('is-visible'));
    }
  };

  // ----------------------------------------------------
  // 2. INTERACTIVE FEE CALCULATOR
  // ----------------------------------------------------
  const feeGradeSelect = document.getElementById('feeGradeSelect');
  const feeTypeSelect = document.getElementById('feeTypeSelect');
  const feeDistanceSelect = document.getElementById('feeDistanceSelect');

  const outAdmissionOneTime = document.getElementById('outAdmissionOneTime');
  const outMonthlyTuition = document.getElementById('outMonthlyTuition');
  const outTransportMonthly = document.getElementById('outTransportMonthly');
  const outTotalMonthly = document.getElementById('outTotalMonthly');

  function calculateFees() {
    if (!feeGradeSelect || !feeTypeSelect || !feeDistanceSelect) return;

    const grade = feeGradeSelect.value;
    const type = feeTypeSelect.value;
    const distance = parseInt(feeDistanceSelect.value, 10);

    let oneTimeFee = 34000; // Base: 20,000 admission + 14,000 session
    let monthlyTuition = 0;

    if (grade === 'pre' || grade === 'primary') {
      monthlyTuition = 2500;
    } else if (grade === 'secondary') {
      monthlyTuition = 3000;
    } else if (grade === 'hifz_nurani') {
      monthlyTuition = 1500;
      oneTimeFee = 5000;
    } else if (grade === 'hifz_nayera') {
      monthlyTuition = 2000;
      oneTimeFee = 5000;
    } else if (grade === 'hifz_safar') {
      monthlyTuition = 2500;
      oneTimeFee = 5000;
    } else if (grade === 'hifz_full') {
      monthlyTuition = 3000;
      oneTimeFee = 5000;
    } else if (grade === 'hifz_takhsis') {
      monthlyTuition = 5000;
      oneTimeFee = 5000;
    }

    let hostelMonthly = 0;
    if (type === 'residential') {
      oneTimeFee += 5000;
      hostelMonthly = 16000;
    }

    let transportFee = 0;
    if (type !== 'residential' && distance > 0) {
      if (distance <= 1) {
        transportFee = 1500;
      } else {
        transportFee = 1500 + (distance - 1) * 500;
      }
    }

    const finalMonthly = (type === 'residential') ? hostelMonthly : (monthlyTuition + transportFee);

    if (outAdmissionOneTime) outAdmissionOneTime.textContent = '৳ ' + oneTimeFee.toLocaleString('bn-BD');
    if (outMonthlyTuition) outMonthlyTuition.textContent = (type === 'residential') ? 'আবাসিক প্যাকেজ অন্তর্ভুক্ত' : '৳ ' + monthlyTuition.toLocaleString('bn-BD');
    if (outTransportMonthly) outTransportMonthly.textContent = (type === 'residential') ? 'প্রযোজ্য নয় (হোস্টেল)' : (transportFee > 0 ? '৳ ' + transportFee.toLocaleString('bn-BD') : 'ব্যবহার নেই');
    if (outTotalMonthly) outTotalMonthly.textContent = '৳ ' + finalMonthly.toLocaleString('bn-BD');
  }

  if (feeGradeSelect) feeGradeSelect.addEventListener('change', calculateFees);
  if (feeTypeSelect) {
    feeTypeSelect.addEventListener('change', function () {
      if (feeTypeSelect.value === 'residential' && feeDistanceSelect) {
        feeDistanceSelect.disabled = true;
        feeDistanceSelect.value = '0';
      } else if (feeDistanceSelect) {
        feeDistanceSelect.disabled = false;
      }
      calculateFees();
    });
  }
  if (feeDistanceSelect) feeDistanceSelect.addEventListener('change', calculateFees);
  calculateFees();

  // ----------------------------------------------------
  // 3. HIFZ DURATION & TARGET ESTIMATOR
  // ----------------------------------------------------
  const hifzButtons = document.querySelectorAll('.hifz-plan-btn');
  const hifzTargetDays = document.getElementById('hifzTargetDays');
  const hifzDailyLines = document.getElementById('hifzDailyLines');
  const hifzDescription = document.getElementById('hifzDescription');
  const hifzTargetFormula = document.getElementById('hifzTargetFormula');

  const yearBengali = {
    '1': '১ বছর',
    '2': '২ বছর',
    '3': '৩ বছর',
    '4': '৪ বছর',
    '5': '৫ বছর',
    '6': '৬ বছর'
  };

  const hifzData = {
    '1': { days: '২৬৫ দিন', lines: '৩৪ লাইন', desc: 'অত্যন্ত নিবিড় ও দ্রুতগতির কারিকুলাম, নিয়মিত ক্লাসে উপস্থিত শিক্ষার্থীদের জন্য বিশেষ প্রোগ্রাম।' },
    '2': { days: '৫৩০ দিন', lines: '১৭ লাইন', desc: 'সাধারণ মেধার শিক্ষার্থীদের জন্য সবচেয়ে আদর্শ ও ভারসাম্যপূর্ণ সময়সীমা।' },
    '3': { days: '৭৯৫ দিন', lines: '১২ লাইন', desc: 'স্কুল একাডেমিক পড়াশোনার পাশাপাশি কোনো চাপ ছাড়াই সম্পন্ন করার উপযুক্ত রুটিন।' },
    '4': { days: '১০৬০ দিন', lines: '৯ লাইন', desc: 'ধীরে ধীরে তাজবীদ ও শুদ্ধ উচ্চারণ সহকারে হিফয আয়ত্ত করার স্বাচ্ছন্দ্যময় গতি।' },
    '5': { days: '১৩২৫ দিন', lines: '৭ লাইন', desc: 'প্রাইমারি ও মাধ্যমিক ক্লাসের পড়ার সাথে স্বাভাবিকভাবে প্রতিদিন কুরআন হিফয।' },
    '6': { days: '১৫৯০ দিন', lines: '৬ লাইন', desc: 'প্রতিদিন অল্প সবকের মাধ্যমে দীর্ঘমেয়াদে মানসম্মতভাবে সম্পূর্ণ কুরআন সংরক্ষণ।' }
  };

  hifzButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const year = this.getAttribute('data-year');
      hifzButtons.forEach(b => {
        b.classList.remove('active', 'bg-cyan-600', 'bg-cyan-700', 'text-slate-700', 'shadow-md', 'shadow-lg', 'shadow-cyan-600/30', 'border-cyan-400/50');
        b.classList.add('bg-white/10', 'text-white', 'border-white/15');
      });
      this.classList.add('active', 'bg-cyan-600', 'text-white', 'shadow-lg', 'shadow-cyan-600/30', 'border-cyan-400/50');
      this.classList.remove('bg-white/10', 'border-white/15', 'text-slate-700');

      if (hifzData[year]) {
        if (hifzTargetDays) hifzTargetDays.textContent = hifzData[year].days;
        if (hifzDailyLines) hifzDailyLines.textContent = hifzData[year].lines;
        if (hifzDescription) hifzDescription.textContent = hifzData[year].desc;
        if (hifzTargetFormula && yearBengali[year]) {
          hifzTargetFormula.textContent = '২৬৫ দিন x ' + yearBengali[year];
        }
      }
    });
  });

  // ----------------------------------------------------
  // 3.1. HIFZ AUTO-SCROLLING MARQUEE TOUCH & HOVER AUTO-PAUSE
  // ----------------------------------------------------
  const hifzGalleryTrack = document.getElementById('hifzGalleryTrack');
  const hifzMarqueeContainer = document.querySelector('.hifz-marquee-container');

  if (hifzGalleryTrack && hifzMarqueeContainer) {
    hifzMarqueeContainer.addEventListener('touchstart', function () {
      hifzGalleryTrack.classList.add('is-paused');
    }, { passive: true });

    hifzMarqueeContainer.addEventListener('touchend', function () {
      setTimeout(function () {
        hifzGalleryTrack.classList.remove('is-paused');
      }, 600);
    }, { passive: true });

    hifzMarqueeContainer.addEventListener('touchcancel', function () {
      hifzGalleryTrack.classList.remove('is-paused');
    }, { passive: true });
  }

  // ----------------------------------------------------
  // 4. HOUSE SYSTEM AUTO-CYCLING ENGINE & EXPLORER
  // ----------------------------------------------------
  const houseButtons = document.querySelectorAll('.house-tab-btn');
  const houseCardWrapper = document.getElementById('houseCardWrapper');
  const houseSystemSection = document.getElementById('houseSystemSection');
  const housePrevBtn = document.getElementById('housePrevBtn');
  const houseNextBtn = document.getElementById('houseNextBtn');
  const housePauseBtn = document.getElementById('housePauseBtn');
  const housePauseIcon = document.getElementById('housePauseIcon');
  const housePauseText = document.getElementById('housePauseText');
  const houseAutoCycleStatus = document.getElementById('houseAutoCycleStatus');
  const houseCyclePulse = document.getElementById('houseCyclePulse');

  const houseKeys = ['shah_makhdum', 'khan_jahan', 'rabeya_bosri', 'begum_rokeya'];
  let currentHouseIndex = 0;
  let houseAutoCycleTimer = null;
  let isHouseManuallyPaused = false;
  let isHouseHovered = false;
  let isHouseInViewport = true;
  let isTransitioningHouse = false;
  const HOUSE_CYCLE_INTERVAL = 4500; // 4.5 seconds auto cycle

  const houses = {
    'shah_makhdum': {
      title: 'শাহ মখদুম হাউস',
      branch: 'বালক শাখা',
      colorName: 'লাল (Red)',
      colorClass: 'from-rose-500 to-red-600',
      badgeClass: 'bg-red-500',
      borderClass: 'border-red-200',
      activeColorClass: 'house-active-red',
      bgGlow: 'from-red-500/20 to-transparent',
      motto: 'বীরত্ব, শৃঙ্খলা ও জ্ঞানচর্চা',
      fields: 'বিতর্ক, আবৃত্তি, পরিচ্ছন্নতা ও খেলাধুলা',
      supervision: 'ডেডিকেটেড হাউস টিউটর ও মাস্টার',
      discipline: 'নিয়মিত মার্চপাস্ট ও আচরণবিধি স্কোরিং',
      quoteBadge: 'বীরত্ব ও নৈতিকতায় অগ্রগামী',
      imageUrl: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80',
      imageCaption: 'টিমওয়ার্ক ও যৌথ বিতর্ক অনুশীলন সেশন',
      svgIcon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>',
      desc: 'হযরত শাহ মখদুম (রহ.)-এর অনুপ্রেরণায় শিক্ষার্থীদের ন্যায়পরায়ণতা, চারিত্রিক দৃঢ়তা ও মানবিক সেবামূলক কার্যক্রমে যুক্ত করার হাউস।'
    },
    'khan_jahan': {
      title: 'খানজাহান আলী হাউস',
      branch: 'বালক শাখা',
      colorName: 'হলুদ (Yellow)',
      colorClass: 'from-amber-400 to-amber-600',
      badgeClass: 'bg-amber-500',
      borderClass: 'border-amber-200',
      activeColorClass: 'house-active-amber',
      bgGlow: 'from-amber-500/20 to-transparent',
      motto: 'উন্নয়ন, দূরদর্শিতা ও নেতৃত্ব',
      fields: 'বিজ্ঞান অলিম্পিয়াড, গণিত মেলা ও আইসিটি উদ্ভাবন',
      supervision: 'ডেডিকেটেড হাউস টিউটর ও মাস্টার',
      discipline: 'বিজ্ঞানসম্মত প্রজেক্ট ও শৃঙ্খলা টিম',
      quoteBadge: 'দূরদর্শী উন্নয়ন ও প্রজ্ঞার নেতৃত্ব',
      imageUrl: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=800&q=80',
      imageCaption: 'বিজ্ঞান ল্যাব ও আধুনিক কম্পিউটার ল্যাব',
      svgIcon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>',
      desc: 'ঐতিহাসিক রূপকার ও শিক্ষানুরাগী হযরত খানজাহান আলী (রহ.)-এর স্মরণে নেতৃত্ব ও সামাজিক দায়িত্ববোধ তৈরির হাউস।'
    },
    'rabeya_bosri': {
      title: 'রাবেয়া বসরী হাউস',
      branch: 'বালিকা শাখা',
      colorName: 'লাল (Red)',
      colorClass: 'from-rose-500 to-pink-600',
      badgeClass: 'bg-rose-500',
      borderClass: 'border-rose-200',
      activeColorClass: 'house-active-rose',
      bgGlow: 'from-rose-500/20 to-transparent',
      motto: 'পবিত্রতা, সাধনা ও মেধার বিকাশ',
      fields: 'কুরআন তিলাওয়াত, ক্যালিগ্রাফি ও সৃজনশীল রচনা',
      supervision: 'সিনিয়র ফিমেল হাউস টিউটর ও কাউন্সিলর',
      discipline: 'শালীনতা, শিষ্টাচার ও নৈতিক পয়েন্ট ব্যবস্থা',
      quoteBadge: 'আদর্শ সাধনা ও মেধার অনন্য বিকাশ',
      imageUrl: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=800&q=80',
      imageCaption: 'নৈতিক পাঠদান ও ক্যালিগ্রাফি ক্লাস',
      svgIcon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"/></svg>',
      desc: 'ইসলামী ঐতিহ্যের অনন্য সাধক হযরত রাবেয়া বসরীর স্মরণে ছাত্রীদের আদর্শ চরিত্র, বিনয় ও উচ্চ শিক্ষায় উদ্বুদ্ধ করার হাউস।'
    },
    'begum_rokeya': {
      title: 'বেগম রোকেয়া হাউস',
      branch: 'বালিকা শাখা',
      colorName: 'হলুদ (Yellow)',
      colorClass: 'from-amber-400 to-yellow-600',
      badgeClass: 'bg-yellow-500',
      borderClass: 'border-yellow-200',
      activeColorClass: 'house-active-yellow',
      bgGlow: 'from-yellow-500/20 to-transparent',
      motto: 'নারী শিক্ষা, আত্মবিশ্বাস ও প্রজ্ঞা',
      fields: 'ইংরেজি বিতর্ক, পাবলিক স্পিকিং ও বিজ্ঞান মেলা',
      supervision: 'সিনিয়র ফিমেল হাউস টিউটর ও কাউন্সিলর',
      discipline: 'নেতৃত্ব চর্চা ও বাচনিক আত্মবিশ্বাস গঠন',
      quoteBadge: 'সাহসী নারী শিক্ষা ও আত্মবিশ্বাসী প্রজ্ঞা',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80',
      imageCaption: 'পাবলিক স্পিকিং ও প্রেজেন্টেশন ওয়ার্কশপ',
      svgIcon: '<svg class="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>',
      desc: 'উপমহাদেশের নারী জাগরণের অগ্রদূত বেগম রোকেয়ার আদর্শে বিজ্ঞান, সাহিত্য ও স্বাবলম্বী মানুষ হিসেবে ছাত্রীদের প্রস্তুতকরণের হাউস।'
    }
  };

  // Sync House Data and Images with UKACMS Store
  function syncHousesFromCMS() {
    try {
      const cmsData = (window.UKACMS && window.UKACMS.getData()) || {};
      const ch = cmsData.homeHouses || {};
      const hh = (cmsData.hostel && cmsData.hostel.houses) || {};

      const mapKey = {
        'shah_makhdum': 'shahMakhdum',
        'khan_jahan': 'khanJahanAli',
        'rabeya_bosri': 'rabeyaBasri',
        'begum_rokeya': 'begumRokeya'
      };

      houseKeys.forEach(k => {
        const cur = houses[k];
        const hKey = mapKey[k];
        const cItem = ch[k] || {};
        const hItem = (hh && hh[hKey]) || {};

        if (cItem.imageUrl) cur.imageUrl = cItem.imageUrl;
        else if (hItem.image) cur.imageUrl = hItem.image;

        if (cItem.title) cur.title = cItem.title;
        else if (hItem.name) cur.title = hItem.name;

        if (cItem.motto) cur.motto = cItem.motto;
        else if (hItem.slogan) cur.motto = hItem.slogan;

        if (cItem.desc) cur.desc = cItem.desc;
        else if (hItem.desc) cur.desc = hItem.desc;

        if (cItem.fields) cur.fields = cItem.fields;
        if (cItem.discipline) cur.discipline = cItem.discipline;
        if (cItem.supervision) cur.supervision = cItem.supervision;
        if (cItem.imageCaption) cur.imageCaption = cItem.imageCaption;
        if (cItem.quoteBadge) cur.quoteBadge = cItem.quoteBadge;
      });
    } catch (e) {
      console.warn('syncHousesFromCMS error:', e);
    }
  }

  // Preload all house images into memory & GPU cache for zero-lag instant switching
  const housePreloadedCache = {};
  function preloadHouseImages() {
    houseKeys.forEach(k => {
      const h = houses[k];
      if (h && h.imageUrl && !housePreloadedCache[h.imageUrl]) {
        try {
          const img = new Image();
          img.src = h.imageUrl;
          if (img.decode) {
            img.decode().catch(() => {});
          }
          housePreloadedCache[h.imageUrl] = img;
        } catch (_) {}
      }
    });
  }

  syncHousesFromCMS();
  preloadHouseImages();

  // Listen to live CMS data update events
  window.addEventListener('uka-data-updated', () => {
    syncHousesFromCMS();
    preloadHouseImages();
    const curKey = houseKeys[currentHouseIndex] || 'shah_makhdum';
    renderHouseCard(curKey);
  });

  window.addEventListener('storage', (e) => {
    if (e.key === 'uka_site_cms_data') {
      syncHousesFromCMS();
      preloadHouseImages();
      const curKey = houseKeys[currentHouseIndex] || 'shah_makhdum';
      renderHouseCard(curKey);
    }
  });

  function setHouseActiveTab(houseKey) {
    const data = houses[houseKey];
    if (!data) return;

    houseButtons.forEach(btn => {
      btn.classList.remove(
        'is-active',
        'house-active-red',
        'house-active-amber',
        'house-active-rose',
        'house-active-yellow',
        'shadow-md',
        'ring-2'
      );
      btn.classList.add('bg-white', 'border-slate-200');

      const progressEl = btn.querySelector('.house-tab-progress');
      if (progressEl) {
        progressEl.style.animation = 'none';
        progressEl.offsetHeight; // trigger reflow
        progressEl.style.animation = '';
      }
    });

    const activeBtn = Array.from(houseButtons).find(b => b.getAttribute('data-house') === houseKey);
    if (activeBtn) {
      activeBtn.classList.remove('bg-white', 'border-slate-200');
      activeBtn.classList.add('is-active', data.activeColorClass, 'shadow-md');
    }
  }

  function renderHouseCard(houseKey) {
    const data = houses[houseKey];
    if (!data || !houseCardWrapper) return;

    houseCardWrapper.innerHTML = `
      <div class="house-stage relative overflow-hidden rounded-[32px] sm:rounded-[36px] bg-white border ${data.borderClass} shadow-2xl p-6 sm:p-10 lg:p-12 transition-all duration-500 ring-1 ring-slate-100">
        
        <!-- Top Colored Ambient Accent Line -->
        <div class="absolute top-0 left-0 right-0 h-1.5 bg-gradient-to-r ${data.colorClass}"></div>

        <!-- Ambient Glowing Background Gradient -->
        <div class="absolute -top-20 -right-20 w-96 h-96 bg-gradient-to-br ${data.bgGlow} rounded-full blur-3xl pointer-events-none opacity-80"></div>
        <div class="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr ${data.bgGlow} rounded-full blur-3xl pointer-events-none opacity-40"></div>

        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center relative z-10">
          
          <!-- Left Specs Column -->
          <div class="lg:col-span-7 space-y-6">
            
            <!-- Top Header & Badges -->
            <div class="flex flex-wrap items-center justify-between gap-4 border-b border-slate-100 pb-5">
              <div class="flex items-center gap-4">
                <div class="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-gradient-to-br ${data.colorClass} text-white flex items-center justify-center text-3xl shadow-xl shrink-0 ring-4 ring-white">
                  ${data.svgIcon}
                </div>
                <div>
                  <div class="flex items-center gap-2.5 flex-wrap">
                    <h3 class="text-2xl sm:text-3xl lg:text-4xl font-black text-slate-900 font-bengali tracking-tight">${data.title}</h3>
                    <span class="px-3.5 py-1 rounded-xl text-xs font-black text-white ${data.badgeClass} shadow-xs">${data.branch}</span>
                  </div>
                  <p class="text-xs text-slate-500 font-bold font-bengali mt-1">
                    এ্যাপুলেট ও হাউস কালার: <span class="text-slate-800 font-extrabold">${data.colorName}</span>
                  </p>
                </div>
              </div>

              <div class="inline-flex items-center gap-2 px-4 py-2 rounded-2xl bg-gradient-to-r from-amber-50 via-amber-100/70 to-yellow-50 border border-amber-300 text-xs font-extrabold text-amber-900 shadow-xs">
                <span>🏆 বাৎসরিক ট্রফি:</span>
                <span class="text-amber-800 font-black">Champion House</span>
              </div>
            </div>

            <!-- Description / Inspiration Quote -->
            <div class="relative p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-slate-50 to-slate-50/50 border border-slate-200/90 shadow-2xs">
              <div class="text-xs sm:text-sm text-slate-700 leading-relaxed font-bengali font-medium">
                “${data.desc}”
              </div>
            </div>

            <!-- 4 Structured Specification Feature Blocks -->
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-1">
              
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-cyan-300 hover:shadow-md transition-all group">
                <div class="text-[11px] font-black text-cyan-800 flex items-center gap-2 uppercase tracking-wider">
                  <span class="w-2.5 h-2.5 rounded-full bg-cyan-600 group-hover:scale-125 transition-transform"></span>
                  <span>হাউস মূলনীতি</span>
                </div>
                <div class="text-xs sm:text-sm font-black text-slate-800 mt-1.5 font-bengali">${data.motto}</div>
              </div>
              
              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-teal-300 hover:shadow-md transition-all group">
                <div class="text-[11px] font-black text-teal-800 flex items-center gap-2 uppercase tracking-wider">
                  <span class="w-2.5 h-2.5 rounded-full bg-teal-600 group-hover:scale-125 transition-transform"></span>
                  <span>প্রতিযোগিতা ক্ষেত্র</span>
                </div>
                <div class="text-xs sm:text-sm font-black text-slate-800 mt-1.5 font-bengali">${data.fields}</div>
              </div>

              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-amber-300 hover:shadow-md transition-all group">
                <div class="text-[11px] font-black text-amber-800 flex items-center gap-2 uppercase tracking-wider">
                  <span class="w-2.5 h-2.5 rounded-full bg-amber-600 group-hover:scale-125 transition-transform"></span>
                  <span>প্রশিক্ষণ ও শৃঙ্খলা</span>
                </div>
                <div class="text-xs sm:text-sm font-black text-slate-800 mt-1.5 font-bengali">${data.discipline}</div>
              </div>

              <div class="p-4 rounded-2xl bg-white border border-slate-200/90 shadow-xs hover:border-indigo-300 hover:shadow-md transition-all group">
                <div class="text-[11px] font-black text-indigo-800 flex items-center gap-2 uppercase tracking-wider">
                  <span class="w-2.5 h-2.5 rounded-full bg-indigo-600 group-hover:scale-125 transition-transform"></span>
                  <span>মেন্টরিং ও তত্ত্বাবধান</span>
                </div>
                <div class="text-xs sm:text-sm font-black text-slate-800 mt-1.5 font-bengali">${data.supervision}</div>
              </div>

            </div>

          </div>

          <!-- Right Visual Presentation Column -->
          <div class="lg:col-span-5">
            <div class="house-showcase-frame rounded-[28px] overflow-hidden shadow-2xl border-2 border-white ring-1 ring-slate-200 relative group h-[380px] sm:h-[440px] bg-slate-900">
              <!-- Pre-rendered All 4 House Images with Instant Smooth Crossfade (Zero Network/Load Lag) -->
              ${houseKeys.map(k => {
                const h = houses[k];
                const isActive = k === houseKey;
                return `<img data-house-img="${k}" src="${h.imageUrl}" alt="${h.title}" class="house-stage-img absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ease-in-out ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'}" loading="eager" decoding="sync">`;
              }).join('')}
              
              <!-- Top Badges Overlay -->
              <div class="absolute top-4 left-4 right-4 flex items-center justify-between pointer-events-none z-20">
                <span class="px-3.5 py-1.5 rounded-full text-xs font-black text-white ${data.badgeClass} shadow-lg backdrop-blur-md">
                  ${data.colorName}
                </span>
                <span class="px-3.5 py-1.5 rounded-full text-xs font-extrabold bg-slate-950/80 text-white shadow-lg backdrop-blur-md border border-white/10">
                  ২০২৬ শিক্ষাবর্ষ
                </span>
              </div>

              <!-- Bottom Glass Info Card -->
              <div class="absolute bottom-4 left-4 right-4 p-4.5 rounded-2xl bg-slate-950/80 backdrop-blur-xl text-white border border-white/15 shadow-2xl space-y-1.5 z-20">
                <div class="text-xs font-black text-amber-300 flex items-center gap-1.5">
                  <span>✨</span> ${data.quoteBadge}
                </div>
                <p class="text-xs text-slate-300 leading-relaxed font-bengali">
                  ${data.imageCaption} — সহশিক্ষামূলক উৎকর্ষে শিক্ষার্থীদের আত্মমর্যাদাবোধ ও দলগত নেতৃত্বের হাতে-কলমে চর্চা।
                </p>
              </div>
            </div>
          </div>

        </div>
      </div>
    `;

    if (window.UKACMS && typeof window.UKACMS.applyPageImages === 'function') {
      window.UKACMS.applyPageImages();
    }
  }

  let houseTransitionTimeout = null;

  function goToHouse(index, userAction = false) {
    if (houseKeys.length === 0) return;
    if (!userAction && isTransitioningHouse) return;

    if (houseTransitionTimeout) {
      clearTimeout(houseTransitionTimeout);
      houseTransitionTimeout = null;
    }

    currentHouseIndex = (index + houseKeys.length) % houseKeys.length;
    const currentKey = houseKeys[currentHouseIndex];

    setHouseActiveTab(currentKey);

    const stage = document.querySelector('#houseCardWrapper .house-stage');
    if (stage) {
      isTransitioningHouse = true;
      stage.classList.remove('is-entering');
      stage.classList.add('is-transitioning');
      houseTransitionTimeout = setTimeout(() => {
        renderHouseCard(currentKey);
        const newStage = document.querySelector('#houseCardWrapper .house-stage');
        if (newStage) {
          newStage.classList.remove('is-transitioning');
          newStage.classList.add('is-entering');
          setTimeout(() => {
            newStage.classList.remove('is-entering');
            isTransitioningHouse = false;
          }, 250);
        } else {
          isTransitioningHouse = false;
        }
      }, 90);
    } else {
      renderHouseCard(currentKey);
    }

    if (userAction) {
      restartHouseAutoCycle();
    }
  }


  function startHouseAutoCycle() {
    stopHouseAutoCycle();
    if (isHouseManuallyPaused || isHouseHovered || !isHouseInViewport) return;

    houseAutoCycleTimer = setInterval(() => {
      goToHouse(currentHouseIndex + 1, false);
    }, HOUSE_CYCLE_INTERVAL);
  }

  function stopHouseAutoCycle() {
    if (houseAutoCycleTimer) {
      clearInterval(houseAutoCycleTimer);
      houseAutoCycleTimer = null;
    }
  }

  function restartHouseAutoCycle() {
    stopHouseAutoCycle();
    startHouseAutoCycle();
  }

  // Bind tab clicks
  houseButtons.forEach(btn => {
    btn.addEventListener('click', function () {
      const houseKey = this.getAttribute('data-house');
      const idx = houseKeys.indexOf(houseKey);
      if (idx !== -1) {
        goToHouse(idx, true);
      }
    });
  });

  // Next & Prev Buttons
  if (housePrevBtn) {
    housePrevBtn.addEventListener('click', () => {
      goToHouse(currentHouseIndex - 1, true);
    });
  }

  if (houseNextBtn) {
    houseNextBtn.addEventListener('click', () => {
      goToHouse(currentHouseIndex + 1, true);
    });
  }

  // Manual Pause/Play Toggle Button
  if (housePauseBtn) {
    housePauseBtn.addEventListener('click', () => {
      isHouseManuallyPaused = !isHouseManuallyPaused;
      if (isHouseManuallyPaused) {
        stopHouseAutoCycle();
        if (housePauseIcon) housePauseIcon.textContent = '▶️';
        if (housePauseText) housePauseText.textContent = 'চালু করুন';
        if (houseAutoCycleStatus) houseAutoCycleStatus.textContent = 'স্বয়ংক্রিয় পরিবর্তন স্থগিত';
        if (houseCyclePulse) houseCyclePulse.classList.replace('bg-emerald-500', 'bg-amber-400');
        if (houseSystemSection) houseSystemSection.classList.add('house-cycle-paused');
      } else {
        if (housePauseIcon) housePauseIcon.textContent = '⏸️';
        if (housePauseText) housePauseText.textContent = 'বিরতি';
        if (houseAutoCycleStatus) houseAutoCycleStatus.textContent = 'স্বয়ংক্রিয় পরিবর্তন সক্রিয় (প্রতি ৪.৫ সে.)';
        if (houseCyclePulse) houseCyclePulse.classList.replace('bg-amber-400', 'bg-emerald-500');
        if (houseSystemSection) houseSystemSection.classList.remove('house-cycle-paused');
        startHouseAutoCycle();
      }
    });
  }

  // Hover Pause/Resume
  if (houseSystemSection) {
    houseSystemSection.addEventListener('mouseenter', () => {
      isHouseHovered = true;
      stopHouseAutoCycle();
      houseSystemSection.classList.add('house-cycle-paused');
    });

    houseSystemSection.addEventListener('mouseleave', () => {
      isHouseHovered = false;
      if (!isHouseManuallyPaused) {
        houseSystemSection.classList.remove('house-cycle-paused');
        startHouseAutoCycle();
      }
    });
  }

  // IntersectionObserver to pause when off-screen
  if (houseSystemSection && 'IntersectionObserver' in window) {
    const houseObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        isHouseInViewport = entry.isIntersecting;
        if (isHouseInViewport && !isHouseManuallyPaused && !isHouseHovered) {
          startHouseAutoCycle();
        } else {
          stopHouseAutoCycle();
        }
      });
    }, { threshold: 0.15 });
    houseObserver.observe(houseSystemSection);
  }

  // Initial initialization
  if (houseButtons.length > 0) {
    setHouseActiveTab(houseKeys[0]);
    startHouseAutoCycle();
  }

  // ----------------------------------------------------
  // 5. AUDIO LYRICS MODAL FOR UKA THEME SONG
  // ----------------------------------------------------
  const openSongBtn = document.getElementById('openSongModalBtn');
  const songModal = document.getElementById('songModal');
  const closeSongBtn = document.getElementById('closeSongModalBtn');
  const ukaAudio = document.getElementById('ukaAudioElement');
  const audioPlayBtn = document.getElementById('audioPlayBtn');
  const playIconSvg = document.getElementById('playIconSvg');
  const pauseIconSvg = document.getElementById('pauseIconSvg');
  const audioEqualizer = document.getElementById('audioEqualizer');
  const audioScrubber = document.getElementById('audioScrubber');
  const audioCurrentTime = document.getElementById('audioCurrentTime');
  const audioDuration = document.getElementById('audioDuration');
  const audioVolumeBar = document.getElementById('audioVolumeBar');
  const audioMuteBtn = document.getElementById('audioMuteBtn');
  const audioStatusText = document.getElementById('audioStatusText');
  const toggleAudioUrlBtn = document.getElementById('toggleAudioUrlBtn');
  const audioUrlInputContainer = document.getElementById('audioUrlInputContainer');
  const customAudioUrlInput = document.getElementById('customAudioUrlInput');
  const saveCustomAudioUrlBtn = document.getElementById('saveCustomAudioUrlBtn');

  function formatTime(seconds) {
    if (isNaN(seconds) || seconds < 0) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return (m < 10 ? '0' + m : m) + ':' + (s < 10 ? '0' + s : s);
  }

  let synthAudioCtx = null;
  let synthTimer = null;
  let synthSeconds = 0;
  let isSynthPlaying = false;

  function playSynthAnthem() {
    try {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!synthAudioCtx && AudioCtx) synthAudioCtx = new AudioCtx();
      if (synthAudioCtx && synthAudioCtx.state === 'suspended') synthAudioCtx.resume();

      isSynthPlaying = true;
      setPlayingState(true);
      if (audioDuration) audioDuration.textContent = '03:45';
      if (audioStatusText) audioStatusText.textContent = '🎶 ইউকা থিম সঙ্গীত বাজছে...';

      // Melodic notes progression for anthem chime
      const notes = [261.63, 329.63, 392.00, 440.00, 392.00, 349.23, 329.63, 293.66, 261.63];
      let noteIdx = 0;

      function playNote() {
        if (!isSynthPlaying || !synthAudioCtx) return;
        try {
          const osc = synthAudioCtx.createOscillator();
          const gain = synthAudioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(notes[noteIdx % notes.length], synthAudioCtx.currentTime);
          gain.gain.setValueAtTime(0.06, synthAudioCtx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.001, synthAudioCtx.currentTime + 0.45);
          osc.connect(gain);
          gain.connect(synthAudioCtx.destination);
          osc.start();
          osc.stop(synthAudioCtx.currentTime + 0.45);
        } catch (e) {}
        noteIdx++;
      }

      playNote();
      clearInterval(synthTimer);
      synthTimer = setInterval(() => {
        synthSeconds++;
        playNote();
        if (audioCurrentTime) audioCurrentTime.textContent = formatTime(synthSeconds);
        if (audioScrubber) audioScrubber.value = (synthSeconds % 225) / 225 * 100;
      }, 700);

    } catch (e) {
      console.warn('Audio fallback error:', e);
    }
  }

  function stopSynthAnthem() {
    isSynthPlaying = false;
    clearInterval(synthTimer);
  }

  function setPlayingState(isPlaying) {
    if (isPlaying) {
      if (playIconSvg) playIconSvg.classList.add('hidden');
      if (pauseIconSvg) pauseIconSvg.classList.remove('hidden');
      if (audioEqualizer) audioEqualizer.classList.add('eq-playing');
      if (audioStatusText) audioStatusText.textContent = '🎶 সঙ্গীত বাজছে...';
    } else {
      if (playIconSvg) playIconSvg.classList.remove('hidden');
      if (pauseIconSvg) pauseIconSvg.classList.add('hidden');
      if (audioEqualizer) audioEqualizer.classList.remove('eq-playing');
      if (audioStatusText) audioStatusText.textContent = 'বিরতি দেওয়া হয়েছে';
    }
  }

  function pauseAudioPlayer() {
    if (ukaAudio && !ukaAudio.paused) {
      ukaAudio.pause();
    }
    stopSynthAnthem();
    setPlayingState(false);
  }

  if (ukaAudio) {
    // Initial audio setup from CMS or fallback
    if (window.UKACMS) {
      const cms = window.UKACMS.getData();
      if (cms.themeSong && cms.themeSong.audioUrl) {
        ukaAudio.src = cms.themeSong.audioUrl;
        if (customAudioUrlInput) customAudioUrlInput.value = cms.themeSong.audioUrl;
      }
    }

    ukaAudio.addEventListener('play', () => setPlayingState(true));
    ukaAudio.addEventListener('playing', () => setPlayingState(true));
    ukaAudio.addEventListener('pause', () => {
      if (!isSynthPlaying) setPlayingState(false);
    });

    if (audioPlayBtn) {
      audioPlayBtn.addEventListener('click', function () {
        if (isSynthPlaying) {
          pauseAudioPlayer();
          return;
        }

        if (ukaAudio.paused) {
          setPlayingState(true);
          const playPromise = ukaAudio.play();
          if (playPromise !== undefined) {
            playPromise.then(() => {
              // Playing native audio successfully
            }).catch(err => {
              console.info('Native audio stream notice, starting built-in player:', err);
              playSynthAnthem();
            });
          } else {
            playSynthAnthem();
          }
        } else {
          pauseAudioPlayer();
        }
      });
    }

    ukaAudio.addEventListener('loadedmetadata', function () {
      if (audioDuration) audioDuration.textContent = formatTime(ukaAudio.duration);
    });

    ukaAudio.addEventListener('timeupdate', function () {
      if (audioCurrentTime) audioCurrentTime.textContent = formatTime(ukaAudio.currentTime);
      if (audioScrubber && ukaAudio.duration) {
        audioScrubber.value = (ukaAudio.currentTime / ukaAudio.duration) * 100;
      }
    });

    ukaAudio.addEventListener('ended', function () {
      setPlayingState(false);
      if (audioScrubber) audioScrubber.value = 0;
      if (audioCurrentTime) audioCurrentTime.textContent = '00:00';
      if (audioStatusText) audioStatusText.textContent = 'সঙ্গীত সমাপ্ত হয়েছে';
    });

    if (audioScrubber) {
      audioScrubber.addEventListener('input', function () {
        if (ukaAudio.duration) {
          ukaAudio.currentTime = (audioScrubber.value / 100) * ukaAudio.duration;
        }
      });
    }

    if (audioVolumeBar) {
      audioVolumeBar.addEventListener('input', function () {
        ukaAudio.volume = parseFloat(audioVolumeBar.value);
        ukaAudio.muted = (ukaAudio.volume === 0);
      });
    }

    if (audioMuteBtn) {
      audioMuteBtn.addEventListener('click', function () {
        ukaAudio.muted = !ukaAudio.muted;
        if (audioMuteBtn) {
          audioMuteBtn.classList.toggle('text-amber-400', ukaAudio.muted);
        }
        if (audioVolumeBar) {
          audioVolumeBar.value = ukaAudio.muted ? 0 : ukaAudio.volume;
        }
      });
    }

    if (toggleAudioUrlBtn && audioUrlInputContainer) {
      toggleAudioUrlBtn.addEventListener('click', function () {
        audioUrlInputContainer.classList.toggle('hidden');
      });
    }

    if (saveCustomAudioUrlBtn && customAudioUrlInput) {
      saveCustomAudioUrlBtn.addEventListener('click', function () {
        const newUrl = customAudioUrlInput.value.trim();
        if (newUrl) {
          ukaAudio.src = newUrl;
          if (audioStatusText) audioStatusText.textContent = 'নতুন অডিও লিঙ্ক সংরক্ষিত ও লোড হয়েছে!';
          if (window.UKACMS) {
            const data = window.UKACMS.getData();
            data.themeSong = data.themeSong || {};
            data.themeSong.audioUrl = newUrl;
            window.UKACMS.saveData(data);
          }
          setPlayingState(true);
          ukaAudio.play().catch(e => console.warn(e));
        }
      });
    }
  }

  if (openSongBtn && songModal) {
    openSongBtn.addEventListener('click', function () {
      songModal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      // Load current duration/times
      if (ukaAudio && audioDuration && ukaAudio.duration) {
        audioDuration.textContent = formatTime(ukaAudio.duration);
      }
    });

    if (closeSongBtn) {
      closeSongBtn.addEventListener('click', function () {
        songModal.classList.add('hidden');
        document.body.style.overflow = '';
        pauseAudioPlayer();
      });
    }

    songModal.addEventListener('click', function (e) {
      if (e.target === songModal) {
        songModal.classList.add('hidden');
        document.body.style.overflow = '';
        pauseAudioPlayer();
      }
    });
  }

  // ----------------------------------------------------
  // 6. ADMISSION INQUIRY FORM SUBMIT
  // ----------------------------------------------------
  const quickAdmissionForm = document.getElementById('quickAdmissionForm');
  const formSuccessAlert = document.getElementById('formSuccessAlert');

  if (quickAdmissionForm) {
    quickAdmissionForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const submitBtn = quickAdmissionForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;

      submitBtn.disabled = true;
      submitBtn.innerHTML = 'জমা দেওয়া হচ্ছে...';

      setTimeout(function () {
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalText;
        quickAdmissionForm.reset();
        if (formSuccessAlert) {
          formSuccessAlert.classList.remove('hidden');
          setTimeout(() => {
            formSuccessAlert.classList.add('hidden');
          }, 6000);
        }
      }, 800);
    });
  }

  // ----------------------------------------------------
  // 7. WINGS AUTO-SLIDER CAROUSEL ENGINE
  // ----------------------------------------------------
  const wingNavBtns = document.querySelectorAll('.wing-nav-btn');
  const wingSlides = document.querySelectorAll('.wing-slide');
  const wingDots = document.querySelectorAll('.wing-dot');
  const wingsPrevBtn = document.getElementById('wingsPrevBtn');
  const wingsNextBtn = document.getElementById('wingsNextBtn');
  const wingsCarouselWrapper = document.getElementById('wingsCarouselWrapper');

  if (wingSlides.length > 0) {
    let currentWingIndex = 0;
    const totalWingSlides = wingSlides.length;
    let wingSlideInterval = null;
    const AUTO_SLIDE_DURATION = 5000; // 5 seconds per slide

    function showWingSlide(index) {
      if (index < 0) {
        currentWingIndex = totalWingSlides - 1;
      } else if (index >= totalWingSlides) {
        currentWingIndex = 0;
      } else {
        currentWingIndex = index;
      }

      // Update Slides visibility
      wingSlides.forEach((slide, idx) => {
        if (idx === currentWingIndex) {
          slide.classList.remove('hidden');
          setTimeout(() => {
            slide.classList.remove('opacity-0');
            slide.classList.add('opacity-100');
          }, 20);
        } else {
          slide.classList.add('opacity-0');
          slide.classList.add('hidden');
          slide.classList.remove('opacity-100');
        }
      });

      // Update Nav Tabs (Ensuring high contrast on hover)
      wingNavBtns.forEach((btn, idx) => {
        if (idx === currentWingIndex) {
          btn.classList.add('bg-cyan-700', 'text-white', 'shadow-md', 'hover:bg-cyan-800');
          btn.classList.remove('bg-white', 'text-slate-700', 'border', 'hover:bg-slate-50');
        } else {
          btn.classList.remove('bg-cyan-700', 'text-white', 'shadow-md', 'hover:bg-cyan-800');
          btn.classList.add('bg-white', 'text-slate-700', 'border', 'hover:bg-slate-50');
        }
      });

      // Update Pagination Dots
      wingDots.forEach((dot, idx) => {
        if (idx === currentWingIndex) {
          dot.className = 'wing-dot w-7 h-2.5 rounded-full bg-cyan-700 transition-all cursor-pointer';
        } else {
          dot.className = 'wing-dot w-2.5 h-2.5 rounded-full bg-slate-300 hover:bg-slate-400 transition-all cursor-pointer';
        }
      });

      // Animate Progress Bar
      resetWingProgressBar();
    }

    const wingProgressBar = document.getElementById('wingProgressBar');

    function resetWingProgressBar() {
      if (wingProgressBar) {
        wingProgressBar.style.transition = 'none';
        wingProgressBar.style.width = '0%';
        void wingProgressBar.offsetWidth;
        wingProgressBar.style.transition = `width ${AUTO_SLIDE_DURATION}ms linear`;
        wingProgressBar.style.width = '100%';
      }
    }

    function startWingAutoSlide() {
      stopWingAutoSlide();
      resetWingProgressBar();
      wingSlideInterval = setInterval(() => {
        showWingSlide(currentWingIndex + 1);
      }, AUTO_SLIDE_DURATION);
    }

    function stopWingAutoSlide() {
      if (wingSlideInterval) {
        clearInterval(wingSlideInterval);
        wingSlideInterval = null;
      }
      if (wingProgressBar) {
        const computedWidth = window.getComputedStyle(wingProgressBar).width;
        wingProgressBar.style.transition = 'none';
        wingProgressBar.style.width = computedWidth;
      }
    }

    // Nav Button click listeners
    wingNavBtns.forEach((btn) => {
      btn.addEventListener('click', function () {
        const slideIdx = parseInt(this.getAttribute('data-slide-index'), 10);
        showWingSlide(slideIdx);
        startWingAutoSlide(); // reset timer
      });
    });

    // Dot click listeners
    wingDots.forEach((dot) => {
      dot.addEventListener('click', function () {
        const slideIdx = parseInt(this.getAttribute('data-slide-index'), 10);
        showWingSlide(slideIdx);
        startWingAutoSlide();
      });
    });

    // Prev / Next Controls (Desktop & Mobile)
    const wingsPrevBtnMobile = document.getElementById('wingsPrevBtnMobile');
    const wingsNextBtnMobile = document.getElementById('wingsNextBtnMobile');

    function handlePrevWing(e) {
      if (e) e.preventDefault();
      showWingSlide(currentWingIndex - 1);
      startWingAutoSlide();
    }

    function handleNextWing(e) {
      if (e) e.preventDefault();
      showWingSlide(currentWingIndex + 1);
      startWingAutoSlide();
    }

    if (wingsPrevBtn) wingsPrevBtn.addEventListener('click', handlePrevWing);
    if (wingsNextBtn) wingsNextBtn.addEventListener('click', handleNextWing);
    if (wingsPrevBtnMobile) wingsPrevBtnMobile.addEventListener('click', handlePrevWing);
    if (wingsNextBtnMobile) wingsNextBtnMobile.addEventListener('click', handleNextWing);

    // Touch Swipe Support for Mobile & Hover Pause
    if (wingsCarouselWrapper) {
      wingsCarouselWrapper.addEventListener('mouseenter', stopWingAutoSlide);
      wingsCarouselWrapper.addEventListener('mouseleave', startWingAutoSlide);

      let touchStartX = 0;
      let touchStartY = 0;
      wingsCarouselWrapper.addEventListener('touchstart', function (e) {
        stopWingAutoSlide();
        if (e.changedTouches && e.changedTouches[0]) {
          touchStartX = e.changedTouches[0].screenX;
          touchStartY = e.changedTouches[0].screenY;
        }
      }, { passive: true });

      wingsCarouselWrapper.addEventListener('touchend', function (e) {
        if (e.changedTouches && e.changedTouches[0]) {
          const touchEndX = e.changedTouches[0].screenX;
          const touchEndY = e.changedTouches[0].screenY;
          const diffX = touchEndX - touchStartX;
          const diffY = touchEndY - touchStartY;
          // Only trigger if horizontal swipe is intentional (> 40px and more horizontal than vertical)
          if (Math.abs(diffX) > 40 && Math.abs(diffX) > Math.abs(diffY)) {
            if (diffX < 0) {
              handleNextWing();
            } else {
              handlePrevWing();
            }
          }
        }
        startWingAutoSlide();
      }, { passive: true });
    }

    // Initialize initial slide & timer
    showWingSlide(0);
    startWingAutoSlide();
  }

  // ----------------------------------------------------
  // 7.1 INTERACTIVE WINGS SLIDES WIDGETS
  // ----------------------------------------------------

  // (1) IELTS Target Band Simulator
  const ieltsBandBtns = document.querySelectorAll('.ielts-band-btn');
  const ieltsBandBadge = document.getElementById('ieltsBandBadge');
  const ieltsBandDesc = document.getElementById('ieltsBandDesc');
  const ieltsData = {
    '6.5': {
      badge: 'Band 6.5',
      desc: 'কানাডা, অস্ট্রেলিয়া ও যুক্তরাজ্যে স্নাতক ও বিভিন্ন পেশাদার কোর্সে গ্রহণযোগ্য মানসম্মত স্কোর।'
    },
    '7.0': {
      badge: 'Band 7.0',
      desc: 'বিশ্বের শীর্ষ ২০০ বিশ্ববিদ্যালয়ে সরাসরি স্কলারশিপ ও ভিসা সফলতার অত্যন্ত নির্ভরযোগ্য স্কোর।'
    },
    '7.5': {
      badge: 'Band 7.5',
      desc: 'অক্সফোর্ড, ক্যামব্রিজ ও শীর্ষ আন্তর্জাতিক বিশ্ববিদ্যালয়ে ফুল স্কলারশিপ ও ভর্তির উপযুক্ত সিগনেচার ব্যান্ড স্কোর।'
    },
    '8.0': {
      badge: 'Band 8.0',
      desc: 'বিশ্বমানের অ্যাকাডেমিক ও রিসার্চ ফেলোশিপ এবং গ্লোবাল স্কলারশিপের জন্য এলিট ক্যাটাগরি স্কোর।'
    },
    '8.5': {
      badge: 'Band 8.5+',
      desc: 'সর্বোচ্চ আন্তর্জাতিক মানদণ্ড—আইভি লিগ ও বিশ্বসেরা প্রতিষ্ঠানে শিক্ষার্থী হিসেবে শীর্ষ অগ্রাধিকার।'
    }
  };

  ieltsBandBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const band = this.getAttribute('data-band');
      if (ieltsData[band]) {
        ieltsBandBtns.forEach(b => {
          b.className = 'ielts-band-btn px-3 py-1 rounded-xl text-xs font-bold bg-white text-slate-700 border hover:bg-slate-50 transition-all';
        });
        this.className = 'ielts-band-btn px-3 py-1 rounded-xl text-xs font-bold bg-blue-700 text-white shadow-sm transition-all';
        if (ieltsBandBadge) ieltsBandBadge.textContent = ieltsData[band].badge;
        if (ieltsBandDesc) ieltsBandDesc.textContent = ieltsData[band].desc;
      }
    });
  });

  // (2) Cultural Academy Department Switcher
  const culturalDeptBtns = document.querySelectorAll('.cultural-dept-btn');
  const culturalDeptBadge = document.getElementById('culturalDeptBadge');
  const culturalDeptDesc = document.getElementById('culturalDeptDesc');
  const culturalData = {
    'music': {
      badge: 'সঙ্গীত ও নাশিদ বিভাগ',
      desc: 'সুর, তাল, লয় ও তাজবীদমণ্ডিত ইসলামী সঙ্গীত ও হামদ-নাত পরিবেশনার গভীর তালিম।'
    },
    'recite': {
      badge: 'আবৃত্তি ও বাচনিক শিল্প',
      desc: 'বিশুদ্ধ বাচনভঙ্গি, স্পষ্ট উচ্চারণ, মাইক্রোফোন ম্যানারিজম ও সাবলীল মঞ্চ উপস্থাপনা প্রশিক্ষণ।'
    },
    'art': {
      badge: 'ক্যালিগ্রাফি ও চারুকলা',
      desc: 'আরবি ও বাংলা বর্ণমালার নান্দনিক ক্যালিগ্রাফি ও সৃজনশীল চারুকলা কর্মশালা।'
    },
    'recitation': {
      badge: 'আবৃত্তি ও বাচনিক শিল্প',
      desc: 'বিশুদ্ধ বাচনভঙ্গি, স্পষ্ট উচ্চারণ, মাইক্রোফোন ম্যানারিজম ও সাবলীল মঞ্চ উপস্থাপনা প্রশিক্ষণ।'
    },
    'calligraphy': {
      badge: 'ক্যালিগ্রাফি ও চারুকলা',
      desc: 'আরবি ও বাংলা বর্ণমালার নান্দনিক ক্যালিগ্রাফি ও সৃজনশীল চারুকলা কর্মশালা।'
    }
  };

  culturalDeptBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const dept = this.getAttribute('data-dept');
      if (culturalData[dept]) {
        culturalDeptBtns.forEach(b => {
          b.className = 'cultural-dept-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 border hover:bg-slate-50 transition-all';
        });
        this.className = 'cultural-dept-btn px-3.5 py-1.5 rounded-xl text-xs font-bold bg-purple-700 text-white shadow-sm transition-all';
        if (culturalDeptBadge) culturalDeptBadge.textContent = culturalData[dept].badge;
        if (culturalDeptDesc) culturalDeptDesc.textContent = culturalData[dept].desc;
      }
    });
  });

  // (3) Karate Belt Level Progression Tracker
  const karateBeltBtns = document.querySelectorAll('.karate-belt-btn');
  const karateBeltBadge = document.getElementById('karateBeltBadge');
  const karateBeltDesc = document.getElementById('karateBeltDesc');
  const karateData = {
    'white': {
      badge: 'হোয়াইট বেল্ট (শিক্ষানবিস)',
      desc: 'প্রাথমিক শৃঙ্খলা, আদব-কায়দা, দাঁড়ানোর ব্যালান্স এবং বেসিক ব্লকিং টেকনিক। মেয়াদ: ৩ মাস।'
    },
    'yellow': {
      badge: 'ইয়েলো বেল্ট (স্তর ১)',
      desc: 'প্রাথমিক পাঞ্চ, কিক ও শরীর নমনীয়করণ এবং প্রথম কাত্তা (Kata) চর্চা। মেয়াদ: ৩ মাস।'
    },
    'green': {
      badge: 'গ্রিন বেল্ট (স্তর ২)',
      desc: 'ডিফেন্স টেকনিক, দ্রুত রিফ্লেক্স এবং গতিশীল মুভমেন্ট প্রশিক্ষণ। মেয়াদ: ৩ মাস।'
    },
    'blue': {
      badge: 'ব্লু বেল্ট (স্তর ৩)',
      desc: 'স্পারিং (Kumite) কৌশল, লক্ষ্যভেদ কিক ও তীব্র সহনশীলতা বৃদ্ধি। মেয়াদ: ৬ মাস।'
    },
    'brown': {
      badge: 'ব্রাউন বেল্ট (উচ্চ স্তর)',
      desc: 'অ্যাডভান্সড কাত্তা, আত্মরক্ষা ট্যাকটিক্স ও লিডারশিপ স্পিরিট। মেয়াদ: ৬ মাস।'
    },
    'black': {
      badge: 'ব্ল্যাক বেল্ট (মাস্টারি)',
      desc: 'পূর্ণাঙ্গ শৃঙ্খলা, নিখুঁত কৌশল ও আন্তর্জাতিক প্রতিযোগিতার যোগ্যতা। মেয়াদ: ১ বছর+।'
    }
  };

  karateBeltBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const belt = this.getAttribute('data-belt');
      if (karateData[belt]) {
        karateBeltBtns.forEach(b => {
          b.className = 'karate-belt-btn px-2.5 py-1 rounded-xl text-xs font-bold bg-white text-slate-700 border hover:bg-slate-50 transition-all';
        });
        this.className = 'karate-belt-btn px-2.5 py-1 rounded-xl text-xs font-bold bg-slate-900 text-white shadow-xs transition-all';
        if (karateBeltBadge) karateBeltBadge.textContent = karateData[belt].badge;
        if (karateBeltDesc) karateBeltDesc.textContent = karateData[belt].desc;
      }
    });
  });

  // (4) Publication Book Selector
  const pubBookBtns = document.querySelectorAll('.pub-book-btn');
  const pubBookBadge = document.getElementById('pubBookBadge');
  const pubBookDesc = document.getElementById('pubBookDesc');
  const pubData = {
    'hatekhari': {
      badge: 'ইউকা হাতেখড়ি (প্লে-নার্সারি)',
      desc: 'রঙিন চিত্র, বর্ণমালা পরিচিতি ও শিশুর মোটর স্কিল বিকাশের বিশেষায়িত প্রাক-প্রাথমিক পাঠ্যবই।'
    },
    'junior-senior': {
      badge: 'ইউকা জুনিয়র ও সিনিয়র (কেজি - প্রাথমিক)',
      desc: 'সমন্বিত ইংরেজি, গণিত ও নীতিশিক্ষার সমন্বয়ে প্রণীত যুগোপযোগী পাঠ্যক্রম।'
    },
    'quran-chayanika': {
      badge: 'আল কুরআন চয়নিকা (হিফয ও নাযেরা)',
      desc: 'তাজবীদ নির্দেশিকা, নির্বাচিত সূরার মর্মার্থ ও প্রাঞ্জল অর্থসহ সংকলন।'
    },
    'hadith-40': {
      badge: 'জীবনঘনিষ্ঠ ৪০ হাদিস (নৈতিক শিক্ষা)',
      desc: 'শিশুদের দৈনন্দিন জীবনে সহজে আমলযোগ্য সহীহ হাদিস ও প্রাসঙ্গিক গল্প।'
    },
    'dream-diary': {
      badge: 'ড্রিম ডায়রি ও মূল্যায়ন খাতা',
      desc: 'প্রতিদিনের হিফয প্রগ্রেস, হোমওয়ার্ক, আখলাক ও পারফরম্যান্স ট্র্যাকিং ডায়েরি।'
    }
  };

  pubBookBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const book = this.getAttribute('data-book');
      if (pubData[book]) {
        pubBookBtns.forEach(b => {
          b.className = 'pub-book-btn px-2.5 py-1 rounded-xl text-xs font-bold bg-white text-slate-700 border hover:bg-slate-50 transition-all';
        });
        this.className = 'pub-book-btn px-2.5 py-1 rounded-xl text-xs font-bold bg-amber-700 text-white shadow-xs transition-all';
        if (pubBookBadge) pubBookBadge.textContent = pubData[book].badge;
        if (pubBookDesc) pubBookDesc.textContent = pubData[book].desc;
      }
    });
  });

  // ----------------------------------------------------
  // 8. INTERACTIVE USP / BENTO SHOWCASE LOGIC
  // ----------------------------------------------------
  
  // (A) Language Switcher in Trilingual Card
  const langPills = document.querySelectorAll('.lang-pill');
  const langDisplayContent = document.getElementById('langDisplayContent');
  const langPillData = {
    bangla: {
      title: 'মাতৃভাষা বাংলা',
      badge: 'শুদ্ধ উচ্চারণ ও সাহিত্য',
      desc: 'প্রমিত ও মার্জিত বাংলায় স্পষ্ট বাচনিক উৎকর্ষ, প্রমিত ধ্বনিতত্ত্ব এবং বাংলা সাহিত্যের সমৃদ্ধ ঐতিহ্যের সাথে পরিচয়।',
      sample: '“জ্ঞানই মানুষের আসল শক্তি, নীতিই তার শ্রেষ্ঠ ভূষণ।”'
    },
    english: {
      title: 'International English',
      badge: 'British Council Curriculum',
      desc: 'ব্রিটিশ কাউন্সিল পার্টনারশিপে লিসেনিং ও স্পিকিং নির্ভর বিশ্বমানের পাঠদান। আন্তর্জাতিক মানের সঠিক অ্যাকসেন্ট ও ফ্লুয়েন্সি।',
      sample: '“Empowering curious minds to lead tomorrow’s world with excellence.”'
    },
    arabic: {
      title: 'কোরআনিক আরবি ভাষা',
      badge: 'অর্থ অনুধাবন ও ব্যাকরণ',
      desc: 'শুধু তেলাওয়াত নয়, কোরআনের প্রতিটি বাক্যের অর্থ, নাহু-ছরফ ব্যাকরণ এবং সহজে অর্থ অনুধাবনের বৈজ্ঞানিক শিক্ষণ পদ্ধতি।',
      sample: '«اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ» — অর্থ বুঝে কোরআন পাঠের আনন্দ।'
    }
  };

  langPills.forEach(pill => {
    pill.addEventListener('click', function () {
      const lang = this.getAttribute('data-lang');
      langPills.forEach(p => {
        p.classList.remove('bg-indigo-600', 'text-white', 'shadow-md');
        p.classList.add('bg-white', 'text-slate-700', 'border');
      });
      this.classList.add('bg-indigo-600', 'text-white', 'shadow-md');
      this.classList.remove('bg-white', 'text-slate-700', 'border');

      if (langDisplayContent && langPillData[lang]) {
        const d = langPillData[lang];
        langDisplayContent.innerHTML = `
          <div class="flex items-center justify-between mb-2">
            <span class="text-xs font-bold text-indigo-700 uppercase">${d.title}</span>
            <span class="px-2 py-0.5 rounded-md text-[10px] font-bold bg-indigo-100 text-indigo-800">${d.badge}</span>
          </div>
          <p class="text-xs text-slate-600 leading-relaxed mb-3">${d.desc}</p>
          <div class="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 text-xs font-medium text-slate-800 italic">
            ${d.sample}
          </div>
        `;
      }
    });
  });

  // (B) Interactive Self-Reliance Habit Checklist
  const habitCheckboxes = document.querySelectorAll('.habit-check');
  const selfRelianceScore = document.getElementById('selfRelianceScore');
  const selfRelianceBar = document.getElementById('selfRelianceBar');
  const selfRelianceFeedback = document.getElementById('selfRelianceFeedback');

  function updateSelfRelianceProgress() {
    if (!habitCheckboxes.length || !selfRelianceScore || !selfRelianceBar) return;
    
    let checkedCount = 0;
    habitCheckboxes.forEach(cb => {
      if (cb.checked) checkedCount++;
    });

    const total = habitCheckboxes.length;
    const percentage = Math.round((checkedCount / total) * 100);
    
    selfRelianceScore.textContent = percentage + '%';
    selfRelianceBar.style.width = percentage + '%';

    if (selfRelianceFeedback) {
      if (percentage === 100) {
        selfRelianceFeedback.textContent = '🌟 অসাধারণ! শতভাগ আত্মনির্ভরশীল ও সুশৃঙ্খল চারিত্রিক মানদণ্ড অর্জিত!';
        selfRelianceFeedback.className = 'text-xs font-bold text-emerald-700 transition-all';
      } else if (percentage >= 60) {
        selfRelianceFeedback.textContent = '👏 চমৎকার অগ্রগতি! নিয়মিত অভ্যাসের মাধ্যমে স্বাবলম্বী ভবিষ্যৎ নাগরিক গড়ে উঠছে।';
        selfRelianceFeedback.className = 'text-xs font-bold text-teal-700 transition-all';
      } else {
        selfRelianceFeedback.textContent = '💡 প্রতিদিনের চেকলিস্ট ডায়রির মাধ্যমে পরনির্ভরশীলতা দূর করার যাত্রা শুরু করুন।';
        selfRelianceFeedback.className = 'text-xs font-bold text-slate-600 transition-all';
      }
    }
  }

  habitCheckboxes.forEach(cb => {
    cb.addEventListener('change', updateSelfRelianceProgress);
  });
  // Initialize checklist progress
  updateSelfRelianceProgress();

  // (C) Filter Pillars by Category
  const uspFilterBtns = document.querySelectorAll('.usp-filter-btn');
  const bentoCards = document.querySelectorAll('.bento-item');

  uspFilterBtns.forEach(btn => {
    btn.addEventListener('click', function () {
      const filter = this.getAttribute('data-filter');

      uspFilterBtns.forEach(b => {
        b.classList.remove('bg-cyan-700', 'text-white', 'shadow-md');
        b.classList.add('bg-white', 'text-slate-600', 'border');
      });
      this.classList.add('bg-cyan-700', 'text-white', 'shadow-md');
      this.classList.remove('bg-white', 'text-slate-600', 'border');

      bentoCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat.includes(filter)) {
          card.classList.remove('opacity-25', 'grayscale');
          card.classList.add('opacity-100');
          card.style.transform = 'scale(1)';
        } else {
          card.classList.add('opacity-25', 'grayscale');
          card.classList.remove('opacity-100');
          card.style.transform = 'scale(0.97)';
        }
      });
    });
  });

  // ----------------------------------------------------
  // 9. INTERACTIVE ACCORDION FAQ LOGIC
  // ----------------------------------------------------
  const faqToggles = document.querySelectorAll('.faq-toggle-btn');
  faqToggles.forEach(btn => {
    btn.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      const answer = this.nextElementSibling;
      const icon = this.querySelector('.faq-icon');

      // Close sibling accordions in the same FAQ container
      const container = this.closest('.faq-container');
      if (container) {
        container.querySelectorAll('.faq-toggle-btn').forEach(otherBtn => {
          if (otherBtn !== btn) {
            otherBtn.setAttribute('aria-expanded', 'false');
            if (otherBtn.nextElementSibling) otherBtn.nextElementSibling.classList.add('hidden');
            const otherIcon = otherBtn.querySelector('.faq-icon');
            if (otherIcon) otherIcon.classList.remove('rotate-180');
          }
        });
      }

      this.setAttribute('aria-expanded', !isExpanded);
      if (answer) {
        answer.classList.toggle('hidden');
      }
      if (icon) {
        icon.classList.toggle('rotate-180');
      }
    });
  });
});
