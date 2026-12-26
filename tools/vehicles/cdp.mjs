import { spawn } from 'node:child_process'; import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import os from 'node:os';
export async function browser() {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'reatt-')), port = 9300 + Math.floor(Math.random() * 600);
  const p = spawn('C:/Program Files/Google/Chrome/Application/chrome.exe', ['--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${dir}`, '--no-first-run', '--hide-scrollbars', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' });
  let t; for (let i = 0; i < 60 && !t; i++) { await new Promise((r) => setTimeout(r, 250)); try { t = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((x) => x.type === 'page'); } catch {} }
  const ws = new WebSocket(t.webSocketDebuggerUrl); await new Promise((r) => (ws.onopen = r)); let id = 0; const w = new Map(), logs = [];
  ws.onmessage = (e) => { const m = JSON.parse(e.data); if (m.id) { w.get(m.id)?.(m); w.delete(m.id); } else if (m.method === 'Runtime.exceptionThrown') logs.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text); else if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') logs.push(m.params.args.map((a) => a.value ?? a.description).join(' ')); };
  const send = (method, params = {}) => new Promise((r) => { w.set(++id, (m) => r(m.result ?? m)); ws.send(JSON.stringify({ id, method, params })); });
  await send('Page.enable'); await send('Runtime.enable');
  const run = async (expression) => { const r = await send('Runtime.evaluate', { expression, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description); return r.result?.value; };
  return { send, run, logs, close: () => { ws.close(); p.kill(); } };
}
export function serve(root, port) { const T = { '.js': 'text/javascript', '.html': 'text/html' }; return new Promise((r) => { const s = http.createServer((q, a) => { const f = path.join(root, decodeURI(q.url.split('?')[0])); if (!fs.existsSync(f)) return a.writeHead(404).end(); a.writeHead(200, { 'content-type': T[path.extname(f)] ?? 'application/octet-stream' }); fs.createReadStream(f).pipe(a); }).listen(port, '127.0.0.1', () => r(s)); }); }
