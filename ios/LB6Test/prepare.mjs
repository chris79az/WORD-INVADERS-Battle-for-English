import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const read = file => readFileSync(file, 'utf8').replaceAll('\r\n', '\n');
const demo = read('demo/index.html');
function extract(start, end) {
  const first = demo.indexOf(start);
  const last = demo.indexOf(end, first);
  if (first < 0 || last < 0) throw Error('Missing game code: ' + start);
  return demo.slice(first, last);
}
function replace(source, anchor, text) {
  if (source.split(anchor).length !== 2) throw Error('Missing or ambiguous Swift anchor');
  return source.replace(anchor, text);
}
const dir = 'ios/LB6Test/Generated';
mkdirSync(dir + '/Game', {recursive:true});
// Build a separate simulator app. Release sources and assets are untouched.
writeFileSync(dir + '/SessionCookie.swift', read('ios/App/SessionCookie.swift'));
const api = replace(read('ios/App/GameAPI.swift'),
  'https://word-invaders-battle-for-english.sjczg55sg8.workers.dev', 'http://127.0.0.1:18761');
// The transport is loopback-only; parse the unmodified Secure cookie in
// its real HTTPS origin context, not as though production used HTTP.
const parsedAPI = replace(api, 'SessionCookie(response: http, url: url)',
  'SessionCookie(response: http, url: URL(string: "https://127.0.0.1:18761")!)');
writeFileSync(dir + '/GameAPI.swift', replace(parsedAPI, 'request.httpMethod = method', `request.httpMethod = method
        request.setValue(ProcessInfo.processInfo.environment["LB6_PHASE"], forHTTPHeaderField: "X-LB6-Phase")`));
const generated = replace(read(dir + '/GameAPI.swift'), 'private lazy var store', 'private var firstRead = true\n    private lazy var store');
writeFileSync(dir + '/GameAPI.swift', replace(generated, 'sent = try credentials.read()', `sent = try credentials.read()
            let initialRead = firstRead
            firstRead = false
            if initialRead && sent == nil && method == "GET" && path == "/api/session" &&
                ProcessInfo.processInfo.environment["LB6_PHASE"] == "restart" {
                replyHandler(nil, "Missing keychain session")
                return
            }`));
const app = read('ios/App/WordInvaders.swift');
writeFileSync(dir + '/WordInvaders.swift', replace(app, 'source: GameAPI.script,',
  `source: GameAPI.script + "\\nwindow.phase = '" + (ProcessInfo.processInfo.environment["LB6_PHASE"] ?? "") + "';",`));
const script = [
  extract('const profileStorage=', 'function loadLinkedProfiles'),
  extract('const api=', 'function profileStatus'),
  extract('function setProfile(', 'async function restoreProfile'),
  read('ios/LB6Test/scenario.js')
].join('\n');
new Function(script);
writeFileSync(dir + '/Game/index.html', `<!doctype html><meta name="viewport" content="width=device-width">
<body style="background:white;color:black"><button id="status">START</button>
<button id="logout" hidden>Logout</button><script>${script}</script></body>`);
