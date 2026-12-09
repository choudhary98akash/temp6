/* Mohalla - shared behavior */
(() => {
  'use strict';
  document.documentElement.classList.add('js');

  // Sticky header shadow on scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 10);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // Mobile nav
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!open));
      nav.classList.toggle('open', !open);
    });
    // close when a link is clicked
    nav.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
      });
    });
    // close on Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        toggle.setAttribute('aria-expanded', 'false');
        nav.classList.remove('open');
        toggle.focus();
      }
    });
    // reset on resize to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        if (window.innerWidth > 800) {
          toggle.setAttribute('aria-expanded', 'false');
          nav.classList.remove('open');
        }
      }, 100);
    });
  }

  // Active nav link (based on current file)
  const path = (location.pathname.split('/').pop() || 'index.html').toLowerCase();
  document.querySelectorAll('.nav-links a[href]').forEach((a) => {
    const href = (a.getAttribute('href') || '').toLowerCase();
    if (href === path || (path === '' && href === 'index.html')) {
      a.classList.add('active');
      a.setAttribute('aria-current', 'page');
    }
  });

  // Scroll reveal
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      revealItems.forEach((el) => el.classList.add('is-visible'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealItems.forEach((el) => io.observe(el));
    }
  }

  // Animated counters (stat numbers)
  const counters = document.querySelectorAll('[data-count]');
  const animateCount = (el) => {
    const target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const start = performance.now();
    const tick = (now) => {
      const t = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - t, 3);
      const val = Math.round(ease * target);
      el.textContent = val.toLocaleString('en-IN') + suffix;
      if (t < 1) requestAnimationFrame(tick);
      else el.textContent = target.toLocaleString('en-IN') + suffix;
    };
    requestAnimationFrame(tick);
  };
  if (counters.length) {
    if (prefersReduced || !('IntersectionObserver' in window)) {
      counters.forEach((el) => {
        const target = parseInt(el.getAttribute('data-count'), 10);
        const suffix = el.getAttribute('data-suffix') || '';
        if (!isNaN(target)) el.textContent = target.toLocaleString('en-IN') + suffix;
      });
    } else {
      const cio = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCount(entry.target);
            cio.unobserve(entry.target);
          }
        });
      }, { threshold: 0.4 });
      counters.forEach((el) => cio.observe(el));
    }
  }

  // Noticeboard filter
  const filterBar = document.querySelector('[data-filter-bar]');
  if (filterBar) {
    const buttons = Array.from(filterBar.querySelectorAll('[data-filter]'));
    const cards = Array.from(document.querySelectorAll('[data-category]'));
    const empty = document.querySelector('.note-empty');
    const applyFilter = (filter) => {
      let shown = 0;
      cards.forEach((card) => {
        const cat = card.getAttribute('data-category');
        const match = filter === 'all' || cat === filter;
        card.style.display = match ? '' : 'none';
        card.setAttribute('aria-hidden', match ? 'false' : 'true');
        if (match) shown++;
      });
      if (empty) empty.classList.toggle('show', shown === 0);
    };
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        buttons.forEach((b) => {
          const on = b === btn;
          b.classList.toggle('active', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyFilter(filter);
      });
    });
  }

  // Demo modal
  const modal = document.getElementById('demo-modal');
  const openers = document.querySelectorAll('[data-open-modal]');
  let lastFocus = null;
  const getFocusables = (root) =>
    Array.from(root.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'))
      .filter((el) => !el.disabled && el.offsetParent !== null);

  const openModal = (trigger) => {
    if (!modal) return;
    lastFocus = trigger || document.activeElement;
    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    const focusables = getFocusables(modal);
    (focusables[0] || modal).focus();
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
  };

  openers.forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const kind = el.getAttribute('data-open-modal') || 'note';
      const kindInput = modal ? modal.querySelector('[name="kind"]') : null;
      if (kindInput) kindInput.value = kind;
      const title = modal ? modal.querySelector('#modal-title') : null;
      const intro = modal ? modal.querySelector('#modal-intro') : null;
      const labels = {
        note: ['Post a note', 'Share a note with the lane. This is a demo — nothing is sent or stored.'],
        need: ['Post a need', 'Ask your neighbours for a hand. This is a demo — nothing is sent or stored.'],
        offer: ['Post an offer', 'Offer something you can share. This is a demo — nothing is sent or stored.'],
        recommend: ['Recommend someone', 'Add a trusted name to the directory. This is a demo — nothing is sent or stored.'],
        event: ['Put your event on the board', 'Tell the lane what you are planning. This is a demo — nothing is sent or stored.'],
      };
      const l = labels[kind] || labels.note;
      if (title) title.textContent = l[0];
      if (intro) intro.textContent = l[1];
      // reset form state
      const form = modal ? modal.querySelector('form') : null;
      const success = modal ? modal.querySelector('.form-success') : null;
      if (form) { form.reset(); form.style.display = ''; }
      if (success) success.classList.remove('show');
      openModal(el);
    });
  });

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target.matches('[data-close-modal]') || e.target.classList.contains('modal-backdrop')) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (!modal.classList.contains('open')) return;
      if (e.key === 'Escape') { closeModal(); return; }
      if (e.key === 'Tab') {
        const focusables = getFocusables(modal);
        if (!focusables.length) { e.preventDefault(); return; }
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // Demo form handling (no network)
  document.querySelectorAll('form[data-demo-form]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const success = form.parentElement.querySelector('.form-success') || form.querySelector('.form-success');
      if (success) {
        form.style.display = 'none';
        success.classList.add('show');
        success.setAttribute('tabindex', '-1');
        success.focus();
      } else {
        const btn = form.querySelector('[type="submit"]');
        if (btn) { btn.textContent = 'Saved (demo)'; btn.disabled = true; }
      }
    });
  });
})();
