import { createServer } from 'node:http';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import assert from 'node:assert/strict';
import game from '../../src/worker.mjs';

const root = process.argv[2];
const require = createRequire(root + '/package.json');
const fromWrangler = createRequire(require.resolve('wrangler'));
const { getPlatformProxy } = require('wrangler');
const { build } = fromWrangler('esbuild');
const bundle = await build({ entryPoints: [root + '/src/index.ts'], bundle: true,
  format: 'esm', platform: 'browser', write: false });
const runtime = await getPlatformProxy({ configPath: root + '/wrangler.jsonc', persist: false,
  remoteBindings: false });
const db = runtime.env.DB;
const backend = (await import('data:text/javascript;base64,' +
  Buffer.from(bundle.outputFiles[0].text).toString('base64'))).default;
const bindings = { DB: db, LEARNING: 'on', PIN_PEPPER: 'fixture', PARENT_PORTAL: 'on' };
 const sql = file => readFileSync(root + '/' + file, 'utf8').replace(/^\s*--.*$/gm, '')
  .split(';').map(s => s.trim()).filter(Boolean);
const token = 'a'.repeat(64);
const hash = createHash('sha256').update(token).digest('hex');
await db.batch([
  ...sql('migrations/0001_word_invaders_learning.sql'),
  ...sql('migrations/0002_parent_portal.sql'),
  ...sql('test/fixtures/legacy-schema.sql').filter(s => /^CREATE TABLE (meta|words)\(/.test(s)),
  "INSERT INTO meta VALUES ('woerter','test-v1')",
  "INSERT INTO words VALUES ('compass','Kompass','[\"Kompass\"]','U1','buch',1,NULL)",
  "INSERT INTO parent_accounts(id,name) VALUES ('p','Fixture')",
  "INSERT INTO parent_sessions VALUES ('" + hash + "', 'p', " + (Date.now()+600000) + ")"
].map(s => db.prepare(s)));

const upstream = { fetch: (url, opts) => backend.fetch(new Request(url, opts), bindings) };
async function parent(path, data) {
  const res = await upstream.fetch('https://local.invalid/v1/parents/' + path, {
    method: 'POST', headers: { authorization: 'Bearer ' + token }, body: JSON.stringify(data)
  });
  assert.ok(res.ok, path + ' ' + res.status);
  return res.json();
}
const a = await parent('profiles', {name:'Alpha', pin:'0071'});
const b = await parent('profiles', {name:'Beta', pin:'0071'});
const ledger = async () => (await db.prepare('SELECT player,ok FROM answers ORDER BY n').all()).results;
let sync = 0, offlineRead = false, reset = false, loggedOut = false;
const origin = 'http://127.0.0.1:18761';
const secureName = '__Host-word-invaders=';

const server = createServer(async (req, res) => {
  try {
    if (req.url === '/ready') return res.end('ready');
    if (req.url === '/check') {
      assert.equal(sync, 2);
      assert.ok(offlineRead && reset && loggedOut);
      assert.deepEqual(await ledger(), []);
      return res.end('passed');
    }
    const stage = req.headers['x-lb6-phase'];
    assert.ok(['offline','restart'].includes(stage));
    if (stage === 'offline' && req.method === 'GET') {
      if (offlineRead) return res.destroy();
      offlineRead = true;
    }
    if (stage === 'restart' && req.method === 'GET' && sync === 2 && !reset) {
      await parent('learn-reset', {player:a.id, generation:0, confirm:'reset'});
      reset = true;
    }
    const parts = [];
    for await (const chunk of req) parts.push(chunk);
    const body = Buffer.concat(parts);
    const headers = new Headers(req.headers);
    const received = headers.get('cookie') ?? '';

    const reply = await game.fetch(new Request(origin + req.url, {
      method: req.method, headers, body: body.length ? body : undefined
    }), { LEARNING_BACKEND: upstream });
    if (req.url === '/api/sync') {
      assert.equal(reply.status, 200);
      const result = await reply.clone().json();
      assert.equal(result.id, a.id);
      assert.deepEqual(result.results.map(r => [r.correct,r.earnedXp]), [[true,10],[false,0]]);
      assert.deepEqual(await ledger(), [{player:a.id,ok:1},{player:a.id,ok:0}]);
      if (++sync === 1) return res.writeHead(503).end();
      assert.equal(sync, 2);
    }
    if (req.url === '/api/session' && req.method === 'GET' && reply.ok) {
      const session = await reply.clone().json();
      if (session.id === b.id) assert.equal(session.xp, 0);
    }
    const cookie = reply.headers.get('set-cookie');
    // Pass the exact cookie to the native bridge. Only the test target uses loopback.
    if (cookie) {
      assert.ok(cookie.startsWith(secureName) && cookie.includes('; Secure') && cookie.includes('; HttpOnly'));
      res.setHeader('Set-Cookie', cookie);
    }
    const hasCookie = received.includes(secureName);
    console.log(stage, req.method, req.url, reply.status, 'session-cookie:', hasCookie);
    if (stage === 'restart' && req.url === '/api/session' && req.method === 'GET' && reset) {
      if (reply.status === 401) {
        assert.equal(hasCookie, false);
        loggedOut = true;
      }
    }
    res.writeHead(reply.status);
    res.end(await reply.text());
  } catch (error) {
    console.error(error.message);
    res.writeHead(500).end();
  }
});
server.listen(18761, '127.0.0.1', () => console.log('Local D1 ready'));
process.on('SIGTERM', () => { server.close(); void runtime.dispose(); });
