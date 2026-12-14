import {workflowSnapshot,completeIfReady,eventStatement} from '../worker/commerce.js';

export function due(flow){
 const {terms:t,receipts,deliveries}=flow;
 if(!t?.quoteAccepted||flow.fullyPaid||!t.quote.total)return null;
 const split=t.paymentMode==='split',stage=receipts.length+1;
 if(stage>2||(!split&&stage>1))return null;
 if(split&&!deliveries.some(f=>f.kind===(stage===1?'preview':'final')))return null;
 if(stage===2&&!t.approved)return null;
 const amount=stage===1?t.quote.firstAmount:t.quote.secondAmount;
 return amount>0?{stage,amount,currency:t.quote.currency.toLowerCase()}:null;
}

export function checkout(store,origin,key,send=fetch){
 const db=store.sqlite;
 db.exec('CREATE TABLE IF NOT EXISTS checkout_sessions (token TEXT PRIMARY KEY, oid TEXT, stage INTEGER, amount INTEGER, currency TEXT, sid TEXT UNIQUE, UNIQUE(oid,stage))');
 const active=db.prepare('SELECT * FROM checkout_sessions WHERE oid=? AND stage=?');
 const remove=db.prepare('DELETE FROM checkout_sessions WHERE token=?');
 const json=(body,status=200)=>Response.json(body,{status,headers:{'Cache-Control':'no-store'}});
 async function stripe(path,token,body){
  const res=await send('https://api.stripe.com/v1/checkout/sessions'+path,{
   method:body?'POST':'GET',headers:{Authorization:'Bearer '+key,...(body?{'Idempotency-Key':token}:{})},body,signal:AbortSignal.timeout(10000)});
  if(!res.ok){if(body&&[400,401,403].includes(res.status))remove.run(token);throw Error('Stripe unavailable')}
  return res.json();
 }
 async function sync(row){
  const {oid,stage,amount,currency,token,sid}=row;
  const session=sid?await stripe('/'+encodeURIComponent(sid)):await stripe('',token,new URLSearchParams({
   mode:'payment',client_reference_id:token,success_url:origin+'/?tab=orders&paid=return',cancel_url:origin+'/?tab=orders',
   'line_items[0][price_data][currency]':currency,'line_items[0][price_data][unit_amount]':String(amount),
   'line_items[0][price_data][product_data][name]':'#'+oid.slice(0,8)+' / '+stage,'line_items[0][quantity]':'1'
  }));
  if(session.client_reference_id!==token||session.amount_total!==amount||session.currency!==currency||!session.id||sid&&session.id!==sid)throw Error('Invalid checkout');
  if(!sid)db.prepare('UPDATE checkout_sessions SET sid=? WHERE token=?').run(session.id,token);
  if(session.status==='expired'){remove.run(token);return}
  if(session.payment_status!=='paid')return session.status==='open'&&session.url?.startsWith('https://checkout.stripe.com/')?session.url:null;
  const flow=await workflowSnapshot(store,oid);
  if(!flow.receipts.some(r=>r.id===token)){
   const current=due(flow);
   if(current?.amount!==amount||current.currency!==currency||current.stage!==stage)throw Error('Payment requires review');
   await store.DB.batch([
    store.DB.prepare("INSERT INTO receipts (id,order_id,stage,amount,reference,created,verified_by) SELECT ?,?,?,?,?,?,'stripe' WHERE NOT EXISTS (SELECT 1 FROM receipts WHERE order_id=? AND stage=?)").bind(token,oid,stage,amount,session.id,new Date().toISOString(),oid,stage),
    eventStatement(store,oid,'payment',flow.terms.paymentMode==='full'?'Оплата прошла успешно.':stage===1?'Первый платёж прошёл успешно.':'Второй платёж прошёл успешно.',oid+':payment:'+stage)
   ]);
  }
  await completeIfReady(store,oid);
  remove.run(token);
 }
 let busy=false;
 async function reconcile(client){
  if(!key||busy)return;
  busy=true;
  try{for(const row of client?db.prepare('SELECT * FROM checkout_sessions WHERE oid IN (SELECT id FROM orders WHERE client_id=?)').all(client):db.prepare('SELECT * FROM checkout_sessions').all()){
   try{await sync(row)}catch{console.error('Checkout reconciliation failed',row.oid)}
  }}finally{busy=false}
 }
 async function route(request,user){
  const url=new URL(request.url),match=url.pathname.match(/^\/api\/orders\/([a-f0-9-]{36})\/(checkout|receipts)$/);
  if(!match||request.method!=='POST')return;
  const [,id,action]=match;
  if(!user||request.headers.get('origin')!==origin)return json({error:'Доступ закрыт'},403);
  if(action==='receipts'){
   if(db.prepare('SELECT 1 FROM checkout_sessions WHERE oid=?').get(id))return json({error:'Ожидается подтверждение онлайн-платежа.'},409);
   return;
  }
  if(!key||!db.prepare('SELECT 1 FROM orders WHERE id=? AND client_id=?').get(id,user.id))return json({},404);
  const next=due(await workflowSnapshot(store,id));
  if(!next)return json({error:'Платёж пока недоступен.'},409);
  db.prepare('INSERT OR IGNORE INTO checkout_sessions (token,oid,stage,amount,currency) VALUES (?,?,?,?,?)').run(crypto.randomUUID(),id,next.stage,next.amount,next.currency);
  try{
   const link=await sync(active.get(id,next.stage));
   return link?json({url:link}):json({refresh:true});
  }catch{return json({error:'Не удалось открыть оплату. Попробуйте позже.'},503)}
 }
 return {route,reconcile};
}
