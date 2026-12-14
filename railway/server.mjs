import {checkout} from './checkout.mjs';
import {icon} from './icons.mjs';
import http from 'node:http';
import fs from 'node:fs';
import {fileURLToPath} from 'node:url';
import {handle} from '../worker/api.js';
import {openStorage} from './storage.mjs';
import {createAuth,currentUser,returnPath} from './auth.mjs';
export function createServer({directory,origin,adminSetupToken,secure=true}){
 const store=openStorage(directory),auth=createAuth(store.sqlite,{adminSetupToken,secure});
 const key=process.env.STRIPE_SECRET_KEY;
 const payments=checkout(store,origin,key);
 const extras=new Map([['/icon-192.png',['image/png',icon(192)]],['/icon-512.png',['image/png',icon(512)]]]);
 for(const [name,type] of [['sw.js','text/javascript'],['manifest.webmanifest','application/manifest+json']])extras.set('/'+name,[type,fs.readFileSync(new URL('../public/'+name,import.meta.url))]);
 const assets=Object.fromEntries(['index.html','app.js','style.css','i18n.js'].map(name=>['/'+name,fs.readFileSync(new URL('../public/'+name,import.meta.url),'utf8').replaceAll('/signin-with-chatgpt','/account')]));
 assets['/index.html']=assets['/index.html'].replace('<script src="/app.js"></script>','<script src="/app.js"></script><script src="/account-status.js"></script>');
 const security={'X-Content-Type-Options':'nosniff','Referrer-Policy':'same-origin','X-Frame-Options':'DENY','Content-Security-Policy':"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; connect-src 'self'; frame-ancestors 'none'; form-action 'self'; base-uri 'self'"};
 const server=http.createServer(async(req,res)=>{try{
  const url=new URL(req.url,origin);if(url.origin!==origin){res.writeHead(400);res.end();return}
  if(extras.has(url.pathname)){
   const [type,data]=extras.get(url.pathname);
   res.writeHead(200,{...security,'Content-Type':type,'Cache-Control':'no-cache'});res.end(req.method==='HEAD'?undefined:data);return
  }
  if(url.pathname==='/fonts/manrope-variable.ttf'){if(!['GET','HEAD'].includes(req.method)){res.writeHead(405,security);res.end();return}res.writeHead(200,{...security,'Content-Type':'font/ttf','Cache-Control':'public, max-age=86400'});res.end(req.method==='HEAD'?undefined:fs.readFileSync(new URL('../public/fonts/manrope-variable.ttf',import.meta.url)));return}
  if(url.pathname==='/health'){store.sqlite.prepare('SELECT 1').get();res.writeHead(200,{'Content-Type':'application/json'});res.end('{"ok":true}');return}
  const headers=new Headers();for(const [name,value] of Object.entries(req.headers)){if(name.toLowerCase().startsWith('oai-')||['host','content-length','connection','transfer-encoding'].includes(name))continue;if(value)headers.set(name,Array.isArray(value)?value.join(','):value)}
  const max=url.pathname.startsWith('/api/auth/')?4096:12*1024*1024;let size=0;const chunks=[];for await(const chunk of req){size+=chunk.length;if(size>max){res.writeHead(413,security);res.end('Request too large');return}chunks.push(chunk)}
  const body=['GET','HEAD'].includes(req.method)?undefined:Buffer.concat(chunks),request=new Request(url,{method:req.method,headers,body});
  const user=currentUser(request,store.sqlite);if(user){headers.set('oai-authenticated-user-id',user.id);headers.set('oai-authenticated-user-email',user.role==='owner'?'owner@internal.invalid':'customer@internal.invalid')}
  let response=await auth(request);
  if(!response)response=await payments.route(request,user);
  if(key&&url.pathname==='/'&&url.searchParams.get('paid')==='return'&&user)await payments.reconcile(user.id);
  if(!response&&url.pathname==='/signin-with-chatgpt')response=Response.redirect(origin+'/account?return_to='+encodeURIComponent(returnPath(url.searchParams.get('return_to'))),302);
  if(!response&&['/account','/account.js','/account-status.js'].includes(url.pathname)){if(!['GET','HEAD'].includes(req.method))response=new Response('Method not allowed',{status:405});else{const name=url.pathname==='/account'?'account.html':url.pathname.slice(1);response=new Response(fs.readFileSync(new URL('./'+name,import.meta.url)),{headers:{'Content-Type':name.endsWith('.js')?'text/javascript; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-store'}})}}
  if(!response)response=await handle(new Request(url,{method:req.method,headers,body}),{ONLINE:!!key,DB:store.DB,BUCKET:store.BUCKET,OWNER_EMAIL:'owner@internal.invalid'},assets);
  res.writeHead(response.status,{...security,...Object.fromEntries(response.headers)});res.end(req.method==='HEAD'?undefined:Buffer.from(await response.arrayBuffer()));
 }catch(error){console.error('Request failed:',error.name);if(!res.headersSent)res.writeHead(500,security);res.end('Service unavailable')}});
 server.requestTimeout=30000;server.headersTimeout=15000;
 if(key){const timer=setInterval(()=>payments.reconcile(),30000);timer.unref();server.on('close',()=>clearInterval(timer))}
 return {server,store};
}
if(process.argv[1]===fileURLToPath(import.meta.url)){
 const port=Number(process.env.PORT||3000),production=process.env.NODE_ENV==='production';
 const domain=process.env.PUBLIC_URL||(process.env.RAILWAY_PUBLIC_DOMAIN?'https://'+process.env.RAILWAY_PUBLIC_DOMAIN:null);
 if(production&&!domain)throw Error('Set PUBLIC_URL or generate a Railway public domain');
 const origin=new URL(domain||'http://127.0.0.1:'+port).origin;if(production&&!origin.startsWith('https://'))throw Error('Production requires HTTPS');
 if(production&&!process.env.RAILWAY_VOLUME_MOUNT_PATH&&!process.env.DATA_DIR)throw Error('Attach a persistent volume at /data');
 const {server,store}=createServer({directory:process.env.DATA_DIR||process.env.RAILWAY_VOLUME_MOUNT_PATH||'./.local-data',origin,adminSetupToken:process.env.ADMIN_SETUP_TOKEN,secure:production});server.listen(port,'0.0.0.0',()=>console.log('Server ready on port '+port));
 for(const signal of ['SIGINT','SIGTERM'])process.on(signal,()=>server.close(()=>{store.close();process.exit(0)}));
}
