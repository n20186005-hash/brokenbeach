import assert from 'node:assert/strict';
import worker from '../worker.mjs';
let assetCalls=0;const env={ASSETS:{fetch:async()=>{assetCalls++;return new Response('missing',{status:404});}}};
for(const u of ['http://brokenbeach.org/privacy-policy/?q=1','https://www.brokenbeach.org/privacy-policy/?q=1']){const r=await worker.fetch(new Request(u),env);assert.equal(r.status,301);assert.equal(r.headers.get('location'),'https://brokenbeach.org/privacy-policy/?q=1');}
let r=await worker.fetch(new Request('https://brokenbeach.org/cookie-settings?q=1'),env);assert.equal(r.headers.get('location'),'https://brokenbeach.org/cookie-settings/?q=1');r=await worker.fetch(new Request('https://brokenbeach.org/missing/'),env);assert.equal(r.status,404);assert.equal(await r.text(),'missing');assert.match(r.headers.get('X-Robots-Tag'),/noindex/);assert.equal(assetCalls,1);
await import('./consent-test.mjs');
globalThis.fetch=async()=>{assert.fail('The Worker must not make an upstream request for retired model routes');};
for(const route of ['/api/weather','/api/tide']){
 const url='https://brokenbeach.org'+route;
 for(const method of ['GET','HEAD']){
  const response=await worker.fetch(new Request(url,{method}),env);
  assert.equal(response.status,410);
  assert.equal(response.headers.get('cache-control'),'no-store');
  if(method==='HEAD')assert.equal(await response.text(),'');else assert.deepEqual(await response.json(),{error:'Model endpoint retired'});
 }
 const response=await worker.fetch(new Request(url,{method:'POST'}),env);
 assert.equal(response.status,405);
 assert.equal(response.headers.get('allow'),'GET, HEAD');
}
assert.equal(assetCalls,1);
console.log('PASS former model routes return 410 (GET/HEAD) or 405 (POST) without external requests.');
