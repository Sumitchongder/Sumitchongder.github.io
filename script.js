(() => {
  const root = document.documentElement;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduce) root.classList.add('js');

  // Footer year
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Circuit entrance: plays once when the page loads
  const circuit = document.getElementById('circuit');
  if (circuit && !reduce) {
    requestAnimationFrame(() => requestAnimationFrame(() => circuit.classList.add('go')));
  }

  // Nav border on scroll
  const nav = document.getElementById('nav');
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // Mobile menu
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');
  const setMenu = (open) => {
    links.classList.toggle('open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', () => setMenu(!links.classList.contains('open')));
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') setMenu(false); });

  // Highlight the section in view
  const navAnchors = [...links.querySelectorAll('a')];
  const sections = navAnchors
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window) {
    const spy = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        const id = '#' + entry.target.id;
        navAnchors.forEach(a => {
          const on = a.getAttribute('href') === id;
          a.classList.toggle('active', on);
          if (on) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -55% 0px' });
    sections.forEach(s => spy.observe(s));
  }

  // Project filters
  const chips = document.querySelectorAll('.chip[data-filter]');
  const projects = document.querySelectorAll('#projectList .proj');
  chips.forEach(chip => chip.addEventListener('click', () => {
    const f = chip.dataset.filter;
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    projects.forEach(p => {
      p.hidden = !(f === 'all' || p.dataset.cat.split(' ').includes(f));
    });
  }));

  // Copy email
  const copyBtn = document.getElementById('copyEmail');
  const note = document.getElementById('copyNote');
  if (copyBtn) copyBtn.addEventListener('click', async () => {
    const email = copyBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      note.textContent = 'Email copied';
    } catch {
      note.textContent = email;
    }
    clearTimeout(copyBtn._t);
    copyBtn._t = setTimeout(() => { note.textContent = ''; }, 2500);
  });
})();
