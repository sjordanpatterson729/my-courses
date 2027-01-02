/* Runs on Create Academy's lesson pages: fills the screen with the lesson's own video, maps the TV remote
   to it, and moves on to the next lesson when it ends. It never copies or saves the video. */
function mcPlayer(slug) {
  var KEY = 'mycourses1', HUB = '/robots.txt', d = document, v = null, tries = 0, t0 = Date.now(), over = false, hideAt = 0, timer = 0, choices = null, pick = 0, off = false, waiting = 0, errs = [];
  window.addEventListener('error', function (e) { if (e.message && errs.length < 3) errs.push(e.message.slice(0, 90)); });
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
  css.textContent = 'html.mcon,html.mcon body{background:#000!important;overflow:hidden!important}html.mcon body *{visibility:hidden!important;animation:none!important;transition:none!important}' +
    '#mc{position:fixed;top:0;left:0;width:100%;height:100%;z-index:2147483647;pointer-events:none;color:#fff;font:400 32px/1.35 SamsungOne,Arial,sans-serif;text-align:left}' +
    '#mc h1{font:400 76px/1.1 Italiana,Didot,Georgia,serif;margin:12px 0 28px;color:inherit}#mc p{margin:0;color:inherit}' +
    '#mc .full{position:absolute;top:0;left:0;width:100%;height:100%;background:#f7f5f2;color:#23211e;padding:0 128px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:center}' +
    '#mc .bar{position:absolute;left:0;right:0;bottom:0;padding:120px 96px 56px;background:linear-gradient(transparent,rgba(0,0,0,.8))}' +
    '#mc .line{height:6px;background:rgba(255,255,255,.35);margin:18px 0 12px}#mc .line i{display:block;height:100%;background:#fff}' +
    '#mc small{display:block;font-size:21px;line-height:1.4;color:#5b554c;margin-top:40px;max-width:1660px;word-break:break-word}#mc .row{display:flex;justify-content:space-between}#mc b{font-weight:400;display:inline-block;border:2px solid #8d867c;border-radius:60px;padding:16px 48px;margin:36px 28px 0 0}#mc b.on{background:#23211e;color:#fff;border-color:#23211e}';
  var ui = d.createElement('div'); ui.id = 'mc';
  function mount() { if (!css.parentNode) (d.head || d.documentElement).appendChild(css); if (ui.parentNode !== d.documentElement) d.documentElement.appendChild(ui); }
  function full(small, big, opts, detail) {
    choices = opts || null; pick = 0;
    ui.innerHTML = '<div class="full"><p id="mcs">' + esc(small) + '</p><h1>' + esc(big) + '</h1><div>' + (opts || []).map(function (o, n) { return '<b class="' + (n ? '' : 'on') + '">' + esc(o[0]) + '</b>'; }).join('') + '</div>' + (detail ? '<small>' + esc(detail) + '</small>' : '') + '</div>';
  }
  /* Watches how smoothly the lesson plays. If the TV drops pictures or runs out of video, it steps the quality down. */
  if (S.cap && Date.now() - (S.capAt || 0) > 864e5) S.cap = 0;
  var hls = null, stalls = [], drops = [], lastQ = null, stepped = 0, stallCount = 0, slowest = 0;
  function engine() {
    if (hls && hls.levels) return hls; hls = null;
    (function look(root) { var a = root.querySelectorAll('*'); for (var n = 0; n < a.length && !hls; n++) { var e = a[n], h = null; try { h = e._hls || e.hlsLib; } catch (x) {} if (h && h.levels) hls = h; else if (e.shadowRoot) look(e.shadowRoot); } })(d);
    return hls;
  }
  function ahead() { try { for (var n = 0; n < v.buffered.length; n++) if (v.buffered.start(n) <= v.currentTime + 0.3 && v.buffered.end(n) >= v.currentTime) return v.buffered.end(n) - v.currentTime; } catch (e) {} return 0; }
  function stepDown(why) {
    var h = engine(); if (!h || !h.levels.length || Date.now() - stepped < 20000) return;
    var now = h.levels[h.currentLevel] && h.levels[h.currentLevel].height || v.videoHeight, best = -1;
    h.levels.forEach(function (l, n) { if (l.height < now && l.height >= 480 && (best < 0 || l.height > h.levels[best].height)) best = n; });
    if (best < 0) return;
    h.autoLevelCapping = best; stepped = Date.now(); drops = []; stalls = []; S.cap = h.levels[best].height; S.capAt = Date.now(); save(); log.push(why + ' -> ' + S.cap + 'p');
  }
  function measure() {
    if (!v || v.isFrame || over || off || v.paused || !v.getVideoPlaybackQuality) { lastQ = null; return; }
    var q = v.getVideoPlaybackQuality(), h = engine();
    if (h && !h.mcSet) { h.mcSet = 1; try { h.config.maxBufferLength = Math.max(h.config.maxBufferLength, 45); } catch (e) {}
      if (S.cap) { var n = -1; h.levels.forEach(function (l, k) { if (l.height <= S.cap && (n < 0 || l.height > h.levels[n].height)) n = k; }); if (n > -1) h.autoLevelCapping = n; } }
    if (lastQ && q.totalVideoFrames > lastQ.t) { drops.push((q.droppedVideoFrames - lastQ.d) / (q.totalVideoFrames - lastQ.t)); if (drops.length > 6) drops.shift(); }
    lastQ = { t: q.totalVideoFrames, d: q.droppedVideoFrames };
    var bad = drops.filter(function (x) { return x > 0.08; }).length; slowest = Math.max(slowest, bad);
    if (bad >= 3) stepDown('jerky');
    stalls = stalls.filter(function (t) { return Date.now() - t < 90000; }); if (stalls.length >= 2) stepDown('waiting');
  }
  setInterval(measure, 2000);
  function stats() {
    if (!v || v.isFrame || !v.getVideoPlaybackQuality) return '';
    var q = v.getVideoPlaybackQuality();
    return 'Check: ' + v.videoHeight + 'p' + (S.cap ? ' (limit ' + S.cap + ')' : '') + ', lost ' + (q.totalVideoFrames ? (100 * q.droppedVideoFrames / q.totalVideoFrames).toFixed(1) : 0) + '%, paused to load ' + stallCount + ', ready ' + Math.round(ahead()) + 's, ' + (v === own ? 'B' : engine() ? 'A' : 'C');
  }
  function bar(note, more) {
    if (over || !v || choices) return;
    ui.innerHTML = '<div class="bar"><p>' + esc(note || title) + '</p><div class="line"><i style="width:' + (100 * v.currentTime / (v.duration || 1)) + '%"></i></div><div class="row"><span>' + clock(v.currentTime) + '</span><span>' + clock(v.duration) + '</span></div>' + (more ? '<p style="font-size:26px;margin-top:14px;opacity:.85">' + esc(stats()) + '</p>' : '') + '</div>';
    hideAt = v.paused ? Infinity : Date.now() + (more ? 12000 : 3500);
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
  function area(e) { var r = e.getBoundingClientRect(); return r.width * r.height; }
  function best() {
    var a = find(d, []);
    a.sort(function (x, y) { return (x.loop - y.loop) || (y.readyState > 0) - (x.readyState > 0) || area(y) - area(x); });
    return a[0] && !(a[0].loop && a[0].muted) ? a[0] : frame;
  }
  /* A player inside a frame talks to us through messages, because its page can't be reached directly. */
  var frame = null;
  window.addEventListener('message', function (e) {
    var m = e.data; if (!m || !m.mcVideo) return;
    if (!frame) {
      var el = [].filter.call(d.querySelectorAll('iframe'), function (f) { return f.contentWindow === e.source; })[0]; if (!el) return;
      var on = {}, say = function (c, x) { e.source.postMessage({ mcDo: c, x: x }, '*'); };
      frame = { el: el, st: m, isFrame: true, isConnected: true, style: el.style, on: on, play: function () { say('play'); }, pause: function () { say('pause'); frame.st.paused = true; },
        addEventListener: function (n, f) { on[n] = f; }, getRootNode: function () { return d; }, get parentNode() { return el.parentNode; },
        get currentTime() { return frame.st.t; }, set currentTime(x) { frame.st.t = x; say('seek', x); }, get duration() { return frame.st.d; }, get paused() { return frame.st.paused; }, get readyState() { return frame.st.rs; }, get error() { return frame.st.err ? { message: frame.st.err } : null; } };
    }
    var was = frame.st; frame.st = m;
    if (was.paused && !m.paused && frame.on.playing) frame.on.playing();
    if (m.ended && !was.ended && frame.on.ended) frame.on.ended();
  });
  function force(e, o) { for (var k in o) e.style.setProperty(k, o[k], 'important'); }
  /* Still covering the screen? Rewriting styles while playing costs an older TV smooth playback. */
  var ticks = 0;
  function filled() {
    var e = v.isFrame ? v.el : v, b = e.getBoundingClientRect();
    return Math.abs(b.left) < 3 && Math.abs(b.top) < 3 && Math.abs(b.width - window.innerWidth) < 8 && Math.abs(b.height - window.innerHeight) < 8 && getComputedStyle(e).visibility === 'visible' && d.documentElement.classList.contains('mcon');
  }
  function fill() {
    d.documentElement.classList.add('mcon');
    force(v.isFrame ? v.el : v, { position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', 'max-width': 'none', 'max-height': 'none', margin: 0, 'object-fit': 'contain', background: '#000', visibility: 'visible', opacity: 1, transform: 'none', 'border-radius': 0, display: 'block', 'z-index': 2147483000 });
    for (var e = v.parentNode; e && e !== d.body && e !== d; e = e.parentNode || e.host) {
      if (e.host) { e = e.host; }
      if (e.style) force(e, { transform: 'none', filter: 'none', perspective: 'none', contain: 'none', 'will-change': 'auto', 'clip-path': 'none', 'backdrop-filter': 'none', opacity: 1 });
      if (e === d.body) break;
    }
  }
  function play() {
    var p, h = v.getRootNode && v.getRootNode().host;
    try { p = h && typeof h.play === 'function' ? h.play() : v.play(); } catch (e) { p = v.play(); }
    if (p && p.catch) p.catch(function () { if (v.paused && !over) bar('Press OK to play: ' + title); });
  }
  function attach(x) {
    v = x; waiting = Date.now(); v.muted = false; v.controls = false; choices = null;
    var resumed = false, start = function () { if (!resumed && v.duration) { resumed = true; var p = S.pos[pk]; if (p > 15 && p < v.duration - 20) v.currentTime = p; } };
    if (v.readyState > 0) start(); v.addEventListener('loadedmetadata', start);
    v.addEventListener('ended', done);
    var seekAt = 0; v.addEventListener('seeking', function () { seekAt = Date.now(); });
    v.addEventListener('waiting', function () { if (!v || v.currentTime < 2 || v.seeking || Date.now() - seekAt < 6000) return; stallCount++; stalls.push(Date.now()); });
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
  /* The site only loads its player once the video spot is pressed, so press it as a mouse would. */
  var log = [];
  function press(e, why) {
    if (!e) return false;
    e.scrollIntoView({ block: 'center' });
    var r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = d.elementFromPoint(x, y);
    if (!t || !(e.contains(t) || t.contains(e)) || ui.contains(t)) t = e;
    ['pointerover', 'mouseover', 'pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click'].forEach(function (n) {
      var o = { bubbles: true, cancelable: true, composed: true, view: window, clientX: x, clientY: y, button: 0, detail: 1, pointerId: 1, pointerType: 'mouse', isPrimary: true };
      t.dispatchEvent(/^pointer/.test(n) ? new PointerEvent(n, o) : new MouseEvent(n, o));
    });
    log.push(why + '>' + tag(t)); return true;
  }
  function tag(e) { return e.tagName.toLowerCase() + (typeof e.className === 'string' && e.className ? '.' + e.className.trim().split(/\s+/).slice(0, 2).join('.').slice(0, 36) : ''); }
  function spot() {
    var a = [].filter.call(d.querySelectorAll('*'), function (e) { return [].some.call(e.attributes, function (t) { return /playback-?_?id/i.test(t.name) && t.value; }); });
    a.sort(function (x, y) { return (area(y) > 0) - (area(x) > 0); }); return a[0];
  }
  function named(root) {
    return [].filter.call(root.querySelectorAll('button,[role=button],a'), function (e) {
      var t = ((e.getAttribute('aria-label') || '') + ' ' + (e.textContent || '')).trim(), h = e.getAttribute('href') || '';
      return t.length < 60 && /^(play|watch|start|resume)\b/i.test(t) && !/trailer|preview|subscri|join|trial/i.test(t) && (!h || h.charAt(0) === '#' || h.split(/[?#]/)[0] === location.pathname);
    })[0];
  }
  function nudge() {
    var sp = spot(), way = tries % 4;
    if (sp && way === 1) return press(named(sp) || sp.querySelector('button,[role=button]') || sp, 'spot');
    if (sp && way === 2) return press(sp, 'middle') ;
    if (way === 3 || !sp) {
      var hosts = [].filter.call(d.querySelectorAll('*'), function (e) { return e.tagName.indexOf('-') > 0 && typeof e.play === 'function'; });
      if (named(d)) return press(named(d), 'named');
      if (hosts[0]) { try { var p = hosts[0].play(); if (p && p.catch) p.catch(function () {}); } catch (e) {} log.push('host'); return; }
    }
    var big = sp && sp.parentElement ? [sp.parentElement] : [].slice.call(d.querySelectorAll('button')).filter(function (e) { return area(e) > 90000 && !/subscri|join|trial|sign|buy/i.test(e.textContent); });
    press(big[0], 'around');
  }
  /* If the site's player can't run on this TV, use the lesson stream that the page already gave this signed-in
     viewer, and play it with the TV's own player. Stream keys are never shown, saved or sent anywhere. */
  var extra = '', own = null, asked = {}, how = '';
  function frames() {
    [].forEach.call(d.querySelectorAll('turbo-frame[src]'), function (f) {
      var u = f.getAttribute('src'); if (asked[u] || f.hasAttribute('complete') && f.children.length > 1) return;
      var url; try { url = new URL(u, location.href); } catch (e) { return; }
      if (url.origin !== location.origin) return; asked[u] = 'asked';
      fetch(url.href, { credentials: 'same-origin', headers: { 'Turbo-Frame': f.id, Accept: 'text/html' } }).then(function (q) { asked[u] = q.status; return q.ok ? q.text() : ''; }).then(function (t) { extra += t; }).catch(function () { asked[u] = 'failed'; });
    });
  }
  function streams() {
    var out = [], add = function (id, tok, why) { if (!out.some(function (o) { return o.key === id; })) out.push({ key: id, tok: tok || '', why: why }); };
    var docs = [d]; if (extra) docs.push(new DOMParser().parseFromString(extra, 'text/html'));
    docs.forEach(function (doc) {
      var all = doc.querySelectorAll('*');
      for (var n = 0; n < all.length; n++) {
        var id = '', tok = '', why = '', at = all[n].attributes;
        if (all[n].id === 'mc') continue;
        for (var k = 0; k < at.length; k++) {
          var name = at[k].name, val = at[k].value;
          if (/playback-?_?id/i.test(name) && /^[A-Za-z0-9]{16,}$/.test(val)) { id = val; why = all[n].tagName.toLowerCase() + ' ' + name; }
          else if (/^eyJ[\w-]+\.[\w-]+\.[\w-]+$/.test(val) && !/thumb|story|drm|image|gif/i.test(name)) tok = val;
          else if (/\.m3u8/.test(val) && /^https:/.test(val)) { id = val; why = all[n].tagName.toLowerCase() + ' ' + name; }
          else if (/^\s*[\[{]/.test(val) && /playback_?id|m3u8/i.test(val)) text(val, all[n].tagName.toLowerCase() + ' ' + name);
        }
        if (id) add(id, tok, why);
        if (all[n].tagName === 'SCRIPT' && !all[n].src && /playback_?id|m3u8/i.test(all[n].textContent)) text(all[n].textContent, 'script');
      }
    });
    function text(t, why) {
      t = t.replace(/\\u0026/g, '&').replace(/\\\//g, '/').replace(/\\"/g, '"');
      var m = t.match(/https:\/\/[^\s"'<>\\]+\.m3u8[^\s"'<>\\]*/); if (m) return add(m[0], '', why);
      m = t.match(/playback_?id["']?\s*[:=]\s*["']([A-Za-z0-9]{16,})["']/i);
      if (m) { var k = t.match(/(?:playback_?token|"playback"|"token"|\btoken)["']?\s*[:=]\s*["'](eyJ[\w.-]+)["']/i); add(m[1], k && k[1], why); }
    }
    return out;
  }
  function useStream() {
    var a = streams(); if (own || !a.length) return false;
    var pickd = a.filter(function (x) { return x.tok || /token=/.test(x.key); })[0] || a[0];
    how = pickd.why;
    own = d.createElement('video'); own.setAttribute('playsinline', ''); own.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:#000';
    var addr = /^https:/.test(pickd.key) ? pickd.key : 'https://stream.mux.com/' + pickd.key + '.m3u8' + (pickd.tok ? '?token=' + pickd.tok : '');
    fetch(addr).then(function (q) { log.push('stream ' + q.status); }).catch(function () { log.push('stream blocked'); });
    own.addEventListener('error', function () { log.push('own error ' + (own.error ? own.error.code + ' ' + (own.error.message || '').slice(0, 50) : '')); });
    own.addEventListener('error', function () { if (!own.hls) library(addr); });
    own.src = addr; d.documentElement.insertBefore(own, ui); attach(own); return true;
  }
  function library(addr) {
    own.hls = 1; busy = Date.now();
    var urls = ['https://cdnjs.cloudflare.com/ajax/libs/hls.js/1.5.13/hls.min.js', 'https://cdn.jsdelivr.net/npm/hls.js@1.5.13/dist/hls.min.js'];
    (function load(n) {
      if (n >= urls.length) { log.push('library blocked'); busy = 0; return; }
      var t = d.createElement('script'); t.src = urls[n]; t.onerror = function () { load(n + 1); };
      t.onload = function () {
        if (!window.Hls || !Hls.isSupported()) { log.push('library unsupported'); busy = 0; return; }
        own.removeAttribute('src'); var h = new Hls(); own.hlsLib = h; log.push('library');
        h.on(Hls.Events.ERROR, function (e, x) { if (x.fatal) { log.push('library ' + x.details + ' ' + (x.response && x.response.code || '')); busy = 0; h.destroy(); } });
        h.on(Hls.Events.MANIFEST_PARSED, function () { play(); }); h.loadSource(addr); h.attachMedia(own);
      };
      (d.head || d.documentElement).appendChild(t);
    })(0);
  }
  var busy = 0, drm = '?';
  try { navigator.requestMediaKeySystemAccess('com.widevine.alpha', [{ initDataTypes: ['cenc'], videoCapabilities: [{ contentType: 'video/mp4; codecs="avc1.42E01E"' }] }]).then(function () { drm = 'yes'; }, function () { drm = 'no'; }); } catch (e) { drm = 'none'; }
  /* Any "unavailable" message that the site itself is showing. */
  function said() {
    var w = d.createTreeWalker(d.body, 4), n, o = [];
    while ((n = w.nextNode())) if (/unavailable|can.?t be played|unable to|went wrong|not supported|try again/i.test(n.data) && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(n.parentNode.tagName)) o.push(n.data.trim().slice(0, 110));
    return o.slice(0, 2);
  }
  function report() {
    var sp = spot(), st = streams(), inside = [], up = [];
    if (sp) { [].slice.call(sp.querySelectorAll('*'), 0, 14).forEach(function (e) { inside.push(tag(e)); }); for (var e = sp.parentElement; e && e !== d.body && up.length < 4; e = e.parentElement) up.push(tag(e)); }
    var r = sp && sp.getBoundingClientRect();
    return basic() + '. Site says: ' + (said().join(' | ') || 'nothing') + '. Requests: ' + (MC_NET.join(', ') || 'none') + '. DRM ' + drm + ', MSE ' + (window.MediaSource ? 'yes' : 'no') + '. Tried: ' + (log.join(', ') || 'nothing') + '. Spot: ' + (sp ? tag(sp) + ' ' + Math.round(r.width) + 'x' + Math.round(r.height) + ' {' + [].map.call(sp.attributes, function (t) { return t.name.replace(/^data-/, '') + (t.name === 'class' ? '' : /^(true|false|\d{1,4}|[a-z_-]{1,14})$/.test(t.value) ? '=' + t.value : '#' + t.value.length); }).join(' ') + '} inside: ' + (inside.join(' ') || 'empty') + ' within: ' + up.join(' < ') : 'none') +
      '. Streams: ' + (st.map(function (x) { return x.why + (x.tok || /token=/.test(x.key) ? '+key' : ''); }).slice(0, 4).join(' ') || 'none') + '. Scripts: ' + [].filter.call(d.scripts, function (x) { return x.src && /createacademy|mux|jsdelivr|unpkg/.test(x.src); }).map(function (x) { return x.src.split('/').pop().split('?')[0].slice(0, 28); }).slice(0, 10).join(' ');
  }
  function basic() {
    var vs = find(d, []), tags = {}, all = d.querySelectorAll('*');
    for (var n = 0; n < all.length; n++) if (all[n].tagName.indexOf('-') > 0) tags[all[n].tagName.toLowerCase()] = 1;
    return 'For Claude: v' + MC_VERSION + ' (' + (window.__mcLoad || 'kept') + '), videos ' + vs.length + vs.slice(0, 3).map(function (x) { return ' [ready ' + x.readyState + (x.loop ? ' loop' : '') + (x.currentSrc ? ' ' + x.currentSrc.slice(0, 32) : ' no source') + (x.error ? ' error ' + x.error.code + ' ' + (x.error.message || '').slice(0, 60) : '') + ']'; }).join('') +
      ', parts ' + (Object.keys(tags).slice(0, 8).join(' ') || 'none') + ', frames ' + ([].map.call(d.querySelectorAll('iframe'), function (f) { return (f.src.split('/')[2] || 'inline'); }).slice(0, 5).join(' ') || 'none') +
      ', sign-in link ' + (d.querySelector('a[href*="/sign_in"]') ? 'yes' : 'no') + ', buttons ' + [].slice.call([].map.call(d.querySelectorAll('button,[role=button]'), function (e) { return (e.getAttribute('aria-label') || e.textContent || '-').trim().slice(0, 18); }), 6, 14).join(' / ') +
      (v && v.error && v !== own ? ', player error ' + (v.error.message || v.error.code) : '') + (errs.length ? ', page errors ' + errs.join(' ; ') : '');
  }
  /* While the message screen is up, look for a fix now and then and use it at once. */
  var watching = 0;
  function watch() {
    if (watching || !window.__mcUpdate) return; var left = 40;
    watching = setInterval(function () { if (left-- < 1 || (v && !choices)) { clearInterval(watching); watching = 0; return; } window.__mcUpdate().then(function (n) { if (n) location.reload(); }).catch(function () {}); }, 80000);
  }
  function stuck(line) {
    watch();
    var out = !!d.querySelector('a[href*="/sign_in"]');
    d.documentElement.classList.remove('mcon');
    full(out ? 'Create Academy may have signed you out' : 'The video didn’t start by itself', title, [['Open the page', openPage], ['Try again', function () { location.reload(); }]].concat(out ? [['Sign in', function () { location.href = '/sign_in?return_to=' + encodeURIComponent(location.pathname); }]] : []).concat([['My courses', hub]]), line || report());
  }
  /* Shows Create Academy's own page. Once its video is playing, the app takes over again. */
  function openPage() {
    off = true; choices = null; ui.innerHTML = ''; d.documentElement.classList.remove('mcon');
    if (v && v.style) v.style.cssText = '';
    v = null; mcPages();
    var w = setInterval(function () {
      var x = find(d, []).filter(function (e) { return !e.paused && !e.loop && e.currentTime > 0.5; })[0] || (frame && !frame.paused && frame.currentTime > 0.5 ? frame : null);
      if (x) { clearInterval(w); off = false; window.mcStop = true; var h = d.getElementById('mch'); if (h) h.parentNode.removeChild(h); attach(x); }
    }, 500);
  }

  full(c ? c.title : 'Loading', title); mount();
  setInterval(function () {
    mount();
    if (over || off) return;
    if (v && v === own && !own.isConnected && !own.error) { log.push('put back'); d.documentElement.insertBefore(own, ui); play(); }
    if (v && !v.isConnected) { v = null; d.documentElement.classList.remove('mcon'); if (!choices) full(c ? c.title : 'Loading', title); }
    if (!v) {
      var x = best(), s = Date.now() - t0;
      if (x) return attach(x);
      if (s > 1500 + tries * 2200 && tries < 4) { tries++; nudge(); }
      if (s > 2500) frames();
      if (s > 11000 && !own && useStream()) return;
      if (s > 22000 && !choices) stuck();
      return;
    }
    if (choices) { if (!v.paused && v.currentTime > 0.5) { choices = null; ui.innerHTML = ''; } else return; }
    if (ticks++ % 5 === 0 && !filled()) fill();
    if (busy && Date.now() - busy < 14000 && !v.readyState) return;
    if (v.error || !v.readyState && Date.now() - waiting > 16000) {
      if (v !== own && !own && useStream()) return;
      var line = report(); if (v === own) { own.parentNode.removeChild(own); v = null; }
      return stuck(line);
    }
    if (v.duration && v.currentTime > v.duration - 0.4 && v.paused) return done();
    if (Date.now() > hideAt) { ui.innerHTML = ''; hideAt = Infinity; }
  }, 400);
  setInterval(function () { if (v && !v.paused) keep(); }, 5000);

  window.addEventListener('keydown', function (e) {
    if (off) return;
    var k = e.keyCode, used = true;
    if (choices) {
      if (k === 37 || k === 39) { pick = Math.max(0, Math.min(choices.length - 1, pick + (k === 39 ? 1 : -1))); [].forEach.call(ui.querySelectorAll('b'), function (b, n) { b.className = n === pick ? 'on' : ''; }); }
      else if (k === 13) { clearInterval(timer); choices[pick][1](); }
      else if (k === 10009 || k === 27) { clearInterval(timer); hub(); }
      else used = false;
    } else if (k === 10009 || k === 27 || k === 413) hub();
    else if (!v && (k === 13 || k === 10252 || k === 415)) { log.push('ok'); press(named(d) || spot(), 'user'); }
    else if (v && (k === 13 || k === 10252 || k === 415 || k === 19)) { if (k !== 19 && v.paused) play(); else v.pause(); bar(); }
    else if (v && (k === 37 || k === 39 || k === 412 || k === 417)) { v.currentTime = Math.max(0, Math.min((v.duration || 1e9) - 1, v.currentTime + (k === 37 ? -10 : k === 39 ? 10 : k === 412 ? -30 : 30))); bar(); }
    else if (k === 38 || k === 40) bar('', true);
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
  function list() { return [].slice.call(d.querySelectorAll('a[href],button,input,select,textarea,video,iframe,[role=button],mux-player,video-js')).filter(function (e) { var r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 && !e.disabled && e.type !== 'hidden' && getComputedStyle(e).visibility !== 'hidden'; }); }
  function typing(e) { return e && (e.tagName === 'TEXTAREA' || e.tagName === 'INPUT' && !/^(checkbox|radio|submit|button)$/.test(e.type)); }
  function set(e) { if (!e) return; if (cur) cur.classList.remove('mcf'); cur = e; e.classList.add('mcf'); if (typing(d.activeElement)) d.activeElement.blur(); if (!typing(e)) e.focus(); e.scrollIntoView({ block: 'center' }); }
  function first() { var a = list(); return a.filter(typing)[0] || a[0]; }
  setTimeout(function () { if (!cur) set(first()); }, 1200);
  window.addEventListener('keydown', function (e) {
    if (window.mcStop) return;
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
    if (k === 13 && cur && cur.isConnected) { e.preventDefault(); e.stopImmediatePropagation(); if (typing(cur)) { cur.blur(); cur.focus(); } else if (typeof cur.play === 'function') { if (cur.paused) cur.play(); else cur.pause(); } else cur.click(); }
  }, true);
}

/* Inside a player's own frame: report on its video and obey the remote. */
function mcFrame() {
  var v = null;
  function look(root) { var a = root.querySelectorAll('*'); for (var n = 0; n < a.length; n++) { if (a[n].tagName === 'VIDEO') return a[n]; if (a[n].shadowRoot) { var x = look(a[n].shadowRoot); if (x) return x; } } return null; }
  setInterval(function () { if (!v || !v.isConnected) v = look(document); if (v) window.top.postMessage({ mcVideo: 1, t: v.currentTime, d: v.duration || 0, paused: v.paused, ended: v.ended, rs: v.readyState, err: v.error ? v.error.message || 'code ' + v.error.code : '' }, '*'); }, 500);
  window.addEventListener('message', function (e) {
    var m = e.data; if (!m || !m.mcDo || !v || e.source !== window.top || !/^https:\/\/(www\.)?createacademy\.com$/.test(e.origin)) return;
    if (m.mcDo === 'play') { v.muted = false; var p = v.play(); if (p && p.catch) p.catch(function () {}); } else if (m.mcDo === 'pause') v.pause(); else if (m.mcDo === 'seek') v.currentTime = m.x;
  });
}
