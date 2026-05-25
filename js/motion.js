/**
 * Showit Spark–style motion: scroll reveals, hero parallax, stagger, stat counters
 */

(function () {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;

  const STAGGER_PARENTS = [
    '.value-bar-grid',
    '.featured-grid',
    '.gallery-grid',
    '.features-grid',
    '.stats-section',
    '.footer-content',
    '.before-after-grid',
    '.project-detail-grid',
    '.project-detail-grid .thumb-grid',
    '.contact-grid',
    '.two-col',
    '.about-grid',
  ];

  const REVEAL_SELECTORS = [
    '.section .section-title',
    '.section .section-intro',
    '.ba-content',
    '.cta-section',
    '.filter-bar',
    '.detail-card',
    '.contact-form',
    '.contact-map iframe',
  ];

  document.addEventListener('DOMContentLoaded', () => {
    initHeroLayers();
    initScrollReveal();
    initNavScroll();
    initHeroParallax();
    initStatCounters();
  });

  function initHeroLayers() {
    document.querySelectorAll('.hero-section, .page-hero').forEach((hero) => {
      requestAnimationFrame(() => hero.classList.add('is-loaded'));
    });
  }

  function initScrollReveal() {
    const seen = new WeakSet();

    STAGGER_PARENTS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((parent) => {
        [...parent.children].forEach((child, index) => {
          if (seen.has(child)) return;
          seen.add(child);
          child.classList.add('reveal', 'reveal-scale');
          child.style.transitionDelay = `${Math.min(index * 0.09, 0.54)}s`;
        });
      });
    });

    REVEAL_SELECTORS.forEach((selector) => {
      document.querySelectorAll(selector).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        el.classList.add('reveal');
      });
    });

    document.querySelectorAll('.before-after').forEach((el) => {
      el.classList.add('reveal', 'reveal-scale');
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        });
      },
      { root: null, rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );

    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
  }

  function initNavScroll() {
    const nav = document.querySelector('.nav-header');
    if (!nav) return;

    const onScroll = () => {
      nav.classList.toggle('is-scrolled', window.scrollY > 24);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  function initHeroParallax() {
    const heroes = document.querySelectorAll('.hero-section, .page-hero');
    if (!heroes.length) return;

    const onScroll = () => {
      const y = window.scrollY;
      heroes.forEach((hero) => {
        const rect = hero.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > window.innerHeight) return;
        const offset = y * 0.28;
        hero.style.backgroundPosition = `center calc(50% + ${offset * 0.15}px)`;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function initStatCounters() {
    document.querySelectorAll('.stat-box h3').forEach((el) => {
      const text = el.textContent.trim();
      const match = text.match(/^(\d+)(.*)$/);
      if (!match) return;

      const target = parseInt(match[1], 10);
      const suffix = match[2] || '';
      el.dataset.countSuffix = suffix;
      el.dataset.countTarget = String(target);
      el.textContent = `0${suffix}`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const box = entry.target;
          const h3 = box.querySelector('h3');
          if (!h3 || h3.dataset.counted === '1') return;
          h3.dataset.counted = '1';
          animateCount(h3);
          observer.unobserve(box);
        });
      },
      { threshold: 0.4 }
    );

    document.querySelectorAll('.stat-box').forEach((box) => observer.observe(box));
  }

  function animateCount(el) {
    const target = parseInt(el.dataset.countTarget, 10);
    const suffix = el.dataset.countSuffix || '';
    const duration = 1400;
    const start = performance.now();

    function frame(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(target * eased);
      el.textContent = `${value}${suffix}`;
      if (progress < 1) requestAnimationFrame(frame);
    }

    requestAnimationFrame(frame);
  }
})();
