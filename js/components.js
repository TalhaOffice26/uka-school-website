/**
 * UKA Collegiate School - Component Loader & Global Interactions
 * Clean Native SVG icons only (No 3rd party font icons), Fail-safe fallback.
 */

(function () {
  'use strict';

  const NAVBAR_TEMPLATE = `<!-- UKA Collegiate School - Top Bar & Navigation Header Component (Clean Logo, No 3rd Party Icons) -->
<div class="uka-header-wrapper w-full bg-white/95 backdrop-blur-md border-b border-slate-100 shadow-sm transition-shadow duration-200" id="mainHeaderWrapper">
  <!-- Top Notice & Helpline Bar -->
  <div class="bg-gradient-to-r from-cyan-900 via-teal-900 to-cyan-950 text-white text-xs py-1.5 sm:py-2 border-b border-cyan-800/40">
    <div class="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4 xl:px-6 2xl:px-8 flex flex-col md:flex-row items-center justify-between gap-2">
      <!-- Notice Ticker with Smooth Continuous Marquee Crawl -->
      <div class="flex items-center gap-2 overflow-hidden w-full md:w-auto flex-1 min-w-0 max-w-2xl">
        <span class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-500 text-slate-950 shadow-sm shrink-0">
          <svg class="w-3 h-3 text-slate-950 animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"/></svg>
          ভর্তি আপডেট
        </span>
        <div class="ticker-track flex-1 overflow-hidden">
          <div class="ticker-content text-cyan-100/90 text-xs font-medium cursor-default">
            <span id="topNoticeTicker" class="cms-notice-ticker inline-block pr-16 pl-2">
              📢 শিক্ষাবর্ষ ২০২৭: প্লে-কেজি থেকে ৯ম শ্রেণি এবং ইউকা হিফয স্কুলে সরাসরি ও পরীক্ষার মাধ্যমে ভর্তি চলছে!
            </span>
            <span class="cms-notice-ticker-dup inline-block pr-16" aria-hidden="true">
              📢 শিক্ষাবর্ষ ২০২৭: প্লে-কেজি থেকে ৯ম শ্রেণি এবং ইউকা হিফয স্কুলে সরাসরি ও পরীক্ষার মাধ্যমে ভর্তি চলছে!
            </span>
          </div>
        </div>
      </div>

      <!-- Quick Contact & Portal Links -->
      <div class="flex items-center gap-4 text-xs font-medium shrink-0">
        <a href="tel:+8801700000000" class="cms-helpline-phone-link hover:text-amber-400 transition-colors flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
          <span class="cms-helpline-phone">+৮৮০ ১৭০০-০০০০০০</span>
        </a>
        <span class="text-cyan-700 hidden sm:inline">|</span>
        <a href="mailto:info@ukaschool.edu.bd" class="cms-email-link hover:text-amber-400 transition-colors hidden sm:flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 text-cyan-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
          <span class="cms-email">info@ukaschool.edu.bd</span>
        </a>
        <span class="text-cyan-700 hidden lg:inline">|</span>
        <div class="flex items-center gap-2">
          <a href="https://www.facebook.com/ukabd.info" target="_blank" rel="noopener noreferrer" class="cms-facebook-link w-6 h-6 rounded-full bg-white/10 hover:bg-amber-500 hover:text-slate-900 flex items-center justify-center transition-all" aria-label="Facebook">
            <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="https://www.youtube.com/@ukatv9418" target="_blank" rel="noopener noreferrer" class="cms-youtube-link w-6 h-6 rounded-full bg-white/10 hover:bg-amber-500 hover:text-slate-900 flex items-center justify-center transition-all" aria-label="YouTube">
            <svg class="w-3 h-3 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
        </div>
        <span class="text-cyan-700 hidden lg:inline">|</span>
        <!-- Language Switcher (1-Click BN <-> EN) - Desktop only (hidden on mobile) -->
        <button type="button" class="uka-lang-toggle hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 border border-white/25 text-white text-[11px] font-bold backdrop-blur-xs transition-all shadow-xs cursor-pointer select-none" title="ভাষা পরিবর্তন / Switch Language">
          <svg class="w-3.5 h-3.5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
          <span class="lang-toggle-text tracking-wider font-sans"><span class="font-extrabold text-amber-300">বাং</span> / <span class="opacity-80">EN</span></span>
        </button>
      </div>
    </div>
  </div>

  <!-- Main Navigation Bar (Clean Logo Only - No text beside logo as requested) -->
  <nav class="max-w-7xl mx-auto px-3 sm:px-4 lg:px-4 xl:px-6 2xl:px-8 py-1.5 sm:py-2 flex items-center justify-between gap-1 sm:gap-2 xl:gap-3" aria-label="Primary Navigation">
    <!-- Brand Logo (Pure Image Logo - Responsive Sizing) -->
    <a href="/" class="flex items-center shrink-0 group py-0.5" aria-label="UKA Collegiate School Home">
      <img src="uka school logo.png" alt="আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল" class="h-8 sm:h-8.5 lg:h-7.5 xl:h-8.5 2xl:h-10 w-auto max-w-[165px] sm:max-w-[180px] lg:max-w-[125px] xl:max-w-[175px] 2xl:max-w-[220px] object-contain transition-transform duration-300 group-hover:scale-102 shrink-0">
    </a>

    <!-- Desktop Menu Links -->
    <ul class="hidden lg:flex items-center gap-0 xl:gap-1 2xl:gap-1.5 text-[10px] xl:text-[11.5px] 2xl:text-[13px] font-semibold text-slate-700 font-bengali whitespace-nowrap shrink min-w-0">
      <!-- Home -->
      <li>
        <a href="/" data-nav="home" class="nav-link inline-flex items-center gap-1 xl:gap-1.5 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <svg class="w-3.5 h-3.5 text-cyan-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          <span>হোম</span>
        </a>
      </li>

      <!-- About Us Dropdown -->
      <li class="relative group/menu">
        <button type="button" class="nav-link inline-flex items-center gap-0.5 xl:gap-1 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>পরিচিতি</span>
          <svg class="w-3 h-3 text-slate-400 group-hover/menu:text-cyan-600 transition-transform duration-200 group-hover/menu:rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div class="absolute left-0 top-full pt-2 w-64 opacity-0 translate-y-2 pointer-events-none group-hover/menu:opacity-100 group-hover/menu:translate-y-0 group-hover/menu:pointer-events-auto transition-all duration-200 z-50">
          <div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 p-2 space-y-1">
            <a href="about" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">প্রতিষ্ঠানের পরিচিতি</div>
                <div class="text-[11px] text-slate-500">ইতিহাস, ভিশন ও মিশন</div>
              </div>
            </a>
            <a href="chairman-message" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">সভাপতির বাণী</div>
                <div class="text-[11px] text-slate-500">প্রফেসর ডা. মো. মতিয়ার রহমান</div>
              </div>
            </a>
            <a href="principal-message" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">অধ্যক্ষের বাণী</div>
                <div class="text-[11px] text-slate-500">মো. মুহসীন</div>
              </div>
            </a>
            <a href="advisor-message" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">শিক্ষা উপদেষ্টার বাণী</div>
                <div class="text-[11px] text-slate-500">ব্রিগেডিয়ার জেনারেল (এলপিআর) ড. মোহাম্মদ জাবের হোসেন</div>
              </div>
            </a>
            <a href="teachers" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">শিক্ষক প্যানেল</div>
                <div class="text-[11px] text-slate-500">দক্ষ ও নিবেদিতপ্রাণ শিক্ষকবৃন্দ</div>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- Academics Dropdown (Includes Routine & Notice Board) -->
      <li class="relative group/menu">
        <button type="button" class="nav-link inline-flex items-center gap-0.5 xl:gap-1 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>একাডেমিক</span>
          <svg class="w-3 h-3 text-slate-400 group-hover/menu:text-cyan-600 transition-transform duration-200 group-hover/menu:rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div class="absolute left-0 top-full pt-2 w-72 opacity-0 translate-y-2 pointer-events-none group-hover/menu:opacity-100 group-hover/menu:translate-y-0 group-hover/menu:pointer-events-auto transition-all duration-200 z-50">
          <div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 p-2 space-y-1">
            <a href="academics" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">জাতীয় শিক্ষাক্রম ও কারিকুলাম</div>
                <div class="text-[11px] text-slate-500">বাংলা ভার্সন + ত্রিভাষিক প্রাধান্য</div>
              </div>
            </a>
            <a href="hifz-school" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-emerald-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ইউকা হিফয স্কুল</div>
                <div class="text-[11px] text-slate-500">নূরানি, নাযেরা, সাফার আন নূর ও তাখসিস</div>
              </div>
            </a>
            <div class="flex items-start gap-3 p-2.5 rounded-xl bg-slate-50/70 opacity-60 cursor-not-allowed select-none border border-slate-100">
              <div class="w-8 h-8 rounded-lg bg-amber-100/70 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-700 text-xs flex items-center gap-1.5">
                  ক্লাস রুটিন ও ক্যালেন্ডার
                  <span class="text-[9px] bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded font-normal">শীঘ্রই আসছে</span>
                </div>
                <div class="text-[11px] text-slate-400">একাডেমিক ব্লক ক্যালেন্ডার</div>
              </div>
            </div>
            <!-- Notice Board moved under Routine & Calendar as requested -->
            <a href="notice" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-rose-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">নোটিশ বোর্ড ও সার্কুলার</div>
                <div class="text-[11px] text-slate-500">পরীক্ষা, ছুটি ও দাপ্তরিক বিজ্ঞপ্তি</div>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- Campus & Facilities Dropdown -->
      <li class="relative group/menu">
        <button type="button" class="nav-link inline-flex items-center gap-0.5 xl:gap-1 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>ক্যাম্পাস ও হোস্টেল</span>
          <svg class="w-3 h-3 text-slate-400 group-hover/menu:text-cyan-600 transition-transform duration-200 group-hover/menu:rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div class="absolute left-0 top-full pt-2 w-72 opacity-0 translate-y-2 pointer-events-none group-hover/menu:opacity-100 group-hover/menu:translate-y-0 group-hover/menu:pointer-events-auto transition-all duration-200 z-50">
          <div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 p-2 space-y-1">
            <a href="campus" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-cyan-100 text-cyan-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">মনোরম ক্যাম্পাস ও স্মার্ট ক্লাসরুম</div>
                <div class="text-[11px] text-slate-500">আধুনিক সুযোগ-সুবিধা ও এসি ক্লাসরুম</div>
              </div>
            </a>
            <a href="hostel" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-teal-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-teal-100 text-teal-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">আবাসিক হোস্টেল ও ৪টি হাউস</div>
                <div class="text-[11px] text-slate-500">নিরাপদ ডাইনিং, প্রেপ ক্লাস ও হাউস টিম</div>
              </div>
            </a>
            <a href="transport" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8 17a2 2 0 100 4 2 2 0 000-4zm10 0a2 2 0 100 4 2 2 0 000-4zM4 17h1m10 0h1M4 9h16M4 5h16a1 1 0 011 1v10a1 1 0 01-1 1H4a1 1 0 01-1-1V6a1 1 0 011-1z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ই-বাস ও পরিবহন ব্যবস্থা</div>
                <div class="text-[11px] text-slate-500">পরিবেশবান্ধব নিজস্ব ই-বাস সার্ভিস</div>
              </div>
            </a>
            <a href="gallery" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-amber-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ক্যাম্পাস চিত্রশালা ও অ্যালবাম</div>
                <div class="text-[11px] text-slate-500">হাই-রেজোলিউশন ফটো ও ইভেন্ট মেমোরি</div>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- Wings & Institutes -->
      <li class="relative group/menu">
        <button type="button" class="nav-link inline-flex items-center gap-0.5 xl:gap-1 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>উইং ও ক্লাব</span>
          <svg class="w-3 h-3 text-slate-400 group-hover/menu:text-cyan-600 transition-transform duration-200 group-hover/menu:rotate-180 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
        </button>
        <div class="absolute right-0 lg:left-0 top-full pt-2 w-80 opacity-0 translate-y-2 pointer-events-none group-hover/menu:opacity-100 group-hover/menu:translate-y-0 group-hover/menu:pointer-events-auto transition-all duration-200 z-50">
          <div class="bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-slate-100 p-2 space-y-1">
            <a href="https://www.ukatechnical.com" target="_blank" rel="noopener noreferrer" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-blue-100 text-blue-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs flex items-center gap-1.5">
                  ইউকা টেকনিক্যাল ইনস্টিটিউট ↗
                  <span class="px-1 text-[9px] bg-blue-600 text-white rounded font-sans">British Council</span>
                </div>
                <div class="text-[11px] text-slate-500">IELTS ও কম্পিউটার টেস্ট ভেন্যু</div>
              </div>
            </a>
            <a href="cultural-academy" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-purple-100 text-purple-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ইউকা কালচারাল একাডেমি</div>
                <div class="text-[11px] text-slate-500">সঙ্গীত, আবৃত্তি, উপস্থাপনা ও ক্যালিগ্রাফি</div>
              </div>
            </a>
            <a href="karate-club" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-rose-100 text-rose-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ইউকা কারাতে ক্লাব</div>
                <div class="text-[11px] text-slate-500">শারীরিক ফিটনেস ও আত্মরক্ষা (পৃথক ব্যাচ)</div>
              </div>
            </a>
            <a href="publication" class="flex items-start gap-3 p-2.5 rounded-xl hover:bg-cyan-50/80 transition-colors">
              <div class="w-8 h-8 rounded-lg bg-amber-100 text-amber-700 flex items-center justify-center shrink-0 mt-0.5">
                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              </div>
              <div>
                <div class="font-bold text-slate-800 text-xs">ইউকা পাবলিকেশন</div>
                <div class="text-[11px] text-slate-500">গবেষণাভিত্তিক নিজস্ব পাঠ্যবই ও ডায়েরি</div>
              </div>
            </a>
          </div>
        </div>
      </li>

      <!-- Admission -->
      <li>
        <a href="admission" data-nav="admission" class="nav-link inline-flex items-center gap-1 xl:gap-1.5 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>ভর্তি ও ফি</span>
        </a>
      </li>

      <!-- Contact -->
      <li>
        <a href="contact" data-nav="contact" class="nav-link inline-flex items-center gap-1 xl:gap-1.5 px-1 xl:px-2 2xl:px-2.5 py-1.5 rounded-lg hover:text-cyan-700 hover:bg-cyan-50/80 transition-colors">
          <span>যোগাযোগ</span>
        </a>
      </li>
    </ul>

    <!-- Action CTA & Mobile Controls -->
    <div class="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
      <!-- Mobile Compact Admission Button -->
      <a href="https://admissionform.ukacollegiate.school/" target="_blank" rel="noopener noreferrer" class="sm:hidden inline-flex items-center gap-1 px-2.5 py-1.5 text-[11px] font-bold text-white rounded-lg bg-gradient-to-r from-cyan-600 to-teal-600 shadow-sm font-bengali active:scale-95 transition-transform shrink-0">
        <svg class="w-3 h-3 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
        <span>ভর্তি আবেদন</span>
      </a>

      <!-- Desktop Admission Button -->
      <a href="https://admissionform.ukacollegiate.school/" target="_blank" rel="noopener noreferrer" class="relative hidden sm:inline-flex items-center justify-center px-2 xl:px-3.5 py-1.5 xl:py-2 text-[10.5px] xl:text-xs 2xl:text-sm font-bold text-white transition-all duration-300 rounded-lg xl:rounded-xl bg-gradient-to-r from-cyan-600 via-teal-600 to-cyan-700 shadow-sm hover:shadow-cyan-500/40 hover:-translate-y-0.5 active:translate-y-0 overflow-hidden font-bengali shrink-0 whitespace-nowrap">
        <span class="relative z-10 flex items-center gap-1.5">
          <svg class="w-3.5 h-3.5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"/></svg>
          <span>অনলাইন ভর্তি</span>
        </span>
      </a>


      <!-- Mobile Hamburger Button with 44px Touch Target -->
      <button type="button" id="mobileMenuButton" class="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl text-slate-700 hover:text-cyan-700 hover:bg-cyan-50 focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-colors" aria-label="Toggle Navigation">
        <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16M4 18h16"/></svg>
      </button>
    </div>
  </nav>
</div>

<!-- Mobile Offcanvas Drawer Menu (Placed outside sticky header to avoid CSS containing block trap) -->
<div id="mobileMenuDrawer" data-lenis-prevent class="lg:hidden fixed inset-0 z-[99999] bg-slate-900/60 backdrop-blur-sm opacity-0 pointer-events-none transition-opacity duration-300 touch-none overscroll-contain">
  <div id="mobileDrawerContent" data-lenis-prevent class="fixed right-0 top-0 bottom-0 h-[100dvh] max-h-[100dvh] w-80 max-w-[85vw] bg-white shadow-2xl flex flex-col translate-x-full transition-transform duration-300 ease-out z-[100000] overscroll-contain">
    <!-- Drawer Header with Crisp Logo Card -->
    <div class="p-3.5 border-b border-cyan-800/50 flex items-center justify-between bg-gradient-to-r from-cyan-950 via-teal-950 to-cyan-900 text-white shrink-0">
      <div class="bg-white px-2.5 py-1 rounded-xl shadow-sm border border-cyan-100 flex items-center">
        <img src="uka school logo.png" alt="আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল" class="h-7 sm:h-8 lg:h-8 xl:h-8.5 2xl:h-10 w-auto max-w-[155px] sm:max-w-[185px] lg:max-w-[175px] xl:max-w-[200px] 2xl:max-w-[245px] object-contain transition-transform duration-300 group-hover:scale-102 shrink-0">
      </div>
      <button type="button" id="closeDrawerButton" class="w-10 h-10 rounded-xl text-white hover:bg-white/10 flex items-center justify-center focus:outline-none" aria-label="Close menu">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>
      </button>
    </div>

    <!-- Mobile Language Toggle Banner -->
    <div class="px-4 py-2.5 bg-gradient-to-r from-cyan-50 to-teal-50/80 border-b border-cyan-100/80 flex items-center justify-between shrink-0">
      <span class="text-xs font-bold text-cyan-950 flex items-center gap-1.5">
        <svg class="w-4 h-4 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9"/></svg>
        <span>ভাষা / Language:</span>
      </span>
      <button type="button" class="uka-lang-toggle mobile-toggle-btn px-3 py-1.5 rounded-lg bg-cyan-700 hover:bg-cyan-800 text-white text-xs font-bold shadow-xs flex items-center gap-1.5 transition-colors cursor-pointer" title="ভাষা পরিবর্তন করুন">
        <span class="lang-toggle-text font-sans">Switch to English</span>
        <svg class="w-3.5 h-3.5 text-amber-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"/></svg>
      </button>
    </div>

      <!-- Drawer Body Navigation -->
      <div data-lenis-prevent class="flex-1 overflow-y-auto p-4 space-y-1 text-slate-700 font-bengali text-sm font-semibold overscroll-contain">
        <a href="/" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700">
          <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
          হোম
        </a>

        <!-- Mobile Group: পরিচিতি -->
        <details class="group/mob">
          <summary class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700 cursor-pointer list-none">
            <span class="flex items-center gap-3">
              <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              পরিচিতি
            </span>
            <svg class="w-3.5 h-3.5 transition-transform group-open/mob:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="pl-8 pr-2 py-1 space-y-1 text-xs font-medium text-slate-600">
            <a href="about" class="block py-1.5 hover:text-cyan-700">প্রতিষ্ঠানের পরিচিতি ও ভিশন</a>
            <a href="chairman-message" class="block py-1.5 hover:text-cyan-700">সভাপতির বাণী</a>
            <a href="principal-message" class="block py-1.5 hover:text-cyan-700">অধ্যক্ষের বাণী</a>
            <a href="advisor-message" class="block py-1.5 hover:text-cyan-700">শিক্ষা উপদেষ্টার বাণী</a>
            <a href="teachers" class="block py-1.5 hover:text-cyan-700">শিক্ষক প্যানেল</a>
          </div>
        </details>

        <!-- Mobile Group: একাডেমিক -->
        <details class="group/mob">
          <summary class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700 cursor-pointer list-none">
            <span class="flex items-center gap-3">
              <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              একাডেমিক
            </span>
            <svg class="w-3.5 h-3.5 transition-transform group-open/mob:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="pl-8 pr-2 py-1 space-y-1 text-xs font-medium text-slate-600">
            <a href="academics" class="block py-1.5 hover:text-cyan-700">জাতীয় কারিকুলাম ও পাঠদান</a>
            <a href="hifz-school" class="block py-1.5 hover:text-cyan-700">ইউকা হিফয স্কুল</a>
            <span class="block py-1.5 text-slate-400 cursor-not-allowed select-none flex items-center justify-between">
              <span>ক্লাস রুটিন ও ক্যালেন্ডার</span>
              <span class="text-[9px] bg-slate-100 text-slate-500 px-1.5 py-0.5 rounded">শীঘ্রই আসছে</span>
            </span>
            <a href="notice" class="block py-1.5 hover:text-cyan-700">নোটিশ বোর্ড ও সার্কুলার</a>
          </div>
        </details>

        <!-- Mobile Group: ক্যাম্পাস ও হোস্টেল -->
        <details class="group/mob">
          <summary class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700 cursor-pointer list-none">
            <span class="flex items-center gap-3">
              <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/></svg>
              ক্যাম্পাস ও হোস্টেল
            </span>
            <svg class="w-3.5 h-3.5 transition-transform group-open/mob:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="pl-8 pr-2 py-1 space-y-1 text-xs font-medium text-slate-600">
            <a href="campus" class="block py-1.5 hover:text-cyan-700">স্থায়ী ক্যাম্পাস ও স্মার্ট ক্লাসরুম</a>
            <a href="hostel" class="block py-1.5 hover:text-cyan-700">হোস্টেল ও ৪টি হাউস ব্যবস্থা</a>
            <a href="campus#transport" class="block py-1.5 hover:text-cyan-700">নিরাপদ স্কুল পরিবহন</a>
            <a href="gallery" class="block py-1.5 hover:text-cyan-700">ক্যাম্পাস চিত্রশালা ও ছবি</a>
          </div>
        </details>

        <!-- Mobile Group: উইং ও ক্লাব -->
        <details class="group/mob">
          <summary class="flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700 cursor-pointer list-none">
            <span class="flex items-center gap-3">
              <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z"/></svg>
              উইং ও ক্লাব
            </span>
            <svg class="w-3.5 h-3.5 transition-transform group-open/mob:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M19 9l-7 7-7-7"/></svg>
          </summary>
          <div class="pl-8 pr-2 py-1 space-y-1 text-xs font-medium text-slate-600">
            <a href="https://www.ukatechnical.com" target="_blank" rel="noopener noreferrer" class="block py-1.5 hover:text-cyan-700 font-bold text-blue-700">ইউকা টেকনিক্যাল (IELTS সেন্টার) ↗</a>
            <a href="cultural-academy" class="block py-1.5 hover:text-cyan-700">ইউকা কালচারাল একাডেমি</a>
            <a href="karate-club" class="block py-1.5 hover:text-cyan-700">ইউকা কারাতে ক্লাব</a>
            <a href="publication" class="block py-1.5 hover:text-cyan-700">ইউকা পাবলিকেশন</a>
          </div>
        </details>

        <a href="admission" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700">
          <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"/></svg>
          ভর্তি ও ফি কাঠামো
        </a>
        <a href="notice" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700">
          <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"/></svg>
          নোটিশ বোর্ড
        </a>
        <a href="contact" class="flex items-center gap-3 px-3 py-2.5 rounded-xl hover:bg-cyan-50 hover:text-cyan-700">
          <svg class="w-4 h-4 text-cyan-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
          যোগাযোগ ও ম্যাপ
        </a>
      </div>

      <!-- Drawer Footer Action -->
      <div class="p-4 border-t border-slate-100 bg-slate-50 space-y-2">
        <a href="https://admissionform.ukacollegiate.school/" target="_blank" rel="noopener noreferrer" class="w-full py-2.5 px-4 rounded-xl bg-cyan-700 hover:bg-cyan-800 text-white font-bold text-center block text-sm font-bengali shadow-md">
          অনলাইন ভর্তি আবেদন করুন ↗
        </a>
        <div class="text-center text-[11px] text-slate-500 font-medium pt-1">
          জরুরি প্রয়োজনে: <a href="tel:+8801700000000" class="cms-helpline-phone-link text-cyan-700 font-bold"><span class="cms-helpline-phone">+৮৮০ ১৭০০-০০০০০০</span></a>
        </div>
      </div>
    </div>
  </div>`;

  const FOOTER_TEMPLATE = `<!-- UKA Collegiate School - Modern Clean & Glossy Footer Component (Light Glass Clean Theme, No 3rd Party Icons) -->
<footer class="bg-gradient-to-b from-slate-50 via-white to-cyan-50/60 text-slate-700 font-bengali relative overflow-hidden border-t border-slate-200/90 shadow-[0_-10px_35px_rgba(8,145,178,0.05)]">
  <div class="absolute -top-32 -left-32 w-96 h-96 bg-cyan-200/40 rounded-full blur-3xl pointer-events-none"></div>
  <div class="absolute -bottom-32 -right-32 w-96 h-96 bg-teal-200/35 rounded-full blur-3xl pointer-events-none"></div>

  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-12 relative z-10">
    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
      
      <!-- Col 1: About UKA -->
      <div class="space-y-4">
        <div class="inline-block bg-white p-2.5 rounded-2xl shadow-sm border border-slate-200/80 hover-lift">
          <img src="uka school logo.png" alt="আপডেটেড নলেজ একাডেমি (ইউকা) কলেজিয়েট স্কুল" class="h-7 sm:h-8 lg:h-8 xl:h-8.5 2xl:h-10 w-auto max-w-[155px] sm:max-w-[185px] lg:max-w-[175px] xl:max-w-[200px] 2xl:max-w-[245px] object-contain transition-transform duration-300 group-hover:scale-102 shrink-0">
        </div>

        <p class="text-xs text-slate-600 leading-relaxed font-normal">
          জাতীয় শিক্ষাক্রমের আলোকে এবং আধুনিক বিজ্ঞান ও ধর্মীয় মূল্যবোধের অনন্য সমন্বয়ে পরিচালিত গবেষণাভিত্তিক একটি আন্তর্জাতিক মানের শিক্ষা প্রতিষ্ঠান।
        </p>

        <div class="p-3.5 rounded-2xl bg-gradient-to-r from-cyan-50 to-teal-50/70 border border-cyan-200/80 shadow-xs space-y-1">
          <div class="text-xs text-cyan-900 font-bold flex items-center gap-1.5">
            <svg class="w-4 h-4 text-cyan-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"/></svg>
            ব্রিটিশ কাউন্সিল অফিসিয়াল পার্টনার
          </div>
          <div class="text-[10.5px] sm:text-[11px] text-slate-600 leading-relaxed pr-1 break-words">
            অনুমোদিত IELTS Registration ও Computer-Based Exam Centre
          </div>
        </div>

        <div class="flex items-center gap-2 pt-1">
          <a href="https://www.facebook.com/ukabd.info" target="_blank" rel="noopener noreferrer" class="cms-facebook-link w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:bg-cyan-700 hover:text-white hover:border-cyan-700 shadow-xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="Facebook">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
          </a>
          <a href="https://www.youtube.com/@ukatv9418" target="_blank" rel="noopener noreferrer" class="cms-youtube-link w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:bg-red-600 hover:text-white hover:border-red-600 shadow-xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="YouTube">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
          </a>
          <a href="#" class="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:bg-sky-600 hover:text-white hover:border-sky-600 shadow-xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="LinkedIn">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
          </a>
          <a href="#" class="w-9 h-9 rounded-xl bg-white border border-slate-200/80 text-slate-600 hover:bg-emerald-600 hover:text-white hover:border-emerald-600 shadow-xs flex items-center justify-center transition-all duration-200 hover:-translate-y-0.5" aria-label="WhatsApp">
            <svg class="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
          </a>
        </div>
      </div>

      <!-- Col 2: Quick Links -->
      <div class="space-y-4">
        <h4 class="text-slate-900 font-bold text-sm tracking-wide flex items-center gap-2 border-b border-cyan-100 pb-2.5">
          <span class="w-2 h-2 rounded-full bg-cyan-600"></span> প্রয়োজনীয় লিংক
        </h4>
        <ul class="space-y-2.5 text-xs font-medium">
          <li>
            <a href="about" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              প্রতিষ্ঠানের পরিচিতি ও লক্ষ্য
            </a>
          </li>
          <li>
            <a href="chairman-message" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              সভাপতির বাণী (ডা. মতিয়ার রহমান)
            </a>
          </li>
          <li>
            <a href="principal-message" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              অধ্যক্ষের বাণী (সহকারী অধ্যাপক মো. মুহসীন)
            </a>
          </li>
          <li>
            <a href="academics" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              কারিকুলাম ও মূল্যায়ন পদ্ধতি
            </a>
          </li>
          <li>
            <a href="teachers" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              শিক্ষক ও কর্মকর্তা প্যানেল
            </a>
          </li>
          <li>
            <span class="text-slate-400 cursor-not-allowed flex items-center gap-2 select-none">
              <svg class="w-3 h-3 text-slate-300" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              ক্লাস রুটিন ও বার্ষিক ক্যালেন্ডার <span class="text-[10px] text-slate-400">(শীঘ্রই আসছে)</span>
            </span>
          </li>
          <li>
            <a href="notice" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3 h-3 text-cyan-500 group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M9 5l7 7-7 7"/></svg>
              নোটিশ বোর্ড ও পরীক্ষার সময়সূচী
            </a>
          </li>
        </ul>
      </div>

      <!-- Col 3: Wings & Special Programs -->
      <div class="space-y-4">
        <h4 class="text-slate-900 font-bold text-sm tracking-wide flex items-center gap-2 border-b border-cyan-100 pb-2.5">
          <span class="w-2 h-2 rounded-full bg-teal-600"></span> আমাদের অঙ্গপ্রতিষ্ঠান
        </h4>
        <ul class="space-y-2.5 text-xs font-medium">
          <li>
            <a href="hifz-school" class="text-slate-600 hover:text-emerald-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3.5 h-3.5 text-emerald-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              ইউকা হিফয স্কুল (নূরানি, নাযেরা ও তাখসিস)
            </a>
          </li>
          <li>
            <a href="https://www.ukatechnical.com" target="_blank" rel="noopener noreferrer" class="text-slate-600 hover:text-blue-700 transition-colors flex items-center gap-2 group font-semibold">
              <svg class="w-3.5 h-3.5 text-blue-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/></svg>
              ইউকা টেকনিক্যাল (British Council IELTS) ↗
            </a>
          </li>
          <li>
            <a href="hostel" class="text-slate-600 hover:text-amber-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3.5 h-3.5 text-amber-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/></svg>
              আধুনিক আবাসিক হোস্টেল ও ৪টি হাউস
            </a>
          </li>
          <li>
            <a href="cultural-academy" class="text-slate-600 hover:text-purple-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3.5 h-3.5 text-purple-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M7 21a4 4 0 01-4-4 4 4 0 014-4 4 4 0 014 4 4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"/></svg>
              ইউকা কালচারাল একাডেমি (সঙ্গীত ও ক্যালিগ্রাফি)
            </a>
          </li>
          <li>
            <a href="karate-club" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3.5 h-3.5 text-cyan-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"/></svg>
              ইউকা কারাতে ক্লাব (আত্মরক্ষা প্রশিক্ষণ)
            </a>
          </li>
          <li>
            <a href="publication" class="text-slate-600 hover:text-cyan-700 transition-colors flex items-center gap-2 group">
              <svg class="w-3.5 h-3.5 text-cyan-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"/></svg>
              ইউকা পাবলিকেশন (গবেষণাভিত্তিক পাঠ্যবই)
            </a>
          </li>
        </ul>
      </div>

      <!-- Col 4: Campus Contact & Location -->
      <div class="space-y-4">
        <h4 class="text-slate-900 font-bold text-sm tracking-wide flex items-center gap-2 border-b border-cyan-100 pb-2.5">
          <span class="w-2 h-2 rounded-full bg-amber-500"></span> যোগাযোগ ও ক্যাম্পাস ঠিকানা
        </h4>
        <div class="space-y-3 text-xs">
          <div class="flex items-start gap-2.5">
            <svg class="w-4 h-4 text-cyan-600 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/><path stroke-linecap="round" stroke-linejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/></svg>
            <span class="cms-campus-address text-slate-600 leading-relaxed">
              House# 12, Road# Avenue/8, Block# M, Banasree, Dhaka, Bangladesh, 1219
            </span>
          </div>

          <div class="flex items-center gap-2.5">
            <svg class="w-4 h-4 text-cyan-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/></svg>
            <a href="tel:+8801700000000" class="cms-helpline-phone-link text-slate-700 hover:text-cyan-700 transition-colors font-sans font-medium">
              <span class="cms-helpline-phone">+880 1700-000000</span>, <span class="cms-helpline-phone-alt">+880 1800-000000</span>
            </a>
          </div>

          <div class="flex items-center gap-2.5">
            <svg class="w-4 h-4 text-cyan-600 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/></svg>
            <a href="mailto:info@ukaschool.edu.bd" class="cms-email-link text-slate-700 hover:text-cyan-700 transition-colors font-sans font-medium">
              <span class="cms-email">info@ukaschool.edu.bd</span>
            </a>
          </div>

          <div class="pt-2">
            <a href="https://admissionform.ukacollegiate.school/" target="_blank" rel="noopener noreferrer" class="cms-admission-link block w-full text-center py-2.5 px-3 rounded-xl bg-gradient-to-r from-cyan-700 to-teal-600 hover:from-cyan-800 hover:to-teal-700 text-white font-bold text-xs shadow-md transition-all hover:shadow-cyan-700/20">
              অনলাইন ভর্তি আবেদন পত্র পূরণ করুন ↗
            </a>
          </div>
        </div>
      </div>
    </div>

    <!-- Bottom Bar (Clean Divider & Light Slate Typography) -->
    <div class="mt-12 pt-6 border-t border-slate-200/90 text-xs flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-500 pb-8 sm:pb-2">
      <div>
        কপিরাইট © ২০২৭ <span class="text-slate-800 font-bold">ইউকা কলেজিয়েট স্কুল</span>। সর্বস্বত্ব সংরক্ষিত।
      </div>
      <div class="flex items-center gap-4 text-[11px] sm:pr-20">
        <a href="about" class="text-slate-500 hover:text-cyan-700 transition-colors">গোপনীয়তা নীতি</a>
        <span>•</span>
        <a href="admission" class="text-slate-500 hover:text-cyan-700 transition-colors">ভর্তি নীতিমালা</a>
        <span>•</span>
        <a href="contact" class="text-slate-500 hover:text-cyan-700 transition-colors">সাইটম্যাপ</a>
        <span>•</span>
        <a href="faq" class="text-slate-500 hover:text-cyan-700 transition-colors">সচরাচর জিজ্ঞাসা (FAQ)</a>
      </div>
    </div>
  </div>

  <!-- Back to Top Floating Button -->
  <button type="button" id="backToTopBtn" class="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-cyan-700/90 hover:bg-cyan-600 text-white shadow-xl flex items-center justify-center opacity-0 pointer-events-none transition-all duration-300 hover:scale-110 active:scale-95 border border-cyan-400/30 backdrop-blur-sm" aria-label="Back to top">
    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18"/></svg>
  </button>
</footer>`;

  async function loadComponent(targetId, filePath, fallbackTemplate) {
    let el = document.getElementById(targetId);
    if (!el && targetId === 'navbar-root') {
      el = document.getElementById('header-root');
    }
    if (!el) return;

    try {
      const res = await fetch(filePath);
      if (res.ok) {
        el.innerHTML = await res.text();
        return;
      }
    } catch (e) {
      // Fetch fails under file:/// protocol due to CORS, use seamless embedded template
    }

    el.innerHTML = fallbackTemplate;
  }

  function initHeaderInteractions() {
    const mobileBtn = document.getElementById('mobileMenuButton');
    const drawer = document.getElementById('mobileMenuDrawer');
    const drawerContent = document.getElementById('mobileDrawerContent');
    const closeBtn = document.getElementById('closeDrawerButton');
    const headerWrapper = document.getElementById('mainHeaderWrapper');
    const backToTop = document.getElementById('backToTopBtn');

    if (mobileBtn && drawer && drawerContent) {
      // Decouple drawer from header and attach directly to body to prevent containing block trap
      if (drawer.parentElement && drawer.parentElement !== document.body) {
        document.body.appendChild(drawer);
      }

      function openDrawer() {
        if (window.lenis && typeof window.lenis.stop === 'function') {
          window.lenis.stop();
        }
        document.documentElement.classList.add('overflow-hidden');
        document.body.classList.add('overflow-hidden');
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden';
        drawer.classList.remove('opacity-0', 'pointer-events-none');
        drawer.classList.add('opacity-100');
        drawerContent.classList.remove('translate-x-full');
      }

      function closeDrawer() {
        if (window.lenis && typeof window.lenis.start === 'function') {
          window.lenis.start();
        }
        document.documentElement.classList.remove('overflow-hidden');
        document.body.classList.remove('overflow-hidden');
        document.body.style.overflow = '';
        document.documentElement.style.overflow = '';
        drawer.classList.add('opacity-0', 'pointer-events-none');
        drawer.classList.remove('opacity-100');
        drawerContent.classList.add('translate-x-full');
      }

      mobileBtn.addEventListener('click', openDrawer);
      if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
      drawer.addEventListener('click', function (e) {
        if (e.target === drawer) closeDrawer();
      });
      drawer.addEventListener('touchmove', function (e) {
        if (e.target === drawer) e.preventDefault();
      }, { passive: false });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') closeDrawer();
      });
    }

    // Sticky shadow and back to top button (passive listener with boolean guard for zero jitter)
    let isHeaderScrolled = false;
    window.addEventListener('scroll', function () {
      const scrollY = window.scrollY;
      if (headerWrapper) {
        if (scrollY > 30 && !isHeaderScrolled) {
          isHeaderScrolled = true;
          headerWrapper.classList.add('shadow-md');
        } else if (scrollY <= 30 && isHeaderScrolled) {
          isHeaderScrolled = false;
          headerWrapper.classList.remove('shadow-md');
        }
      }

      if (backToTop) {
        if (scrollY > 400) {
          backToTop.classList.remove('opacity-0', 'pointer-events-none');
          backToTop.classList.add('opacity-100');
        } else {
          backToTop.classList.add('opacity-0', 'pointer-events-none');
          backToTop.classList.remove('opacity-100');
        }
      }
    }, { passive: true });

    if (backToTop) {
      backToTop.addEventListener('click', function () {
        if (window.lenis) {
          window.lenis.scrollTo(0, { duration: 1.2 });
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
      });
    }

    highlightActiveRoute();
  }

  function highlightActiveRoute() {
    let currentPath = window.location.pathname.split('/').pop() || '';
    // Strip .html extension for clean route matching
    if (currentPath.endsWith('.html')) currentPath = currentPath.slice(0, -5);
    if (currentPath === 'index') currentPath = '';

    const navLinks = document.querySelectorAll('.nav-link[href], .nav-link[data-nav]');
    navLinks.forEach(link => {
      let href = link.getAttribute('href') || '';
      if (href.endsWith('.html')) href = href.slice(0, -5);
      if (href === 'index') href = '/';

      if (currentPath === '' && (href === '/' || link.getAttribute('data-nav') === 'home')) {
        link.classList.add('text-cyan-700', 'bg-cyan-50/90', 'font-bold');
      } else if (currentPath !== '' && (href === currentPath || href === '/' + currentPath)) {
        link.classList.add('text-cyan-700', 'bg-cyan-50/90', 'font-bold');
      }
    });

    // Highlight Academics parent if on notice or routine or academics or hifz page
    if (['notice', 'academics', 'hifz-school'].includes(currentPath)) {
      const parentDropdown = document.querySelector('li.relative:has(a[href*="' + currentPath + '"]) > button.nav-link');
      if (parentDropdown) {
        parentDropdown.classList.add('text-cyan-700', 'font-bold');
      }
    }
  }

  document.addEventListener('DOMContentLoaded', async function () {
    const version = 'v=2028z99';
    await Promise.all([
      loadComponent('navbar-root', 'components/navbar.html?' + version, NAVBAR_TEMPLATE),
      loadComponent('footer-root', 'components/footer.html?' + version, FOOTER_TEMPLATE)
    ]);
    initHeaderInteractions();
    if (window.UKACMS) {
      window.UKACMS.applyToDOM();
    }
  });
})();
