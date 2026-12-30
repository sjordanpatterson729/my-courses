/* Home screen: categories, courses and lessons side by side, moved through with the remote. */
(function () {
  var SITE = 'https://www.createacademy.com', KEY = 'mycourses1', COVER = window.COVERS || {};
  var framed = window.top !== window;
  var NAMES = { mine: 'Continue', interiors: 'Interiors', garden: 'Garden and flowers', food: 'Food and drink', craft: 'Arts and craft' };
  var ART = {
    /* paper lantern, branch in a vase, bowl with a pear, brushed ink circle */
    interiors: '<path d="M100 0v42" stroke="#4d483f" stroke-width="1.5"/><ellipse cx="100" cy="98" rx="66" ry="56" fill="#fffdf9"/><path d="M118 44a66 56 0 0 1 0 108q30-54 0-108z" fill="#d8cfc1"/><path d="M42 72q58 14 116 0M34 98q66 16 132 0M42 124q58 14 116 0" stroke="#bdb2a2" stroke-width="1.5" fill="none"/><path d="M86 42h28M86 154h28" stroke="#4d483f" stroke-width="4"/>',
    garden: '<path d="M96 122Q92 66 132 14M97 92Q78 70 60 66M108 58q22-6 36-2" stroke="#5d5a4c" stroke-width="2.5" fill="none"/><path d="M132 14q18 2 20 22-20-2-20-22zM60 66q-20-10-26 6 16 10 26-6zM144 56q18-10 26 6-16 10-26-6zM116 40q-22-4-22-22 20 4 22 22zM80 74q-4-20 12-28 8 18-12 28z" fill="#8b9078"/><path d="M86 122h24q-2 14 14 26 14 30-10 46H82q-24-16-10-46 16-12 14-26z" fill="#fbf9f5"/><path d="M102 122h8q-2 14 14 26 14 30-10 46h-14q20-24 6-46-6-10-4-26z" fill="#cdc7b9"/>',
    food: '<path d="M106 84q-26-2-24-30 2-14 14-18 4-16 14-14t10 18q14 8 12 24-2 20-26 20z" fill="#a99a72"/><path d="M110 22q-2-10 6-16" stroke="#4d483f" stroke-width="3" fill="none"/><path d="M26 84h148q-4 78-74 78T26 84z" fill="#fbf7f1"/><path d="M126 84h48q-4 78-74 78 36-20 26-78z" fill="#d3c2b0"/><path d="M76 162h48v8H76z" fill="#bba893"/>',
    craft: '<path d="M132 38C84 14 34 50 34 102s46 80 88 66 56-66 28-104" stroke="#2b2926" stroke-width="13" fill="none" stroke-linecap="round"/><path d="M137 48C94 26 48 56 45 102" stroke="#e0dfde" stroke-width="2" fill="none"/><path d="M146 58q26 34 6 78" stroke="#2b2926" stroke-width="5" fill="none"/>'
  };
  var S = { watched: {}, mine: [], last: '', pending: null, lessons: {}, signed: false, pics: {}, pos: {} };
  try { var saved = JSON.parse(localStorage.getItem(KEY)); if (saved) for (var k in S) if (saved[k]) S[k] = saved[k]; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function $(id) { return document.getElementById(id); }
  function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function course(id) { for (var i = 0; i < COURSES.length; i++) if (COURSES[i].id === id) return COURSES[i]; }
  function lessons(c) { return LESSONS[c.id] || []; }
  function seen(c, l) { return (S.watched[c.id] || []).indexOf(l[0]) > -1; }
  function next(c) { var L = lessons(c); for (var i = 0; i < L.length; i++) if (!seen(c, L[i])) return i; return -1; }
  function inCat(cat) {
    var a = cat === 'mine' ? S.mine.map(course) : COURSES.filter(function (c) { return c.cat === cat; });
    return a.filter(function (c) { return c && lessons(c).length; });
  }
  function thumb(u) { return /^https:\/\/cdn\.sanity\.io\/images\//.test(u || '') ? u.split('?')[0] + '?w=320&h=200&fit=crop&crop=top&q=75' : u || ''; }

  var cat = '', cur = '';

  /* ---------- The three lists ---------- */
  function drawCats() {
    $('cats').innerHTML = '<h1>My courses</h1>' + Object.keys(NAMES).filter(function (n) { return inCat(n).length; }).map(function (n) {
      return '<button data-cat="' + n + '"><span>' + NAMES[n] + '</span><i>' + inCat(n).length + '</i></button>';
    }).join('') + '<button data-go="signin" class="low"><span>' + (S.signed ? 'Sign in again' : 'Sign in') + '</span></button>';
  }
  function pickCat(n) {
    if (n === cat) return; cat = n;
    $('courses').innerHTML = '<h2>' + NAMES[n] + '</h2>' + inCat(n).map(function (c) {
      var done = (S.watched[c.id] || []).length, u = thumb(COVER[c.id]);
      return '<button data-course="' + c.id + '"><u class="' + c.cat + '"><svg viewBox="0 0 200 200" aria-hidden="true">' + ART[c.cat] + '</svg>' + (u ? '<img alt="" loading="lazy" src="' + esc(u) + '">' : '') + '</u><span><b>' + esc(c.title) + '</b>' + esc(c.by) + '<br>' + (done ? done + ' of ' : '') + lessons(c).length + (done ? ' watched' : ' lessons') + '</span></button>';
    }).join('');
    [].forEach.call($('courses').querySelectorAll('img'), function (im) { im.onerror = function () { im.style.display = 'none'; }; });
    $('courses').scrollTop = 0;
    mark('cats', '[data-cat="' + n + '"]');
    var first = inCat(n)[0]; cur = ''; pickCourse(first.id);
  }
  function pickCourse(id) {
    if (id === cur) return; cur = id;
    var c = course(id), L = lessons(c), up = next(c), done = (S.watched[id] || []).length;
    $('lessons').innerHTML = '<h2>' + esc(c.title) + '</h2><p>' + esc(c.by) + ', ' + (done ? done + ' of ' + L.length + ' watched' : L.length + ' lessons') + '</p>' + L.map(function (l, n) {
      var at = S.pos[id + '/' + l[0]], note = seen(c, l) ? 'Watched' : at > 15 ? 'Resume at ' + Math.floor(at / 60) + ':' + ('0' + Math.floor(at % 60)).slice(-2) : n === up ? 'Up next' : '';
      return '<button data-lesson="' + n + '" class="' + (n === up ? 'up' : '') + '"><em>' + (n + 1) + '</em><span>' + esc(l[1]) + '</span><i>' + note + '</i></button>';
    }).join('') + (done ? '<button data-go="reset" class="low"><em></em><span>Start this course over</span></button>' : '') +
      (S.mine.indexOf(id) > -1 ? '<button data-go="drop" class="low"><em></em><span>Remove from Continue</span></button>' : '');
    $('lessons').scrollTop = 0;
    mark('courses', '[data-course="' + id + '"]');
  }
  function mark(pane, sel) {
    var o = $(pane).querySelector('.sel'); if (o) o.classList.remove('sel');
    var e = $(pane).querySelector(sel); if (e) e.classList.add('sel');
  }

  /* ---------- Moving around ---------- */
  function focus(e) {
    if (!e) return; e.focus({ preventScroll: true });
    var p = e.parentNode, r = e.getBoundingClientRect(), b = p.getBoundingClientRect();
    p.scrollTop += r.top - b.top - (b.height - r.height) / 2;
    if (e.getAttribute('data-cat')) pickCat(e.getAttribute('data-cat'));
    if (e.getAttribute('data-course')) pickCourse(e.getAttribute('data-course'));
  }
  function enter(pane) {
    var p = $(pane); focus((pane === 'lessons' ? p.querySelector('.up') : p.querySelector('.sel')) || p.querySelector('button'));
  }
  function go(url) {
    if (!framed) { location.href = url; return; }
    var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener'; document.body.appendChild(a); a.click(); document.body.removeChild(a);
  }
  function act(e) {
    var g = e.getAttribute('data-go'), n = e.getAttribute('data-lesson'), c = course(cur);
    if (e.getAttribute('data-cat')) { pickCat(e.getAttribute('data-cat')); enter('courses'); }
    else if (e.getAttribute('data-course')) { pickCourse(e.getAttribute('data-course')); enter('lessons'); }
    else if (n !== null) {
      S.last = c.id; S.mine = [c.id].concat(S.mine.filter(function (x) { return x !== c.id; })); S.pending = null; save();
      go(SITE + '/online-courses/' + c.path + '/lessons/' + lessons(c)[+n][0]);
    }
    else if (g === 'signin') { S.signed = true; save(); go(SITE + '/sign_in?return_to=%2Frobots.txt'); }
    else if (g === 'reset') { lessons(c).forEach(function (l) { delete S.pos[c.id + '/' + l[0]]; }); S.watched[c.id] = []; save(); redraw(c.id); enter('lessons'); }
    else if (g === 'drop') { S.mine = S.mine.filter(function (x) { return x !== c.id; }); if (S.last === c.id) S.last = S.mine[0] || ''; save(); drawCats(); if (cat === 'mine' && !S.mine.length) redraw('', c.cat); else redraw(cat === 'mine' ? '' : c.id); enter('courses'); }
  }
  function redraw(id, other) { var n = other || cat; cat = ''; pickCat(n); if (id) pickCourse(id); }
  document.addEventListener('click', function (ev) {
    var e = ev.target; while (e && e.tagName !== 'BUTTON') e = e.parentNode;
    if (e && e.tagName === 'BUTTON') act(e);
  });
  document.addEventListener('keydown', function (ev) {
    var k = ev.keyCode, e = document.activeElement, p = e && e.tagName === 'BUTTON' ? e.parentNode.id : '';
    if (k >= 37 && k <= 40 && !p) enter('courses');
    else if (k === 38 || k === 40) {
      var x = e; do { x = k === 40 ? x.nextElementSibling : x.previousElementSibling; } while (x && x.tagName !== 'BUTTON'); focus(x);
    }
    else if (k === 39) { if (p === 'cats') enter('courses'); else if (p === 'courses') enter('lessons'); }
    else if (k === 37) { if (p === 'lessons') enter('courses'); else if (p === 'courses') enter('cats'); }
    else if (k === 415 || k === 10252) { var u = $('lessons').querySelector('.up'); if (u) act(p === 'lessons' ? e : u); }
    else if (k === 10009 || k === 27) {
      if (p === 'lessons') enter('courses'); else if (p === 'courses') enter('cats');
      else { try { tizen.application.getCurrentApplication().exit(); } catch (z) { toast('Press Home or Exit on the remote to leave.'); } }
    }
    else return;
    ev.preventDefault();
  });
  function toast(t) { var o = $('toast'); o.textContent = t; o.style.display = 'block'; setTimeout(function () { o.style.display = 'none'; }, 5000); }

  drawCats(); pickCat(inCat('mine').length ? 'mine' : 'interiors');
  if (S.last && inCat('mine').length) { pickCourse(S.last); enter('lessons'); } else enter('courses');
})();
