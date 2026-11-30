(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const head = document.querySelector('.site-head');
  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  const progress = document.querySelector('.progress');

  toggle?.addEventListener('click', () => {
    const open = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.textContent = open ? 'Close' : 'Menu';
  });
  nav?.addEventListener('click', e => {
    if (e.target.closest('a')) {
      nav.classList.remove('is-open');
      toggle?.setAttribute('aria-expanded', 'false');
      if (toggle) toggle.textContent = 'Menu';
    }
  });

  let queued = false;
  const update = () => {
    queued = false;
    const y = scrollY;
    head?.classList.toggle('is-stuck', y > 24);
    if (progress) {
      const max = document.documentElement.scrollHeight - innerHeight;
      progress.style.width = (max > 0 ? (y / max) * 100 : 0) + '%';
    }
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(update); }
  }, { passive: true });
  addEventListener('resize', update, { passive: true });
  update();

  const reveal = document.querySelectorAll('[data-reveal]');
  if (reduce || !('IntersectionObserver' in window)) {
    reveal.forEach(el => el.classList.add('is-visible'));
  } else {
    const io = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
    reveal.forEach(el => io.observe(el));
  }

  const chapters = [...document.querySelectorAll('.chapters a')];
  if (chapters.length && 'IntersectionObserver' in window) {
    const targets = chapters.map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const co = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        chapters.forEach(a => {
          const current = a.getAttribute('href') === '#' + entry.target.id;
          if (current) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-25% 0px -60% 0px' });
    targets.forEach(t => co.observe(t));
  }

  // Design 3: one global colour pair follows the section in view.
  const colourSections = document.body.dataset.design === '3' ? document.querySelectorAll('[data-bg]') : [];
  if (colourSections.length && 'IntersectionObserver' in window) {
    const so = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        document.documentElement.style.setProperty('--bg', entry.target.dataset.bg);
        document.documentElement.style.setProperty('--ink', entry.target.dataset.ink);
        document.documentElement.style.setProperty('--muted', entry.target.dataset.muted);
      });
    }, { rootMargin: '-45% 0px -45% 0px' });
    colourSections.forEach(s => so.observe(s));
  }
})();
