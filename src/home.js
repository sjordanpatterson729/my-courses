/* Remote-friendly launcher. Plain ES5 so older TVs can run it. */
(function () {
  var SITE = 'https://www.createacademy.com', KEY = 'mycourses1';
  var app = document.getElementById('app'), ask = document.getElementById('ask'), toastEl = document.getElementById('toast');
  var tv = false;
  var COLORS = { interiors: '#e9e3da', garden: '#dfe1d8', food: '#ecdfd3', craft: '#e0dfde' };
  var NAMES = { interiors: 'Interiors', garden: 'Garden and flowers', food: 'Food and drink', craft: 'Arts and craft' };
  var ART = {
    /* paper lantern, branch in a vase, bowl with a pear, brushed ink circle */
    interiors: '<path d="M100 0v42" stroke="#4d483f" stroke-width="1.5"/><ellipse cx="100" cy="98" rx="66" ry="56" fill="#fffdf9"/><path d="M118 44a66 56 0 0 1 0 108q30-54 0-108z" fill="#d8cfc1"/><path d="M42 72q58 14 116 0M34 98q66 16 132 0M42 124q58 14 116 0" stroke="#bdb2a2" stroke-width="1.5" fill="none"/><path d="M86 42h28M86 154h28" stroke="#4d483f" stroke-width="4"/>',
    garden: '<path d="M96 122Q92 66 132 14M97 92Q78 70 60 66M108 58q22-6 36-2" stroke="#5d5a4c" stroke-width="2.5" fill="none"/><path d="M132 14q18 2 20 22-20-2-20-22zM60 66q-20-10-26 6 16 10 26-6zM144 56q18-10 26 6-16 10-26-6zM116 40q-22-4-22-22 20 4 22 22zM80 74q-4-20 12-28 8 18-12 28z" fill="#8b9078"/><path d="M86 122h24q-2 14 14 26 14 30-10 46H82q-24-16-10-46 16-12 14-26z" fill="#fbf9f5"/><path d="M102 122h8q-2 14 14 26 14 30-10 46h-14q20-24 6-46-6-10-4-26z" fill="#cdc7b9"/>',
    food: '<path d="M106 84q-26-2-24-30 2-14 14-18 4-16 14-14t10 18q14 8 12 24-2 20-26 20z" fill="#a99a72"/><path d="M110 22q-2-10 6-16" stroke="#4d483f" stroke-width="3" fill="none"/><path d="M26 84h148q-4 78-74 78T26 84z" fill="#fbf7f1"/><path d="M126 84h48q-4 78-74 78 36-20 26-78z" fill="#d3c2b0"/><path d="M76 162h48v8H76z" fill="#bba893"/>',
    craft: '<path d="M132 38C84 14 34 50 34 102s46 80 88 66 56-66 28-104" stroke="#2b2926" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M137 48C94 26 48 56 45 102" stroke="#e0dfde" stroke-width="2" fill="none"/><path d="M146 58q26 34 6 78" stroke="#2b2926" stroke-width="5" fill="none"/>'
  };
  var S = { watched: {}, mine: [], last: '', pending: null, lessons: {}, signed: false, pics: {}, pos: {}, cap: 0, capAt: 0 };
  var view = { name: 'home', id: '' }, homeFocus = '';

  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in S) if (saved[k]) S[k] = saved[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function art(c) { return '<svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" aria-hidden="true">' + ART[c.cat] + '</svg>'; }
  function scene(c) {
    return '<svg viewBox="0 0 440 460" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="w" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d9d2c7"/><stop offset="1" stop-color="#c8bfb2"/></linearGradient></defs>' +
      '<path d="M0 0h440v460H0z" fill="url(#w)"/><path d="M60 0h120l170 372H230z" fill="#f1ece3" opacity=".75"/><path d="M210 0h64l166 364v8h-60z" fill="#f1ece3" opacity=".6"/>' +
      '<path d="M0 372h440v88H0z" fill="#b8ad9e"/><path d="M230 372h120l40 88H270zM380 372h60v88h-20z" fill="#d9cfc1"/>' +
      (c.cat === 'garden' || c.cat === 'food' ? '<ellipse cx="' + (c.cat === 'food' ? 235 : 240) + '" cy="384" rx="110" ry="9" fill="#8f8474" opacity=".45"/>' : '') +
      '<g transform="' + { interiors: 'translate(80 0) scale(1.4)', garden: 'translate(60 72) scale(1.6)', food: 'translate(70 132) scale(1.45)', craft: 'translate(95 80) scale(1.25)' }[c.cat] + '">' + ART[c.cat].replace('stroke="#e0dfde"', 'stroke="#e6dfd4"') + '</g></svg>';
  }
  function course(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; }
  var COVER = window.COVERS || {};
  function ready(c) { return c && lessons(c).length > 0; }
  function lessons(c) { return LESSONS[c.id] || S.lessons[c.id] || []; }
  function seen(c, l) { return (S.watched[c.id] || []).indexOf(l[0]) > -1; }
  function next(c) { var L = lessons(c); for (var i = 0; i < L.length; i++) if (!seen(c, L[i])) return i; return -1; }
  function btn(act, label, cls) { return '<button class="btn ' + (cls || '') + '" data-act="' + act + '">' + label + '</button>'; }
  function signin() { return S.signed ? '' : btn('signin', 'Sign in'); }
  function courseUrl(c) { return SITE + '/online-courses/' + c.path; }

  /* ---------- Screens ---------- */
  function tile(c) {
    var L = lessons(c), done = (S.watched[c.id] || []).length;
    return '<button class="tile" style="background:' + COLORS[c.cat] + '" data-act="open:' + c.id + '">' + art(c) + '<u></u>' +
      '<b>' + esc(c.title) + '</b><span>' + esc(c.by) + '<br>' + (done && L.length ? done + ' of ' + L.length + ' watched' : c.n + ' lessons') + '</span></button>';
  }
  function row(name, list) {
    return list.length ? '<section class="row"><h2>' + name + '</h2><div class="strip">' + list.map(tile).join('') + '</div></section>' : '';
  }
  function home() {
    view = { name: 'home', id: '' };
    var c = ready(course(S.last)) ? course(S.last) : course(START), L = lessons(c), i = next(c), h = '<section class="hero"><div class="ver">' + (typeof MC_VERSION === 'string' ? MC_VERSION + (/^(update:|kept)/.test(window.__mcLoad || '') ? ' (' + esc(window.__mcLoad) + ')' : '') : '') + '</div><div class="txt"><p>';
    if (i > -1) {
      h += (S.last ? 'Up next' : 'A place to start') + '</p><h1>' + esc(L[i][1]) + '</h1><p class="sub">' + esc(c.title) + ', lesson ' + (i + 1) + ' of ' + L.length + '</p>' +
        '<div class="bar"><i style="width:' + Math.round(100 * (S.watched[c.id] || []).length / L.length) + '%"></i></div><div>' +
        btn('play:' + c.id + ':' + i, 'Play', 'main') + btn('open:' + c.id, 'All lessons') + signin() + '</div>';
    } else {
      h += (L.length ? 'You finished' : 'Continue') + '</p><h1>' + esc(c.title) + '</h1><p class="sub">' + esc(c.by) + '</p><div>' + btn('open:' + c.id, 'Open course', 'main') + signin() + '</div>';
    }
    h += '</div><div class="art" data-pic="' + c.id + '">' + scene(c) + '</div></section>';
    h += row('My courses', S.mine.map(course).filter(ready));
    ['interiors', 'garden', 'food', 'craft'].forEach(function (cat) { h += row(NAMES[cat], COURSES.filter(function (x) { return x.cat === cat && ready(x); })); });
    h += '<div class="foot">' + btn('signin', 'Sign in to Create Academy again') + '<p>Lessons play on the Create Academy site with your own account. Your password is typed there and never seen or stored by this app. This is a personal app, not made by Create Academy. Version ' + (typeof MC_VERSION === 'string' ? MC_VERSION : 'preview') + '.</p></div>';
    app.innerHTML = h; app.scrollTop = 0;
    dress();
    focus(homeFocus && app.querySelector('[data-act="' + homeFocus + '"]') || app.querySelector('button'));
  }
  function open(id) {
    var c = course(id), L = lessons(c), i = next(c), kept = S.mine.indexOf(id) > -1;
    if (!L.length) return act('page:' + id);
    view = { name: 'course', id: id };
    var h = '<section class="top" style="background:' + COLORS[c.cat] + '"><h1>' + esc(c.title) + '</h1><p>' + esc(c.by) + ', ' + (L.length || c.n) + ' lessons</p><div class="acts">' +
      (i > -1 ? btn('play:' + id + ':' + i, i ? 'Play lesson ' + (i + 1) : 'Play from the start', 'main') : btn('page:' + id, 'Open course page', 'main')) +
      btn('keep:' + id, kept ? 'Remove from my courses' : 'Add to my courses') +
      ((S.watched[id] || []).length ? btn('reset:' + id, 'Start over') : '') + btn('home', 'Back') + '</div></section>';
    h += '<div class="list">' + L.map(function (l, n) {
      return '<button class="les' + (n === i ? ' next' : '') + '" data-act="play:' + id + ':' + n + '"><em>' + (n + 1) + '</em><span>' + esc(l[1]) + '</span><i>' + (seen(c, l) ? 'Watched' : n === i ? 'Up next' : '') + '</i></button>';
    }).join('') + '</div>';
    app.innerHTML = h; app.scrollTop = 0; focus(app.querySelector('button'));
  }

  /* Cover pictures: read from each public course page, two at a time, then remembered. The drawings stay if one is missing. */
  var shown = {}, tried = {}, busy = 0, fails = 0;
  var bad = {};
  function pic(id) { return bad[id] ? '' : COVER[id] || S.pics[id]; }
  function spots(id) { return app.querySelectorAll('.tile[data-act="open:' + id + '"],[data-pic="' + id + '"]'); }
  /* Asks the image host for TV-sized versions; the originals are too big. */
  function sized(u, big) { return /^https:\/\/cdn\.sanity\.io\/images\//.test(u) ? u.split('?')[0] + (big ? '?w=960&q=80' : '?w=640&h=400&fit=crop&crop=top&q=75') : u; }
  function paint(id) {
    var e = spots(id);
    for (var i = 0; i < e.length; i++) {
      if (/ pic/.test(e[i].className)) continue;
      var box = e[i].querySelector('u') || e[i];
      box.style.backgroundImage = 'url("' + sized(pic(id), !e[i].querySelector('u')).replace(/["\\\n]/g, encodeURIComponent) + '")'; e[i].className += ' pic';
    }
  }
  function show(id) {
    if (shown[id]) return paint(id);
    var im = new Image(); im.onload = function () { shown[id] = 1; paint(id); };
    im.onerror = function () { delete S.pics[id]; bad[id] = 1; save(); }; im.src = sized(pic(id));
  }
  function dress() {
    COURSES.forEach(function (c) { if (pic(c.id)) show(c.id); });
    fetchPics();
  }
  function fetchPics() {
    if (!tv || fails > 3) return;
    var ids = S.mine.concat(COURSES.map(function (c) { return c.id; }));
    if (S.last) ids.unshift(S.last);
    for (var i = 0; i < ids.length && busy < 2; i++) if (!(pic(ids[i]) && ready(course(ids[i]))) && !tried[ids[i]] && course(ids[i])) getPic(course(ids[i]));
  }
  function getPic(c) {
    var x = new XMLHttpRequest(), over = false; tried[c.id] = 1; busy++;
    function done(html) {
      if (over) return; over = true; busy--;
      if (html) {
        fails = 0;
        var u = cover(html); if (u) { S.pics[c.id] = u; show(c.id); }
        if (!lessons(c).length) { var L = parse(html, c); if (L.length) S.lessons[c.id] = L; }
        save();
      } else fails++;
      if (!busy && view.name === 'home' && ask.className !== 'on') { var f = document.activeElement; homeFocus = f && f.getAttribute('data-act') || ''; home(); }
      setTimeout(fetchPics, 250);
    }
    try {
      x.open('GET', courseUrl(c)); x.timeout = 12000;
      x.onload = function () { done(x.status === 200 && x.responseText); }; x.onerror = x.ontimeout = function () { done(''); }; x.send();
    } catch (e) { done(''); }
  }
  function cover(html) {
    var m = new DOMParser().parseFromString(html, 'text/html').querySelector('meta[property="og:image"],meta[name="og:image"],meta[name="twitter:image"]');
    var u = m && m.getAttribute('content') || ''; if (u.charAt(0) === '/' && u.charAt(1) !== '/') u = SITE + u;
    return /^https:\/\//.test(u) ? u : '';
  }
  function parse(html, c) {
    var doc = new DOMParser().parseFromString(html, 'text/html'), as = doc.querySelectorAll('a[href*="/lessons/"]'), L = [], at = {};
    for (var i = 0; i < as.length; i++) {
      var p = as[i].getAttribute('href').split(/[?#]/)[0], m = p.match(/\/lessons\/([a-z0-9-]+)\/?$/i);
      if (!m || p.indexOf('/' + c.id + '/lessons/') < 0) continue;
      if (at[m[1]]) continue;
      at[m[1]] = 1;
      var t = m[1].replace(/-/g, ' ');
      L.push([m[1], t.charAt(0).toUpperCase() + t.slice(1)]);
    }
    return L;
  }

  /* ---------- Opening lessons ---------- */
  function go(url) {
    if (tv) {
      try {
        var ac = new tizen.ApplicationControl('http://tizen.org/appcontrol/operation/view', url), fail = function () { toast('The TV browser didn’t open. Open Internet from the Home screen and try again.'); };
        var any = function () { try { tizen.application.launchAppControl(ac, null, null, fail); } catch (e) { fail(); } };
        try { tizen.application.launchAppControl(ac, 'org.tizen.browser', null, any); } catch (e) { any(); }
      } catch (e) { toast('This TV can’t open the browser from an app.'); }
      return;
    }
    var a = document.createElement('a'); a.href = url; a.rel = 'noopener';
    if (window.top !== window) a.target = '_blank';
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }
  function play(id, i) {
    var c = course(id), l = lessons(c)[i]; if (!l) return;
    S.last = id; if (S.mine.indexOf(id) < 0) S.mine.unshift(id);
    S.pending = null; save(); stop();
    go(courseUrl(c) + '/lessons/' + l[0]);
    if (tv || window.top !== window) setTimeout(function () { if (!document.hidden) back(); }, 1500);
  }
  /* Coming back from a lesson starts the next one after a short countdown, unless you were only gone a moment. */
  var timer = 0;
  function stop() { clearInterval(timer); timer = 0; var e = document.getElementById('count'); if (e) e.textContent = 'Up next'; }
  function count(n) {
    var e = document.getElementById('count'); stop();
    e.textContent = 'Up next in ' + n;
    timer = setInterval(function () { n--; if (n < 1) { stop(); act('done:1'); } else e.textContent = 'Up next in ' + n; }, 1000);
  }
  /* Shown when you come back from a lesson. */
  function back() {
    var p = S.pending, c = p && course(p.c), L = c && lessons(c); if (!c || !L[p.i]) return;
    var n = L[p.i + 1];
    ask.firstChild.innerHTML = '<p id="count">' + (n ? 'Up next' : 'Last lesson') + '</p><h1>' + esc(n ? n[1] : L[p.i][1]) + '</h1>' +
      (n ? btn('done:1', 'Play next lesson', 'main') : btn('done:0', 'Finish course', 'main')) +
      (n ? btn('done:0', 'Mark watched and stop') : '') + btn('later', 'I haven’t finished yet');
    ask.className = 'on'; focus(ask.querySelector('button'));
    if (n && window.top === window && Date.now() - p.t > 60000) count(10);
  }
  function closeAsk() { stop(); ask.className = ''; S.pending = null; save(); }

  function act(s) {
    var a = s.split(':'), id = a[1], p = S.pending;
    if (view.name === 'home' && a[0] === 'open') homeFocus = s;
    if (a[0] === 'open') open(id);
    else if (a[0] === 'home') home();
    else if (a[0] === 'play') play(id, +a[2]);
    else if (a[0] === 'page') { S.last = id; if (S.mine.indexOf(id) < 0) S.mine.unshift(id); save(); go(courseUrl(course(id))); }
    else if (a[0] === 'signin') { S.signed = true; save(); go(SITE + '/sign_in?return_to=%2Frobots.txt'); }
    else if (a[0] === 'keep') { var n = S.mine.indexOf(id); if (n > -1) S.mine.splice(n, 1); else S.mine.unshift(id); save(); open(id); focus(app.querySelector('[data-act="' + s + '"]')); }
    else if (a[0] === 'reset') { S.watched[id] = []; save(); open(id); }
    else if (a[0] === 'later') { closeAsk(); homeFocus = ''; home(); }
    else if (a[0] === 'done' && p) {
      var c = course(p.c), l = lessons(c)[p.i], w = S.watched[p.c] = S.watched[p.c] || [];
      if (w.indexOf(l[0]) < 0) w.push(l[0]);
      closeAsk(); homeFocus = ''; home();
      if (id === '1') play(p.c, p.i + 1);
    }
  }

  /* ---------- Remote ---------- */
  function focus(el) {
    if (!el) return; el.focus();
    var r = el.getBoundingClientRect(), strip = el.parentNode, H = window.innerHeight;
    if (ask.contains(el)) return;
    if (strip.className === 'strip') { var s = strip.getBoundingClientRect(), pad = parseFloat(getComputedStyle(strip).paddingLeft); strip.scrollLeft += r.left - s.left - pad; }
    if (el.parentNode.parentNode.className === 'txt' || el.parentNode.className === 'acts') app.scrollTop = 0;
    else app.scrollTop += r.top - (H - r.height) / 2;
  }
  function move(dx, dy) {
    var on = ask.className === 'on', all = (on ? ask : app).querySelectorAll('button'), cur = document.activeElement;
    if (!cur || cur.tagName !== 'BUTTON') return focus(all[0]);
    var a = cur.getBoundingClientRect(), best = null, score = 1e9, ax = (a.left + a.right) / 2, ay = (a.top + a.bottom) / 2;
    if (dx && cur.parentNode.className === 'strip') return focus(dx > 0 ? cur.nextElementSibling : cur.previousElementSibling);
    for (var i = 0; i < all.length; i++) {
      if (all[i] === cur) continue;
      var b = all[i].getBoundingClientRect(), bx = (b.left + b.right) / 2, by = (b.top + b.bottom) / 2, along, side;
      if (dy) { along = dy > 0 ? b.top - a.bottom : a.top - b.bottom; side = Math.abs(bx - ax); if (along < -2) continue; }
      else { if (Math.abs(by - ay) > a.height / 2) continue; along = dx > 0 ? b.left - a.right : a.left - b.right; side = 0; if (along < -2) continue; }
      var v = along * 20 + side;
      if (v < score) { score = v; best = all[i]; }
    }
    focus(best);
  }
  document.addEventListener('click', function (e) {
    var t = e.target; while (t && t !== document && !(t.getAttribute && t.getAttribute('data-act'))) t = t.parentNode;
    if (t && t !== document) act(t.getAttribute('data-act'));
  });
  document.addEventListener('keydown', function (e) {
    var k = e.keyCode, on = ask.className === 'on'; if (timer && k !== 13) stop();
    if (k === 37) move(-1, 0); else if (k === 39) move(1, 0); else if (k === 38) move(0, -1); else if (k === 40) move(0, 1);
    else if (k === 415 || k === 10252) { var m = (on ? ask : app).querySelector('.main'); if (m) act(m.getAttribute('data-act')); }
    else if (k === 10009 || k === 27) {
      if (on) act('later'); else if (view.name !== 'home') home();
      else { try { tizen.application.getCurrentApplication().exit(); } catch (x) { toast('Press Home or Exit on the remote to leave.'); } }
    } else return;
    e.preventDefault();
  });
  if (tv) ['MediaPlay', 'MediaPlayPause'].forEach(function (n) { try { tizen.tvinputdevice.registerKey(n); } catch (e) {} });
  document.addEventListener('visibilitychange', function () { if (!document.hidden && S.pending) back(); });
  window.addEventListener('pageshow', function (e) { if (e.persisted && S.pending) back(); });
  function toast(t) { toastEl.textContent = t; toastEl.style.display = 'block'; setTimeout(function () { toastEl.style.display = 'none'; }, 6000); }

  home(); if (S.pending) back();
})();
