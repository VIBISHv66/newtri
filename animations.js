/* =====================================================================
   NEWTRI effects v3 - ONE JS FILE (load at the end of <body>, after script.js)
   ===================================================================== */

/* ---------- YOUR DATA ---------- */
// var NX_COLLEGES = [
//   'Amrita Institute of Technology, Nagercoil', 'Dr.MGR Educational & Research Institue, Chennai','Government College of Engineering, Theni', 'Sri Krishna Arts and Science College',
//   'Sasurie College of Engineering', 'PSG Polytechnic College', 'Sri Ramakrishna Polytechnic College', 'Nanjai Lingammal Polytechnic College',
//   'Sri Krishna Institute of Technology', 'Arunai Engineering College', 'Varuvan Vadivelan Institute of Technology',
//   'Bharath Niketan Engineering College', 'Jayalakshmi College of Engineering', 'SCAD College of Engineering',
//   'PSN College of Engineering & Technology', 'Holy Cross College of Engineering', 'Dr. G.U. Pope College of Engineering',
//   'Sankara Polytechnic College', 'Bharathiyar University'
// ];
var NX_EXTRA_STATS = [];   // e.g. { label: 'Students trained', value: 5000, suffix: '+' }

(function () {
  'use strict';

  var CFG = {
    loader: true,        // opening curtain
    hero: true,          // headline rises line by line with the moving blue colour sweep
    sectionFx: true,     // sections arrive with big entrances
    replay: true,        // sections play again every time you scroll back to them
    tilt: true,          // cards tilt in 3D toward the mouse
    cursorGlow: true,    // soft blue light follows the mouse
    progress: true,      // blue scroll progress bar at the top
    magnetic: true, ripple: true, spotlight: true, wordHeadings: true,
    parallax: true, marquee: true, marqueeBoost: true, stats: true, dots: true,
    heroNet: true,        // moving blue network of dots behind the hero (reacts to the mouse)
    stripPosition: 'after-home',   // 'after-home' (default, right below Home) | 'before-home' | 'about-after'
    loaderOnce: false
  };

  /* entrance per section id. Options:
     left right up round spiral flip zoom diagonal swing cube fold skew rise3d drop blur */
  var SECTION_FX = {
    about: 'left', programs: 'round', why: 'rise3d', courses: 'up', internships: 'up', internship: 'up',
    colleges: 'right', institutions: 'right', trainers: 'swing',
    verify: 'fold', faq: 'zoom', contact: 'drop'
  };
  var ALIAS = { curtain: 'fold', window: 'zoom', blinds: 'skew' };
  var FX_CYCLE = ['left', 'round', 'right', 'rise3d', 'swing', 'zoom', 'fold', 'diagonal', 'flip', 'skew', 'spiral', 'cube', 'blur'];
  /* sentence shown above the running colleges ( <mark> = the highlighted part ) */
  var STRIP_LEAD = 'Our trainers have <mark>handled real projects</mark> in these colleges';
  var SKIP_IDS = ['home', 'hero', 'top'];
  var KIDS = '.offer-card,.why-card,.trainer-card,.course-card,.institution-card,.faq-item,.contact-card,.nx-stat';
  var CARDS = '.offer-card,.why-card,.trainer-card,.course-card,.institution-card';

  var root = document.documentElement;
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var fine = window.matchMedia && matchMedia('(hover: hover) and (pointer: fine)').matches;

  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function safe(fn) { try { fn(); } catch (err) { if (window.console) console.error('NEWTRI effects:', fn.name, err); } }

  try { curtain(); } catch (err) { root.classList.remove('nx-loading'); }
  [hero, heroNet, blobs, marquee, stats, sectionFx, magnetic, ripple, spotlight, tilt, cursorGlow, progress,
    wordHeadings, parallax, dots].forEach(safe);

  /* ---------- opening curtain ---------- */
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
    setTimeout(open, 4000);
  }

  /* ---------- HERO: headline can never disappear (solid colours + JS-driven entrance) ---------- */
  function isOpaque(c) {
    var m = String(c).match(/rgba?\(([^)]+)\)/);
    if (!m) return false;
    var p = m[1].split(',');
    return p.length < 4 || parseFloat(p[3]) > 0.5;
  }
  function hero() {
    if (!CFG.hero) return;
    var h = document.querySelector('.hero h1, #home h1, main h1') || document.querySelector('h1');
    if (!h || h.dataset.nxHero) return;
    h.dataset.nxHero = '1';
    var text = h.textContent.replace(/\s+/g, ' ').trim();
    var parts = text.match(/[^.!?]+[.!?]*/g) || [text];
    var base = getComputedStyle(h).color;
    if (!isOpaque(base)) base = '#0B2F6B';
    h.setAttribute('aria-label', text);
    h.innerHTML = parts.map(function (p, i) {
      var t = p.trim(), last = i === parts.length - 1;
      return '<span class="nxh-l ' + (last ? 'nxh-blue' : 'nxh-hl') + '" data-t="' + esc(t).replace(/"/g, '&quot;') +
        '" aria-hidden="true">' + esc(t) + '</span>';
    }).join('');
    var lines = [].slice.call(h.querySelectorAll('.nxh-l'));
    lines.forEach(function (l) {
      var col = l.classList.contains('nxh-blue') ? '#1E6FE0' : base;
      l.style.setProperty('color', col, 'important');
      l.style.setProperty('-webkit-text-fill-color', col, 'important');
      l.style.setProperty('background', 'none', 'important');
    });
    if (reduce) return;

    var wait = root.classList.contains('nx-loading') ? 2000 : 150;       // wait for the curtain
    var ease = 'cubic-bezier(.2,.8,.2,1)';
    if (lines[0] && lines[0].animate) {
      lines.forEach(function (l, i) {
        l.animate([{ opacity: 0, transform: 'translateY(46px) scale(.98)', filter: 'blur(10px)' },
                   { opacity: 1, transform: 'none', filter: 'blur(0px)' }],
                  { duration: 1100, delay: wait + i * 170, easing: ease, fill: 'backwards' });
      });
    }
    if (fine) {                                                          // blue appears under the cursor on lines 1-2
      var hl = lines.filter(function (l) { return l.classList.contains('nxh-hl'); });
      document.addEventListener('pointermove', function (e) {
        hl.forEach(function (l) {
          var r = l.getBoundingClientRect();
          l.style.setProperty('--cx', (e.clientX - r.left) + 'px');
          l.style.setProperty('--cy', (e.clientY - r.top) + 'px');
        });
      }, { passive: true });
      root.addEventListener('mouseleave', function () {
        hl.forEach(function (l) { l.style.setProperty('--cx', '-700px'); l.style.setProperty('--cy', '-700px'); });
      });
    }
    var col = h.parentElement;
    if (col && col.animate) {
      [].slice.call(col.children).forEach(function (k, i) {              // badge, paragraph, buttons rise in after the headline
        if (k === h || k.tagName === 'SCRIPT' || k.tagName === 'STYLE') return;
        k.animate([{ opacity: 0, transform: 'translateY(30px)' }, { opacity: 1, transform: 'none' }],
                  { duration: 900, delay: wait + 250 + i * 140, easing: ease, fill: 'backwards' });
      });
      var vis = col.nextElementSibling;                                  // hero picture card floats gently
      if (vis && vis.animate) {
        vis.animate([{ opacity: 0, transform: 'translateX(60px) scale(.95)' }, { opacity: 1, transform: 'none' }],
                    { duration: 1200, delay: wait + 300, easing: ease, fill: 'backwards' });
        vis.animate([{ translate: '0 0' }, { translate: '0 -12px' }, { translate: '0 0' }],
                    { duration: 6500, delay: wait + 1600, iterations: Infinity, easing: 'ease-in-out' });
      }
    }
  }

  /* ---------- hero: moving network of blue dots that reacts to the mouse ---------- */
  function heroNet() {
    if (!CFG.heroNet || reduce) return;
    var hero = findHero();
    if (!hero) return;
    var cv = document.createElement('canvas');
    cv.className = 'nx-net'; cv.setAttribute('aria-hidden', 'true');
    if (getComputedStyle(hero).position === 'static') hero.style.position = 'relative';
    hero.style.isolation = 'isolate';
    hero.insertBefore(cv, hero.firstChild);
    var ctx = cv.getContext('2d'), dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 0, H = 0, pts = [], mx = -999, my = -999, on = true, raf = 0;

    function size() {
      var r = hero.getBoundingClientRect();
      W = r.width; H = r.height;
      cv.width = Math.max(1, W * dpr); cv.height = Math.max(1, H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(80, Math.max(26, W * H / 15000)));
      while (pts.length < n) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .38, vy: (Math.random() - .5) * .38, r: 1.3 + Math.random() * 1.7 });
      pts.length = n;
    }
    function frame() {
      raf = 0;
      if (!on || document.hidden) return;
      ctx.clearRect(0, 0, W, H);
      var i, j, p, q, dx, dy, d, L = 130;
      for (i = 0; i < pts.length; i++) {
        p = pts[i];
        p.x += p.vx; p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
        dx = mx - p.x; dy = my - p.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 150 && d > 1) { p.x += dx / d * 0.35; p.y += dy / d * 0.35; }       // dots drift toward the cursor
        for (j = i + 1; j < pts.length; j++) {
          q = pts[j]; dx = p.x - q.x; dy = p.y - q.y; d = Math.sqrt(dx * dx + dy * dy);
          if (d < L) { ctx.strokeStyle = 'rgba(30,111,224,' + (0.26 * (1 - d / L)) + ')'; ctx.lineWidth = 1; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(q.x, q.y); ctx.stroke(); }
        }
        dx = mx - p.x; dy = my - p.y; d = Math.sqrt(dx * dx + dy * dy);
        if (d < 170) { ctx.strokeStyle = 'rgba(25,184,255,' + (0.55 * (1 - d / 170)) + ')'; ctx.lineWidth = 1.2; ctx.beginPath(); ctx.moveTo(p.x, p.y); ctx.lineTo(mx, my); ctx.stroke(); }
        ctx.fillStyle = 'rgba(25,184,255,.55)'; ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, 6.2832); ctx.fill();
      }
      raf = requestAnimationFrame(frame);
    }
    function kick() { if (!raf && on) raf = requestAnimationFrame(frame); }
    size();
    window.addEventListener('resize', size);
    hero.addEventListener('pointermove', function (e) { var r = hero.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; }, { passive: true });
    hero.addEventListener('pointerleave', function () { mx = my = -999; });
    document.addEventListener('visibilitychange', kick);
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { on = en[0].isIntersecting; kick(); }).observe(hero);
    }
    kick();
  }

  /* ---------- background glows ---------- */
  function blobs() {
    if (!CFG.parallax || reduce || document.querySelector('.nx-blob')) return;
    ['b1', 'b2'].forEach(function (c) {
      var d = document.createElement('div');
      d.className = 'nx-blob ' + c;
      d.setAttribute('aria-hidden', 'true');
      document.body.appendChild(d);
    });
  }

  function topLevel(el) {                                  // climb to the full-width block that sits inside <main>/<body>
    while (el.parentElement && el.parentElement.tagName !== 'MAIN' && el.parentElement.tagName !== 'BODY' &&
           el.parentElement.id !== 'homeView') el = el.parentElement;
    return el;
  }
  function findHero() {
    var el = document.getElementById('home') || document.querySelector('.hero, section.hero, header.hero');
    if (!el) { var h = document.querySelector('h1'); el = h && (h.closest('section') || h.parentElement); }
    return el ? topLevel(el) : null;
  }
  function findAbout() {
    var el = document.getElementById('about') || document.querySelector('[id*="about" i],section[class*="about" i]');
    return el ? topLevel(el) : null;
  }

  /* ---------- college strip: full page width, runs from one end to the other ---------- */
  var marqueeAnims = [];
  function marquee() {
    if (!CFG.marquee || !window.NX_COLLEGES || !NX_COLLEGES.length) return;

    // remove an old strip that sat under the hero buttons
    [].forEach.call(document.querySelectorAll('.nx-track'), function (t) {
      var w = t.closest('.nx-marquee') || t.parentNode;
      if (w && w.parentNode) w.parentNode.removeChild(w);
    });

    var strip = document.createElement('section');
    strip.className = 'nx-strip';
    strip.id = 'nx-strip';
    strip.setAttribute('aria-label', 'Partner colleges');
    strip.innerHTML = '<p class="nx-strip-lead">' + STRIP_LEAD + '</p>' +
      '<div class="nx-marquee"><div class="nx-track"></div></div>' +
      '<div class="nx-marquee"><div class="nx-track"></div></div>';

    strip.style.cssText = 'position:relative;width:100vw;margin-left:calc(50% - 50vw);overflow:hidden;padding:26px 0 12px';
    [].forEach.call(strip.querySelectorAll('.nx-marquee'), function (m) { m.style.cssText = 'overflow:hidden;width:100%;margin-bottom:14px'; });
    [].forEach.call(strip.querySelectorAll('.nx-track'), function (t) { t.style.cssText = 'display:flex;gap:14px;width:max-content'; });

    var anchor = CFG.stripPosition === 'about-after' ? findAbout() : findHero();      // default: right below the Home section
    var target = anchor || findAbout();
    if (target && target.parentNode) {
      target.parentNode.insertBefore(strip, CFG.stripPosition === 'before-home' ? target : target.nextSibling);
      if (window.console) console.info('NEWTRI: college strip placed next to', target);
    } else {
      var foot = document.querySelector('footer');
      if (foot && foot.parentNode) foot.parentNode.insertBefore(strip, foot); else document.body.appendChild(strip);
    }

    var tracks = [].slice.call(strip.querySelectorAll('.nx-track'));
    tracks.forEach(function (track, row) {
      var list = NX_COLLEGES.slice();
      if (row === 1) list = list.slice(Math.floor(list.length / 2)).concat(list.slice(0, Math.floor(list.length / 2)));
      var html = '';
      for (var r = 0; r < 2; r++) {
        list.forEach(function (n) { html += '<span class="nx-chip"' + (r ? ' aria-hidden="true"' : '') + '>' + esc(n) + '</span>'; });
      }
      track.innerHTML = html;
      if (reduce || !track.animate) return;
      var anim = track.animate([{ transform: 'translateX(0)' }, { transform: 'translateX(-50%)' }],
        { duration: NX_COLLEGES.length * 3200, iterations: Infinity, easing: 'linear', direction: row === 1 ? 'reverse' : 'normal' });
      marqueeAnims.push(anim);
    });
    /* order: the sentence appears and gets highlighted first, THEN the colleges start to run */
    var started = false;
    if (reduce || !marqueeAnims.length) { strip.classList.add('nx-lit'); started = true; }
    else {
      strip.classList.add('nx-pre');
      marqueeAnims.forEach(function (a) { a.pause(); });
      var start = function () {
        if (started) return; started = true;
        strip.classList.add('nx-lit');
        setTimeout(function () { marqueeAnims.forEach(function (a) { a.play(); }); }, 1600);
      };
      if ('IntersectionObserver' in window) {
        var sio = new IntersectionObserver(function (en) {
          en.forEach(function (x) { if (x.isIntersecting) { start(); sio.disconnect(); } });
        }, { threshold: 0.3 });
        sio.observe(strip);
      } else start();
    }
    strip.addEventListener('mouseenter', function () { marqueeAnims.forEach(function (a) { a.pause(); }); });
    strip.addEventListener('mouseleave', function () { if (started) marqueeAnims.forEach(function (a) { a.play(); }); });

    if (CFG.marqueeBoost && marqueeAnims.length) {           // faster while scrolling
      var boost = 0, last = window.scrollY, running = false;
      var loop = function () {
        boost *= 0.93;
        if (boost < 0.02) { boost = 0; marqueeAnims.forEach(function (a) { a.playbackRate = 1; }); running = false; return; }
        marqueeAnims.forEach(function (a) { a.playbackRate = 1 + boost; });
        requestAnimationFrame(loop);
      };
      window.addEventListener('scroll', function () {
        var y = window.scrollY;
        boost = Math.min(10, boost + Math.abs(y - last) * 0.06); last = y;
        if (!running) { running = true; requestAnimationFrame(loop); }
      }, { passive: true });
    }
  }

  /* ---------- extra stats (count up) ---------- */
  function stats() {
    if (!CFG.stats || !window.NX_EXTRA_STATS || !NX_EXTRA_STATS.length) return;
    var host = document.getElementById('nx-strip') || document.querySelector('main');
    if (!host) return;
    var box = document.createElement('div');
    box.className = 'nx-stats';
    box.innerHTML = NX_EXTRA_STATS.map(function (s) {
      return '<div class="nx-stat"><b data-to="' + (+s.value || 0) + '" data-suf="' + esc(s.suffix || '') + '">0' + esc(s.suffix || '') +
        '</b><span>' + esc(s.label || '') + '</span></div>';
    }).join('');
    host.appendChild(box);
    function run(b) {
      var to = +b.dataset.to, suf = b.dataset.suf, t0 = performance.now(), dur = 1800;
      (function step(now) {
        var p = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - p, 3);
        b.textContent = Math.round(to * e).toLocaleString() + suf;
        if (p < 1) requestAnimationFrame(step);
      })(t0);
    }
    var bs = [].slice.call(box.querySelectorAll('b'));
    if (reduce || !('IntersectionObserver' in window)) { bs.forEach(function (b) { b.textContent = (+b.dataset.to).toLocaleString() + b.dataset.suf; }); return; }
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) { run(x.target); io.unobserve(x.target); } });
    }, { threshold: 0.5 });
    bs.forEach(function (b) { io.observe(b); });
  }

  /* ---------- SECTION ENTRANCES ---------- */
  function getSections() {
    var seen = {}, out = [];
    function add(el) {
      if (!el || !el.id || seen[el.id] || SKIP_IDS.indexOf(el.id) > -1) return;
      if (el.tagName === 'NAV' || el.tagName === 'HEADER' || el.tagName === 'FOOTER') return;
      seen[el.id] = 1; out.push(el);
    }
    [].forEach.call(document.querySelectorAll('.primary-nav a[href^="#"]'), function (a) {
      var id = (a.getAttribute('href') || '').slice(1);
      if (id) add(document.getElementById(id));
    });
    [].forEach.call(document.querySelectorAll('main > section[id], #homeView > section[id]'), add);
    return out.filter(function (el) {                      // a section inside another section is not animated on its own
      return !out.some(function (o) { return o !== el && o.contains(el); });
    });
  }
  function pageTop(el) { var y = 0; while (el) { y += el.offsetTop; el = el.offsetParent; } return y; }   // ignores transforms

  function sectionFx() {
    if (!CFG.sectionFx || reduce) return;
    var secs = getSections();
    if (!secs.length) return;
    var lock = {}, timers = {}, ticking = false;

    function tag(s) {                                          // also catches cards added later by your script.js
      [].forEach.call(s.querySelectorAll(KIDS), function (k, j) {
        if (k.classList.contains('nx-kid')) return;
        k.classList.add('nx-kid', 'k' + ((j + (s.__nxi || 0)) % 6));
        k.style.setProperty('--i', Math.min(j, 10));
      });
    }
    secs.forEach(function (s, i) {
      var fx = SECTION_FX[s.id] || FX_CYCLE[i % FX_CYCLE.length];
      fx = ALIAS[fx] || fx;
      s.__nxi = i;
      s.classList.add('nx-sec', 'fx-' + fx);
      tag(s);
      if ('MutationObserver' in window) {
        var pending = false;
        new MutationObserver(function () {
          if (pending) return; pending = true;
          setTimeout(function () { pending = false; tag(s); }, 60);
        }).observe(s, { childList: true, subtree: true });
      }
    });
    root.classList.add('nx-js');

    function show(s) {
      if (s.classList.contains('nx-in')) return;
      s.classList.add('nx-in');
      clearTimeout(timers[s.id]);
      timers[s.id] = setTimeout(function () { s.classList.add('nx-done'); }, 5000);
    }
    function hide(s) { clearTimeout(timers[s.id]); s.classList.remove('nx-in', 'nx-done', 'nx-force'); }

    function check() {
      ticking = false;
      var y = window.scrollY || window.pageYOffset, vh = window.innerHeight;
      secs.forEach(function (s) {
        if (lock[s.id]) return;
        var top = pageTop(s), bottom = top + s.offsetHeight;
        if (top < y + vh * 0.72 && bottom > y + vh * 0.05) show(s);
        else if (CFG.replay && (top >= y + vh * 1.15 || bottom <= y - vh * 0.15)) hide(s);   // fully away -> ready to play again
      });
    }
    function req() { if (!ticking) { ticking = true; requestAnimationFrame(check); } }
    window.addEventListener('scroll', req, { passive: true });
    window.addEventListener('resize', req);
    window.addEventListener('load', req);
    setTimeout(check, 50); setTimeout(check, 1500); setTimeout(check, 3500);
    setInterval(function () { if (!document.hidden) check(); }, 500);            // catches layout changes

    /* failsafe: if something ends up invisible after its entrance, force it visible */
    setInterval(function () {
      if (document.hidden) return;
      var vh = window.innerHeight;
      secs.forEach(function (s) {
        if (!s.classList.contains('nx-done')) return;
        if (parseFloat(getComputedStyle(s).opacity) < 0.1) s.classList.add('nx-force');
        [].forEach.call(s.querySelectorAll('.nx-kid'), function (k) {
          var kr = k.getBoundingClientRect();
          if (kr.bottom > 0 && kr.top < vh && parseFloat(getComputedStyle(k).opacity) < 0.1) {
            k.style.setProperty('opacity', '1', 'important');
            k.style.setProperty('transform', 'none', 'important');
          }
        });
      });
    }, 900);

    function settle(cb) {
      var t = 0;
      function done() { window.removeEventListener('scroll', onScroll); cb(); }
      function onScroll() { clearTimeout(t); t = setTimeout(done, 160); }
      window.addEventListener('scroll', onScroll, { passive: true });
      t = setTimeout(done, 220);
    }
    document.addEventListener('click', function (e) {          // menu / dot click replays the entrance on arrival
      var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
      if (!a) return;
      var id = (a.getAttribute('href') || '').slice(1), t = id && document.getElementById(id);
      var s = t && (t.classList.contains('nx-sec') ? t : t.closest('.nx-sec'));   // links to a part inside a section replay that section
      if (!s) return;
      lock[s.id] = true; hide(s);
      settle(function () { lock[s.id] = false; void s.offsetWidth; show(s); setTimeout(req, 50); });
    });
  }

  /* ---------- 3D tilt on cards ---------- */
  function tilt() {
    if (!CFG.tilt || !fine || reduce) return;
    var cur = null;
    function reset(c) { if (c) c.style.transform = ''; }
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest ? e.target.closest(CARDS) : null;
      if (c !== cur) { reset(cur); cur = c; }
      if (!c) return;
      var sec = c.closest('.nx-sec');
      if (sec && !sec.classList.contains('nx-done')) return;       // wait until the entrance is finished
      var r = c.getBoundingClientRect(), px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      c.style.transform = 'perspective(900px) rotateX(' + (-py * 7) + 'deg) rotateY(' + (px * 9) + 'deg) translateY(-4px)';
    }, { passive: true });
    root.addEventListener('mouseleave', function () { reset(cur); cur = null; });
  }

  /* ---------- soft light following the mouse ---------- */
  function cursorGlow() {
    if (!CFG.cursorGlow || !fine || reduce) return;
    var g = document.createElement('div');
    g.id = 'nxCursor'; g.setAttribute('aria-hidden', 'true');
    document.body.appendChild(g);
    var x = innerWidth / 2, y = innerHeight / 2, tx = x, ty = y, run = false;
    function loop() {
      x += (tx - x) * 0.12; y += (ty - y) * 0.12;
      g.style.transform = 'translate(' + x + 'px,' + y + 'px)';
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.5) requestAnimationFrame(loop); else run = false;
    }
    document.addEventListener('pointermove', function (e) {
      tx = e.clientX; ty = e.clientY; g.style.opacity = 1;
      if (!run) { run = true; requestAnimationFrame(loop); }
    }, { passive: true });
    root.addEventListener('mouseleave', function () { g.style.opacity = 0; });
  }

  /* ---------- scroll progress bar ---------- */
  function progress() {
    if (!CFG.progress || reduce) return;
    var bar = document.createElement('div');
    bar.id = 'nxProgress'; bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var tick = false;
    function go() {
      var max = root.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (max > 0 ? Math.min(1, scrollY / max) : 0) + ')';
      tick = false;
    }
    window.addEventListener('scroll', function () { if (!tick) { tick = true; requestAnimationFrame(go); } }, { passive: true });
    go();
  }

  /* ---------- magnetic buttons ---------- */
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

  /* ---------- ripple ---------- */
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

  /* ---------- spotlight ---------- */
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

  /* ---------- headings word by word ---------- */
  function wordHeadings() {
    if (!CFG.wordHeadings || reduce) return;
    var io = ('IntersectionObserver' in window) ? new IntersectionObserver(function (en) {
      en.forEach(function (x) { if (x.isIntersecting) x.target.classList.add('nx-wh-in'); });
    }, { threshold: 0.3 }) : null;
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

  /* ---------- parallax glows ---------- */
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

  /* ---------- dot menu ---------- */
  function dots() {
    if (!CFG.dots) return;
    var links = [].slice.call(document.querySelectorAll('.primary-nav > a[href^="#"]'));
    if (links.length < 2) return;
    var nav = document.createElement('nav'), map = {};
    nav.id = 'nxDots';
    nav.setAttribute('aria-label', 'Page sections');
    links.forEach(function (l) {
      var id = (l.getAttribute('href') || '').slice(1), sec = id && document.getElementById(id);
      if (!sec || sec.offsetHeight < 40) return;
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
    var hv = document.getElementById('homeView');
    if (hv && 'MutationObserver' in window) {
      var sync = function () { nav.style.display = hv.hidden ? 'none' : ''; };
      new MutationObserver(sync).observe(hv, { attributes: true, attributeFilter: ['hidden'] });
      sync();
    }
  }
})();