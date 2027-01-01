import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { randomUUID } from 'node:crypto';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import worker from '../src/worker.mjs';
const html=await readFile(new URL('../demo/index.html',import.meta.url),'utf8');
const LearningV2=new Function(html.split('// DRAFT13_CLIENT_BEGIN')[1].split('// DRAFT13_CLIENT_END')[0]+'\nreturn LearningV2')();
const root=process.env.LEARNING_BACKEND_DIR;
if(!root)throw Error('Set LEARNING_BACKEND_DIR to Learning-Backend draft.13 with npm ci');
const {createMock}=await import(pathToFileURL(resolve(root,'mock/server.mjs')));
const storage=()=>{const m=new Map();return {get length(){return m.size},key:i=>[...m.keys()][i]??null,getItem:k=>m.get(k)??null,setItem:(k,v)=>m.set(k,String(v)),removeItem:k=>m.delete(k)}};
async function fixture(fn){
  const mock=createMock();await new Promise(r=>mock.listen(0,'127.0.0.1',r));
  const base='http://127.0.0.1:'+mock.address().port,origin='https://wi.test';
  const env={DRAFT13_ENABLED:'true',LEARNING_BACKEND:{fetch:(url,opts)=>fetch(base+new URL(url).pathname+new URL(url).search,opts)}};
  let offline=false,dropResponse=false;const requests=[];
  const requestFor=(jar=new Map())=>async(path,method='GET',body)=>{
    if(offline)throw Error('offline');requests.push(path);
    const r=await worker.fetch(new Request(origin+'/api/v2/'+path,{method,headers:{origin,cookie:[...jar].map(([k,v])=>k+'='+v).join('; '),...(body===undefined?{}:{'Content-Type':'application/json'})},...(body===undefined?{}:{body:JSON.stringify(body)})}),env);
    for(const c of r.headers.getSetCookie()){const [k,v]=c.split(';')[0].split('=');if(v){assert.match(c,/HttpOnly; Secure; SameSite=Strict/);jar.set(k,v)}else jar.delete(k)}
    if(dropResponse&&path==='me/events'){dropResponse=false;throw Error('response lost')}
    if(!r.ok)throw Object.assign(Error(r.status+' '+await r.text()),{status:r.status});
    return r.status===204?null:r.json();
  };
  const make=async(id='demo-mia',pin='1234',store=storage(),jar=new Map(),now=()=>Date.now())=>{
    const l=new LearningV2(requestFor(jar),store,now,randomUUID);const children=await l.pair('12345678');
    await l.login(id,pin,children.items.find(c=>c.childId===id));return {l,jar,store};
  };
  try{await fn({base,origin,env,make,requestFor,requests,setOffline:v=>offline=v,lose:()=>dropResponse=true})}
  finally{offline=false;await new Promise(r=>mock.close(r))}
}
test('WI1: HttpOnly cookies, automatic online restore, PIN/profile isolation, logout while offline',()=>fixture(async f=>{
  const {l,jar,store}=await f.make();
  assert.equal(jar.size,2);assert.ok([...jar.keys()].every(k=>k.startsWith('__Host-wi-v2-')));
  assert.ok(!JSON.stringify(store.getItem(LearningV2.ACTIVE)).includes([...jar.values()][0]));
  const restarted=new LearningV2(f.requestFor(jar),store);assert.equal((await restarted.restore()).profile.childId,'demo-mia');
  assert.equal(f.requests.filter(p=>p==='devices/pair').length,1);
  f.setOffline(true);await restarted.logout();assert.equal(store.getItem(LearningV2.ACTIVE),null);
  const offline=new LearningV2(f.requestFor(jar),store);assert.equal((await offline.restore()).profile,null);
  f.setOffline(false);const after=new LearningV2(f.requestFor(jar),store);
  const restored=await after.restore();assert.equal(restored.profile,null);assert.ok(restored.items.length);assert.equal(jar.size,1);
  await assert.rejects(after.login('demo-ben','0000'),e=>e.status===401);assert.equal(jar.size,1);
  await after.login('demo-ben','5678',restored.items.find(c=>c.childId==='demo-ben'));assert.equal(after.snapshot.childId,'demo-ben');
}));
test('WI1: offline restart resumes known task, stable outbox and response-loss retry, bounded lease',()=>fixture(async f=>{
  let time=Date.now();const {l,jar,store}=await f.make('demo-mia','1234',storage(),new Map(),()=>time);
  const before=l.snapshot.xp;await l.refill();const q=l.take();assert.ok(q);assert.ok(l.show(q));
  f.setOffline(true);const restarted=new LearningV2(f.requestFor(jar),store,()=>time);
  assert.equal((await restarted.restore()).profile.childId,'demo-mia');assert.equal(restarted.offline,true);
  const cached=restarted.take();assert.equal(cached.taskId,q.taskId);const e=restarted.answer(cached,cached.answer);assert.ok(e);
  const again=new LearningV2(f.requestFor(jar),store,()=>time);await again.restore();assert.ok(again.outbox.some(x=>x.eventId===e.eventId));
  f.setOffline(false);f.lose();await assert.rejects(again.flush(),/response lost/);assert.ok(again.outbox.some(x=>x.eventId===e.eventId));
  await again.flush();assert.equal(again.snapshot.xp,before+1);assert.equal(again.outbox.length,0);
  await again.metrics();assert.equal(again.reward.doneTasks,1);
  again.answer(cached,cached.answer);await again.flush();await again.metrics();assert.equal(again.snapshot.xp,before+1);assert.equal(again.reward.doneTasks,1);
  f.setOffline(true);time+=25*3600000;
  const expired=new LearningV2(f.requestFor(jar),store,()=>time);assert.equal((await expired.restore()).profile,null);
}));
test('WI1: new reservations expire on Berlin day change and no offline booking for unknown profile',()=>fixture(async f=>{
  let time=Date.now();const {l,jar,store}=await f.make('demo-ben','5678',storage(),new Map(),()=>time);
  const xp=l.snapshot.xp;await l.refill();const q=l.take();assert.ok(q);assert.equal(q.reason,'new');assert.ok(l.show(q));
  await l.flush();assert.equal(l.snapshot.xp,xp);
  const day=l.day();while(l.day()===day)time+=3600000;
  assert.equal(l.valid(q),false);assert.equal(l.answer(q,q.answer),null);
  assert.equal(l.safe({...q,senseId:'en:borrow#1'}),null);
  f.setOffline(true);const noProfile=new LearningV2(f.requestFor(new Map()),storage());assert.equal((await noProfile.restore()).profile,null);
}));
test('WI1: server learning reset removes stale cache and queued generation, old tab cannot overwrite new profile',()=>fixture(async f=>{
  const {l,jar,store}=await f.make();
  await l.refill();const q=l.take();assert.ok(q);l.show(q);l.answer(q,q.answer);
  const oldGeneration=l.snapshot.generation;
  const parent=await fetch(f.base+'/v2/parent/sessions',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({provider:'password',name:'demo-eltern',password:'nur-fuer-den-mock'})});
  assert.ok(parent.ok);const {token}=await parent.json();
  const reset=await fetch(f.base+'/v2/parent/children/demo-mia/learn-reset',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({confirm:"reset",generation:oldGeneration})});
  assert.ok(reset.ok);
  await l.verify();assert.equal(l.snapshot.generation,oldGeneration+1);assert.equal(l.outbox.length,0);assert.equal(l.valid(q),false);
  assert.equal(l.known.length,0);assert.equal(l.buffer.length,0);
  const second=new LearningV2(f.requestFor(jar),store);await second.restore();await second.logout();await second.login('demo-ben','5678',{childId:'demo-ben',displayName:'Ben'});
  assert.equal(l.valid(q),false);await assert.rejects(l.verify(),e=>e.status===401);
  l.forget();assert.equal(second.readCache().snapshot.childId,'demo-ben');
}));
test('WI2: server plan, independent free XP, app-wide XP and package/reward reads',()=>fixture(async f=>{
  const {l}=await f.make('demo-ref','2468');const xp=l.snapshot.xp;
  const q=(await l.mission('type_target,type_meaning',3))[0];assert.ok(q);assert.ok(l.show(q));l.answer(q,q.answer);await l.flush();assert.equal(l.snapshot.xp,xp+3);
  l.answer(q,q.answer);await l.flush();assert.equal(l.snapshot.xp,xp+3);
  await l.metrics();assert.ok(l.packages.items.length);assert.equal(typeof l.reward.doneTasks,'number');
  const upstream=async(path,method='GET',body,token)=>{const r=await fetch(f.base+'/v2/'+path,{method,headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});assert.ok(r.ok);return r.json()};
  const other=await upstream('devices/pair','POST',{code:'12345678',app:'colibra'});
  const child=await upstream('sessions','POST',{childId:'demo-ref',pin:'2468'},other.token);
  const snap=await upstream('me/snapshot','GET',undefined,child.token);assert.equal(snap.xp,l.snapshot.xp);
  const next=await upstream('me/next?language=en&limit=3&tasks=choose_target,choose_meaning&mode=learn','GET',undefined,child.token);
  const practice=await upstream('me/next?language=en&limit=3&tasks=choose_target,choose_meaning&mode=practice','GET',undefined,child.token);
  assert.equal(next.newToday.used,practice.newToday.used);assert.ok(practice.items.every(i=>i.reason!=='new'));
  const disabled=await worker.fetch(new Request(f.origin+'/api/v2/me/next'),{});assert.equal(disabled.status,503);
  const denied=await worker.fetch(new Request(f.origin+'/api/v2/parent/session'),f.env);assert.equal(denied.status,404);
  const leaked=await worker.fetch(new Request(f.origin+'/api/v2/me/snapshot',{headers:{authorization:'Bearer test'}}),f.env);assert.equal(leaked.status,400);
  const cross=await worker.fetch(new Request(f.origin+'/api/v2/me/next',{headers:{'sec-fetch-site':'cross-site'}}),f.env);assert.equal(cross.status,403);
}));
