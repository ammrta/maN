import { WORK_STATUSES, STATUS_ALIASES, workflowSnapshot, eventStatement } from './commerce.js';
import { handleFeatures } from './features.js';
import { interpret, suggest } from './parse.js';
const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function handle(req,env,assets={}){
 const url=new URL(req.url),path=url.pathname,userId=req.headers.get('oai-authenticated-user-id');
 const owner=!!env.OWNER_EMAIL && !!req.headers.get('oai-authenticated-user-id') && req.headers.get('oai-authenticated-user-email')?.toLowerCase()===env.OWNER_EMAIL.toLowerCase();
 try{
 const featureResponse=await handleFeatures(req,env,{path,userId,owner});if(featureResponse)return featureResponse;
 if(path==='/my'){
 if(!userId)return Response.redirect(url.origin+'/signin-with-chatgpt?return_to=%2Fmy',302);
 return new Response(assets['/index.html'],{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 }
 if(path==='/admin'){
 if(!req.headers.get('oai-authenticated-user-id'))return Response.redirect(url.origin+'/signin-with-chatgpt?return_to=%2Fadmin',302);
 if(!owner)return new Response('Доступ закрыт',{status:403});
 return new Response(assets['/index.html'],{headers:{'Content-Type':'text/html; charset=utf-8','Cache-Control':'no-store'}});
 }
 if(path==='/api/demand'&&req.method==='GET'){
 const since=new Date(Date.now()-7*86400000).toISOString();
 const result=await env.DB.prepare("SELECT json_extract(answers, '$[0]') AS service, COUNT(*) AS count FROM orders WHERE created >= ? GROUP BY service").bind(since).all();
 const demand={};for(const [key,name] of Object.entries({diploma:'Диплом',essay:'Реферат',presentation:'Презентация'})){const n=Number(result.results.find(r=>r.service===name)?.count||0);demand[key]=n>=5?n:null;}return json({days:7,minimum:5,services:demand});
 }
 if(path==='/api/session')return json({owner,authenticated:!!userId});
 if(path==='/api/tariffs'&&req.method==='GET'){
 const row=await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind('tariffs').first();return json(row?JSON.parse(row.value):{diploma:{amount:null,currency:'BYN'},essay:{amount:null,currency:'BYN'},presentation:{amount:null,currency:'BYN'}});
 }
 if(path.startsWith('/api/')){
 if(!['GET','POST','PATCH'].includes(req.method))return json({error:'Метод не поддерживается'},405);
 if(req.method!=='GET' && req.headers.get('Origin')!==url.origin)return json({error:'Недопустимый источник'},403);
 if(path==='/api/interpret'&&req.method==='POST'){
 const raw=await req.text();if(raw.length>16000)return json({error:'Сократите запрос до 2000 символов'},413);
 let data;try{data=JSON.parse(raw)}catch{return json({error:'Некорректный запрос'},400)}
 if(typeof data.text!=='string'||!data.text.trim()||data.text.length>2000)return json({error:'Опишите задачу — до 2000 символов'},400);
 return json(data.suggest?suggest(data.text,data.today):interpret(data.text,data.today));
 }
 if(path==='/api/orders'&&req.method==='POST'){
 if(!userId)return json({error:'Войдите, чтобы сохранить заявку и переписку'},401);
 if(!req.headers.get('Content-Type')?.includes('application/json'))return json({error:'Нужен JSON'},415);
 const body=await req.text();if(body.length>16000)return json({error:'Слишком длинная заявка'},413);
 let data;try{data=JSON.parse(body)}catch{return json({error:'Некорректная заявка'},400)}
 if(!/^[a-f0-9-]{36}$/.test(data.id)||!Array.isArray(data.answers)||data.answers.length!==6||data.answers.some(a=>typeof a!=='string'||!a.trim()||a.length>2000))return json({error:'Заполните все поля'},400);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(data.answers[3])||!Number.isFinite(Date.parse(data.answers[3])))return json({error:'Некорректная дата'},400);
 const answers=data.answers.map(a=>a.trim());answers[5]='Чат заказа';
 await env.DB.prepare('INSERT INTO orders (id,created,status,answers,client_id) VALUES (?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,new Date().toISOString(),'Новая',JSON.stringify(answers),userId).run();
 const existing=await env.DB.prepare('SELECT client_id FROM orders WHERE id=?').bind(data.id).first();
 if(existing?.client_id!==userId)return json({error:'Не удалось создать заявку с этим номером'},409);
 return json({id:data.id},201);
 }
 if(path==='/api/my-orders'&&req.method==='GET'){
 if(!userId)return json({error:'Войдите, чтобы открыть свои заявки'},401);
 const result=await env.DB.prepare(`SELECT id,created,status,answers, (SELECT json_extract(data,'$.quote.total') FROM order_terms WHERE order_id=orders.id) AS total, (SELECT json_extract(data,'$.quote.currency') FROM order_terms WHERE order_id=orders.id) AS currency, (SELECT body FROM order_events WHERE order_id=orders.id AND kind IN ('payment','delivery','complete','due') ORDER BY created DESC,rowid DESC LIMIT 1) AS notification FROM orders WHERE client_id=? ORDER BY created DESC`).bind(userId).all();
 return json(result.results.map(o=>({...o,status:STATUS_ALIASES[o.status]||o.status,answers:JSON.parse(o.answers)})));
 }
 const chatMatch=path.match(/^\/api\/orders\/([a-f0-9-]{36})\/messages$/);
 if(chatMatch){
 if(!userId)return json({error:'Войдите, чтобы открыть переписку'},401);
 const order=await env.DB.prepare('SELECT id,client_id FROM orders WHERE id=?').bind(chatMatch[1]).first();
 if(!order||(!owner&&order.client_id!==userId))return json({error:'Переписка недоступна'},404);
 if(!order.client_id)return json({error:'Эта старая заявка ещё не связана с аккаунтом клиента'},409);
 if(req.method==='GET'){
 const result=await env.DB.prepare('SELECT id,role,body,created FROM messages WHERE order_id=? ORDER BY created ASC,id ASC').bind(order.id).all();return json(result.results);
 }
 if(req.method==='POST'){
 const raw=await req.text();if(raw.length>20000)return json({error:'Сообщение слишком длинное'},413);
 let data;try{data=JSON.parse(raw)}catch{return json({error:'Некорректное сообщение'},400)}
 if(!/^[a-f0-9-]{36}$/.test(data.id)||typeof data.body!=='string'||!data.body.trim()||data.body.length>4000)return json({error:'Напишите сообщение до 4000 символов'},400);
 await env.DB.prepare('INSERT INTO messages (id,order_id,author_id,role,body,created) VALUES (?,?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,order.id,userId,owner?'operator':'client',data.body.trim(),new Date().toISOString()).run();
 const saved=await env.DB.prepare('SELECT order_id,author_id FROM messages WHERE id=?').bind(data.id).first();
 if(saved?.order_id!==order.id||saved?.author_id!==userId)return json({error:'Не удалось отправить сообщение'},409);
 return json({id:data.id},201);
 }
 return json({error:'Метод не поддерживается'},405);
 }
 if(!owner)return json({error:'Доступ только владельцу'},403);
 if(path==='/api/tariffs'&&req.method==='PATCH'){
 const input=await req.json();const output={};for(const key of ['diploma','essay','presentation']){
 const value=input[key];if(!value||!(value.amount===null||(typeof value.amount==='number'&&Number.isFinite(value.amount)&&value.amount>=0&&value.amount<=10000000))||!['BYN','RUB','EUR','USD','PLN'].includes(value.currency))return json({error:'Проверьте цены и валюту'},400);
 output[key]={amount:value.amount,currency:value.currency};
 }
 await env.DB.prepare('INSERT INTO settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('tariffs',JSON.stringify(output)).run();return json(output);
 }
 if(path==='/api/orders'&&req.method==='GET'){
 const result=await env.DB.prepare(`SELECT orders.*,json_extract(t.data,'$.quote.total') AS total,json_extract(t.data,'$.quote.currency') AS currency FROM orders LEFT JOIN order_terms t ON t.order_id=orders.id ORDER BY created DESC`).all();return json(result.results.map(o=>({...o,status:STATUS_ALIASES[o.status]||o.status,answers:JSON.parse(o.answers)})));
 }
 if(path.startsWith('/api/orders/')&&req.method==='PATCH'){
 const data=await req.json(),status=STATUS_ALIASES[data.status]||data.status;if(!WORK_STATUSES.includes(status))return json({error:'Некорректный статус'},400);
 const id=path.slice('/api/orders/'.length);const order=await env.DB.prepare('SELECT id FROM orders WHERE id=?').bind(id).first();if(!order)return json({error:'Заявка не найдена'},404);const flow=await workflowSnapshot(env,id);if(status==='Завершён'&&flow.terms&&(!flow.fullyPaid||!flow.terms.approved||!flow.deliveries.some(f=>f.kind==='final')))return json({error:'Для завершения нужны согласование, полная оплата и итоговый файл'},409);const results=await env.DB.batch([env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind(status,id),eventStatement(env,id,'status',status)]);const result=results[0];
 return result.meta.changes?json({ok:true}):json({error:'Заявка не найдена'},404);
 }
 return json({error:'Не найдено'},404);
 }
 if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
 const key=path==='/'?'/index.html':path;if(!(key in assets))return new Response('Not found',{status:404});
 return new Response(req.method==='HEAD'?null:assets[key],{headers:{'Content-Type':key.endsWith('.js')?'text/javascript; charset=utf-8':key.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
 }catch{return json({error:'Не удалось выполнить запрос. Попробуйте ещё раз.'},500)}
}
