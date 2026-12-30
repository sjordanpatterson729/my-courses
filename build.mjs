// Joins everything into tv.js, the one file the TV loads.
import fs from 'node:fs';
const r = f => fs.readFileSync(f, 'utf8');
const home = `document.documentElement.innerHTML = '<head><title>My courses</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Italiana&family=Jost:wght@300;400;500&display=swap"></head><body><main id="app"></main><div id="ask" role="dialog"><div></div></div><div id="toast"></div></body>';
var st = document.createElement('style'); st.textContent = ${JSON.stringify(r('src/home.css'))}; document.head.appendChild(st);
${r('src/home.js')}`;
fs.writeFileSync('tv.js', `/* Built by build.mjs from src/ and courses.js. */
(function () {
if (window.top !== window || !/^https?:$/.test(location.protocol) || window.__myCourses) return;
window.__myCourses = 1;
${r('courses.js').replace('var COVERS', 'var COVERS = window.COVERS')}
${r('src/player.js')}
function mcHome() {
${home}
}
function start() {
  var root = document.documentElement; if (root.getAttribute('data-mycourses')) return; root.setAttribute('data-mycourses', '1');
  var site = /(^|\\.)createacademy\\.com$/.test(location.hostname), m = location.pathname.match(/\\/lessons\\/([^\\/]+)/);
  if (site && location.pathname === '/robots.txt') mcHome();
  else if (site && m) mcPlayer(m[1]);
  else mcPages();
}
if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
`);
const p = JSON.parse(r('package.json')); console.log('tv.js built,', p.appName, Math.round(fs.statSync('tv.js').size / 1024) + ' KB');
