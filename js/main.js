/**
 * Said Sehetey — Shared site scripts
 */

document.addEventListener('DOMContentLoaded', () => {
  initMobileMenu();
  initBeforeAfterSliders();
  initProjectFilters();
  initContactForm();
  initCtaLinks();
});

/* ── Mobile menu ── */
function initMobileMenu() {
  const toggle = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  if (!toggle || !mobileNav) return;

  toggle.addEventListener('click', () => {
    toggle.classList.toggle('active');
    mobileNav.classList.toggle('open');
    document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
  });

  mobileNav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      mobileNav.classList.remove('open');
      document.body.style.overflow = '';
    });
  });
}

/* ── Before / After slider ── */
function initBeforeAfterSliders() {
  document.querySelectorAll('.before-after').forEach(container => {
    const afterImg = container.querySelector('.after-img');
    const handle = container.querySelector('.slider-handle');
    if (!afterImg || !handle) return;

    let dragging = false;

    const setPosition = (clientX) => {
      const rect = container.getBoundingClientRect();
      let percentage = ((clientX - rect.left) / rect.width) * 100;
      percentage = Math.max(0, Math.min(100, percentage));
      afterImg.style.clipPath = `polygon(${percentage}% 0%, 100% 0%, 100% 100%, ${percentage}% 100%)`;
      handle.style.left = `${percentage}%`;
    };

    const startDrag = () => {
      dragging = true;
      container.classList.add('dragging');
    };

    const endDrag = () => {
      dragging = false;
      container.classList.remove('dragging');
    };

    container.addEventListener('mousedown', (e) => {
      startDrag();
      setPosition(e.clientX);
    });

    window.addEventListener('mousemove', (e) => {
      if (dragging) setPosition(e.clientX);
    });

    window.addEventListener('mouseup', endDrag);

    container.addEventListener('touchstart', (e) => {
      startDrag();
      setPosition(e.touches[0].clientX);
    }, { passive: true });

    container.addEventListener('touchmove', (e) => {
      if (dragging) {
        e.preventDefault();
        setPosition(e.touches[0].clientX);
      }
    }, { passive: false });

    container.addEventListener('touchend', endDrag);
    container.addEventListener('touchcancel', endDrag);

    // Hover preview on desktop (non-drag)
    container.addEventListener('mousemove', (e) => {
      if (!dragging) setPosition(e.clientX);
    });
  });
}

/* ── Project gallery filters ── */
function initProjectFilters() {
  document.querySelectorAll('[data-filter-group]').forEach(group => {
    const buttons = group.querySelectorAll('.filter-btn');
    const targetSelector = group.dataset.filterTarget || '.gallery-item, .project-card';
    const items = document.querySelectorAll(targetSelector);

    if (!buttons.length || !items.length) return;

    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const filter = btn.dataset.filter || 'all';

        items.forEach(item => {
          const category = item.dataset.category || '';
          const show = filter === 'all' || category === filter;
          item.classList.toggle('hidden', !show);
          item.style.opacity = show ? '0' : '0';
          if (show) {
            requestAnimationFrame(() => {
              item.style.transition = 'opacity 0.35s ease';
              item.style.opacity = '1';
            });
          }
        });
      });
    });
  });
}

/* ── Contact form ── */
function initContactForm() {
  const form = document.getElementById('contactForm');
  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    const originalText = btn.textContent;
    btn.textContent = 'Message Sent ✓';
    btn.disabled = true;
    btn.style.opacity = '0.8';
    setTimeout(() => {
      form.reset();
      btn.textContent = originalText;
      btn.disabled = false;
      btn.style.opacity = '1';
    }, 3000);
  });
}

/* ── CTA buttons → contact page ── */
function initCtaLinks() {
  document.querySelectorAll('[data-href="contact"]').forEach(el => {
    el.addEventListener('click', () => {
      window.location.href = 'contact.html';
    });
  });
}
