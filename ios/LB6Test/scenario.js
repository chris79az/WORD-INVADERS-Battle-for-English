// The page drives the real game queue and native fetch bridge without a flight.
let profile = null, profileOptions = [], selectedProfile, questionId, questionOwner;
let syncing = false, syncTimer, changingProfile = false, pendingAnswers = [], syncNotice = '', syncDelay = 5000;
let xp = 0, roundXp = 0, state = 'active';
const roundQuestions = new Set();
const el = id => document.getElementById(id);
const hud = () => {}, showProfileOptions = () => {}, profileStatus = () => {};
const check = (condition, name) => { if (!condition) throw Error(name); };
const saved = id => JSON.parse(localStorage.getItem(queueKey(id)) ?? '[]');
async function login(name) {
  check((await api('session', 'POST', {name, pin:'0071'})).status === 204, 'login');
  const response = await api('session');
  check(response.ok, 'session HTTP ' + response.status);
  const snapshot = await response.json();
  check(validSnapshot(snapshot) && snapshot.name === name, 'session profile');
  setProfile(snapshot);
}
function queue(answer) {
  const attempt = {questionId:crypto.randomUUID(), kind:'practice', word:'compass', answer,
    occurredAt:Date.now(), catalogVersion:'test-v1', generation:profile.generation};
  pendingAnswers.push(attempt);
  roundQuestions.add(attempt.questionId);
  savePending();
}
async function run() {
  const stage = window.phase;
  if (stage === 'offline') {
    await login('Alpha');
    localStorage.setItem('test-id', profile.id);
    queue('compass');
    queue('wrong');
    await flushAnswers();
    check(saved(profile.id).length === 2 && xp === 0 && roundXp === 0, 'offline');
  } else if (stage === 'restart') {
    const id = localStorage.getItem('test-id');
    check(saved(id).length === 2, 'restart');
    const response = await api('session');
    if (response.status === 401) {
      // The game requires a fresh login when the session is unavailable.
      await login('Alpha');
    } else {
      check(response.ok, 'session HTTP ' + response.status);
      const snapshot = await response.json();
      check(validSnapshot(snapshot), 'restored snapshot');
      setProfile(snapshot);
    }
    check(profile.id === id && profile.xp === 0, 'restored session');
    check(pendingAnswers.length === 2, 'restore queue');
    await login('Beta');
    await flushAnswers();
    check(xp === 0 && !pendingAnswers.length && saved(id).length === 2, 'profile isolation');
    await login('Alpha');
    await flushAnswers();
    check(pendingAnswers.length === 2 && xp === 0, 'lost response');
    clearTimeout(syncTimer);
    await flushAnswers();
    check(xp === 10 && !pendingAnswers.length && !saved(id).length, 'retry');
    queue('compass');
    await flushAnswers();
    check(profile.generation === 1 && xp === 0 && !saved(id).length, 'reset');
  } else throw Error('invalid phase');
  clearTimeout(syncTimer);
  el('status').textContent = 'PASS-' + stage;
}
run().catch(error => { el('status').textContent = 'FAIL-' + error.message; });
