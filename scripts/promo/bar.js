var root = document.documentElement;
var bar = document.getElementById('promo');
var CLOSED = 'italostudy_promo_closed';
var CHECKED = 'italostudy_promo_checked';
var DAY = 864e5;
var get = function (k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
var set = function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) { /* storage blocked */ } };
var hide = function () { root.classList.add('promo-off'); root.style.removeProperty('--promo-y'); };
var track = function (name) { if (window.gtag) window.gtag('event', name, { promotion_id: '__CODE__', creative_slot: 'top_bar' }); };

var closed = get(CLOSED);
var checked = get(CHECKED);
var fresh = checked && checked.code === '__CODE__' && Date.now() - checked.at < DAY / 4;
if ((closed && closed.code === '__CODE__' && Date.now() - closed.at < DAY) || (fresh && !checked.ok)) hide();
else start();

function start() {
  var $ = function (s) { return bar.querySelector(s); };
  var list = $('.promo-m ul');
  var path = location.pathname;
  var copy = 'Copy', done = 'Copied', said = '__CODE__ copied. Paste it at checkout.';

  // The Italian and Turkish homepages
  var lang = (path.match(/^\/(it|tr)(?=\/|$)/) || [])[1];
  if (lang) {
    var t = {
      it: ['Sconto __PERCENT__%', 'su ogni <a href="/pricing">piano</a> e <a href="/courses">corso</a>', 'Copia', 'Copiato', '__CODE__ copiato. Incollalo al pagamento.'],
      tr: ['%__PERCENT__ indirim', 'her <a href="/pricing">plan</a> ve <a href="/courses">kursta</a>', 'Kopyala', 'Alındı', '__CODE__ kopyalandı. Ödemede yapıştırın.'],
    }[lang];
    bar.lang = lang;
    $('.promo-t b').textContent = t[0];
    $('.promo-t span').innerHTML = t[1];
    copy = t[2]; done = t[3]; said = t[4];
    $('.promo-k em').textContent = copy;
    list.querySelectorAll('a').forEach(function (a) { a.lastChild.textContent = a.dataset[lang]; });
  }

  // Lead with the exam the page is about
  if (/imat/.test(path) && !/cent/.test(path)) {
    list.querySelectorAll('[data-x=cents]').forEach(function (li) { list.appendChild(li); });
  }

  if (/bocconi/.test(path)) {
    list.querySelectorAll('li:not([data-x=bocconi])').forEach(function (li) { list.appendChild(li); });
  }

  // A second copy closes the loop. Search engines and screen readers get one.
  var lane = list.parentNode;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var twin = list.cloneNode(true);
    twin.setAttribute('aria-hidden', 'true');
    twin.querySelectorAll('a').forEach(function (a) { a.tabIndex = -1; });
    lane.appendChild(twin);
    lane.style.setProperty('--t', Math.round(list.offsetWidth / 38) + 's');
    lane.classList.add('go');
  }

  // Move the fixed header with the bar, and rest the animation once it is off screen
  var last = -1, h = bar.offsetHeight;
  var place = function () {
    var y = Math.min(h, Math.max(0, h - window.scrollY));
    if (y === last) return;
    if (!y !== !last || last < 0) lane.classList.toggle('rest', !y);
    last = y;
    root.style.setProperty('--promo-y', y + 'px');
  };
  addEventListener('scroll', place, { passive: true });
  addEventListener('resize', function () { h = bar.offsetHeight; place(); });

  var key = $('.promo-k'), stub = key.lastChild, timer;
  key.onclick = function () {
    var ok = function () {
      key.classList.add('on');
      stub.textContent = done;
      $('.promo-s').textContent = said;
      track('select_promotion');
      clearTimeout(timer);
      timer = setTimeout(function () { key.classList.remove('on'); stub.textContent = copy; $('.promo-s').textContent = ''; }, 2600);
    };
    var old = function () {
      var i = document.createElement('input');
      i.value = '__CODE__';
      bar.appendChild(i); i.select();
      try { if (document.execCommand('copy')) ok(); } catch (e) { /* no clipboard: the code is on screen */ }
      i.remove(); key.focus();
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText('__CODE__').then(ok, old);
    else old();
  };

  $('.promo-x').onclick = function () {
    set(CLOSED, { code: '__CODE__', at: Date.now() });
    removeEventListener('scroll', place);
    hide();
  };

  // Turn the coupon off in the admin panel and the bar goes away by itself
  if (!fresh) addEventListener('load', function () {
    setTimeout(function () {
      var k = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Imp5amhwcXRxYnd0eHhnaWp4ZXRxIiwicm9sZSI6ImFub24iLCJpYXQiOjE3Njc2MTgyNjUsImV4cCI6MjA4MzE5NDI2NX0.5HaHhfgPQbIRKmHZE61ggrtj-lKi5JlBU9tsOfQ_d3c';
      fetch('https://jyjhpqtqbwtxxgijxetq.supabase.co/rest/v1/rpc/validate_coupon', {
        method: 'POST',
        headers: { apikey: k, 'content-type': 'application/json' },
        body: '{"code_input":"__CODE__"}',
      }).then(function (r) { return r.ok ? r.json() : Promise.reject(); }).then(function (c) {
        var ok = c.valid === true && c.discount_type === 'percent' && +c.discount_value === __PERCENT__;
        set(CHECKED, { code: '__CODE__', at: Date.now(), ok: ok });
        if (!ok) { removeEventListener('scroll', place); hide(); }
      }).catch(function () { /* offline: keep the bar */ });
    }, 1500);
  });
}
