import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import worker from '../src/worker.mjs';

const html=readFileSync(new URL('../demo/index.html',import.meta.url),'utf8');
const start=html.indexOf('    const catalogCache='),end=html.indexOf('    function feedback(',start);
assert.ok(start>0&&end>start,'real game catalog implementation');
const source=html.slice(start,end);
function context(){
  const nodes=new Map(),storage=new Map();
  const scope=vm.createContext({console, Math, localStorage:{getItem:k=>storage.get(k)??null,setItem:(k,v)=>storage.set(k,v),removeItem:k=>storage.delete(k)},
    el:k=>{if(!nodes.has(k))nodes.set(k,{textContent:'',hidden:false});return nodes.get(k)}});
  vm.runInContext(`
    let profile={id:'a',generation:0},words=[],catalogVersion=null,queue=[],reviews=[],current=null,candidates=[],pickup=null,challenge=null;
    let state='idle',questionId=null,questionOwner=null,answered=0;
    const translations=new Map(),exampleWords=[['Test','example','other','another']],topics=[];
    const random=n=>n*.4,shuffle=items=>[...items],feedback=()=>{},resetInput=()=>{},overlay=()=>{};
  `+source+';globalThis.catalogTest={parseCatalog,makeQuestions,applyCatalog,refillQueue,reviewRelated,resetCatalog,personalCache,snapshot:()=>({words,queue,reviews,catalogVersion,activeCatalog})};',scope);
  return {api:scope.catalogTest,storage,nodes};
}
const row=(en,de,p='p1',means=[de])=>({en,de,means,package:p,theme:'school'});
const fixture={version:'wi-3000-v1',profileId:'a',generation:0,
  packages:[{id:'p1',sequence:1,total:6,mastered:0,required:5,unlocked:true},{id:'p2',sequence:2,total:2,mastered:0,required:2,unlocked:false}],
  words:[row('look','schauen'),row('see','sehen'),row('watch','beobachten','p1',['sehen','beobachten']),row('walk','gehen'),row('run','rennen'),row('sleep','schlafen')],
  relations:[{word_a:'look',word_b:'see',relation:'related'}]};
test('authenticated catalog does not admit wrong profile, generation, locked words or relations',()=>{
  const {api}=context(),owner={id:'a',generation:0};
  assert.throws(()=>api.parseCatalog(fixture,{id:'b',generation:0}));
  assert.throws(()=>api.parseCatalog(fixture,{id:'a',generation:1}));
  assert.throws(()=>api.parseCatalog({...fixture,words:[...fixture.words,row('locked','gesperrt','p2')]},owner));
  assert.throws(()=>api.parseCatalog({...fixture,relations:[{word_a:'locked',word_b:'see',relation:'related'}]},owner));
  api.applyCatalog(fixture,false,owner);
  const items=api.snapshot().words;
  assert.equal(items.length,fixture.words.length);
  for(const [,correct,...wrong] of items){
    assert.equal(new Set([correct,...wrong]).size,3);
    assert.ok(!(correct==='look'&&wrong.includes('see')));
    assert.ok(!(correct==='see'&&wrong.some(x=>x==='look'||x==='watch')));
  }
  assert.equal(api.refillQueue().length,items.length);
  api.reviewRelated(items.find(q=>q[1]==='look'));
  assert.equal(api.snapshot().reviews[0].word[1],'see');
  api.resetCatalog(owner);
  assert.equal(api.snapshot().activeCatalog,null);
  assert.equal(api.snapshot().catalogVersion,null);
});
test('catalog proxy forwards only existing authenticated cookie and never caches payload',async()=>{
  let captured;
  const env={LEARNING_BACKEND:{fetch:async(url,options)=>{captured={url,options};return Response.json({profileId:'a'});}},
    ASSETS:{fetch:()=>new Response('asset')}};
  const token='a'.repeat(64),origin='https://game.test';
  const r=await worker.fetch(new Request(origin+'/api/catalog',{headers:{cookie:'__Host-word-invaders='+token}}),env);
  assert.equal(r.status,200);assert.equal(captured.url,'https://learning-backend/v1/word-invaders/catalog');
  assert.equal(captured.options.headers.get('authorization'),'Bearer '+token);
  assert.equal(r.headers.get('cache-control'),'no-store');
  assert.equal((await worker.fetch(new Request(origin+'/api/catalog',{method:'POST'}),env)).status,405);
});
