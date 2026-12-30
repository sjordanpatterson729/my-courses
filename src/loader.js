/* Gets the newest app straight from this project's GitHub page, so updates don't wait on the download service.
   Keeps the last good copy; if anything fails, runs the copy built into this file. */
var REPO = 'sjordanpatterson729/my-courses', BUILT = '__VERSION__', HOLD = 'mc_app';
var site = /(^|\.)createacademy\.com$/.test(location.hostname), top_ = window.top === window, kept = null;
if (site && top_) try { kept = JSON.parse(localStorage.getItem(HOLD)); } catch (e) {}
function newer(a, b) { a = a.split('.'); b = b.split('.'); for (var i = 0; i < 3; i++) if (+a[i] !== +b[i]) return +a[i] > +b[i]; return false; }
if (kept && !(kept.v && kept.code && !newer(BUILT, kept.v))) kept = null;
function limit(p, ms) { return Promise.race([p, new Promise(function (_, no) { setTimeout(function () { no(new Error('slow')); }, ms); })]); }
window.__mcUpdate = function () {
  return fetch('https://api.github.com/repos/' + REPO + '/commits/main', { headers: { Accept: 'application/vnd.github.sha' }, credentials: 'omit', cache: 'no-store' }).then(function (r) { if (!r.ok) throw new Error('check ' + r.status); return r.text(); }).then(function (sha) {
    if (!/^[0-9a-f]{40}$/.test(sha)) throw new Error('odd answer'); if (kept && kept.sha === sha) return false;
    return fetch('https://raw.githubusercontent.com/' + REPO + '/' + sha + '/app.js', { credentials: 'omit' }).then(function (r) { if (!r.ok) throw new Error('get ' + r.status); return r.text(); }).then(function (code) {
      var v = (code.match(/MC_VERSION = '([\d.]+)'/) || [])[1]; if (!v || !/END OF APP \*\/\s*$/.test(code)) throw new Error('incomplete');
      var changed = v !== (kept ? kept.v : BUILT); kept = { sha: sha, v: v, code: code }; localStorage.setItem(HOLD, JSON.stringify(kept)); return changed;
    });
  });
};
function run() {
  if (kept) { try { (0, eval)(kept.code); return; } catch (e) { window.__mcLoad = 'kept copy failed: ' + e.message; try { localStorage.removeItem(HOLD); } catch (z) {} } }
  if (!window.__myCourses) bundled();
}
if (site && top_ && location.pathname === '/robots.txt') limit(window.__mcUpdate(), 7000).then(function (n) { window.__mcLoad = n ? 'updated' : 'current'; }, function (e) { window.__mcLoad = 'update: ' + e.message; }).then(run);
else run();
