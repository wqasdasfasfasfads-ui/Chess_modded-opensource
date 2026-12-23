const http = require('http'), fs = require('fs'), path = require('path'), crypto = require('crypto'), ejs = require('ejs');
const ROOT = __dirname, PUB = path.join(ROOT, 'public'), BUILT = path.join(ROOT, 'mods');
const rooms = {};
setInterval(() => { for (const k in rooms) if (Date.now() - rooms[k].at > 6 * 36e5) delete rooms[k]; }, 36e5);
const okName = s => typeof s === 'string' && /^[\w-]{1,40}$/.test(s);
const send = (res, c, o) => { res.writeHead(c, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(o)); };
const body = req => new Promise(r => {
  let d = '';
  req.on('data', c => { d += c; if (d.length > 2e5) req.destroy(); });
  req.on('end', () => { try { r(JSON.parse(d || '{}')); } catch { r({}); } });
});
const readDir = dir => fs.existsSync(dir) ? fs.readdirSync(dir).filter(f => f.endsWith('.modchess')).map(f => {
  try { return JSON.parse(fs.readFileSync(path.join(dir, f))); } catch { return null; }
}).filter(Boolean) : [];
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif' };

http.createServer(async (req, res) => {
  const p = new URL(req.url, 'http://x').pathname;
  if (p.startsWith('/api/')) {
    const b = req.method === 'POST' ? await body(req) : {};
    if (p === '/api/quick' && req.method === 'POST') {
      const found = Object.keys(rooms).find(k => rooms[k].quick && !rooms[k].t.b && Date.now() - rooms[k].seen < 15000);
      const t = crypto.randomBytes(8).toString('hex');
      if (found) {
        const R = rooms[found]; R.t.b = t;
        return send(res, 200, { id: found, token: t, color: 'b', seed: R.seed, mods: R.mods });
      }
      const id = crypto.randomBytes(3).toString('hex');
      rooms[id] = { quick: true, seen: Date.now(), at: Date.now(), seed: crypto.randomInt(1, 2 ** 31), mods: Array.isArray(b.mods) ? b.mods.slice(0, 10) : [], t: { w: t }, moves: [] };
      return send(res, 200, { id, token: t, color: 'w', seed: rooms[id].seed, mods: rooms[id].mods });
    }
    if (p === '/api/room') {
      const id = crypto.randomBytes(3).toString('hex'), t = crypto.randomBytes(8).toString('hex');
      rooms[id] = { at: Date.now(), seed: crypto.randomInt(1, 2 ** 31), mods: Array.isArray(b.mods) ? b.mods.slice(0, 10) : [], t: { w: t }, moves: [] };
      return send(res, 200, { id, token: t, color: 'w', seed: rooms[id].seed, mods: rooms[id].mods });
    }
    const rm = p.match(/^\/api\/room\/(\w+)\/(join|move|events)$/), R = rm && rooms[rm[1]];
    if (rm && !R) return send(res, 404, { e: 'Room not found' });
    if (rm) {
      if (rm[2] === 'join') {
        if (R.t.b) return send(res, 409, { e: 'Room is full' });
        R.t.b = crypto.randomBytes(8).toString('hex');
        return send(res, 200, { id: rm[1], token: R.t.b, color: 'b', seed: R.seed, mods: R.mods });
      }
      if (rm[2] === 'move') {
        const c = R.t.w === b.t ? 'w' : R.t.b === b.t ? 'b' : null, m = b.m;
        if (!c || (R.moves.length % 2 === 0) !== (c === 'w') || !Array.isArray(m) || m.length !== 4 || !m.every(n => Number.isInteger(n) && n >= 0 && n < 16)) return send(res, 409, { e: 'Not your turn' });
        R.moves.push(m);
        return send(res, 200, { ok: 1 });
      }
      if (b.t === R.t.w) R.seen = Date.now();
      const from = Number.isInteger(b.n) && b.n >= 0 ? b.n : 0;
      return send(res, 200, { joined: !!R.t.b, moves: R.moves.slice(from) });
    }
    if (p === '/api/builtin') return send(res, 200, readDir(BUILT));
    return send(res, 404, { e: 'not found' });
  }
  const view = { '/': 'home', '/play': 'play', '/mods': 'mods', '/story': 'story' }[p];
  if (view) return ejs.renderFile(path.join(ROOT, 'views', view + '.ejs'), (err, html) => {
    res.writeHead(err ? 500 : 200, { 'Content-Type': MIME['.html'] }); res.end(err ? 'Render error' : html);
  });
  const f = path.join(PUB, p);
  if (!f.startsWith(PUB) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { res.writeHead(404); return res.end('404'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(f)] || 'application/octet-stream' });
  res.end(fs.readFileSync(f));
}).listen(3000, '127.0.0.1', () => console.log('ModChess: http://localhost:3000'));
