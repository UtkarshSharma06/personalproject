/* Behaviour for the shared header, tabs and sidebar on the static guide pages. */
(function () {
  var header = document.querySelector('[data-sc-header]');
  if (!header) return;
  var $$ = function (s, root) { return Array.prototype.slice.call((root || document).querySelectorAll(s)); };

  // Dropdowns
  var drops = $$('[data-sc-dropdown]', header).map(function (el) {
    return { el: el, btn: el.querySelector('[data-sc-toggle]'), panel: el.querySelector('[data-sc-panel]') };
  });
  function setDrop(d, open) {
    d.panel.hidden = !open;
    d.btn.setAttribute('aria-expanded', String(open));
  }
  drops.forEach(function (d) {
    d.btn.addEventListener('click', function () {
      var open = d.panel.hidden;
      drops.forEach(function (o) { setDrop(o, o === d && open); });
    });
  });
  document.addEventListener('click', function (e) {
    drops.forEach(function (d) { if (!d.el.contains(e.target)) setDrop(d, false); });
  });

  function showHub(id) {
    $$('[data-sc-exam]', header).forEach(function (a) { a.classList.toggle('is-active', a.dataset.scExam === id); });
    $$('[data-sc-hub]', header).forEach(function (p) { p.hidden = p.dataset.scHub !== id; });
  }
  $$('[data-sc-exam]', header).forEach(function (a) {
    ['mouseenter', 'focus'].forEach(function (ev) { a.addEventListener(ev, function () { showHub(a.dataset.scExam); }); });
  });

  // Mobile menu
  var menu = header.querySelector('[data-sc-menu]');
  var openBtn = header.querySelector('[data-sc-menu-open]');
  var closeBtn = header.querySelector('[data-sc-menu-close]');
  var filled = false;
  function setMenu(open) {
    if (open && !filled) {
      filled = true;
      $$('[data-sc-mobile-hub]', menu).forEach(function (box) {
        $$('[data-sc-hub="' + box.dataset.scMobileHub + '"] .grid a', header).forEach(function (a) {
          var link = document.createElement('a');
          link.href = a.getAttribute('href');
          link.textContent = a.textContent;
          link.className = 'px-4 py-3 text-[#555555] font-medium rounded-lg hover:bg-slate-100 transition-colors';
          box.appendChild(link);
        });
      });
    }
    menu.hidden = !open;
    openBtn.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('sc-menu-open', open);
    (open ? closeBtn : openBtn).focus();
  }
  openBtn.addEventListener('click', function () { setMenu(true); });
  closeBtn.addEventListener('click', function () { setMenu(false); });
  window.matchMedia('(min-width: 1280px)').addEventListener('change', function (e) { if (e.matches && !menu.hidden) setMenu(false); });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    drops.forEach(function (d) { if (!d.panel.hidden) { setDrop(d, false); d.btn.focus(); } });
    if (!menu.hidden) setMenu(false);
  });

  // Remember the chosen language, as the main site header does
  $$('[data-sc-lang]', header).forEach(function (a) {
    a.addEventListener('click', function () {
      try { localStorage.setItem('italo_lang_preference', a.dataset.scLang); } catch (err) { /* storage blocked */ }
    });
  });

  // Signed-in visitors get a dashboard button
  if (document.cookie.indexOf('italostudy_logged_in=true') !== -1) {
    var tr = document.documentElement.lang === 'tr';
    $$('[data-sc-login]').forEach(function (a) { a.href = 'https://app.italostudy.com/'; });
    $$('[data-sc-login-label]').forEach(function (s) { s.textContent = tr ? 'Panelim' : 'Dashboard'; });
    $$('[data-sc-login-short]').forEach(function (s) { s.textContent = tr ? 'Panel' : 'App'; });
  }

  $$('[data-sc-year]').forEach(function (s) { s.textContent = new Date().getFullYear(); });

  // Section list beside the text on the full-width guide pages
  var toc = $$('.toc a');
  if (toc.length && window.IntersectionObserver) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) toc.forEach(function (a) { a.classList.toggle('is-on', a.hash === '#' + e.target.id); });
      });
    }, { rootMargin: '-20% 0px -70% 0px' });
    toc.forEach(function (a) { var s = document.getElementById(a.hash.slice(1)); if (s) spy.observe(s); });
  }
  if (!header.querySelector('.sc-tabs')) return;

  // Section tabs and reading progress
  var tabs = $$('[data-sc-tab]', header);
  var strip = header.querySelector('.sc-tabs');
  var bar = header.querySelector('[data-sc-progress]');
  var side = document.querySelector('[data-sc-side]');
  var active = null;
  var queued = false;
  function update() {
    queued = false;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, window.scrollY / max) : 0) + ')';
    var current = tabs[0];
    tabs.forEach(function (t) {
      var section = document.getElementById(t.dataset.scTab);
      if (section && section.getBoundingClientRect().top <= 170) current = t;
    });
    if (current === active) return;
    active = current;
    tabs.forEach(function (t) {
      t.classList.toggle('is-active', t === active);
      if (t === active) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current');
    });
    strip.scrollTo({ left: active.offsetLeft - strip.offsetLeft - 24 });
  }
  // A sidebar taller than the window scrolls to its end before it sticks
  function placeSide() {
    if (side) side.style.setProperty('--sc-side-top', Math.min(152, window.innerHeight - side.offsetHeight - 24) + 'px');
  }
  function queue() { if (!queued) { queued = true; requestAnimationFrame(update); } }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', function () { placeSide(); queue(); });
  window.addEventListener('load', placeSide);
  placeSide();
  update();
})();
