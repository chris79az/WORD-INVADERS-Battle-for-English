import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { createServer } from 'node:http';
import { pathToFileURL } from 'node:url';
import { resolve } from 'node:path';
import { chromium } from 'playwright-core';
import worker from '../src/worker.mjs';
const repo=new URL('../',import.meta.url);
const {createMock}=await import(pathToFileURL(resolve(process.env.LEARNING_BACKEND_DIR,'mock/server.mjs')));
const mock=createMock();await new Promise(r=>mock.listen(0,'127.0.0.1',r));
const base='http://127.0.0.1:'+mock.address().port;
const env={DRAFT13_ENABLED:'true',LEARNING_BACKEND:{fetch:(url,opts)=>fetch(base+new URL(url).pathname+new URL(url).search,opts)}};
const raw=await readFile(new URL('demo/index.html',repo),'utf8');
// Test-only instrumentation in the local HTML response. No debug hooks shipped in game.
const hook=`
    window.__wiTest={
      get state(){return state}, get task(){return activeTask}, get profile(){return profile},get boss(){return boss},
      get score(){return score},get life(){return life},get xp(){return xp},get ship(){return {...ship}},get learning(){return learning},
      freeze(){scene.game.loop.sleep()}, prepare(){nextRequestAt=0;return prepareNext()}, pause, resume,
      dock(label){pickup={x:ship.x,y:ship.y-DOCK_Y,label,width:100};checkWord(ship.x,ship.y)},
      skip(){pickup=null;pickupDelay=.23},
      bossStart(){enterBoss();boss.age=2;update(.016)},
      hit(){shots=[{x:boss.x,y:boss.y+1}];update(.016)},
      step(dt=.05){update(dt)},
      get mission(){return missionRun}
    };
`;
const html=raw.replace('    hud();\n  })();',hook+'\n    hud();\n  })();');
const assets=await Promise.all(['demo/vendor/phaser.min.js','ios/flight.js','ios/boss.js','demo/sw.js'].map(async p=>[p,await readFile(new URL(p,repo))]));
const scripts=new Map(assets);
const png=Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAIAAAACACAYAAADDPmHLAAABUUlEQVR4nO3SMQHAIADAsDE1aEIJ7kEGRxMFPTrm2ucj638dwFsGiDNAnAHiDBBngDgDxBkgzgBxBogzQJwB4gwQZ4A4A8QZIM4AcQaIM0CcAeIMEGeAOAPEGSDOAHEGiDNAnAHiDBBngDgDxBkgzgBxBogzQJwB4gwQZ4A4A8QZIM4AcQaIM0CcAeIMEGeAOAPEGSDOAHEGiDNAnAHiDBBngDgDxBkgzgBxBogzQJwB4gwQZ4A4A8QZIM4AcQaIM0CcAeIMEGeAOAPEGSDOAHEGiDNAnAHiDBBngDgDxBkgzgBxBogzQJwB4gwQZ4A4A8QZIM4AcQaIM0CcAeIMEGeAOAPEGSDOAHEGiDNAnAHiDBBngDgDxBkgzgBxBogzQJwB4gwQZ4A4A8QZIM4AcQaIM0CcAeIMEGeAOAPEGSDOAHEGiDNAnAHiDBBngDgDxF1b9QL5uTz9XgAAAABJRU5ErkJggg==','base64');
const server=createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1:'+server.address().port);
    if(url.pathname.startsWith('/api/')){
      const chunks=[];for await(const c of req)chunks.push(c);
      const response=await worker.fetch(new Request(url,{method:req.method,headers:req.headers,...(chunks.length?{body:Buffer.concat(chunks)}:{})}),env);
      const headers=Object.fromEntries(response.headers);delete headers['set-cookie'];const cookies=response.headers.getSetCookie();if(cookies.length)headers['set-cookie']=cookies;
      res.writeHead(response.status,headers);res.end(Buffer.from(await response.arrayBuffer()));return;
    }
    if(url.pathname==='/'||url.pathname==='/index.html'){
      const body=url.searchParams.has('flight')?html.replace('<script src="vendor/phaser.min.js"></script>','<script src="/flight.js"></script><script src="/boss.js"></script><script src="vendor/phaser.min.js"></script>'):html;
      res.writeHead(200,{'Content-Type':'text/html'});res.end(body);return;
    }
    const script=scripts.get('demo'+url.pathname)||scripts.get('ios'+url.pathname);
    if(script){res.writeHead(200,{'Content-Type':'application/javascript'});res.end(script);return;}
    if(url.pathname.startsWith('/assets/')){res.writeHead(200,{'Content-Type':'image/png'});res.end(png);return;}
    res.writeHead(404);res.end();
  }catch(e){res.writeHead(500);res.end(String(e))}
});
await new Promise(r=>server.listen(0,'127.0.0.1',r));
const origin='http://127.0.0.1:'+server.address().port;
async function seedSkills(){
  const req=async(path,body,token)=>{const r=await fetch(base+'/v2/'+path,{method:body?'POST':'GET',headers:{...(token?{Authorization:'Bearer '+token}:{}),...(body?{'Content-Type':'application/json'}:{})},...(body?{body:JSON.stringify(body)}:{})});assert.ok(r.ok);return r.json()};
  const device=await req('devices/pair',{code:'12345678',app:'colibra'});
  const child=await req('sessions',{childId:'demo-mia',pin:'1234'},device.token);
  const snap=await req('me/snapshot',null,child.token);
  const events=[['library','Bücherei','read'],['careful','vorsichtig','read'],['journey','Reise','listen']].map(([lemma,answer,skill],i)=>({
    eventId:crypto.randomUUID(),generation:snap.generation,catalogVersion:snap.catalogVersion,ruleVersion:snap.ruleVersion,
    senseId:'en:'+lemma+'#1',language:'en',taskId:'en:'+lemma+'#1.'+skill+'.m0',taskVersion:'3',skill,mode:'game',help:'none',answer,occurredAt:new Date(Date.now()-8*86400000-i*1000).toISOString()
  }));
  const r=await req('me/events',{childId:'demo-mia',sentAt:new Date().toISOString(),events},child.token);
  assert.ok(r.results.every(x=>x.status==='accepted'));
}
let browser;
async function login(page){
  await page.locator('#w3-start').waitFor();
  await page.waitForFunction(()=>!document.querySelector('#w3-start').disabled);
  await page.locator('#w3-pair input').fill('12345678');
  await page.locator('#w3-pair button').click();
  await page.getByRole('button',{name:'Mia (Beispiel)',exact:true}).click();
  await page.locator('#w3-login input').fill('1234');await page.locator('#w3-login button').click();
  await page.waitForFunction(()=>window.__wiTest.profile?.childId==='demo-mia');
}
test('real Chromium + Phaser: account, flight, word hit, offline shell reload, boss action path', {timeout:90000},async()=>{
  try{
    browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',headless:true,args:['--no-sandbox','--disable-dev-shm-usage','--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader']});
    await seedSkills();
    const context=await browser.newContext({viewport:{width:430,height:900}}),page=await context.newPage();
    const errors=[];page.on('pageerror',e=>errors.push(e.message));
    await page.addInitScript(()=>{window.__heard=[];window.speechSynthesis.speak=u=>window.__heard.push(u.text);window.speechSynthesis.cancel=()=>{}});
    await page.goto(origin);await login(page);await page.evaluate(()=>window.__wiTest.freeze());
    // Voluntary listening mission: no visible transcript, repeated audio, server verdict.
    await page.locator('#w3-listen-mission').click();
    await page.waitForFunction(()=>window.__wiTest.mission?.items[0]?.taskType==='listen_type');
    const audio=await page.evaluate(()=>({word:window.__wiTest.mission.items[0].stimulus.text,answer:window.__wiTest.mission.items[0].answer}));
    assert.ok(!(await page.locator('#w3-mission-prompt').innerText()).includes(audio.word));
    await page.locator('#w3-mission-audio').click();await page.locator('#w3-mission-audio').click();
    assert.deepEqual(await page.evaluate(()=>window.__heard),[audio.word,audio.word]);
    await page.locator('#w3-mission-form input').fill(audio.answer);await page.locator('#w3-mission-form button').click();
    await page.waitForFunction(()=>window.__wiTest.mission?.done===true);
    assert.equal(await page.locator('#w3-mission-status').innerText(),'Richtig!');
    await page.locator('#w3-mission-close').click();
    // Skipping a voluntary free task does not create a learning event.
    const queuedBefore=await page.evaluate(()=>window.__wiTest.learning.outbox.length);
    await page.locator('#w3-free-mission').click();
    await page.waitForFunction(()=>window.__wiTest.mission?.items[0]?.free===true,undefined,{timeout:10000}).catch(async e=>{throw Error((await page.locator('#w3-mission-status').innerText())+' '+e.message)});
    await page.locator('#w3-mission-close').click();
    assert.equal(await page.evaluate(()=>window.__wiTest.learning.outbox.length),queuedBefore);
    const before=await page.evaluate(()=>window.__wiTest.xp);
    await page.locator('#w3-start').click();
    await page.waitForFunction(()=>window.__wiTest.task);
    await page.evaluate(()=>window.__wiTest.dock(window.__wiTest.task.answer));
    await page.waitForFunction(before=>window.__wiTest.xp===before+1,before);
    assert.equal(await page.evaluate(()=>window.__wiTest.score),50);
    await page.evaluate(()=>window.__wiTest.prepare());
    await page.waitForFunction(()=>window.__wiTest.task);
    const lifeBefore=await page.evaluate(()=>window.__wiTest.life);
    await page.evaluate(()=>window.__wiTest.dock(window.__wiTest.task.choices.find(x=>x!==window.__wiTest.task.answer)));
    assert.equal(await page.evaluate(()=>window.__wiTest.life),lifeBefore);
    assert.equal(await page.evaluate(()=>window.__wiTest.score),50);
    assert.equal(await page.evaluate(()=>window.__wiTest.state),'play');
    await page.evaluate(()=>window.__wiTest.pause());
    await page.locator('#w3-start').click();
    await page.evaluate(()=>window.__wiTest.pause());
    // Secure cookies must be in browser cookie jar but not document.cookie.
    const cookies=await context.cookies();assert.ok(cookies.filter(c=>c.name.startsWith('__Host-wi-v2-')).every(c=>c.httpOnly&&c.secure));
    assert.ok(!await page.evaluate(()=>document.cookie.includes('__Host-wi-v2-')));
    await page.evaluate(()=>navigator.serviceWorker.ready);await page.waitForFunction(()=>!!navigator.serviceWorker.controller);
    await context.setOffline(true);
    await page.reload();await page.waitForFunction(()=>window.__wiTest?.profile?.childId==='demo-mia');
    assert.equal(await page.evaluate(()=>window.__wiTest.learning.offline),true);
    await context.setOffline(false);await page.reload();await page.waitForFunction(()=>window.__wiTest?.profile?.childId==='demo-mia');
    assert.deepEqual(errors,[]);await context.close();
    // Same exact game source with the original iPhone flight and boss scripts, no native build.
    const flight=await browser.newContext({viewport:{width:430,height:900}}),p=await flight.newPage();
    const flightErrors=[];p.on('pageerror',e=>flightErrors.push(e.message));
    await p.goto(origin+'/?flight=1');await p.waitForFunction(()=>!document.querySelector('#w3-start').disabled);
    await p.evaluate(()=>window.__wiTest.freeze());await p.locator('#w3-start').click();
    await p.evaluate(()=>window.__wiTest.bossStart());
    for(let i=0;i<12;i++)await p.evaluate(()=>window.__wiTest.hit());
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.phase),'hull');
    for(let i=0;i<24;i++)await p.evaluate(()=>window.__wiTest.hit());
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.phase),'destroying');
    for(let i=0;i<51;i++)await p.evaluate(()=>window.__wiTest.step());
    assert.equal(await p.evaluate(()=>window.__wiTest.boss),null);
    assert.ok(await p.evaluate(()=>window.__wiTest.score>=300));
    assert.deepEqual(flightErrors,[]);
    await p.reload();await login(p);await p.evaluate(()=>window.__wiTest.freeze());await p.locator('#w3-start').click();
    await p.evaluate(()=>{window.__wiTest.bossStart();window.__wiTest.pause()});
    const shield=await p.evaluate(()=>window.__wiTest.boss.shield);
    await p.locator('#w3-boss-mission').click();
    await p.waitForFunction(()=>window.__wiTest.mission?.items.length===3,undefined,{timeout:10000}).catch(async e=>{throw Error((await p.locator('#w3-mission-status').innerText())+' '+e.message)});
    await p.locator('#w3-mission-close').click();
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.shield),shield);
    await p.locator('#w3-boss-mission').click();
    await p.waitForFunction(()=>window.__wiTest.mission?.items.length===3,undefined,{timeout:10000}).catch(async e=>{throw Error((await p.locator('#w3-mission-status').innerText())+' '+e.message)});
    for(let i=0;i<3;i++){
      const label=await p.evaluate(i=>{const q=window.__wiTest.mission.items[i];return i===0?q.choices.find(x=>x!==q.answer):q.answer},i);
      await p.locator('#w3-mission-choices').getByRole('button',{name:label,exact:true}).click();
      await p.waitForFunction(i=>window.__wiTest.mission?.index===i+1&&!window.__wiTest.mission.answering,i);
    }
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.phase),'shield');
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.shield),shield);
    assert.ok(await p.evaluate(()=>window.__wiTest.learning.corrections.some(c=>c.remaining<=0)));
    await p.locator('#w3-mission-close').click();
    await p.locator('#w3-boss-mission').click();
    await p.waitForFunction(()=>window.__wiTest.mission?.items.length===3,undefined,{timeout:10000}).catch(async e=>{throw Error((await p.locator('#w3-mission-status').innerText())+' '+e.message)});
    for(let i=0;i<3;i++){
      const label=await p.evaluate(i=>window.__wiTest.mission.items[i].answer,i);
      await p.locator('#w3-mission-choices').getByRole('button',{name:label,exact:true}).click();
      await p.waitForFunction(i=>window.__wiTest.mission?.index===i+1&&!window.__wiTest.mission.answering,i);
    }
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.phase),'hull');
    await p.locator('#w3-mission-close').click();await p.locator('#w3-start').click();
    for(let i=0;i<24;i++)await p.evaluate(()=>window.__wiTest.hit());
    assert.equal(await p.evaluate(()=>window.__wiTest.boss.phase),'destroying');
    assert.deepEqual(flightErrors,[]);
  }finally{await browser?.close();await new Promise(r=>server.close(r));await new Promise(r=>mock.close(r))}
});
