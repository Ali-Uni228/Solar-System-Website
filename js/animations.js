/**
 * SOLAR EXPLORER — UI Animations
 * Scroll reveal, stat counters, 3D card tilt, typewriter, nav effects
 * No external dependencies
 */
(function () {
  'use strict';

  /* ── SCROLL REVEAL ─────────────────────────────────────── */
  function initScrollReveal() {
    const selectors = [
      '.card', '.mission-card', '.planet-card', '.feature-card', '.card-glass',
      '.news-item', '.stat-card', '.timeline-item', '.gallery-item',
      '.section-title h1', '.section-title p', 'section > h2',
      '#hero .hero-subtitle', '#hero > div:last-child'
    ];
    const els = document.querySelectorAll(selectors.join(', '));
    if (!els.length) return;

    if (!('IntersectionObserver' in window)) {
      els.forEach(el => el.classList.add('revealed'));
      return;
    }

    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('revealed');
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.07, rootMargin: '0px 0px -35px 0px' });

    els.forEach((el, i) => {
      el.classList.add('reveal-on-scroll');
      // Stagger siblings in the same parent grid/flex container
      const siblings = el.parentElement
        ? Array.from(el.parentElement.querySelectorAll(':scope > *'))
        : [];
      const idx = siblings.indexOf(el);
      if (idx > 0 && idx < 6) el.style.transitionDelay = `${idx * 0.07}s`;
      obs.observe(el);
    });
  }

  /* ── STAT COUNTER ANIMATION ────────────────────────────── */
  function animateCounter(el) {
    const raw = (el.textContent || '').trim();
    // Extract leading non-numeric prefix (e.g. "$"), the number, and the suffix
    const match = raw.match(/^([^\d]*)([0-9.,]+)(.*)$/);
    if (!match) return;

    const [, prefix, numStr, suffix] = match;
    const target = parseFloat(numStr.replace(/,/g, ''));
    if (isNaN(target) || target === 0) return;

    const isInt = Number.isInteger(target);
    const DURATION = 2200;
    const startTime = performance.now();

    function step(now) {
      const t = Math.min((now - startTime) / DURATION, 1);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = target * eased;
      const display = isInt
        ? Math.round(val).toLocaleString()
        : val.toFixed(1);
      el.textContent = prefix + display + suffix;
      if (t < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  function initCounters() {
    if (!('IntersectionObserver' in window)) return;
    const obs = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    }, { threshold: 0.6 });
    document.querySelectorAll('.stat-number').forEach(el => obs.observe(el));
  }

  /* ── 3D CARD TILT ──────────────────────────────────────── */
  function initTilt() {
    if ('ontouchstart' in window) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    document.querySelectorAll('.planet-card, .card, .mission-card, .card-glass, .feature-card').forEach(card => {
      card.addEventListener('mousemove', function (e) {
        const r = card.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        card.style.transform =
          `perspective(700px) rotateY(${x * 9}deg) rotateX(${-y * 9}deg) translateY(-7px)`;
        card.style.boxShadow =
          `${x * -18}px ${y * -18}px 38px rgba(0,212,255,0.09), 0 18px 38px rgba(0,0,0,0.5)`;
        card.style.transition = 'box-shadow 0.1s, border-color 0.1s';
        card.style.borderColor = 'var(--accent-color)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
        card.style.boxShadow = '';
        card.style.borderColor = '';
        card.style.transition = 'transform 0.5s cubic-bezier(0.34,1.56,0.64,1), box-shadow 0.5s ease, border-color 0.3s ease';
      });
    });
  }

  /* ── HERO TYPEWRITER (index.html only) ─────────────────── */
  function initTypewriter() {
    const title = document.querySelector('#hero .hero-title');
    if (!title) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const text = title.textContent.trim();
    title.textContent = '';
    title.style.opacity = '1';
    title.style.borderRight = '3px solid var(--accent-color)';

    let i = 0;
    const id = setInterval(function () {
      title.textContent += text[i++];
      if (i >= text.length) {
        clearInterval(id);
        setTimeout(() => { title.style.borderRight = 'none'; }, 600);
      }
    }, 55);
  }

  /* ── LIVE PULSE DOT ON ONGOING BADGES ──────────────────── */
  function initBadgeDots() {
    document.querySelectorAll('.badge.ongoing').forEach(function (badge) {
      if (badge.querySelector('.live-dot')) return;
      const dot = document.createElement('span');
      dot.className = 'live-dot';
      badge.insertBefore(dot, badge.firstChild);
    });
  }

  /* ── NAV SOLIDIFY ON SCROLL ────────────────────────────── */
  function initNavScroll() {
    const nav = document.querySelector('nav');
    if (!nav) return;
    window.addEventListener('scroll', function () {
      if (window.scrollY > 80) {
        nav.style.background = 'rgba(5,5,16,0.97)';
        nav.style.boxShadow = '0 4px 30px rgba(0,0,0,0.6)';
      } else {
        nav.style.background = '';
        nav.style.boxShadow = '';
      }
    }, { passive: true });
  }

  /* ── PLANET ORB MOUSE-TRACK GLOW ──────────────────────── */
  function initPlanetGlow() {
    document.querySelectorAll('.planet-orb').forEach(function (orb) {
      orb.addEventListener('mousemove', function (e) {
        const r = orb.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width * 100).toFixed(1);
        const y = ((e.clientY - r.top) / r.height * 100).toFixed(1);
        orb.style.filter = `brightness(1.25) drop-shadow(0 0 18px currentColor)`;
      });
      orb.addEventListener('mouseleave', function () {
        orb.style.filter = '';
      });
    });
  }

  /* ── INIT ALL ──────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', function () {
    initScrollReveal();
    initCounters();
    initTilt();
    initBadgeDots();
    initNavScroll();
    initPlanetGlow();
    // Only on index.html hero
    if (document.querySelector('#hero .hero-title')) initTypewriter();
  });

})();
