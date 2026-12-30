/* Runs on Create Academy's lesson pages: fills the screen with the lesson's own video, maps the TV remote
   to it, and moves on to the next lesson when it ends. It never copies or saves the video. */
function mcPlayer(slug) {
  var KEY = 'mycourses1', HUB = '/robots.txt', d = document, v = null, tries = 0, t0 = Date.now(), over = false, hideAt = 0, timer = 0, choices = null, pick = 0;
  var S = {}; try { S = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  S.watched = S.watched || {}; S.pos = S.pos || {}; S.mine = S.mine || [];
  var c = COURSES.filter(function (x) { return location.pathname.indexOf('/' + x.id + '/lessons/') > -1; })[0];
  var L = c && LESSONS[c.id] || [], i = -1;
  L.forEach(function (l, n) { if (l[0] === slug) i = n; });
  var title = i > -1 ? L[i][1] : slug.replace(/-/g, ' '), next = i > -1 && L[i + 1], pk = (c ? c.id : '') + '/' + slug;
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  if (c) { S.last = c.id; if (S.mine.indexOf(c.id) < 0) S.mine.unshift(c.id); S.pending = null; save(); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
  function clock(s) { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + ('0' + s % 60).slice(-2); }

  var css = d.createElement('style');
  css.textContent = 'html,body{background:#000!important;overflow:hidden!important}body *{visibility:hidden!important}' +
    '#mc{position:fixed;top:0;left:0;width:100%;height:100%;z-index:2147483647;pointer-events:none;color:#fff;font:400 32px/1.35 SamsungOne,Arial,sans-serif;text-align:left}' +
    '#mc h1{font:400 76px/1.1 Italiana,Didot,Georgia,serif;margin:12px 0 28px;color:inherit}#mc p{margin:0;color:inherit}' +
    '#mc .full{position:absolute;top:0;left:0;width:100%;height:100%;background:#f7f5f2;color:#23211e;padding:0 128px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}' +
    '#mc .bar{position:absolute;left:0;right:0;bottom:0;padding:120px 96px 56px;background:linear-gradient(transparent,rgba(0,0,0,.8))}' +
    '#mc .line{height:6px;background:rgba(255,255,255,.35);margin:18px 0 12px}#mc .line i{display:block;height:100%;background:#fff}' +
    '#mc .row{display:flex;justify-content:space-between}#mc b{font-weight:400;display:inline-block;border:2px solid #8d867c;border-radius:60px;padding:16px 48px;margin:36px 28px 0 0}#mc b.on{background:#23211e;color:#fff;border-color:#23211e}';
  var ui = d.createElement('div'); ui.id = 'mc';
  function mount() { if (!css.parentNode) (d.head || d.documentElement).appendChild(css); if (ui.parentNode !== d.documentElement) d.documentElement.appendChild(ui); }
  function full(small, big, opts) {
    choices = opts || null; pick = 0;
    ui.innerHTML = '<div class="full"><p id="mcs">' + esc(small) + '</p><h1>' + esc(big) + '</h1><div>' + (opts || []).map(function (o, n) { return '<b class="' + (n ? '' : 'on') + '">' + esc(o[0]) + '</b>'; }).join('') + '</div></div>';
  }
  function bar(note) {
    if (over || !v || choices) return;
    ui.innerHTML = '<div class="bar"><p>' + esc(note || title) + '</p><div class="line"><i style="width:' + (100 * v.currentTime / (v.duration || 1)) + '%"></i></div><div class="row"><span>' + clock(v.currentTime) + '</span><span>' + clock(v.duration) + '</span></div></div>';
    hideAt = v.paused ? Infinity : Date.now() + 3500;
  }
  function hub() { keep(); location.href = HUB; }
  function lesson(l) { location.href = location.pathname.replace(/[^\/]+\/?$/, l[0]); }
  function keep() { if (v && v.duration && !over) { S.pos[pk] = v.currentTime; if (v.currentTime > v.duration * 0.95) watched(); save(); } }
  function watched() { if (!c) return; var w = S.watched[c.id] = S.watched[c.id] || []; if (w.indexOf(slug) < 0) w.push(slug); delete S.pos[pk]; save(); }

  /* The video may sit inside the site's own player element, so look inside those too. */
  function find(root, out) {
    var all = root.querySelectorAll('*');
    for (var n = 0; n < all.length; n++) { if (all[n].tagName === 'VIDEO') out.push(all[n]); if (all[n].shadowRoot) find(all[n].shadowRoot, out); }
    return out;
  }
  function best() {
    var a = find(d, []).filter(function (x) { return !x.loop && (x.currentSrc || x.src || x.srcObject || x.querySelector('source')); });
    a.sort(function (x, y) { return y.getBoundingClientRect().width - x.getBoundingClientRect().width; });
    return a[0];
  }
  function force(e, o) { for (var k in o) e.style.setProperty(k, o[k], 'important'); }
  function fill() {
    force(v, { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 'max-width': 'none', 'max-height': 'none', margin: 0, 'object-fit': 'contain', background: '#000', visibility: 'visible', opacity: 1, transform: 'none', 'border-radius': 0, display: 'block', 'z-index': 2147483000 });
    for (var e = v.parentNode; e && e !== d.body && e !== d; e = e.parentNode || e.host) {
      if (e.host) { e = e.host; }
      if (e.style) force(e, { transform: 'none', filter: 'none', perspective: 'none', contain: 'none', 'will-change': 'auto', 'clip-path': 'none', 'backdrop-filter': 'none', opacity: 1 });
      if (e === d.body) break;
    }
  }
  function play() {
    var p = v.play();
    if (p && p.catch) p.catch(function () { if (v.paused && !over) bar('Press OK to play: ' + title); });
  }
  function attach(x) {
    v = x; v.muted = false; v.controls = false; choices = null;
    var resumed = false, start = function () { if (!resumed && v.duration) { resumed = true; var p = S.pos[pk]; if (p > 15 && p < v.duration - 20) v.currentTime = p; } };
    if (v.readyState > 0) start(); v.addEventListener('loadedmetadata', start);
    v.addEventListener('ended', done);
    v.addEventListener('playing', function () { if (!over) bar(); });
    fill(); play(); bar();
  }
  function done() {
    if (over) return; watched(); over = true;
    if (!next) return full('You finished', c ? c.title : title, [['Back to my courses', hub]]);
    var n = 6;
    full('Up next in ' + n, next[1], [['Play now', function () { lesson(next); }], ['Back to my courses', hub]]);
    timer = setInterval(function () { n--; var e = d.getElementById('mcs'); if (e) e.textContent = 'Up next in ' + n; if (n < 1) { clearInterval(timer); lesson(next); } }, 1000);
  }
  /* Some lessons wait for a click on their picture before the video is added. */
  function nudge() {
    var a = [].slice.call(d.querySelectorAll('button,[role=button],a')).filter(function (e) {
      var t = ((e.getAttribute('aria-label') || '') + ' ' + (e.textContent || '')).trim(), h = e.getAttribute('href') || '';
      return t.length < 40 && /^(play|watch|start|resume)\b/i.test(t) && !/trailer|preview|subscri|join|trial/i.test(t) && (!h || h.charAt(0) === '#' || h.split(/[?#]/)[0] === location.pathname);
    });
    if (a[0]) a[0].click();
  }
  function stuck() {
    full('This lesson didn’t start', 'Sign in to Create Academy, or try again', [['Sign in', function () { location.href = '/sign_in?return_to=' + encodeURIComponent(location.pathname); }], ['Try again', function () { location.reload(); }], ['Back to my courses', hub]]);
  }

  full(c ? c.title : 'Loading', title); mount();
  setInterval(function () {
    mount();
    if (over) return;
    if (v && !v.isConnected) v = null;
    if (!v) {
      var x = best(), s = Date.now() - t0;
      if (x) return attach(x);
      if (s > 1500 + tries * 2500 && tries < 4) { tries++; nudge(); }
      if (s > 14000 && !choices) stuck();
      return;
    }
    fill();
    if (v.duration && v.currentTime > v.duration - 0.4 && v.paused) return done();
    if (Date.now() > hideAt) { ui.innerHTML = ''; hideAt = Infinity; }
  }, 400);
  setInterval(function () { if (v && !v.paused) keep(); }, 5000);

  window.addEventListener('keydown', function (e) {
    var k = e.keyCode, used = true;
    if (choices) {
      if (k === 37 || k === 39) { pick = Math.max(0, Math.min(choices.length - 1, pick + (k === 39 ? 1 : -1))); [].forEach.call(ui.querySelectorAll('b'), function (b, n) { b.className = n === pick ? 'on' : ''; }); }
      else if (k === 13) { clearInterval(timer); choices[pick][1](); }
      else if (k === 10009 || k === 27) { clearInterval(timer); hub(); }
      else used = false;
    } else if (k === 10009 || k === 27 || k === 413) hub();
    else if (v && (k === 13 || k === 10252 || k === 415 || k === 19)) { if (k !== 19 && v.paused) play(); else v.pause(); bar(); }
    else if (v && (k === 37 || k === 39 || k === 412 || k === 417)) { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 1, v.currentTime + (k === 37 ? -10 : k === 39 ? 10 : k === 412 ? -30 : 30))); bar(); }
    else if (k === 38 || k === 40) bar();
    else used = false;
    if (used) { e.preventDefault(); e.stopImmediatePropagation(); }
  }, true);
}

/* Lets the remote's arrows and OK reach the boxes and buttons on ordinary pages, such as sign-in. */
function mcPages() {
  var d = document, home = /(^|\.)createacademy\.com$/.test(location.hostname);
  var s = d.createElement('style');
  s.textContent = '.mcf{outline:5px solid #23211e!important;outline-offset:4px!important;box-shadow:0 0 0 4px #fff!important}#mch{position:fixed;left:0;right:0;bottom:0;z-index:2147483647;background:#23211e;color:#fff;font:26px/1.4 Arial,sans-serif;padding:14px 40px;text-align:center}';
  (d.head || d.documentElement).appendChild(s);
  var h = d.createElement('div'); h.id = 'mch'; h.textContent = 'Arrows move, OK selects, Back ' + (home ? 'returns to your courses' : 'goes back'); d.documentElement.appendChild(h);
  var cur = null;
  function list() { return [].slice.call(d.querySelectorAll('a[href],button,input,select,textarea,[role=button]')).filter(function (e) { var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !e.disabled && e.type !== 'hidden' && getComputedStyle(e).visibility !== 'hidden'; }); }
  function typing(e) { return e && (e.tagName === 'TEXTAREA' || e.tagName === 'INPUT' && !/^(checkbox|radio|submit|button)$/.test(e.type)); }
  function set(e) { if (!e) return; if (cur) cur.classList.remove('mcf'); cur = e; e.classList.add('mcf'); if (typing(d.activeElement)) d.activeElement.blur(); if (!typing(e)) e.focus(); e.scrollIntoView({ block: 'center' }); }
  function first() { var a = list(); return a.filter(typing)[0] || a[0]; }
  setTimeout(function () { if (!cur) set(first()); }, 1200);
  window.addEventListener('keydown', function (e) {
    var k = e.keyCode, dx = k === 39 ? 1 : k === 37 ? -1 : 0, dy = k === 40 ? 1 : k === 38 ? -1 : 0;
    if (k === 10009) { e.preventDefault(); e.stopImmediatePropagation(); if (home) location.href = '/robots.txt'; else history.back(); return; }
    if (k === 65376 || k === 65385) { if (typing(d.activeElement)) d.activeElement.blur(); return; }
    if (dx && typing(d.activeElement)) return;
    if (dx || dy) {
      e.preventDefault(); e.stopImmediatePropagation();
      if (!cur || !cur.isConnected) return set(first());
      var a = cur.getBoundingClientRect(), b = null, m = 1e9;
      list().forEach(function (x) {
        if (x === cur) return; var r = x.getBoundingClientRect(), ox = (r.left + r.right - a.left - a.right) / 2, oy = (r.top + r.bottom - a.top - a.bottom) / 2;
        var along = dy ? dy * oy : dx * ox, side = Math.abs(dy ? ox : oy); if (along < 4 || (dx && side > along)) return;
        var sc = along + side * 0.6; if (sc < m) { m = sc; b = x; }
      });
      return set(b);
    }
    if (k === 13 && cur && cur.isConnected) { e.preventDefault(); e.stopImmediatePropagation(); if (typing(cur)) { cur.blur(); cur.focus(); } else cur.click(); }
  }, true);
}
