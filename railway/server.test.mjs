import {test} from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {createServer} from './server.mjs';
import {openStorage} from './storage.mjs';
import {createAuth,currentUser} from './auth.mjs';
const origin='https://orders.example.test',setup='test-setup-'+crypto.randomUUID();
const request=(route,data,session,extra={})=>new Request(origin+route,{method:data?'POST':'GET',headers:{Origin:origin,'Content-Type':'application/json',...(session?{Cookie:session}:{}),...extra},body:data?JSON.stringify(data):undefined});
function fixture(t){const directory=fs.mkdtempSync(path.join(os.tmpdir(),'orders-test-')),store=openStorage(directory);t.after(()=>{store.close();fs.rmSync(directory,{recursive:true,force:true})});return {...store,directory,auth:createAuth(store.sqlite,{adminSetupToken:setup,secure:true})}}
function cookie(r){return r.headers.get('set-cookie').split(';')[0]}
const credentials={username:'testclient',password:'some-long-test-password'};
test('account sessions are private, secure, persistent and logout invalidates access',async t=>{const f=fixture(t),r=await f.auth(request('/api/auth/register',credentials));assert.equal(r.status,201);assert.match(r.headers.get('set-cookie'),/HttpOnly/);assert.match(r.headers.get('set-cookie'),/Secure/);const token=cookie(r),body=await r.json();assert.equal(body.recovery.length,48);assert.equal(currentUser(request('/',null,token),f.sqlite).role,'customer');assert.equal((await f.auth(request('/api/auth/login',{...credentials,password:'wrong-password-123'}))).status,401);const logged=await f.auth(request('/api/auth/login',{...credentials,returnTo:'//evil.test'}));assert.equal((await logged.json()).returnTo,'/');assert.equal((await f.auth(request('/api/auth/logout',{},token))).status,200);assert.equal(currentUser(request('/',null,token),f.sqlite),null);assert.ok(!f.sqlite.prepare('SELECT password_hash FROM railway_users').get().password_hash.includes(credentials.password))});
test('owner setup requires secret, is one-time, and registration cannot set role',async t=>{const f=fixture(t);assert.equal((await f.auth(request('/api/auth/setup',{...credentials,setupToken:'bad'}))).status,403);const r=await f.auth(request('/api/auth/setup',{...credentials,setupToken:setup}));assert.equal(r.status,201);assert.equal(currentUser(request('/',null,cookie(r)),f.sqlite).role,'owner');assert.equal((await f.auth(request('/api/auth/setup',{username:'secondowner',password:credentials.password,setupToken:setup}))).status,409);const c=await f.auth(request('/api/auth/register',{username:'customer2',password:credentials.password,role:'owner'}));assert.equal(currentUser(request('/',null,cookie(c)),f.sqlite).role,'customer')});
test('recovery rotates code and revokes existing sessions; CSRF and invalid inputs rejected',async t=>{const f=fixture(t),r=await f.auth(request('/api/auth/register',credentials)),token=cookie(r),recovery=(await r.json()).recovery;assert.equal((await f.auth(request('/api/auth/recover',{...credentials,recovery:'bad'}))).status,401);const recovered=await f.auth(request('/api/auth/recover',{...credentials,password:'replacement-password-123',recovery}));assert.equal(recovered.status,200);assert.notEqual((await recovered.json()).recovery,recovery);assert.equal(currentUser(request('/',null,token),f.sqlite),null);assert.equal((await f.auth(request('/api/auth/recover',{...credentials,recovery}))).status,401);assert.equal((await f.auth(request('/api/auth/register',credentials,null,{Origin:'https://evil.test'}))).status,403);assert.equal((await f.auth(request('/api/auth/register',{username:'abc',password:'short'}))).status,400)});
test('SQLite orders and object files survive reopening volume; invalid object keys rejected',async()=>{const directory=fs.mkdtempSync(path.join(os.tmpdir(),'orders-persist-'));let store=openStorage(directory);try{const id=crypto.randomUUID();store.DB.prepare('INSERT INTO orders (id,created,status,answers,client_id) VALUES (?,?,?,?,?)').bind(id,'today','Заявка принята','[]','client').run();const key='documents/'+crypto.randomUUID();await store.BUCKET.put(key,Buffer.from('Persistent file'));store.close();store=openStorage(directory);assert.equal(store.DB.prepare('SELECT COUNT(*) AS n FROM orders').first().n,1);assert.equal((await store.BUCKET.get(key)).body.toString(),'Persistent file');await assert.rejects(store.BUCKET.get('../app.sqlite'));assert.equal(store.sqlite.prepare('SELECT COUNT(*) AS n FROM railway_migrations').get().n,5)}finally{store.close();fs.rmSync(directory,{recursive:true,force:true})}});
test('HTTP adapter strips spoofed identity, serves assets and saves authenticated booking',async t=>{const directory=fs.mkdtempSync(path.join(os.tmpdir(),'orders-http-'));const app=createServer({directory,origin:'http://127.0.0.1:18879',adminSetupToken:setup,secure:false});await new Promise(r=>app.server.listen(18879,'127.0.0.1',r));t.after(async()=>{await new Promise(r=>app.server.close(r));app.store.close();fs.rmSync(directory,{recursive:true,force:true})});const base='http://127.0.0.1:18879',headers={Origin:base,'Content-Type':'application/json'};
assert.equal((await fetch(base+'/health')).status,200);assert.equal((await fetch(base+'/account')).status,200);assert.equal((await fetch(base+'/api/orders',{headers:{'oai-authenticated-user-id':'fake','oai-authenticated-user-email':'owner@internal.invalid'}})).status,403);const r=await fetch(base+'/api/auth/register',{method:'POST',headers,body:JSON.stringify(credentials)});const Cookie=cookie(r);const booking={id:crypto.randomUUID(),planId:'diploma-edit',education:'bachelor',pages:'30-50',speed:'standard',paymentMode:'full',profile:{firstName:'Test',lastName:'Customer'},language:'Польский',topic:'Test',details:'Details',date:'2027-01-15',documentIds:[]};assert.equal((await fetch(base+'/api/bookings',{method:'POST',headers:{...headers,Cookie},body:JSON.stringify(booking)})).status,201);const mine=await (await fetch(base+'/api/my-orders',{headers:{Cookie}})).json();assert.equal(mine.length,1);assert.equal((await fetch(base+'/api/my-orders')).status,401);assert.equal((await fetch(base+'/api/auth/session',{headers:{Cookie}})).status,200);assert.ok(!(await (await fetch(base+'/app.js')).text()).includes('/signin-with-chatgpt'));
});

