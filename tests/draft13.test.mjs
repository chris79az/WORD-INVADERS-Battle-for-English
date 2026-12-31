import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import worker from '../src/worker.mjs';
const html=await readFile(new URL('../game.html',import.meta.url),'utf8').catch(()=>readFile(new URL('../demo/index.html',import.meta.url),'utf8'));
const source=html.split('// DRAFT13_CLIENT_BEGIN')[1].split('// DRAFT13_CLIENT_END')[0];
const LearningV2=new Function(source+'\nreturn LearningV2')();
const mockRoot=process.env.LEARNING_BACKEND_DIR;
if(!mockRoot)throw Error('Set LEARNING_BACKEND_DIR to Learning-Backend draft.13 checkout with npm ci.');
const {createMock}=await import(pathToFileURL(resolve(mockRoot,'mock/server.mjs')));
const mock=createMock();
await new Promise(r=>mock.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+mock.address().port;
const env={DRAFT13_ENABLED:'true',LEARNING_BACKEND:{fetch:(url,opts)=>fetch(base+new URL(url).pathname+new URL(url).search,opts)}};
const origin='https://wi.test';
let offline=false,dropResponse=false,requests=[];
async function request(path,method='GET',body,token){
  if(offline)throw Error('offline');
  requests.push(path);
  const r=await worker.fetch(new Request(origin+'/api/v2/'+path,{method,headers:{origin,...(token?{Authorization:'Bearer '+token}:{}),...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);
  if(dropResponse&&path==='me/events'){dropResponse=false;throw Error('response lost')}
  if(!r.ok)throw Error(r.status+' '+await r.text());
  return r.status===204?null:r.json();
}
const storage=()=>{const m=new Map();return {getItem:k=>m.get(k),setItem:(k,v)=>m.set(k,v)}};
const make=async(id='demo-mia',pin='1234',store=storage())=>{const l=new LearningV2(request,store,()=>Date.now(),randomUUID);await l.pair('12345678');await l.login(id,pin);return l};
test('draft.13 actual mock: pair/login; choice and synced XP; retry idempotency; shared app budget and progress',async()=>{
  try{
    const l=await make();const before=l.snapshot.xp;await l.refill();assert.ok(l.budget.limit>=0);
    const q=l.take();assert.ok(q,'mock needs an eligible task');assert.equal(q.skill,'read');assert.equal(l.show(q),true);
    const e=l.answer(q,q.answer);assert.ok(e);dropResponse=true;
    await assert.rejects(l.flush(),/response lost/);assert.ok(l.outbox.some(x=>x.eventId===e.eventId));
    await l.flush();assert.equal(l.outbox.length,0);assert.equal(l.snapshot.xp,before+1);
    // Duplicate event ID and a fresh correct attempt same meaning/skill/day never add XP.
    l.answer(q,q.answer);await l.flush();assert.equal(l.snapshot.xp,before+1);
    await l.metrics();assert.ok(l.packages.items.length);assert.equal(typeof l.reward.doneTasks,'number');
    const other=await request('devices/pair','POST',{code:'12345678',app:'colibra'});
    const child=await request('sessions','POST',{childId:'demo-mia',pin:'1234'},other.token);
    const snap=await request('me/snapshot','GET',undefined,child.token);assert.equal(snap.xp,l.snapshot.xp);
    const next=await request('me/next?language=en&limit=3&tasks=choose_target,choose_meaning&mode=learn','GET',undefined,child.token);
    assert.ok(next.newToday.used<=next.newToday.limit||next.newToday.remaining===0);
    const used=next.newToday.used;
    const practice=await request('me/next?language=en&limit=3&tasks=choose_target,choose_meaning&mode=practice','GET',undefined,child.token);
    assert.equal(practice.newToday.used,used);assert.ok(practice.items.every(i=>i.reason!=='new'));
    // Known cached item works offline, same event ID survives a restart and is sent after login.
    const known={...q,reason:'practice'};offline=true;
    assert.equal(l.show(known),true);l.answer(known,known.answer);await assert.rejects(l.flush());offline=false;
    const restarted=await make('demo-mia','1234',l.storage);assert.equal(restarted.outbox.length,0);assert.equal(restarted.snapshot.xp,before+1);
    assert.equal(restarted.valid({...q,reason:'new',reservedDay:'2000-01-01'}),false);
    assert.equal(restarted.safe({...q,taskType:'type_meaning'}),null);
    assert.equal(restarted.safe({...q,senseId:'en:borrow#1'}),null);
    // New target contact is introduced even if skipped. No XP without an actual answer.
    const ben=await make('demo-ben','5678');const benXp=ben.snapshot.xp;await ben.refill();
    const fresh=ben.take();assert.ok(fresh,'expected library in new pool');assert.equal(fresh.reason,'new');
    assert.equal(ben.show(fresh),true);assert.equal(ben.outbox[0].mode,'introduce');await ben.flush();
    assert.equal(ben.snapshot.xp,benXp);
    const practiceBen=await ben.mission('choose_target,choose_meaning',3);
    assert.ok(practiceBen.every(q=>q.reason!=='new'));
    // Free practice and server judgement: independent skill gets 3 XP, same-day repeat gets 0.
    const ref=await make('demo-ref','2468');const refXp=ref.snapshot.xp;
    const free=(await ref.mission('type_target,type_meaning',3))[0];assert.ok(free);
    ref.show(free);ref.answer(free,free.answer);await ref.flush();assert.equal(ref.snapshot.xp,refXp+3);
    ref.answer(free,free.answer);await ref.flush();assert.equal(ref.snapshot.xp,refXp+3);
    // Closed route and default-disabled backend prevent accidental live connection.
    const disabled=await worker.fetch(new Request(origin+'/api/v2/me/next'),{});assert.equal(disabled.status,503);
    const denied=await worker.fetch(new Request(origin+'/api/v2/parent/session'),env);assert.equal(denied.status,404);
  }finally{offline=false;await new Promise(r=>mock.close(r))}
});
