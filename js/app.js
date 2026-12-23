(function () {
  'use strict';
  var D = window.DATA;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var chips = function (a) { return a.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join(''); };

  /* ---------- icons ---------- */
  var ICON = {
    github: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.52-1.33-1.28-1.69-1.28-1.69-1.05-.71.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.4-5.27 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 12 .5z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
    phone: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>',
    cert: '<svg viewBox="0 0 48 48" width="42" height="42" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="5" y="8" width="38" height="26" rx="3"/><path d="M12 16h24M12 22h16"/><circle cx="34" cy="29" r="4"/><path d="M31.5 33l-1.5 8 4-2 4 2-1.5-8"/></svg>'
  };

  /* ---------- social / contact link sets ---------- */
  function socialLinks(withMailPhone) {
    var h = '<a class="btn" href="' + D.github + '" target="_blank" rel="noopener">' + ICON.github + 'GitHub</a>' +
            '<a class="btn" href="' + D.linkedin + '" target="_blank" rel="noopener">' + ICON.linkedin + 'LinkedIn</a>';
    if (withMailPhone) {
      h += '<a class="btn" href="mailto:' + D.email + '">' + ICON.mail + 'Email</a>' +
           '<a class="btn" href="tel:' + D.phoneRaw + '">' + ICON.phone + 'Phone</a>';
    }
    return h;
  }
  $('#heroSocial').innerHTML = '<a class="btn" href="#/contact" data-link>Contact me</a>' + socialLinks(false);
  $('#contactSocial').innerHTML = socialLinks(false);
  $('#cEmail').textContent = D.email; $('#cEmail').href = 'mailto:' + D.email;
  $('#cPhone').textContent = D.phone; $('#cPhone').href = 'tel:' + D.phoneRaw;
  $('#footLinks').innerHTML =
    '<li><a href="' + D.github + '" target="_blank" rel="noopener">' + ICON.github + 'GitHub</a></li>' +
    '<li><a href="' + D.linkedin + '" target="_blank" rel="noopener">' + ICON.linkedin + 'LinkedIn</a></li>' +
    '<li><a href="#/contact" data-link>' + ICON.mail + esc(D.email) + '</a></li>' +
    '<li><a href="tel:' + D.phoneRaw + '">' + ICON.phone + esc(D.phone) + '</a></li>';
  $('#yr').textContent = new Date().getFullYear();

  /* ---------- projects ---------- */
  /* ----- code-drawn project illustrations (SVG) ----- */
  function R(x, y, w, h, c, r) { return '<rect class="' + c + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (r == null ? 4 : r) + '"/>'; }
  function L(x1, y1, x2, y2) { return '<path class="l" d="M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + '"/>'; }
  function cells(x0, y0, cols, rows, w, h, gap, on, r) {
    var o = '', i, j; for (j = 0; j < rows; j++) for (i = 0; i < cols; i++)
      o += R(x0 + i * (w + gap), y0 + j * (h + gap), w, h, on.indexOf(j * cols + i) >= 0 ? 'f' : 's', r == null ? 5 : r); return o;
  }
  function browser(x, y, w, h) { return R(x, y, w, h, 's', 8) + L(x + 6, y + 18, x + w - 6, y + 18) + '<circle class="f" cx="' + (x + 14) + '" cy="' + (y + 9) + '" r="2.5"/><circle class="f" cx="' + (x + 24) + '" cy="' + (y + 9) + '" r="2.5"/>'; }
  var ARTS = {
    'Bingo Application': function () { return cells(83, 8, 5, 5, 22, 22, 6, [0, 4, 8, 12, 16, 20, 24]); },
    'SnoozeSense': function () {
      var o = '', i, h; for (i = 0; i < 26; i++) { h = 12 + 52 * Math.abs(Math.sin(i * .5 + .6)) * (1 - Math.abs(i - 13) / 20); o += R(34 + i * 8, 75 - h / 2, 5, h, i % 3 ? 's' : 'f', 2.5); }
      return o + '<circle class="s" cx="262" cy="34" r="14"/><circle class="f" cx="268" cy="30" r="11"/><circle class="f" cx="40" cy="30" r="2"/><circle class="f" cx="62" cy="20" r="1.5"/>';
    },
    'Library Management System': function () {
      var o = '', hs = [70, 88, 60, 96, 78, 66, 84], i; for (i = 0; i < 7; i++) o += R(30 + i * 17, 118 - hs[i], 13, hs[i], i % 2 ? 's' : 'f', 3);
      return o + L(24, 122, 154, 122) + '<path class="l" stroke-dasharray="4 5" d="M168 76H205"/><path class="l" d="M200 71l6 5-6 5"/>' +
        '<ellipse class="s" cx="242" cy="42" rx="28" ry="9"/><path class="s" d="M214 42v50c0 5 12 9 28 9s28-4 28-9V42"/><path class="s" d="M214 67c0 5 12 9 28 9s28-4 28-9"/><ellipse class="f" cx="242" cy="42" rx="28" ry="9"/>';
    },
    'Ultimate Calculator': function () { return R(96, 8, 108, 28, 's', 6) + L(110, 22, 170, 22) + cells(101, 44, 4, 4, 20, 20, 6, [3, 7, 11, 14, 15], 6); },
    'DeveloperHomes': function () {
      var o = browser(40, 6, 220, 138), i, x; for (i = 0; i < 3; i++) { x = 52 + i * 69;
        o += R(x, 34, 61, 100, 's', 6) + R(x + 6, 40, 49, 38, 'f', 4) + '<path class="s" d="M' + (x + 14) + ' 66l16-14 16 14z"/>' + L(x + 8, 90, x + 52, 90) + L(x + 8, 102, x + 38, 102) + R(x + 8, 114, 24, 12, 's', 6); }
      return o;
    },
    'Workineh Personal Portfolio': function () {
      return browser(40, 6, 220, 138) + '<circle class="f" cx="92" cy="72" r="20"/>' + L(128, 56, 236, 56) + L(128, 70, 214, 70) + L(128, 84, 226, 84) + R(56, 108, 52, 18, 'f', 9) + R(116, 108, 52, 18, 's', 9) + R(176, 108, 68, 18, 's', 9);
    },
    'Digital Business Management System': function () {
      var o = R(30, 8, 76, 28, 's', 6) + R(112, 8, 76, 28, 'f', 6) + R(194, 8, 76, 28, 's', 6), hs = [34, 52, 40, 66, 82, 58], i;
      for (i = 0; i < 6; i++) o += R(36 + i * 17, 140 - hs[i], 11, hs[i], i === 4 ? 'f' : 's', 3);
      return o + '<circle class="s" cx="226" cy="92" r="26" stroke-width="8" opacity=".5"/><circle class="d" cx="226" cy="92" r="26" stroke-dasharray="62 110" transform="rotate(-90 226 92)"/>';
    },
    'Student Study Planner Application': function () {
      var o = cells(22, 10, 7, 4, 18, 18, 5, [2, 3, 9, 10, 16, 17, 23, 24, 25], 4), k;
      for (k = 0; k < 3; k++) o += R(196, 14 + k * 28, 16, 16, k < 2 ? 'f' : 's', 4) + L(222, 22 + k * 28, 270, 22 + k * 28);
      return o + R(22, 118, 256, 10, 's', 5) + R(22, 118, 168, 10, 'f', 5);
    }
  };
  function pv(t) {
    var P = D.projects.filter(function (x) { return x.t === t; })[0];
    if (P && P.img) return '<figure class="pv"><img src="' + esc(P.img) + '" alt="' + esc(t) + ' project thumbnail" loading="lazy" width="800" height="400" style="display:block;width:100%;aspect-ratio:2/1;object-fit:contain;background:#101522" /></figure>';
    return '<figure class="pv"><svg viewBox="0 0 300 150" role="img" aria-label="Illustration of ' + esc(t) + '">' + (ARTS[t] ? ARTS[t]() : '') + '</svg><figcaption>Illustration Â· real screenshot to be added</figcaption></figure>'; }
  function projCard(p) {
    return '<article class="card proj-card">' + pv(p.t) + '<span class="kind big">' + esc(p.k) + '</span><h3 class="h4">' + esc(p.t) + '</h3>' +
      '<p>' + esc(p.d) + '</p>' +
      '<div class="row2"><button type="button" class="btn small" data-detail="' + esc(p.t) + '">View Details</button><a class="btn small" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.github + 'View on GitHub</a></div></article>';
  }
  $('#projGrid').innerHTML = D.projects.map(projCard).join('');
  $('#homeProjects').innerHTML = D.projects.slice(0, 3).map(projCard).join('');
  $('#wipGrid').innerHTML = D.wip.map(function (p) {
    return '<article class="card proj-card">' + pv(p.t) + '<span class="kind big">In Progress</span><h3 class="h4">' + esc(p.t) + '</h3>' +
      '<a class="btn small" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.github + 'View on GitHub</a></article>';
  }).join('');

  /* ---------- skills (categories as tabs) ---------- */
  var skillState = 'All';
  function skillCard(s) {
    var body = s.sub
      ? '<p class="muted note">' + esc(s.note) + '</p><div class="fw2">' + [s.sub.slice(0, 3), s.sub.slice(3)].map(function (col) {
          return '<dl class="sub-list">' + col.map(function (x) { return '<dt>' + esc(x[0]) + '</dt><dd class="amp-row">' + x[1].map(function (n) { return chips([n]); }).join('<span class="amp">&amp;</span>') + '</dd>'; }).join('') + '</dl>';
        }).join('') + '</div>'
      : '<div class="chips">' + chips(s.items) + '</div>';
    return '<article class="card' + (s.sub ? ' wide' : '') + '"><h3 class="h4">' + esc(s.cat) + '</h3>' + body + '</article>';
  }
  function renderSkills() {
    var list = skillState === 'All' ? D.skills : D.skills.filter(function (s) { return s.cat === skillState; });
    $('#skillPanel').innerHTML = list.map(skillCard).join('');
    $$('#skillTabs button').forEach(function (b) {
      var on = b.dataset.v === skillState; b.setAttribute('aria-selected', on); b.classList.toggle('on', on);
    });
  }
  $('#skillTabs').innerHTML = ['All'].concat(D.skills.map(function (s) { return s.cat; })).map(function (c) {
    return '<button type="button" role="tab" data-v="' + esc(c) + '">' + esc(c === 'Frameworks & Technologies' ? 'Frameworks' : c) + '</button>';
  }).join('');
  $('#skillTabs').addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b) return; skillState = b.dataset.v; renderSkills();
  });
  renderSkills();

  /* ---------- project details popup ---------- */
  (function () {
    var pm = $('#pm'), pb = $('#pmB'), last;
    function close() { pm.hidden = true; document.body.style.overflow = ''; if (last) last.focus(); }
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-detail]');
      if (b) {
        var p = D.projects.filter(function (x) { return x.t === b.dataset.detail; })[0]; if (!p) return; last = b;
        pb.innerHTML = (p.img ? '<img class="pm-img" src="' + esc(p.img) + '" alt="" />' : '') + '<span class="kind big">' + esc(p.k) + '</span><h2 id="pmT" class="h4" style="font-size:1.5rem">' + esc(p.t) + '</h2><p>' + esc(p.d) + '</p><h3 class="h4" style="margin-top:6px">Technology stack</h3><div class="chips">' + chips(p.tech) + '</div><p style="margin-top:14px"><a class="btn small" href="' + p.repo + '" target="_blank" rel="noopener">' + ICON.github + 'View on GitHub</a></p>';
        pm.hidden = false; document.body.style.overflow = 'hidden'; $('#pmX').focus(); return;
      }
      if (e.target === pm || e.target.id === 'pmX') close();
    });
    addEventListener('keydown', function (e) { if (e.key === 'Escape' && !pm.hidden) close(); });
  })();

  /* ---------- certificates: one continuous 3D ring (AI + e-SHE together) ---------- */
  var certState = 'all';
  var count = function (id) { return D.certs.filter(function (c) { return c.cat === id; }).length; };
  var ring = $('#certGrid'), cards = [], radius = 360, angle = 0, step = 360 / D.certs.length;
  var userPaused = false, hovering = false, running = false, lastTs = 0, tween = null;
  var CERT_SPEED = 9; /* degrees per second: one full turn in about 40 s */
  var certReduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  function certCard(c, i) {
    var title = (c.code ? c.code + ' \u00b7 ' : '') + c.t;
    var meta = esc(c.by) + ' \u00b7 Issued ' + esc(c.date);
    var group = c.cat === 'ai' ? 'AI' : 'e-SHE';
    return '<article class="cert3d-card" role="listitem">' +
      '<button class="cert-img" type="button" data-i="' + i + '" aria-label="Enlarge certificate: ' + esc(title) + '">' +
        '<img src="' + esc(c.img) + '" alt="Certificate: ' + esc(title) + '" loading="lazy" draggable="false" />' +
        '<span class="ph">' + ICON.cert + '<b>' + esc(c.code || c.by) + '</b></span>' +
      '</button>' +
      '<div class="cert-body"><span class="kind ok">' + group + ' \u00b7 Verified</span><h3 class="h4">' + esc(title) + '</h3>' +
      '<p class="muted">' + meta + '</p>' +
      '<a class="btn small" href="' + c.url + '" target="_blank" rel="noopener">View certificate</a></div></article>';
  }
  function renderCerts() {
    ring.innerHTML = D.certs.map(certCard).join('');
    cards = Array.prototype.slice.call(ring.children);
    $('#certBlurb').textContent = 'All my certificates in one rotating gallery: Artificial Intelligence (Udacity) and Digital Learning (e-SHE, Ministry of Education). Hover to pause, click a certificate to enlarge.';
    /* show the placeholder when an image file is missing */
    $$('#certGrid .cert-img img').forEach(function (img) {
      var fail = function () { img.closest('.cert-img').classList.add('missing'); };
      if (img.complete && img.naturalWidth === 0) fail();
      img.addEventListener('error', fail);
    });
    layoutRing(); paint();
  }
  function layoutRing() {
    if (!cards.length) return;
    var w = cards[0].offsetWidth || 260;
    radius = Math.round((w / 2) / Math.tan(Math.PI / cards.length) * 1.14);
    cards.forEach(function (el, i) { el.style.transform = 'rotateY(' + (i * step) + 'deg) translateZ(' + radius + 'px)'; });
  }
  function paint() {
    ring.style.transform = 'translateZ(' + (-radius) + 'px) rotateY(' + (-angle).toFixed(2) + 'deg)';
    cards.forEach(function (el, i) {
      var f = Math.cos((i * step - angle) * Math.PI / 180);          /* 1 = facing you */
      el.style.opacity = (0.25 + 0.75 * Math.max(0, (f + 0.2) / 1.2)).toFixed(2);
      el.style.pointerEvents = f > 0.35 ? 'auto' : 'none';
      el.classList.toggle('front', f > 0.92);
    });
  }
  function certFrame(ts) {
    if (!running) return;
    var dt = lastTs ? Math.min(64, ts - lastTs) : 16; lastTs = ts;
    if (tween) {
      var p = Math.min(1, (ts - tween.t0) / 650), e = 1 - Math.pow(1 - p, 3);
      angle = tween.from + tween.delta * e; if (p === 1) tween = null;
    } else if (!userPaused && !hovering && !certReduce) {
      angle += CERT_SPEED * dt / 1000;
    }
    paint(); requestAnimationFrame(certFrame);
  }
  function startCerts() { if (running) return; running = true; lastTs = 0; requestAnimationFrame(certFrame); }
  function stopCerts() { running = false; }
  function nudge(dir) {
    var base = tween ? tween.from + tween.delta : angle;
    tween = { from: angle, delta: (Math.round(base / step) + dir) * step - angle, t0: performance.now() };
    startCerts();
  }
  $('#cPrev').addEventListener('click', function () { nudge(-1); });
  $('#cNext').addEventListener('click', function () { nudge(1); });
  $('#cPlay').addEventListener('click', function () {
    userPaused = !userPaused;
    this.setAttribute('aria-pressed', userPaused);
    this.setAttribute('aria-label', userPaused ? 'Resume rotation' : 'Pause rotation');
    this.classList.toggle('paused', userPaused);
  });
  ring.addEventListener('pointerenter', function (e) { if (e.pointerType !== 'touch') hovering = true; });
  ring.addEventListener('pointerleave', function () { hovering = false; });
  ring.addEventListener('focusin', function () { hovering = true; });
  ring.addEventListener('focusout', function () { hovering = false; });
  addEventListener('resize', function () { layoutRing(); paint(); });
  /* only animate while the section is on screen */
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(function (en) { en[0].isIntersecting ? startCerts() : stopCerts(); }, { threshold: 0.05 }).observe($('#cert3d'));
  } else { startCerts(); }
  renderCerts();

  /* home teaser: small thumbnails */
  $('#homeCerts').innerHTML = D.certCategories.map(function (k) {
    return '<a class="card teaser" href="#/certificates" data-link data-cat="' + k.id + '"><h3 class="h4">' + esc(k.label) + '</h3><p class="muted">' + esc(k.blurb) + '</p><span class="kind ok">' + count(k.id) + (count(k.id) === 1 ? ' certificate' : ' certificates') + '</span></a>';
  }).join('');
  $('#homeCerts').addEventListener('click', function (e) {
    var a = e.target.closest('[data-cat]'); if (a) { certState = a.dataset.cat; renderCerts(); }
  });

  /* ---------- lightbox ---------- */
  var lb = $('#lightbox'), lbImg = $('#lbImg'), lastFocus = null;
  $('#certGrid').addEventListener('click', function (e) {
    var b = e.target.closest('.cert-img'); if (!b || b.classList.contains('missing')) return;
    var c = D.certs[+b.dataset.i]; lastFocus = b;
    lbImg.src = c.img; lbImg.alt = 'Certificate: ' + c.t;
    $('#lbCap').textContent = (c.code ? c.code + ' Â· ' : '') + c.t + ' Â· ' + c.by + ' Â· Issued ' + c.date;
    lb.hidden = false; document.body.classList.add('noscroll'); $('#lbClose').focus();
  });
  function closeLb() { lb.hidden = true; document.body.classList.remove('noscroll'); if (lastFocus) lastFocus.focus(); }
  $('#lbClose').addEventListener('click', closeLb);
  lb.addEventListener('click', function (e) { if (e.target === lb) closeLb(); });
  addEventListener('keydown', function (e) { if (e.key === 'Escape' && !lb.hidden) closeLb(); });

  /* ---------- router (hash pages) ---------- */
  var ROUTES = ['home', 'about', 'skills', 'projects', 'certificates', 'contact'];
  var TITLES = { home: 'Software Engineering Student', about: 'About', skills: 'Technical Skills', projects: 'Projects', certificates: 'Certificates', contact: 'Contact' };
  /* Home shows every section; nav links scroll to them */
  function route() {
    var r = (location.hash.replace(/^#\/?/, '') || 'home').split('?')[0];
    if (ROUTES.indexOf(r) < 0) r = 'home';
    $$('.page').forEach(function (p) { p.hidden = false; });
    closeMenu();
    var s = $('.page[data-page="' + r + '"]');
    if (r === 'home') scrollTo(0, 0); else s.scrollIntoView();
    spy();
  }
  function spy() {
    var cur = 'home';
    $$('.page').forEach(function (p) { if (p.getBoundingClientRect().top <= 140) cur = p.dataset.page; });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) cur = 'contact';
    $$('#menu a').forEach(function (a) {
      var on = a.dataset.route === cur; a.classList.toggle('active', on);
      if (on) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
    });
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('hashchange', route);

  /* ---------- mobile menu ---------- */
  var menuBtn = $('#menuBtn'), menu = $('#menu');
  function closeMenu() { menu.classList.remove('open'); menuBtn.setAttribute('aria-expanded', 'false'); menuBtn.setAttribute('aria-label', 'Open menu'); }
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open); menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });

  /* ---------- theme toggle ---------- */
  var root = document.documentElement, themeBtn = $('#themeBtn');
  function applyTheme(t, save) {
    root.setAttribute('data-theme', t);
    themeBtn.setAttribute('aria-label', t === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    var m = $('meta[name="theme-color"]'); if (m) m.setAttribute('content', t === 'dark' ? '#050a1a' : '#f3f6ff');
    if (save) { try { localStorage.setItem('theme', t); } catch (e) {} }
    if (window.__bgTheme) window.__bgTheme();
  }
  themeBtn.addEventListener('click', function () { applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true); });
  applyTheme(root.getAttribute('data-theme'), false);

  /* ---------- contact form (sends to your inbox via FormSubmit) ---------- */
  var form = $('#contactForm'), status = $('#fStatus'), btn = $('#fSubmit');
  function setStatus(msg, kind) { status.textContent = msg; status.className = 'form-status ' + (kind || ''); }
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var F = form.elements, name = F['name'].value.trim(), email = F['email'].value.trim(), msg = F['message'].value.trim();
    if (F['_honey'].value) return; /* bot */
    if (!name || !email || !msg) { setStatus('Please fill in your name, email and message.', 'err'); return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus('Please enter a valid email address.', 'err'); return; }
    btn.disabled = true; btn.textContent = 'Sendingâ€¦'; setStatus('', '');
    fetch('https://formsubmit.co/ajax/' + D.email, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({ name: name, email: email, message: msg, _subject: 'Portfolio message from ' + name, _template: 'table', _captcha: 'false' })
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, j: j }; }); })
      .then(function (res) {
        if (res.ok && String(res.j.success) === 'true') {
          form.reset(); setStatus('Message sent. I will reply to ' + email + '.', 'ok');
        } else { throw new Error(res.j && res.j.message || 'failed'); }
      })
      .catch(function () {
        setStatus('The message could not be sent. Email me directly at ' + D.email + '.', 'err');
      })
      .then(function () { btn.disabled = false; btn.textContent = 'Submit'; });
  });

  /* ---------- 3D background + hero orb (custom 3D engine on canvas) ---------- */
  (function () {
    var cv = $('#bg'), ctx = cv.getContext('2d'), orb = $('#orb'), octx = orb.getContext('2d');
    var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches, W, H, dpr = 1, D = 700;
    var mouse = { x: 0, y: 0 }, nodes = [], links = [], shapes = [], col, T = (1 + Math.sqrt(5)) / 2;
    function theme() {
      var l = root.getAttribute('data-theme') === 'light';
      col = l ? { d: '37,99,235', l: '99,102,241', s: '109,63,216', a: .6, k: .24 } : { d: '34,211,238', l: '79,124,255', s: '139,92,246', a: .95, k: .32 };
      if (reduce) frame(0);
    }
    window.__bgTheme = theme;
    function mesh(k) {
      var v = [], e = [], i, j, th = 0;
      if (k === 'ico') { v = [[-1,T,0],[1,T,0],[-1,-T,0],[1,-T,0],[0,-1,T],[0,1,T],[0,-1,-T],[0,1,-T],[T,0,-1],[T,0,1],[-T,0,-1],[-T,0,1]]; th = 2.05; }
      if (k === 'oct') { v = [[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]]; th = 1.5; }
      if (k === 'cube') { for (i = 0; i < 8; i++) v.push([i & 1 ? 1 : -1, i & 2 ? 1 : -1, i & 4 ? 1 : -1]); th = 2.05; }
      if (k === 'torus') {
        for (i = 0; i < 14; i++) for (j = 0; j < 8; j++) {
          var u = i / 14 * 6.2832, w = j / 8 * 6.2832, r = 2 + .8 * Math.cos(w);
          v.push([r * Math.cos(u), .8 * Math.sin(w), r * Math.sin(u)]);
          e.push([i * 8 + j, i * 8 + (j + 1) % 8], [i * 8 + j, ((i + 1) % 14) * 8 + j]);
        }
        return { v: v, e: e };
      }
      for (i = 0; i < v.length; i++) for (j = i + 1; j < v.length; j++)
        if (Math.hypot(v[i][0] - v[j][0], v[i][1] - v[j][1], v[i][2] - v[j][2]) < th) e.push([i, j]);
      return { v: v, e: e };
    }
    function rot(x, y, z, ax, ay) {
      var c = Math.cos(ay), s = Math.sin(ay), t = x * c + z * s; z = z * c - x * s; x = t;
      c = Math.cos(ax); s = Math.sin(ax); t = y * c - z * s; z = y * s + z * c; return [x, t, z];
    }
    function proj(p, cx, cy, d) { var k = d / (d + p[2]); return [cx + p[0] * k, cy + p[1] * k, k]; }
    function drawShape(c, m, pos, sc, ax, ay, cam, cx, cy, d, rgb, al) {
      var P = m.v.map(function (q) {
        var p = rot(q[0], q[1], q[2], ax, ay);
        return proj(rot(p[0] * sc + pos[0], p[1] * sc + pos[1], p[2] * sc + pos[2], cam[0], cam[1]), cx, cy, d);
      });
      c.lineWidth = 1;
      m.e.forEach(function (e) {
        var a = P[e[0]], b = P[e[1]], k = Math.min(1, Math.pow((a[2] + b[2]) / 2, 2));
        c.strokeStyle = 'rgba(' + rgb + ',' + (al * k).toFixed(3) + ')';
        c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke();
      });
    }
    function size() {
      dpr = Math.min(devicePixelRatio || 1, 2); W = innerWidth; H = innerHeight;
      cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      var n = Math.round(Math.min(120, Math.max(50, W * H / 12000))); nodes = []; links = [];
      for (var i = 0; i < n; i++) nodes.push([(Math.random() - .5) * W * 1.7, (Math.random() - .5) * H * 1.7, (Math.random() - .5) * 700]);
      var lim = Math.max(150, W / 7);
      for (i = 0; i < n; i++) for (var j = i + 1; j < n; j++)
        if (Math.hypot(nodes[i][0] - nodes[j][0], nodes[i][1] - nodes[j][1], nodes[i][2] - nodes[j][2]) < lim) links.push([i, j]);
      var s = Math.min(W, H) / 22;
      shapes = [
        { m: mesh('ico'), p: [-W * .36, -H * .22, -60], s: s * 1.3, a: .30, b: .40 },
        { m: mesh('torus'), p: [W * .38, H * .08, -140], s: s * .85, a: .22, b: .35 },
        { m: mesh('oct'), p: [W * .30, H * .36, 0], s: s * 1.1, a: .35, b: .25 },
        { m: mesh('cube'), p: [-W * .33, H * .32, -50], s: s * .9, a: .28, b: .33 }
      ];
      frame(0);
    }
    var rings = [{ ax: 1.15, ay: 0, sp: .55, c: 'd' }, { ax: .5, ay: .9, sp: -.38, c: 's' }, { ax: 1.5, ay: -.7, sp: .3, c: 'l' }];
    var oIco = mesh('ico'), oCube = mesh('cube');
    function drawOrb(t) {
      if (!orb.offsetParent) return;
      var s = orb.clientWidth; if (orb.width !== Math.round(s * dpr)) { orb.width = orb.height = Math.round(s * dpr); }
      octx.setTransform(dpr, 0, 0, dpr, 0, 0); octx.clearRect(0, 0, s, s);
      var R = s * .42, c = s / 2, d = s * 2.2;
      rings.forEach(function (r, ri) {
        var rgb = col[r.c], ay = r.ay + t * .18, i, a, p, q, k;
        for (i = 0; i < 90; i++) {
          p = proj(rot(R * Math.cos(i / 90 * 6.2832), R * Math.sin(i / 90 * 6.2832), 0, r.ax, ay), c, c, d);
          q = proj(rot(R * Math.cos((i + 1) / 90 * 6.2832), R * Math.sin((i + 1) / 90 * 6.2832), 0, r.ax, ay), c, c, d);
          k = Math.min(1, Math.pow((p[2] + q[2]) / 2, 3)) * .8;
          octx.strokeStyle = 'rgba(' + rgb + ',' + k.toFixed(3) + ')'; octx.lineWidth = 1.4;
          octx.beginPath(); octx.moveTo(p[0], p[1]); octx.lineTo(q[0], q[1]); octx.stroke();
        }
        a = t * r.sp * 1.4 + ri * 2;
        var pos = rot(R * Math.cos(a), R * Math.sin(a), 0, r.ax, ay);
        if (ri === 0) drawShape(octx, oIco, pos, s * .035, t * 1.2, t * 1.5, [0, 0], c, c, d, col.d, 1);
        else if (ri === 1) drawShape(octx, oCube, pos, s * .028, t, t * 1.3, [0, 0], c, c, d, col.s, 1);
        else { p = proj(pos, c, c, d); octx.fillStyle = 'rgba(' + rgb + ',1)'; octx.shadowColor = 'rgba(' + rgb + ',1)'; octx.shadowBlur = 14; octx.beginPath(); octx.arc(p[0], p[1], 4 * p[2], 0, 6.2832); octx.fill(); octx.shadowBlur = 0; }
      });
    }
    function frame(ts) {
      var t = ts / 1000, sc = scrollY / Math.max(1, document.body.scrollHeight - innerHeight);
      var cam = [mouse.y * .22 + sc * .25, t * .04 + sc * .6 + mouse.x * .35];
      ctx.clearRect(0, 0, W, H);
      var P = nodes.map(function (n) { return proj(rot(n[0], n[1], n[2], cam[0], cam[1]), W / 2, H / 2, D); });
      ctx.lineWidth = 1;
      links.forEach(function (l) {
        var a = P[l[0]], b = P[l[1]]; if (a[2] < 0 || b[2] < 0) return;
        ctx.strokeStyle = 'rgba(' + col.l + ',' + (col.k * Math.min(1, Math.pow((a[2] + b[2]) / 2, 2))).toFixed(3) + ')';
        ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0], b[1]); ctx.stroke();
      });
      P.forEach(function (p) {
        if (p[2] < 0) return; ctx.fillStyle = 'rgba(' + col.d + ',' + (col.a * Math.min(1, p[2] * p[2])).toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(p[0], p[1], .8 + p[2] * 1.6, 0, 6.2832); ctx.fill();
      });
      shapes.forEach(function (s) { drawShape(ctx, s.m, s.p, s.s, t * s.a, t * s.b, cam, W / 2, H / 2, D, col.s, .6); });
      drawOrb(t);
      if (!reduce && ts !== 0) requestAnimationFrame(frame);
    }
    addEventListener('pointermove', function (e) {
      mouse.x = e.clientX / W - .5; mouse.y = e.clientY / H - .5;
      root.style.setProperty('--ry', (mouse.x * 16).toFixed(1) + 'deg'); root.style.setProperty('--rx', (-mouse.y * 12).toFixed(1) + 'deg');
    });
    addEventListener('resize', size);
    theme(); size();
    if (!reduce) requestAnimationFrame(frame);
  })();

  /* ---------- 3D card tilt + staggered entrance ---------- */
  (function () {
    var cur = null, reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    document.addEventListener('pointermove', function (e) {
      var c = e.target.closest ? e.target.closest('.card,.cert-card') : null;
      if (cur && cur !== c) { cur.style.transform = ''; cur = null; }
      if (!c || reduce || e.pointerType === 'touch') return;
      cur = c; var r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = 'perspective(800px) rotateY(' + (x * 10).toFixed(1) + 'deg) rotateX(' + (-y * 10).toFixed(1) + 'deg) translateY(-4px)';
    });
    function stagger(c) { Array.prototype.forEach.call(c.children, function (el, i) { el.style.setProperty('--i', i); }); }
    var sel = '.hero-text,.grid,.cert-grid,.about-grid,.contact-grid,.cert-teaser';
    $$(sel).forEach(function (c) { stagger(c); new MutationObserver(function () { stagger(c); }).observe(c, { childList: true }); });
  })();

  route();
})();




