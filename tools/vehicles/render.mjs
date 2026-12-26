import { browser, serve } from './cdp.mjs'; import fs from 'node:fs'; import { shots } from './shots.mjs';
const port = 8200 + Math.floor(Math.random() * 90); const [, , names, size, n, tag = ''] = process.argv; const s = await serve('.', port), b = await browser();
await b.send('Page.navigate', { url: `http://127.0.0.1:${port}/page.html` });
for (let i = 0; i < 80 && !(await b.run('window.ready')); i++) await new Promise((r) => setTimeout(r, 250));
for (const k of names.split(',')) { try { const u = await b.run(`shot(${JSON.stringify({ ...shots[k], ...(size ? { size: +size } : {}), ...(n ? { n: +n } : {}) })})`); fs.writeFileSync(`out/${k}${tag}.webp`, Buffer.from(u.split(',')[1], 'base64')); console.log(k, fs.statSync(`out/${k}${tag}.webp`).size); } catch (e) { console.log(k, e.message); } }
if (b.logs.length) console.log(b.logs.slice(0, 5).join('\n')); b.close(); s.close(); process.exit();