import {suggest} from '../worker/parse.js';
import {checkout,due} from './checkout.mjs';
test('assistant recognises messy briefs and keeps one language',()=>{
 const p=suggest('popraw magisterke 70 stron po angielsku za 10 dni','2026-12-14');
 assert.equal(p.planId,'diploma-edit');assert.equal(p.education,'master');assert.equal(p.pages,'50-80');assert.equal(p.speed,'fast');assert.equal(p.language,'Английский');
 assert.equal(suggest('добавь пару слайдов','2026-12-14').planId,'presentation-slides');
 assert.equal(suggest('presentation about marketing','2026-12-14').topic,'marketing');
 assert.equal(suggest('prezentcja na jutro','2026-12-14').planId,'presentation-full');
});
test('checkout uses persisted totals, isolates customers and credits a verified session once',async t=>{
 const store=fixture(t),id=crypto.randomUUID(),path='/api/orders/'+id+'/checkout';
 const terms={quoteAccepted:true,paymentMode:'full',quote:{total:22500,firstAmount:22500,currency:'PLN'}};
 store.sqlite.prepare('INSERT INTO orders (id,created,status,answers,client_id) VALUES (?,?,?,?,?)').run(id,'now','open','[]','a');
 store.sqlite.prepare('INSERT INTO order_terms (order_id,data) VALUES (?,?)').run(id,JSON.stringify(terms));
 let token,paid=false,amount=22500,created=0;
 const provider=async(url,{body})=>{
  if(body){created++;token=body.get('client_reference_id');assert.equal(body.get('line_items[0][price_data][unit_amount]'),'22500')}
  return Response.json({id:'cs_test',status:paid?'complete':'open',payment_status:paid?'paid':'unpaid',client_reference_id:token,amount_total:amount,currency:'pln',url:'https://checkout.stripe.com/test'});
 };
 const c=checkout(store,origin,'test',provider);
 const start=user=>c.route(request(path,{amount:1}),{id:user});
 assert.equal((await start('b')).status,404);
 assert.equal((await (await start('a')).json()).url,'https://checkout.stripe.com/test');
 await start('a');assert.equal(created,1);
 const count=()=>store.sqlite.prepare('SELECT COUNT(*) AS n FROM receipts').get().n;
 assert.equal(count(),0);paid=true;amount=1;assert.equal((await start('a')).status,503);assert.equal(count(),0);
 amount=22500;await c.reconcile();await c.reconcile();assert.equal(count(),1);
 assert.equal((await start('a')).status,409);
 const flow={terms:{...terms,paymentMode:'split'},deliveries:[],receipts:[]};
 assert.equal(due(flow),null);flow.deliveries.push({kind:'preview'});assert.equal(due(flow).stage,1);
 flow.receipts.push({stage:1});flow.deliveries.push({kind:'final'});assert.equal(due(flow),null);
});
