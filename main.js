const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* Footer year */
const yearEl = document.querySelector('[data-year]');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

/* Reveal on scroll */
const revealEls = document.querySelectorAll('.reveal');
if (reduceMotion || !('IntersectionObserver' in window)) {
  revealEls.forEach((el) => el.classList.add('is-visible'));
} else {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 },
  );
  revealEls.forEach((el) => observer.observe(el));
}

/* Scroll progress bar */
const progressBar = document.querySelector('.scroll-progress span');
if (progressBar) {
  let ticking = false;
  const update = () => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const ratio = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    progressBar.style.width = `${(ratio * 100).toFixed(2)}%`;
    ticking = false;
  };
  const onScroll = () => {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(update);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* Carl's Life shelf — rendered from life-data.js */
const lifeGrid = document.querySelector('[data-life-grid]');

if (lifeGrid) {
  const esc = (value = '') =>
    String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[char],
    );

  const media = (item) => {
    if (item.kind === 'file') {
      const inner = `<span class="life-ext">${esc(item.ext || 'FILE')}</span>
        <span class="life-filemeta">${esc(item.meta || '')}</span>`;
      return item.src
        ? `<a class="life-media life-media--file" href="${esc(item.src)}"${item.download ? ' download' : ' target="_blank" rel="noopener"'}>${inner}</a>`
        : `<div class="life-media life-media--file is-blank">${inner}</div>`;
    }

    if (item.kind === 'image') {
      return item.src
        ? `<a class="life-media" href="${esc(item.src)}" target="_blank" rel="noopener"><img src="${esc(item.src)}" alt="${esc(item.alt || item.title || '')}" loading="lazy" decoding="async" /></a>`
        : `<div class="life-media life-media--blank" aria-hidden="true"><span>${esc(item.initial || '§')}</span></div>`;
    }

    return '';
  };

  const caption = (item) =>
    item.caption || item.body
      ? `<p class="life-text">${esc(item.caption || item.body)}</p>`
      : '';

  const all = Array.isArray(window.LIFE_ITEMS) ? window.LIFE_ITEMS : [];
  const limit = Number(lifeGrid.dataset.lifeLimit || 0);
  const items = limit > 0 ? all.slice(0, limit) : all;

  if (items.length === 0) {
    lifeGrid.innerHTML =
      '<li class="life-empty">Nothing on the shelf yet — items added to life-data.js appear here.</li>';
  } else {
    lifeGrid.innerHTML = items.map((item) => {
      const kind = ['image', 'file', 'note'].includes(item.kind) ? item.kind : 'note';
      return `<li class="life-card life-card--${kind}">
        ${kind === 'note' ? '' : media(item)}
        <div class="life-body">
          ${item.date ? `<p class="life-kicker">${esc(item.date)}</p>` : ''}
          ${item.title ? `<h3 class="life-title">${esc(item.title)}</h3>` : ''}
          ${caption(item)}
        </div>
      </li>`;
    }).join('');
  }

  /* Cards appear with the rest of the page, so reveal them too */
  lifeGrid.querySelectorAll('.life-card').forEach((card) => card.classList.add('is-visible'));
}

/* Mobile navigation */
const nav = document.getElementById('nav');
const navToggle = document.querySelector('.nav-toggle');

if (nav && navToggle) {
  const setOpen = (open) => {
    nav.classList.toggle('is-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
  };

  navToggle.addEventListener('click', () => {
    setOpen(navToggle.getAttribute('aria-expanded') !== 'true');
  });

  nav.addEventListener('click', (event) => {
    if (event.target.closest('a')) setOpen(false);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && nav.classList.contains('is-open')) {
      setOpen(false);
      navToggle.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 760 && nav.classList.contains('is-open')) setOpen(false);
  });
}
