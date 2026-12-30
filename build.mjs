// Joins everything into tv.js, the one file the TV loads.
import fs from 'node:fs';
import vm from 'node:vm';
const r = f => fs.readFileSync(f, 'utf8');
// Titles made from web addresses lose capitals and apostrophes; put back the ones we can be sure of.
const data = {}; vm.runInNewContext(r('courses.js'), data);
const PLACES = ['Los Angeles', 'Mallorca', 'London', 'India', 'New York', 'Christmas', 'Oxford', 'Sissinghurst', 'Charleston', 'January', 'February', 'April', 'June', 'July', 'August', 'September', 'October', 'November', 'December', 'Dutch', 'English', 'French', 'Italian'];
for (const c of data.COURSES) {
  const names = c.by.split(/[^\p{L}]+/u).filter(w => w.length > 2 && !/^(the|and|land|edit|studio|gardeners)$/i.test(w));
  for (const l of data.LESSONS[c.id] || []) {
    let t = l[1];
    for (const w of names) t = t.replace(new RegExp(`(?<!\\p{L})${w}( s|s|’s)?(?!\\p{L})`, 'giu'), (_, s) => w + (s ? '’s' : ''));
    for (const w of PLACES) t = t.replace(new RegExp(`\\b${w}\\b`, 'gi'), w);
    l[1] = t.replace(/(\p{L}) s(?= )/gu, '$1’s').replace(/ part (\d)$/i, ', part $1').replace(/,+/g, ',');
  }
}
const courses = ['START', 'COURSES', 'LESSONS', 'COVERS'].map(k => `var ${k} = ${JSON.stringify(data[k])};`).join('\n');
const home = `document.documentElement.innerHTML = '<head><title>My courses</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500&display=swap"></head><body><main id="app"></main><div id="ask" role="dialog"><div></div></div><div id="toast"></div></body>';
var st = document.createElement('style'); st.textContent = ${JSON.stringify(r('src/home.css'))}; document.head.appendChild(st);
${r('src/home.js')}`;
const version = JSON.parse(r('package.json')).version;
const app = `/* My courses. Built by build.mjs from src/ and courses.js. */
(function () {
if (!/^https?:$/.test(location.protocol) || window.__myCourses) return;
window.__myCourses = 1;
${r('src/early.js')}
var MC_VERSION = '${JSON.parse(r('package.json')).version}';
${courses.replace('var COVERS', 'var COVERS = window.COVERS')}
${r('src/player.js')}
function mcHome() {
${home}
}
function start() {
  var root = document.documentElement; if (root.getAttribute('data-mycourses')) return; root.setAttribute('data-mycourses', '1');
  var site = /(^|\\.)createacademy\\.com$/.test(location.hostname), m = location.pathname.match(/\\/lessons\\/([^\\/]+)/);
  if (window.top !== window) return mcFrame();
  if (site && location.pathname === '/robots.txt') mcHome();
  else if (site && m) mcPlayer(m[1]);
  else mcPages();
}
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
/* END OF APP */
`;
fs.writeFileSync('app.js', app);
fs.writeFileSync('tv.js', `/* Built by build.mjs: the loader the TV starts, with a built-in copy of the app. */
(function () {
if (!/^https?:$/.test(location.protocol) || window.__mcLoader) return; window.__mcLoader = 1;
function bundled() {
${app}
}
${r('src/loader.js').replace('__VERSION__', version)}
})();
`);
const p = JSON.parse(r('package.json')); console.log('tv.js built,', p.appName, Math.round(fs.statSync('tv.js').size / 1024) + ' KB');
