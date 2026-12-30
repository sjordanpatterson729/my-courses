/* The TV app introduces itself as "Safari" with no mention of Chrome, though it is Chrome inside. Video players
   that see Safari choose Apple's way of playing, which this TV lacks. Add the Chrome name, as the TV's own browser does. */
var MC_NET = [];
if (/(^|\.)createacademy\.com$/.test(location.hostname)) (function () {
  try {
    var ua = navigator.userAgent, m = ua.match(/Version\/(\d+)/);
    if (!/Chrome\//.test(ua)) {
      var n = 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/' + (m && +m[1] > 60 ? m[1] : 120) + '.0.0.0 Safari/537.36';
      var set = function (k, v) { Object.defineProperty(Navigator.prototype, k, { get: function () { return v; }, configurable: true }); };
      set('userAgent', n); set('appVersion', n.slice(8)); set('vendor', 'Google Inc.'); set('platform', 'Linux x86_64');
    }
  } catch (e) {}
  /* Notes which requests worked (address without its private part), for the message screen only. */
  function note(u, st) {
    try { var a = new URL(u, location.href); if (!/createacademy\.com|mux|litix|widevine|\.m3u8/.test(a.href) || /^a\.createacademy/.test(a.hostname)) return;
      var t = (a.hostname === location.hostname ? '' : a.hostname.split('.').slice(0, 2).join('.')) + a.pathname.replace(/[A-Za-z0-9]{18,}/g, 'ID').slice(-46) + ' ' + st;
      if (MC_NET.indexOf(t) < 0 && MC_NET.length < 14) MC_NET.push(t); } catch (e) {}
  }
  var f = window.fetch;
  window.fetch = function (r) { var u = r && r.url || String(r), p = f.apply(this, arguments); p.then(function (q) { note(u, q.status); }, function () { note(u, 'failed'); }); return p; };
  var o = XMLHttpRequest.prototype.open;
  XMLHttpRequest.prototype.open = function (m, u) { this.addEventListener('loadend', function () { note(u, this.status || 'failed'); }); return o.apply(this, arguments); };
  ['error', 'warn'].forEach(function (k) { var c = console[k]; console[k] = function () { try { var t = [].map.call(arguments, function (x) { return x && x.message || (typeof x === 'string' ? x : ''); }).join(' ').trim(); if (/video|media|mux|hls|player|play|drm|key|source|codec/i.test(t) && MC_NET.length < 18) MC_NET.push('"' + t.replace(/https?:\S+/g, 'url').slice(0, 90) + '"'); } catch (e) {} return c.apply(this, arguments); }; });
})();
