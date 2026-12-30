/* Small pieces newer browsers have and 2020 Samsung TVs lack. Added early so the site's own player can use them. */
(function (w) {
  if (typeof globalThis === 'undefined') w.globalThis = w;
  function add(o, k, f) { if (o && !o[k]) Object.defineProperty(o, k, { value: f, writable: true, configurable: true }); }
  add(w, 'queueMicrotask', function (f) { Promise.resolve().then(f).catch(function (e) { setTimeout(function () { throw e; }); }); });
  add(Object, 'fromEntries', function (it) { var o = {}; Array.from(it).forEach(function (p) { o[p[0]] = p[1]; }); return o; });
  add(Object, 'hasOwn', function (o, k) { return Object.prototype.hasOwnProperty.call(o, k); });
  add(Promise, 'allSettled', function (a) { return Promise.all(Array.from(a).map(function (p) { return Promise.resolve(p).then(function (v) { return { status: 'fulfilled', value: v }; }, function (r) { return { status: 'rejected', reason: r }; }); })); });
  add(Array.prototype, 'at', function (n) { n = Math.trunc(n) || 0; return this[n < 0 ? this.length + n : n]; });
  add(String.prototype, 'at', function (n) { n = Math.trunc(n) || 0; return this[n < 0 ? this.length + n : n]; });
  add(String.prototype, 'replaceAll', function (a, b) { return a instanceof RegExp ? this.replace(a, b) : this.split(a).join(typeof b === 'function' ? b(a) : b); });
  add(String.prototype, 'matchAll', function (r) { var x = new RegExp(r.source, r.flags), s = String(this), o = [], m; while ((m = x.exec(s))) { o.push(m); if (m[0] === '') x.lastIndex++; } return o[Symbol.iterator](); });
  add(Element.prototype, 'replaceChildren', function () { while (this.firstChild) this.removeChild(this.firstChild); this.append.apply(this, arguments); });
  add(w, 'structuredClone', function (x) { return x === undefined ? x : JSON.parse(JSON.stringify(x)); });
})(window);
