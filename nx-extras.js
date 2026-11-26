/* =====================================================================
   NEWTRI extras layer - load AFTER script.js and your animation file
   ===================================================================== */
(function () {
  'use strict';

  var CFG = {
    loader: true,         // opening curtain with the NEWTRI name
    magnetic: true,       // buttons lean toward the mouse
    ripple: true,         // water ripple when a button is clicked
    spotlight: true,      // glow that follows the mouse across cards
    wordHeadings: true,   // section headings rise word by word + a line that draws under them
    parallax: true,       // background glows drift at a different speed when scrolling
    marqueeBoost: true,   // college strip speeds up while you scroll
    dots: true,           // dot menu on the right edge (taken from your top menu)
    loaderOnce: false     // true = the curtain plays only once per browser visit
  };

  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function safe(fn) { try { fn(); } catch (err) { if (window.console) console.error('NEWTRI extras:', err); } }

  try { curtain(); } catch (err) { root.classList.remove('nx-loading'); }
  [magnetic, ripple, spotlight, wordHeadings, parallax, marqueeBoost, dots].forEach(safe);

  /* ---------- 1. opening curtain ---------- */
  function curtain() {
    if (!CFG.loader || reduce) { root.classList.remove('nx-loading'); return; }
    try { if (CFG.loaderOnce && sessionStorage.getItem('nxCurtain')) { root.classList.remove('nx-loading'); return; } } catch (e) {}
    root.classList.add('nx-loading');

    var el = document.createElement('div');
    el.id = 'nxCurtain';
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML = '<div class="nx-cp nx-cl"></div><div class="nx-cp nx-cr"></div>' +
      '<div class="nx-cmid"><div class="nx-cname">' +
      'NEWTRI'.split('').map(function (c, i) { return '<span style="--k:' + i + '">' + c + '</span>'; }).join('') +
      '</div><div class="nx-csub">TECHNOLOGIES</div><div class="nx-cbar"><i></i></div></div>';
    document.body.appendChild(el);

    var t0 = performance.now(), MIN = 2100, done = false;
    function open() {
      if (done) return; done = true;
      el.classList.add('nx-open');
      root.classList.remove('nx-loading');
      try { sessionStorage.setItem('nxCurtain', '1'); } catch (e) {}
      setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 1300);
    }
    function ready() { setTimeout(open, Math.max(0, MIN - (performance.now() - t0))); }
    if (document.readyState === 'complete') ready(); else window.addEventListener('load', ready, { once: true });
    setTimeout(open, 4000);   // safety: never keep visitors waiting
  }

  /* ---------- 2. magnetic buttons ---------- */
  function magnetic() {
    if (!CFG.magnetic || !fine || reduce) return;
    var cur = null;
    document.addEventListener('pointermove', function (e) {
      var b = e.target.closest ? e.target.closest('.btn') : null;
      if (b !== cur) { if (cur) cur.style.translate = ''; cur = b; }
      if (!b || b.disabled) return;
      var r = b.getBoundingClientRect();
      var dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      b.style.translate = (dx * 14) + 'px ' + (dy * 10) + 'px';
    });
    root.addEventListener('mouseleave', function () { if (cur) { cur.style.translate = ''; cur = null; } });
  }

  /* ---------- 3. ripple on click ---------- */
  function ripple() {
    if (!CFG.ripple || reduce) return;
    document.addEventListener('pointerdown', function (e) {
      var b = e.target.closest ? e.target.closest('.btn') : null;
      if (!b || b.disabled) return;
      var r = b.getBoundingClientRect(), d = Math.max(r.width, r.height) * 2.2;
      var s = document.createElement('span');
      s.className = 'nx-ripple';
      s.style.cssText = 'width:' + d + 'px;height:' + d + 'px;left:' + (e.clientX - r.left - d / 2) + 'px;top:' + (e.clientY - r.top - d / 2) + 'px';
      b.appendChild(s);
      s.addEventListener('animationend', function () { if (s.parentNode) s.parentNode.removeChild(s); });
    });
  }

  /* ---------- 4. spotlight glow ---------- */
  function spotlight() {
    if (!CFG.spotlight || !fine || reduce) return;
    var SEL = '.offer-card,.why-card,.trainer-card,.course-card,.institution-card,.faq-item,.contact-card';
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest ? e.target.closest(SEL) : null;
      if (!c) return;
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }, { passive: true });
  }

  /* ---------- 5. headings: word by word + line ---------- */
  function wordHeadings() {
    if (!CFG.wordHeadings || reduce) return;
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (en) {
      en.forEach(function (x) { x.target.classList.toggle('nx-wh-in', x.isIntersecting); });
    }, { threshold: [0, 0.6] }) : null;
    document.querySelectorAll('.section-head h2, .about-grid h2, .colleges-panel h2, .verify-panel h2').forEach(function (h) {
      if (h.dataset.nxWh) return;
      var text = h.textContent.replace(/\s+/g, ' ').trim();
      if (!text) return;
      h.dataset.nxWh = '1';
      h.setAttribute('aria-label', text);
      h.innerHTML = text.split(' ').map(function (w, i) {
        return '<span class="nx-w" aria-hidden="true"><span style="--wi:' + i + '">' + esc(w) + '</span></span>';
      }).join(' ');
      h.classList.add('nx-wh');
      if (io) io.observe(h); else h.classList.add('nx-wh-in');
    });
  }

  /* ---------- 6. parallax glows ---------- */
  function parallax() {
    if (!CFG.parallax || reduce) return;
    var b1 = document.querySelector('.nx-blob.b1'), b2 = document.querySelector('.nx-blob.b2'), tick = false;
    if (!b1 && !b2) return;
    function go() {
      var y = window.scrollY;
      if (y < 1400) {
        if (b1) b1.style.translate = '0 ' + (y * 0.22) + 'px';
        if (b2) b2.style.translate = '0 ' + (-y * 0.14) + 'px';
      }
      tick = false;
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(go); } }, { passive: true });
  }

  /* ---------- 7. college strip speeds up while scrolling ---------- */
  function marqueeBoost() {
    if (!CFG.marqueeBoost || reduce) return;
    var track = document.querySelector('.nx-track');
    if (!track || !track.getAnimations) return;
    var anim = null, boost = 0, last = window.scrollY, running = false;
    function get() {
      if (!anim) anim = track.getAnimations().filter(function (a) { return a.animationName === 'nxScroll'; })[0] || null;
      return anim;
    }
    function loop() {
      var a = get();
      boost *= 0.93;
      if (boost < 0.02) { boost = 0; if (a) a.playbackRate = 1; running = false; return; }
      if (a) a.playbackRate = 1 + boost;
      requestAnimationFrame(loop);
    }
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      boost = Math.min(10, boost + Math.abs(y - last) * 0.06); last = y;
      if (!running) { running = true; requestAnimationFrame(loop); }
    }, { passive: true });
  }

  /* ---------- 8. dot menu on the right edge ---------- */
  function dots() {
    if (!CFG.dots) return;
    var links = [].slice.call(document.querySelectorAll('.primary-nav > a[href^="#"]'));
    if (links.length < 2) return;
    var nav = document.createElement('nav'), map = {};
    nav.id = 'nxDots';
    nav.setAttribute('aria-label', 'Page sections');
    links.forEach(function (l) {
      var id = (l.getAttribute('href') || '').slice(1), sec = id && document.getElementById(id);
      if (!sec || sec.offsetHeight < 40) return;          // skip empty sections
      var label = l.textContent.trim(), a = document.createElement('a');
      a.href = '#' + id; a.setAttribute('aria-label', label);
      a.innerHTML = '<span>' + esc(label) + '</span>';
      nav.appendChild(a); map[id] = a;
    });
    if (!nav.children.length) return;
    document.body.appendChild(nav);

    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (en) {
        en.forEach(function (x) {
          if (!x.isIntersecting) return;
          Object.keys(map).forEach(function (k) { map[k].classList.toggle('on', k === x.target.id); });
        });
      }, { rootMargin: '-45% 0px -50% 0px' });
      Object.keys(map).forEach(function (id) { io.observe(document.getElementById(id)); });
    }
    var hv = document.getElementById('homeView');           // hide the dots on trainer / portfolio pages
    if (hv && 'MutationObserver' in window) {
      var sync = function () { nav.style.display = hv.hidden ? 'none' : ''; };
      new MutationObserver(sync).observe(hv, { attributes: true, attributeFilter: ['hidden'] });
      sync();
    }
  }
})();