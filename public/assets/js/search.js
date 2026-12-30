(function () {
  "use strict";

  var overlay = document.getElementById("search-overlay");
  var trigger = document.getElementById("search-trigger");
  var triggerMobile = document.getElementById("search-trigger-mobile");
  if (!overlay || (!trigger && !triggerMobile)) return;

  var backdrop = document.getElementById("search-overlay-backdrop");
  var input = document.getElementById("search-overlay-input");
  var clearBtn = document.getElementById("search-overlay-clear");
  var closeBtn = document.getElementById("search-overlay-close");
  var form = document.getElementById("search-overlay-form");
  var filterToggle = document.getElementById("search-filter-toggle");
  var filterPanel = document.getElementById("search-filter-panel");
  var sortEl = document.getElementById("search-sort");
  var catsEl = document.getElementById("search-facet-categories");
  var tagsEl = document.getElementById("search-facet-tags");
  var statsEl = document.getElementById("search-overlay-stats");
  var statusEl = document.getElementById("search-overlay-status");
  var resultsEl = document.getElementById("search-overlay-results");
  var paginationEl = document.getElementById("search-overlay-pagination");
  var viewAll = document.getElementById("search-overlay-viewall");
  var kbdMod = document.getElementById("search-kbd-mod");

  var isMac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  if (kbdMod) kbdMod.textContent = isMac ? "⌘" : "Ctrl";
  var label = "Buka pencarian (" + (isMac ? "⌘" : "Ctrl") + "+K)";
  if (trigger) trigger.setAttribute("aria-label", label);
  if (triggerMobile) triggerMobile.setAttribute("aria-label", label);

  var state = { q: "", sort: "relevance", category: [], tag: [], page: 1, open: false, active: -1, hits: [] };
  var timer = null;
  var abort = null;

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]; }); }
  function debounce(fn, ms) { return function () { clearTimeout(timer); var a = arguments; timer = setTimeout(function () { fn.apply(null, a); }, ms); }; }

  function setOpen(open) {
    state.open = open;
    overlay.classList.toggle("is-open", open);
    overlay.setAttribute("aria-hidden", open ? "false" : "true");
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      setTimeout(function () { input && input.focus(); }, 30);
      if (state.q) runSearch();
    } else {
      (triggerMobile && window.matchMedia('(max-width: 991px)').matches ? triggerMobile : trigger || triggerMobile).focus();
    }
  }

  function syncUrlLink() {
    var p = new URLSearchParams();
    if (state.q) p.set("q", state.q);
    if (state.sort && state.sort !== "relevance") p.set("sort", state.sort);
    if (state.category.length) p.set("category", state.category.join(","));
    if (state.tag.length) p.set("tag", state.tag.join(","));
    if (viewAll) viewAll.href = "/search" + (p.toString() ? "?" + p.toString() : "");
  }

  function renderSkeleton() {
    statusEl.textContent = "Mencari...";
    statusEl.hidden = false;
    resultsEl.innerHTML = '<div class="search-skeleton"></div><div class="search-skeleton" style="margin-top:10px"></div><div class="search-skeleton" style="margin-top:10px"></div>';
    paginationEl.innerHTML = "";
  }

  function renderFacets(container, items, selected, key) {
    if (!container) return;
    if (!items || !items.length) { container.innerHTML = '<span class="search-stats">Tidak ada</span>'; return; }
    var show = items.slice(0, 8);
    container.innerHTML = show.map(function (item) {
      var checked = selected.indexOf(item.slug) !== -1;
      return '<label class="search-facet-item"><input type="checkbox" data-facet="' + esc(key) + '" value="' + esc(item.slug) + '"' + (checked ? ' checked' : '') + '> <span>' + esc(item.name) + '</span> <span class="search-facet-count">' + item.count + '</span></label>';
    }).join("");
  }

  function renderResults(data) {
    state.hits = data.results || [];
    state.active = state.hits.length ? 0 : -1;
    statsEl.textContent = data.total ? (data.total + " hasil (" + data.tookMs + " ms)" + (data.semanticOnly ? " · Mungkin terkait" : "")) : "Tidak ada hasil";
    if (!data.semantic && data.total) statsEl.textContent += " · makna nonaktif";

    if (!state.hits.length) {
      statusEl.hidden = false;
      statusEl.textContent = 'Tidak ada hasil untuk "' + state.q + '". Coba kata lain atau kurangi filter.';
      resultsEl.innerHTML = "";
      paginationEl.innerHTML = "";
      renderFacets(catsEl, data.facets && data.facets.categories, state.category, "category");
      renderFacets(tagsEl, data.facets && data.facets.tags, state.tag, "tag");
      return;
    }

    statusEl.hidden = true;
    resultsEl.innerHTML = state.hits.map(function (hit, i) {
      var img = hit.image
        ? '<img class="search-hit-thumb" src="' + esc(hit.image) + '" alt="" loading="lazy" width="400" height="225">'
        : '<div class="search-hit-thumb" aria-hidden="true"></div>';
      var chips = (hit.categories || []).map(function (c) { return '<span class="search-chip">' + esc(c.name) + '</span>'; }).join("") +
        (hit.tags || []).slice(0, 2).map(function (t) { return '<span class="search-chip">#' + esc(t.name) + '</span>'; }).join("");
      return '<a class="search-hit' + (i === 0 ? ' is-active' : '') + '" href="' + esc(hit.url) + '" data-hit-index="' + i + '">' +
        img +
        '<div class="search-hit-body">' +
          '<div class="search-hit-title">' + (hit.titleHtml || esc(hit.title)) + '</div>' +
          '<p class="search-hit-snippet">' + (hit.snippetHtml || esc(hit.excerpt || "")) + '</p>' +
          '<div class="search-hit-meta">' + chips + '</div>' +
        '</div>' +
      '</a>';
    }).join("");

    var totalPages = Math.max(1, Math.ceil((data.total || 0) / (data.pageSize || 10)));
    if (totalPages > 1) {
      var html = '';
      if (data.page > 1) html += '<a href="#" data-page="' + (data.page - 1) + '">Sebelumnya</a>';
      var start = Math.max(1, data.page - 2), end = Math.min(totalPages, data.page + 2);
      for (var p = start; p <= end; p++) {
        html += p === data.page ? '<span class="is-current" aria-current="page">' + p + '</span>' : '<a href="#" data-page="' + p + '">' + p + '</a>';
      }
      if (data.page < totalPages) html += '<a href="#" data-page="' + (data.page + 1) + '">Berikutnya</a>';
      paginationEl.innerHTML = html;
    } else {
      paginationEl.innerHTML = '';
    }

    renderFacets(catsEl, data.facets && data.facets.categories, state.category, "category");
    renderFacets(tagsEl, data.facets && data.facets.tags, state.tag, "tag");
  }

  function runSearch() {
    var q = (input.value || "").trim();
    state.q = q;
    syncUrlLink();
    clearBtn.hidden = !q;
    if (!q) {
      if (abort) abort.abort();
      statusEl.hidden = false;
      statusEl.textContent = "Ketik untuk mencari artikel...";
      statsEl.textContent = "";
      resultsEl.innerHTML = "";
      paginationEl.innerHTML = "";
      catsEl.innerHTML = ""; tagsEl.innerHTML = "";
      return;
    }
    if (abort) abort.abort();
    abort = new AbortController();
    renderSkeleton();
    var params = new URLSearchParams();
    params.set("q", q);
    params.set("sort", state.sort);
    params.set("page", String(state.page));
    params.set("pageSize", "10");
    if (state.category.length) params.set("category", state.category.join(","));
    if (state.tag.length) params.set("tag", state.tag.join(","));

    fetch("/api/search?" + params.toString(), { signal: abort.signal, headers: { "Accept": "application/json" } })
      .then(function (r) { if (!r.ok) throw new Error("http " + r.status); return r.json(); })
      .then(function (data) { if (state.q !== q) return; renderResults(data); })
      .catch(function (err) { if (err && err.name === "AbortError") return; statusEl.hidden = false; statusEl.textContent = "Pencarian tidak tersedia. Coba lagi."; resultsEl.innerHTML = ""; paginationEl.innerHTML = ""; console.error("[search]", err); });
  }

  var debouncedSearch = debounce(function () { state.page = 1; runSearch(); }, 220);

  input.addEventListener("input", debouncedSearch);
  form.addEventListener("submit", function (e) { e.preventDefault(); state.page = 1; runSearch(); });
  clearBtn.addEventListener("click", function () { input.value = ""; state.page = 1; runSearch(); input.focus(); });
  closeBtn.addEventListener("click", function () { setOpen(false); });
  backdrop.addEventListener("click", function () { setOpen(false); });

  filterToggle.addEventListener("click", function () {
    var open = filterPanel.hidden;
    filterPanel.hidden = !open;
    filterToggle.setAttribute("aria-expanded", String(open));
  });

  sortEl.addEventListener("change", function () { state.sort = sortEl.value; state.page = 1; runSearch(); });

  overlay.addEventListener("change", function (e) {
    var t = e.target;
    if (!t || !t.getAttribute("data-facet")) return;
    var key = t.getAttribute("data-facet");
    var val = t.value;
    var arr = state[key] || [];
    if (t.checked) { if (arr.indexOf(val) === -1) arr.push(val); }
    else { state[key] = arr.filter(function (x) { return x !== val; }); }
    state.page = 1;
    runSearch();
  });

  paginationEl.addEventListener("click", function (e) {
    var a = e.target.closest && e.target.closest("[data-page]");
    if (!a) return;
    e.preventDefault();
    state.page = Number(a.getAttribute("data-page")) || 1;
    runSearch();
    var body = document.getElementById("search-overlay-body");
    if (body) body.scrollTop = 0;
  });

  function setActive(index) {
    var links = resultsEl.querySelectorAll("[data-hit-index]");
    if (!links.length) return;
    state.active = Math.max(0, Math.min(index, links.length - 1));
    links.forEach(function (el, i) { el.classList.toggle("is-active", i === state.active); });
    links[state.active].scrollIntoView({ block: "nearest" });
  }

  overlay.addEventListener("keydown", function (e) {
    if (e.key === "Escape") { e.preventDefault(); setOpen(false); return; }
    if (e.key === "ArrowDown") { e.preventDefault(); setActive(state.active + 1); return; }
    if (e.key === "ArrowUp") { e.preventDefault(); setActive(state.active - 1); return; }
    if (e.key === "Enter" && document.activeElement === input) {
      var links = resultsEl.querySelectorAll("[data-hit-index]");
      if (state.active >= 0 && links[state.active]) { e.preventDefault(); links[state.active].click(); }
    }
  });

  document.addEventListener("keydown", function (e) {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      setOpen(!state.open);
      return;
    }
    if (e.key === "/" && !state.open && !e.metaKey && !e.ctrlKey && !e.altKey) {
      var tag = (document.activeElement && document.activeElement.tagName || "").toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select" || (document.activeElement && document.activeElement.isContentEditable)) return;
      e.preventDefault(); setOpen(true);
    }
  });

  if (trigger) trigger.addEventListener("click", function () { setOpen(true); });
  if (triggerMobile) triggerMobile.addEventListener("click", function () { setOpen(true); });
})();
