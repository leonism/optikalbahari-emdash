(() => {
  'use strict';

  const overlay = document.getElementById('site-search-overlay');
  const trigger = document.getElementById('site-search-trigger');
  const input = document.getElementById('site-search-input');
  const closeBtn = document.getElementById('site-search-close');
  const form = document.getElementById('site-search-form');
  const statusEl = document.getElementById('site-search-status');
  const resultsEl = document.getElementById('site-search-results');
  const viewAll = document.getElementById('site-search-viewall');
  if (!overlay || !trigger || !input || !resultsEl || !statusEl || !viewAll) return;

  let timer = null;
  let controller = null;
  let active = -1;
  let items = [];

  const esc = (s) => String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');

  // Allow only <mark>...</mark> from EmDash snippets.
  const safeMark = (html) => esc(html).replaceAll('&lt;mark&gt;', '<mark>').replaceAll('&lt;/mark&gt;', '</mark>');

  const setStatus = (text) => {
    statusEl.textContent = text;
    statusEl.hidden = !text;
  };

  const syncViewAll = () => {
    const q = input.value.trim();
    viewAll.href = q ? '/search?q=' + encodeURIComponent(q) : '/search';
  };

  const render = () => {
    syncViewAll();
    if (!items.length) {
      resultsEl.innerHTML = '';
      return;
    }
    resultsEl.innerHTML = items.map((item, i) => `
      <li role="option" aria-selected="${i === active ? 'true' : 'false'}">
        <a class="site-search-hit${i === active ? ' is-active' : ''}" href="${esc(item.url || '#')}" data-idx="${i}">
          <span class="site-search-hit-title">${esc(item.title || 'Untitled')}</span>
          ${item.snippet ? `<span class="site-search-hit-snippet">${safeMark(item.snippet)}</span>` : ''}
        </a>
      </li>`).join('');
  };

  const setActive = (i) => {
    if (!items.length) { active = -1; return; }
    active = Math.max(0, Math.min(i, items.length - 1));
    resultsEl.querySelectorAll('.site-search-hit').forEach((el, idx) => {
      const on = idx === active;
      el.classList.toggle('is-active', on);
      el.parentElement?.setAttribute('aria-selected', on ? 'true' : 'false');
    });
    resultsEl.querySelector('.site-search-hit.is-active')?.scrollIntoView({ block: 'nearest' });
  };

  const open = () => {
    overlay.classList.add('is-open');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
    syncViewAll();
    window.setTimeout(() => input.focus(), 20);
  };

  const close = () => {
    overlay.classList.remove('is-open');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    active = -1;
  };

  const run = async () => {
    const q = input.value.trim();
    syncViewAll();
    if (timer) { clearTimeout(timer); timer = null; }
    if (controller) { controller.abort(); controller = null; }
    if (!q) {
      items = []; active = -1; render(); setStatus('Ketik untuk mulai mencari.'); return;
    }
    setStatus('Mencari...');
    controller = new AbortController();
    try {
      const res = await fetch('/api/search?q=' + encodeURIComponent(q), {
        headers: { 'accept': 'application/json' },
        signal: controller.signal,
      });
      const data = await res.json();
      if (input.value.trim() !== q) return;
      items = Array.isArray(data.items) ? data.items : [];
      active = items.length ? 0 : -1;
      render();
      if (data.unavailable) setStatus('Pencarian sedang tidak tersedia.');
      else if (!items.length) setStatus('Tidak ada hasil untuk "' + q + '".');
      else setStatus('');
    } catch (err) {
      if (err && err.name === 'AbortError') return;
      items = []; active = -1; render();
      setStatus('Pencarian sedang tidak tersedia.');
    }
  };

  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = window.setTimeout(run, 180);
  };

  trigger.addEventListener('click', (e) => { e.preventDefault(); open(); });
  closeBtn?.addEventListener('click', (e) => { e.preventDefault(); close(); });
  overlay.addEventListener('click', (e) => { if (e.target && e.target.closest('[data-search-close]')) close(); });
  form?.addEventListener('submit', (e) => { e.preventDefault(); if (active >= 0 && items[active]?.url) window.location.href = items[active].url; });

  input.addEventListener('input', schedule);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') { e.preventDefault(); setActive(active + 1); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActive(active - 1); }
    else if (e.key === 'Enter') {
      if (active >= 0 && items[active]?.url) { e.preventDefault(); window.location.href = items[active].url; }
    } else if (e.key === 'Escape') { e.preventDefault(); close(); }
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.classList.contains('is-open') ? close() : open();
      return;
    }
    if (e.key === 'Escape' && overlay.classList.contains('is-open')) close();
  });
})();
