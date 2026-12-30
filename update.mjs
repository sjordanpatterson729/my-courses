// Refreshes courses.js from Create Academy's public course pages: lesson order, cover pictures, new courses.
// Anything that can't be read keeps its last good version.
import fs from 'node:fs';
import vm from 'node:vm';
const SITE = process.env.SITE || 'https://www.createacademy.com', WAIT = +(process.env.WAIT ?? 700);
const old = {}; vm.runInNewContext(fs.readFileSync('courses.js', 'utf8'), old);
const { START, COURSES, LESSONS, COVERS = {} } = old;
const CATS = { 'interior-design': 'interiors', gardening: 'garden', 'food-and-nutrition': 'food', 'decorative-arts-and-craft': 'craft' };
const NUM = { one: 1, two: 2, three: 3, four: 4 };
const clean = t => t.replace(/<[^>]*>/g, ' ').replace(/&amp;/g, '&').replace(/&#0?39;|&#x27;|&rsquo;/g, '’').replace(/&quot;/g, '"').replace(/\s+/g, ' ').trim();
const cap = t => t.charAt(0).toUpperCase() + t.slice(1);
const nice = s => cap(s.replace(/^-+|-+$/g, '').replace(/-part-(one|two|three|four)$/, (_, n) => `, part ${NUM[n]}`).replace(/-/g, ' '));
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function get(path) {
  await sleep(WAIT);
  try { const r = await fetch(SITE + path, { headers: { accept: 'text/html' }, signal: AbortSignal.timeout(20000) }); return r.ok ? await r.text() : ''; } catch { return ''; }
}
const meta = (h, n) => { const t = h.match(new RegExp(`<meta[^>]*(?:property|name)=["']${n}["'][^>]*>`, 'i')); const c = t && t[0].match(/content=["']([^"']+)["']/i); return c ? clean(c[1]) : ''; };
// The page can link to one lesson several times, so keep both readings and use whichever matches the lists we know are right.
function slugs(h, id) {
  const all = [...h.matchAll(new RegExp(`/${id}/lessons/([A-Za-z0-9%_.-]+)`, 'g'))].map(m => m[1]);
  return { first: all.filter((s, i) => all.indexOf(s) === i), last: all.filter((s, i) => all.lastIndexOf(s) === i) };
}
for (const cat of Object.keys(CATS)) {
  const h = await get('/online-courses/' + cat);
  for (const [, path] of h.matchAll(/\/online-courses\/((?:[a-z0-9-]+\/){2}[a-z0-9-]+)(?=["'?#])/g)) {
    const [, by, id] = path.split('/');
    if (by !== 'theme' && !path.includes('/theme/') && !COURSES.some(c => c.id === id)) COURSES.push({ id, cat: CATS[cat], title: nice(id), by: by.split('-').map(cap).join(' '), n: 0, path, fresh: true });
  }
}
const read = {}, votes = { first: 0, last: 0 };
for (const c of COURSES) {
  const h = await get('/online-courses/' + c.path); if (!h) continue;
  const img = meta(h, 'og:image'); if (/^https:\/\//.test(img)) COVERS[c.id] = img;
  if (c.fresh) { const t = h.match(/<h1[^>]*>([\s\S]*?)<\/h1>/i); if (t && clean(t[1]) && clean(t[1]).length < 90) c.title = clean(t[1]); }
  read[c.id] = slugs(h, c.id);
  if (LESSONS[c.id]) for (const k in votes) if (read[c.id][k].join() === LESSONS[c.id].map(l => l[0]).join()) votes[k]++;
}
const how = votes.last > votes.first ? 'last' : 'first';
for (const c of COURSES) {
  const s = read[c.id]?.[how] || [], had = LESSONS[c.id] || [];
  if (s.length && s.length >= had.length) LESSONS[c.id] = s.map(x => [x, had.find(l => l[0] === x)?.[1] || nice(x)]);
  if (LESSONS[c.id]) c.n = LESSONS[c.id].length;
  delete c.fresh;
}
const keep = COURSES.filter(c => c.n), j = JSON.stringify;
fs.writeFileSync('courses.js', `/* Built by update.mjs. */\nvar START = ${j(START)};\nvar COURSES = [\n${keep.map(c => j(c)).join(',\n')}\n];\nvar LESSONS = {\n${Object.entries(LESSONS).map(([k, v]) => `${j(k)}: [\n${v.map(l => j(l)).join(',\n')}\n]`).join(',\n')}\n};\nvar COVERS = {\n${Object.entries(COVERS).map(([k, v]) => `${j(k)}: ${j(v)}`).join(',\n')}\n};\n`);
console.log(`${Object.keys(read).length} pages read, ${Object.keys(LESSONS).length} of ${keep.length} courses with lessons, ${Object.keys(COVERS).length} covers, order check ${j(votes)}`);
