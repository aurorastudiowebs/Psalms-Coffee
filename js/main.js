/* Psalms Coffee — site behaviour (no dependencies) */
(() => {
  'use strict';

  /* ------------------------------------------------------------------
     SITE CONFIG — edit these values only.
     ORDER_URL: paste the online-ordering link (Toast, Square, etc.).
     While it is empty, every "Order online" button stays hidden.
     ------------------------------------------------------------------ */
  const CONFIG = {
    ORDER_URL: 'https://thepsalmscoffee.com/order-now-page#menu',
    TIMEZONE: 'America/New_York', // Hemby Bridge, NC
    // Opening hours are NOT shown yet (address/hours unconfirmed). To restore the live status,
    // fill these in and add the status markup back. Day index: 0 = Sunday … 6 = Saturday.
    HOURS: {
      0: null,
      1: null,
      2: [7, 16],
      3: [7, 16],
      4: [7, 16],
      5: [7, 16],
      6: [8, 14],
    },
  };

  const root = document.documentElement;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion) root.classList.add('motion');

  /* ---------- Order links ---------- */
  if (CONFIG.ORDER_URL) {
    document.querySelectorAll('[data-order]').forEach((a) => {
      a.href = CONFIG.ORDER_URL;
      a.hidden = false;
    });
  }

  /* ---------- Language (RO default, EN second) ---------- */
  const DICT = window.PSALMS_I18N || { text: {}, attr: {} };
  const LANGS = ['ro', 'en'];
  const UI = {
    ro: {
      title: 'Psalms Coffee – concept de redesign (neoficial) | AURORA STUDIO',
      desc: 'Concept neoficial de redesign realizat de AURORA STUDIO pentru Psalms Coffee, o cafenea creștină din Hemby Bridge, Carolina de Nord. Fără afiliere sau aprobare din partea Psalms Coffee.',
      menu: 'Meniu', close: 'Închide', openMenu: 'Deschide meniul', closeMenu: 'Închide meniul',
      days: ['duminică', 'luni', 'marți', 'miercuri', 'joi', 'vineri', 'sâmbătă'],
      openUntil: (t) => `Deschis acum · până la ${t}`,
      closingSoon: (t) => `Deschis acum · închidem curând, la ${t}`,
      opensToday: (t) => `Închis · deschidem azi la ${t}`,
      opensTomorrow: (t) => `Închis · deschidem mâine la ${t}`,
      opensOn: (d, t) => `Închis · deschidem ${d} la ${t}`,
      closed: 'Închis',
      time: (h) => `${String(Math.floor(h)).padStart(2, '0')}:${String(Math.round((h % 1) * 60)).padStart(2, '0')}`,
    },
    en: {
      title: 'Psalms Coffee Redesign Concept (Unofficial) | AURORA STUDIO',
      desc: 'Unofficial redesign concept by AURORA STUDIO for Psalms Coffee, a faith-based café in Hemby Bridge, North Carolina. Not affiliated with or endorsed by Psalms Coffee.',
      menu: 'Menu', close: 'Close', openMenu: 'Open menu', closeMenu: 'Close menu',
      days: ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
      openUntil: (t) => `Open now · until ${t}`,
      closingSoon: (t) => `Open now · closing soon, at ${t}`,
      opensToday: (t) => `Closed · opens today at ${t}`,
      opensTomorrow: (t) => `Closed · opens tomorrow at ${t}`,
      opensOn: (d, t) => `Closed · opens ${d} at ${t}`,
      closed: 'Closed',
      time: (h) => {
        const hr = Math.floor(h); const min = Math.round((h - hr) * 60);
        const h12 = ((hr + 11) % 12) + 1; const suf = hr >= 12 ? 'PM' : 'AM';
        return min ? `${h12}:${String(min).padStart(2, '0')} ${suf}` : `${h12} ${suf}`;
      },
    },
  };
  let lang = 'ro';
  try {
    const q = new URLSearchParams(location.search).get('lang');
    const saved = localStorage.getItem('psalms-lang');
    if (LANGS.includes(q)) lang = q; else if (LANGS.includes(saved)) lang = saved;
  } catch (e) { /* storage unavailable: stay on Romanian */ }
  const t = () => UI[lang];

  function applyLang(next, persist) {
    lang = next;
    root.lang = lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const entry = DICT.text[el.dataset.i18n];
      if (entry) el.innerHTML = entry[lang];
    });
    ['alt', 'aria-label', 'title'].forEach((attr) => {
      document.querySelectorAll(`[data-i18n-${attr}]`).forEach((el) => {
        const entry = DICT.attr[el.getAttribute(`data-i18n-${attr}`)];
        if (entry) el.setAttribute(attr, entry[lang]);
      });
    });
    document.title = t().title;
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', t().desc);
    document.querySelectorAll('[data-lang]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    if (typeof syncBurger === 'function') syncBurger();
    if (typeof renderStatus === 'function') renderStatus();
    if (persist) { try { localStorage.setItem('psalms-lang', lang); } catch (e) { /* ignore */ } }
    root.classList.remove('i18n-pending');
  }

  /* ---------- Open / closed status (shop's local time) ---------- */
  function shopNow() {
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: CONFIG.TIMEZONE, weekday: 'short', hour: 'numeric', minute: 'numeric', hourCycle: 'h23',
    }).formatToParts(new Date());
    const get = (k) => parts.find((p) => p.type === k).value;
    const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday'));
    return { day, time: Number(get('hour')) + Number(get('minute')) / 60 };
  }

  function computeStatus() {
    const { day, time } = shopNow();
    const s = t();
    const today = CONFIG.HOURS[day];
    if (today && time >= today[0] && time < today[1]) {
      return { open: true, text: today[1] - time <= 0.5 ? s.closingSoon(s.time(today[1])) : s.openUntil(s.time(today[1])), day };
    }
    if (today && time < today[0]) return { open: false, text: s.opensToday(s.time(today[0])), day };
    for (let i = 1; i <= 7; i++) {
      const d = (day + i) % 7;
      const h = CONFIG.HOURS[d];
      if (h) return { open: false, text: i === 1 ? s.opensTomorrow(s.time(h[0])) : s.opensOn(s.days[d], s.time(h[0])), day };
    }
    return { open: false, text: s.closed, day };
  }

  function renderStatus() {
    const s = computeStatus();
    document.querySelectorAll('[data-status]').forEach((el) => {
      el.classList.toggle('is-open', s.open);
      el.classList.toggle('is-closed', !s.open);
    });
    document.querySelectorAll('[data-status-text]').forEach((el) => { el.textContent = s.text; });
    document.querySelectorAll('.hours tr[data-day]').forEach((tr) => {
      tr.classList.toggle('is-today', Number(tr.dataset.day) === s.day);
    });
  }
  setInterval(renderStatus, 60 * 1000);

  /* ---------- Masthead: solid after hero top, hide on scroll down ---------- */
  const masthead = document.querySelector('[data-masthead]');
  let lastY = window.scrollY;
  let ticking = false;
  function onScroll() {
    const y = window.scrollY;
    masthead.classList.toggle('is-solid', y > 40);
    const drawerOpen = document.body.classList.contains('is-locked');
    if (!drawerOpen) masthead.classList.toggle('is-hidden', y > 600 && y > lastY + 4);
    if (y < lastY - 4 || y < 600) masthead.classList.remove('is-hidden');
    lastY = y;
    ticking = false;
  }
  window.addEventListener('scroll', () => {
    if (!ticking) { requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();
  masthead.addEventListener('focusin', () => masthead.classList.remove('is-hidden'));

  /* ---------- Mobile drawer ---------- */
  const burger = document.querySelector('[data-burger]');
  const drawer = document.querySelector('[data-drawer]');
  const burgerLabel = burger.querySelector('.burger__label');

  function openDrawer() {
    drawer.hidden = false;
    requestAnimationFrame(() => requestAnimationFrame(() => drawer.classList.add('is-open')));
    burger.setAttribute('aria-expanded', 'true');
    syncBurger();
    document.body.classList.add('is-locked');
    masthead.classList.add('is-solid');
    masthead.classList.remove('is-hidden');
    const first = drawer.querySelector('a');
    setTimeout(() => first && first.focus({ preventScroll: true }), 200);
  }
  function closeDrawer(returnFocus = true) {
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    syncBurger();
    document.body.classList.remove('is-locked');
    const done = () => { if (!drawer.classList.contains('is-open')) drawer.hidden = true; };
    if (reduceMotion) done(); else setTimeout(done, 800);
    if (returnFocus) burger.focus({ preventScroll: true });
    onScroll();
  }
  function syncBurger() {
    const open = burger.getAttribute('aria-expanded') === 'true';
    burgerLabel.textContent = open ? t().close : t().menu;
    burger.setAttribute('aria-label', open ? t().closeMenu : t().openMenu);
  }
  document.querySelectorAll('[data-lang]').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang, true)));
  applyLang(lang, false);

  burger.addEventListener('click', () => {
    burger.getAttribute('aria-expanded') === 'true' ? closeDrawer() : openDrawer();
  });
  drawer.querySelectorAll('[data-drawer-link]').forEach((a) => a.addEventListener('click', () => closeDrawer(false)));
  document.addEventListener('keydown', (e) => {
    if (burger.getAttribute('aria-expanded') !== 'true') return;
    if (e.key === 'Escape') { closeDrawer(); return; }
    if (e.key === 'Tab') {
      // keep focus within burger + drawer
      const focusables = [burger, ...drawer.querySelectorAll('a[href]:not([hidden]), button:not([hidden])')];
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.matchMedia('(min-width: 1101px)').addEventListener('change', (e) => {
    if (e.matches && burger.getAttribute('aria-expanded') === 'true') closeDrawer(false);
  });

  /* ---------- Active nav link ---------- */
  const navLinks = [...document.querySelectorAll('.nav__list a')];
  const sections = navLinks.map((a) => document.querySelector(a.getAttribute('href'))).filter(Boolean);
  if ('IntersectionObserver' in window) {
    const navIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((a) => a.toggleAttribute('aria-current', a.getAttribute('href') === `#${entry.target.id}`));
        navLinks.forEach((a) => { if (a.hasAttribute('aria-current')) a.setAttribute('aria-current', 'true'); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach((s) => navIO.observe(s));
  }

  /* ---------- Signatures: pinned stage follows the list ---------- */
  const sigItems = [...document.querySelectorAll('.sig__item')];
  const stageImgs = [...document.querySelectorAll('[data-sig-stage] img')];
  const caption = document.querySelector('[data-sig-caption]');
  let activeSig = 0;

  function setSig(i) {
    if (i === activeSig || !sigItems[i]) return;
    const prev = activeSig;
    activeSig = i;
    sigItems.forEach((li, n) => {
      li.classList.toggle('is-active', n === i);
      li.querySelector('.sig__trigger').setAttribute('aria-pressed', String(n === i));
    });
    stageImgs.forEach((img, n) => {
      img.classList.toggle('is-active', n === i);
      img.classList.toggle('is-leaving', n === prev);
    });
    if (caption) caption.textContent = sigItems[i].querySelector('.sig__name').textContent.trim();
  }

  const desktopSig = window.matchMedia('(min-width: 901px)');
  sigItems.forEach((li, i) => {
    li.addEventListener('mouseenter', () => { if (desktopSig.matches) setSig(i); });
    li.querySelector('.sig__trigger').addEventListener('click', () => setSig(i));
    li.addEventListener('focusin', () => setSig(i));
  });
  if ('IntersectionObserver' in window) {
    const sigIO = new IntersectionObserver((entries) => {
      if (!desktopSig.matches) return;
      entries.forEach((entry) => {
        if (entry.isIntersecting) setSig(sigItems.indexOf(entry.target));
      });
    }, { rootMargin: '-48% 0px -48% 0px' });
    sigItems.forEach((li) => sigIO.observe(li));
  }
  // Warm the stage images once the section is near
  const stage = document.querySelector('[data-sig-stage]');
  if (stage && 'IntersectionObserver' in window) {
    const warm = new IntersectionObserver((entries, obs) => {
      if (entries.some((e) => e.isIntersecting)) {
        stageImgs.forEach((img) => { img.loading = 'eager'; });
        obs.disconnect();
      }
    }, { rootMargin: '600px 0px' });
    warm.observe(stage);
  }

  /* ---------- Menu tabs (filter) ---------- */
  const tabs = [...document.querySelectorAll('[data-tabs] [role="tab"]')];
  const panel = document.querySelector('[data-panel]');
  const dishes = [...document.querySelectorAll('.dish')];

  function selectTab(tab, focus = false) {
    tabs.forEach((t) => {
      const on = t === tab;
      t.setAttribute('aria-selected', String(on));
      t.tabIndex = on ? 0 : -1;
    });
    if (focus) tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reduceMotion ? 'auto' : 'smooth' });
    panel.setAttribute('aria-labelledby', tab.id);
    const f = tab.dataset.filter;
    dishes.forEach((d) => { d.hidden = !(f === 'all' || d.dataset.cat === f); });
    if (!reduceMotion) {
      panel.classList.remove('is-swapping');
      void panel.offsetWidth;
      panel.classList.add('is-swapping');
    }
  }
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => selectTab(tab));
    tab.addEventListener('keydown', (e) => {
      let n = null;
      if (e.key === 'ArrowRight') n = (i + 1) % tabs.length;
      if (e.key === 'ArrowLeft') n = (i - 1 + tabs.length) % tabs.length;
      if (e.key === 'Home') n = 0;
      if (e.key === 'End') n = tabs.length - 1;
      if (n !== null) { e.preventDefault(); selectTab(tabs[n], true); }
    });
  });

  /* ---------- Image reveals ---------- */
  const reveals = document.querySelectorAll('[data-reveal]');
  if (!reduceMotion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px' });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-in'));
  }
})();
