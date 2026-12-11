import { handleCommerce, newQuote, calculateQuote, pricingRules, validOptions, bookingTerms, optionDescription, eventStatement } from './commerce.js';
export const PLAN_DEFINITIONS=[
{id:'diploma-edit',service:'diploma',title:'Правки готового диплома',description:'Редактирование и доработка вашего текста'},
{id:'diploma-sections',service:'diploma',title:'Единичные разделы',description:'Отдельная глава или раздел'},
{id:'diploma-full',service:'diploma',title:'Полноценный диплом',description:'Работа целиком по вашим требованиям'},
{id:'diploma-premium',service:'diploma',title:'Премиум',description:'Полноценный диплом · антиплагиат · правки'},
{id:'presentation-edit',service:'presentation',title:'Редактирование готовой',description:'Правки содержания и оформления'},
{id:'presentation-slides',service:'presentation',title:'Несколько слайдов',description:'Дополнение существующей презентации'},
{id:'presentation-full',service:'presentation',title:'Презентация с нуля',description:'Структура, содержание и оформление'},
{id:'essay-full',service:'essay',title:'Реферат',description:'По вашей теме и требованиям'},
{id:'other-custom',service:'other',title:'Другие услуги',description:'Опишите задачу — обсудим в чате'}
];
const featureJson=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
const featureUUID=/^[a-f0-9-]{36}$/;
const profileLimits={firstName:100,lastName:100,university:200,speciality:200};
function cleanProfile(data){if(!data||typeof data!=='object')return null;const p={};for(const [key,max] of Object.entries(profileLimits)){if(data[key]!==undefined&&typeof data[key]!=='string')return null;p[key]=(data[key]||'').trim();if(p[key].length>max)return null}return p}
async function catalog(env){const row=await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind('plans').first();const prices=row?JSON.parse(row.value):{};const legacy=await env.DB.prepare('SELECT value FROM settings WHERE key=?').bind('tariffs').first();const old=legacy?JSON.parse(legacy.value):{};return PLAN_DEFINITIONS.map(p=>{const fallback={'diploma-full':'diploma','presentation-full':'presentation','essay-full':'essay'}[p.id];const defaults={'diploma-edit':250,'diploma-sections':450,'diploma-full':1500,'diploma-premium':1750};const configured=prices[p.id];return {...p,...(configured?.amount!=null?configured:defaults[p.id]?{amount:defaults[p.id],currency:'PLN'}:configured||old[fallback]||{amount:null,currency:'PLN'})}})}
async function limitedBytes(req,max){const reader=req.body?.getReader();if(!reader)return new Uint8Array();const chunks=[];let total=0;while(true){const {done,value}=await reader.read();if(done)break;total+=value.length;if(total>max){await reader.cancel();return null}chunks.push(value)}const bytes=new Uint8Array(total);let offset=0;for(const c of chunks){bytes.set(c,offset);offset+=c.length}return bytes}
export async function handleFeatures(req,env,context){
 const {path,userId,owner}=context;
 const commercePath=['/api/calculation','/api/quote','/api/deliveries'].includes(path)||/^\/api\/deliveries\/[-a-f0-9]{36}$/.test(path)||/^\/api\/orders\/[-a-f0-9]{36}\/(workflow|approve|accept-quote|receipts|deliveries)$/.test(path);
 const supported=commercePath||path==='/api/stats'||path==='/api/catalog'||path==='/api/profile'||path==='/api/documents'||path==='/api/bookings'||/^\/api\/documents\/[a-f0-9-]{36}$/.test(path)||/^\/api\/orders\/[a-f0-9-]{36}\/documents$/.test(path);
 if(!supported)return null;
 if(!['GET','POST','PATCH'].includes(req.method))return featureJson({error:'Метод не поддерживается'},405);
 if(req.method!=='GET'&&req.headers.get('Origin')!==new URL(req.url).origin)return featureJson({error:'Недопустимый источник'},403);
 if(commercePath)return handleCommerce(req,env,context,path==='/api/quote'?await catalog(env):[]);
 if(path==='/api/stats'&&req.method==='GET'){const row=await env.DB.prepare("SELECT COUNT(*) AS count FROM orders WHERE status NOT IN ('Завершена','Завершён')").first();return featureJson({count:Number(row.count)})}
 if(path==='/api/catalog'&&req.method==='GET')return featureJson(await catalog(env));
 if(!userId)return featureJson({error:'Войдите в аккаунт'},401);
 if(path==='/api/catalog'&&req.method==='PATCH'){
 if(!owner)return featureJson({error:'Доступ закрыт'},403);
 const data=await req.json(),prices={};for(const plan of PLAN_DEFINITIONS){const t=data[plan.id];if(!t||!(t.amount===null||(typeof t.amount==='number'&&Number.isFinite(t.amount)&&t.amount>=0&&t.amount<=10000000))||!['BYN','RUB','USD','EUR','PLN'].includes(t.currency))return featureJson({error:'Проверьте цены и валюту'},400);prices[plan.id]={amount:t.amount,currency:t.currency}}
 await env.DB.prepare('INSERT INTO settings (key,value) VALUES (?,?) ON CONFLICT(key) DO UPDATE SET value=excluded.value').bind('plans',JSON.stringify(prices)).run();return featureJson(await catalog(env));
 }
 if(path==='/api/profile'){
 if(req.method==='GET'){const row=await env.DB.prepare('SELECT data FROM profiles WHERE user_id=?').bind(userId).first();return featureJson(row?JSON.parse(row.data):cleanProfile({}))}
 if(req.method==='PATCH'){const raw=await limitedBytes(req,5000);if(!raw)return featureJson({error:'Слишком много данных'},413);let data;try{data=JSON.parse(new TextDecoder().decode(raw))}catch{return featureJson({error:'Некорректные данные'},400)}const profile=cleanProfile(data);if(!profile)return featureJson({error:'Проверьте личные данные'},400);await env.DB.prepare('INSERT INTO profiles (user_id,data) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data').bind(userId,JSON.stringify(profile)).run();return featureJson(profile)}
 }
 if(path==='/api/documents'){
 if(req.method==='GET'){const rows=await env.DB.prepare('SELECT id,name,size,created FROM documents WHERE user_id=? ORDER BY created DESC').bind(userId).all();return featureJson(rows.results)}
 if(req.method==='POST'){
 if(!env.BUCKET)return featureJson({error:'Хранилище временно недоступно'},503);
 let name;try{name=decodeURIComponent(req.headers.get('X-File-Name')||'')}catch{return featureJson({error:'Некорректное имя файла'},400)}
 if(!name||name.length>200||/[\x00-\x1f/\\]/.test(name)||! /\.(pdf|docx?|pptx?|xlsx?|txt|png|jpe?g)$/i.test(name))return featureJson({error:'Допустимы PDF, Word, PowerPoint, Excel, TXT и изображения'},400);
 const bytes=await limitedBytes(req,10*1024*1024);if(!bytes)return featureJson({error:'Файл должен быть не больше 10 МБ'},413);if(!bytes.length)return featureJson({error:'Файл пустой'},400);
 const id=crypto.randomUUID(),key='documents/'+id,created=new Date().toISOString();await env.BUCKET.put(key,bytes,{httpMetadata:{contentType:'application/octet-stream'}});
 try{await env.DB.prepare('INSERT INTO documents (id,user_id,name,size,storage_key,created) VALUES (?,?,?,?,?,?)').bind(id,userId,name,bytes.length,key,created).run()}catch(error){await env.BUCKET.delete(key);throw error}return featureJson({id,name,size:bytes.length,created},201);
 }
 }
 const fileMatch=path.match(/^\/api\/documents\/([a-f0-9-]{36})$/);
 if(fileMatch&&req.method==='GET'){
 const doc=await env.DB.prepare('SELECT * FROM documents WHERE id=?').bind(fileMatch[1]).first();if(!doc)return featureJson({error:'Документ недоступен'},404);
 if(doc.user_id!==userId){if(!owner)return featureJson({error:'Документ недоступен'},404);const shared=await env.DB.prepare('SELECT id FROM order_documents WHERE document_id=? LIMIT 1').bind(doc.id).first();if(!shared)return featureJson({error:'Документ недоступен'},404)}
 const object=await env.BUCKET.get(doc.storage_key);if(!object)return featureJson({error:'Файл недоступен'},404);return new Response(object.body,{headers:{'Content-Type':'application/octet-stream','Content-Disposition':"attachment; filename*=UTF-8''"+encodeURIComponent(doc.name),'Cache-Control':'private, no-store','X-Content-Type-Options':'nosniff'}});
 }
 const filesForOrder=path.match(/^\/api\/orders\/([a-f0-9-]{36})\/documents$/);
 if(filesForOrder&&req.method==='GET'){
 const order=await env.DB.prepare('SELECT client_id FROM orders WHERE id=?').bind(filesForOrder[1]).first();if(!order||(!owner&&order.client_id!==userId))return featureJson({error:'Заявка недоступна'},404);
 const rows=await env.DB.prepare('SELECT d.id,d.name,d.size,d.created FROM documents d JOIN order_documents od ON od.document_id=d.id WHERE od.order_id=?').bind(filesForOrder[1]).all();return featureJson(rows.results);
 }
 if(path==='/api/bookings'&&req.method==='POST'){
 const bytes=await limitedBytes(req,20000);if(!bytes)return featureJson({error:'Сократите описание'},413);let data;try{data=JSON.parse(new TextDecoder().decode(bytes))}catch{return featureJson({error:'Некорректная заявка'},400)}
 const plan=(await catalog(env)).find(p=>p.id===data.planId),profile=cleanProfile(data.profile);
 if(!featureUUID.test(data.id)||!plan||!validOptions(plan,data)||!profile||!profile.firstName||!profile.lastName||typeof data.topic!=='string'||!data.topic.trim()||data.topic.length>200||typeof data.language!=='string'||!data.language.trim()||data.language.length>80||typeof data.details!=='string'||!data.details.trim()||data.details.length>2000||typeof data.date!=='string'||!/^\d{4}-\d{2}-\d{2}$/.test(data.date)||!Number.isFinite(Date.parse(data.date)))return featureJson({error:'Заполните имя, фамилию, язык, тему, срок и исходные данные'},400);
 if((data.languages!==undefined&&(!Array.isArray(data.languages)||data.languages.length!==1))||/[,;\n]/.test(data.language))return featureJson({error:'Выберите язык работы.'},400);
 if(new Date(data.date+'T12:00:00Z').toISOString().slice(0,10)!==data.date)return featureJson({error:'Проверьте дату'},400);
 const existing=await env.DB.prepare('SELECT client_id FROM orders WHERE id=?').bind(data.id).first();if(existing)return existing.client_id===userId?featureJson({id:data.id},200):featureJson({error:'Этот номер заявки недоступен'},409);
 if(!Array.isArray(data.documentIds)||data.documentIds.length>10||data.documentIds.some(id=>!featureUUID.test(id)))return featureJson({error:'Можно прикрепить до 10 документов'},400);
 const documentIds=[...new Set(data.documentIds)];for(const id of documentIds){const doc=await env.DB.prepare('SELECT user_id FROM documents WHERE id=?').bind(id).first();if(!doc||doc.user_id!==userId)return featureJson({error:'Документ недоступен'},403)}
 const quote=await newQuote(env,plan,data,userId),rules=await pricingRules(env);const fullQuote=calculateQuote(plan,data,rules,false);
 const serviceNames={diploma:'Диплом',essay:'Реферат',presentation:'Презентация',other:'Другое'};
 const details=['Тариф: '+plan.title,optionDescription(data),'Язык: '+data.language.trim(),'Заказчик: '+profile.firstName+' '+profile.lastName,profile.university?'Учебное заведение: '+profile.university:'',profile.speciality?'Специальность: '+profile.speciality:'',data.details.trim()].filter(Boolean).join('\n');
 const answers=[serviceNames[plan.service],data.topic.trim(),details,data.date,plan.amount===null?'Цена по запросу':'от '+plan.amount+' '+plan.currency,'Чат заказа'];
 const statements=[env.DB.prepare('INSERT INTO orders (id,created,status,answers,client_id) VALUES (?,?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,new Date().toISOString(),'Заявка принята',JSON.stringify(answers),userId),env.DB.prepare('INSERT INTO order_terms (order_id,data) SELECT ?,CASE WHEN (SELECT COUNT(*) FROM orders WHERE client_id=?)=1 THEN ? ELSE ? END ON CONFLICT(order_id) DO NOTHING').bind(data.id,userId,JSON.stringify(bookingTerms(data,quote)),JSON.stringify(bookingTerms(data,fullQuote))),eventStatement(env,data.id,'status','Заявка принята. Заказ зарегистрирован.',data.id+':created'),env.DB.prepare('INSERT INTO profiles (user_id,data) VALUES (?,?) ON CONFLICT(user_id) DO UPDATE SET data=excluded.data').bind(userId,JSON.stringify(profile)),...documentIds.map(id=>env.DB.prepare('INSERT INTO order_documents (id,order_id,document_id) SELECT ?,?,? WHERE EXISTS (SELECT 1 FROM orders WHERE id=? AND client_id=?) ON CONFLICT(id) DO NOTHING').bind(data.id+':'+id,data.id,id,data.id,userId))];
 await env.DB.batch(statements);const saved=await env.DB.prepare('SELECT client_id FROM orders WHERE id=?').bind(data.id).first();if(saved?.client_id!==userId)return featureJson({error:'Этот номер заявки недоступен'},409);return featureJson({id:data.id},201);
 }
 return featureJson({error:'Метод не поддерживается'},405);
}
