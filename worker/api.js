const json=(data,status=200)=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store','X-Content-Type-Options':'nosniff'}});
export async function handle(req,env,assets={}){
 const url=new URL(req.url),path=url.pathname;
 const owner=!!env.OWNER_EMAIL && !!req.headers.get('oai-authenticated-user-id') && req.headers.get('oai-authenticated-user-email')?.toLowerCase()===env.OWNER_EMAIL.toLowerCase();
 try{
 if(path==='/api/session')return json({owner});
 if(path.startsWith('/api/')){
 if(!['GET','POST','PATCH'].includes(req.method))return json({error:'Метод не поддерживается'},405);
 if(req.method!=='GET' && req.headers.get('Origin')!==url.origin)return json({error:'Недопустимый источник'},403);
 if(path==='/api/orders'&&req.method==='POST'){
 if(!req.headers.get('Content-Type')?.includes('application/json'))return json({error:'Нужен JSON'},415);
 const body=await req.text();if(body.length>16000)return json({error:'Слишком длинная заявка'},413);
 let data;try{data=JSON.parse(body)}catch{return json({error:'Некорректная заявка'},400)}
 if(!/^[a-f0-9-]{36}$/.test(data.id)||!Array.isArray(data.answers)||data.answers.length!==6||data.answers.some(a=>typeof a!=='string'||!a.trim()||a.length>2000))return json({error:'Заполните все поля'},400);
 if(!/^\d{4}-\d{2}-\d{2}$/.test(data.answers[3])||!Number.isFinite(Date.parse(data.answers[3])))return json({error:'Некорректная дата'},400);
 await env.DB.prepare('INSERT INTO orders (id,created,status,answers) VALUES (?,?,?,?) ON CONFLICT(id) DO NOTHING').bind(data.id,new Date().toISOString(),'Новая',JSON.stringify(data.answers.map(a=>a.trim()))).run();
 return json({id:data.id},201);
 }
 if(!owner)return json({error:'Доступ только владельцу'},403);
 if(path==='/api/orders'&&req.method==='GET'){
 const result=await env.DB.prepare('SELECT * FROM orders ORDER BY created DESC').all();return json(result.results.map(o=>({...o,answers:JSON.parse(o.answers)})));
 }
 if(path.startsWith('/api/orders/')&&req.method==='PATCH'){
 const {status}=await req.json();if(!['Новая','В работе','Завершена'].includes(status))return json({error:'Некорректный статус'},400);
 const result=await env.DB.prepare('UPDATE orders SET status=? WHERE id=?').bind(status,path.slice('/api/orders/'.length)).run();
 return result.meta.changes?json({ok:true}):json({error:'Заявка не найдена'},404);
 }
 return json({error:'Не найдено'},404);
 }
 if(!['GET','HEAD'].includes(req.method))return new Response('Method not allowed',{status:405});
 const key=path==='/'?'/index.html':path;if(!(key in assets))return new Response('Not found',{status:404});
 return new Response(req.method==='HEAD'?null:assets[key],{headers:{'Content-Type':key.endsWith('.js')?'text/javascript; charset=utf-8':key.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-cache','X-Content-Type-Options':'nosniff'}});
 }catch{return json({error:'Не удалось выполнить запрос. Попробуйте ещё раз.'},500)}
}
