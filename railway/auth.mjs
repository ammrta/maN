import {randomBytes,createHash,scrypt as scryptCallback,timingSafeEqual} from 'node:crypto';
import {promisify} from 'node:util';
const scrypt=promisify(scryptCallback),hash=text=>createHash('sha256').update(text).digest('hex');
const json=(data,status=200,headers={})=>new Response(JSON.stringify(data),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store',...headers}});
export async function passwordHash(password){const salt=randomBytes(16).toString('hex');return salt+':'+Buffer.from(await scrypt(password,salt,64)).toString('hex')}
async function verify(password,stored){const [salt,digest]=stored.split(':');const actual=Buffer.from(await scrypt(password,salt,64)),expected=Buffer.from(digest,'hex');return actual.length===expected.length&&timingSafeEqual(actual,expected)}
const cookieToken=req=>{const cookie=req.headers.get('Cookie')||'';return cookie.match(/(?:^|;\s*)account_session=([a-f0-9]{64})(?:;|$)/)?.[1]||''};
function sessionCookie(token,secure,age=2592000){return `account_session=${token}; HttpOnly; SameSite=Lax; Path=/; Max-Age=${age}${secure?'; Secure':''}`}
export function currentUser(req,sqlite){const token=cookieToken(req);if(!token)return null;return sqlite.prepare('SELECT u.id,u.username,u.role FROM railway_sessions s JOIN railway_users u ON u.id=s.user_id WHERE s.token_hash=? AND s.expires>?').get(hash(token),Date.now())||null}
export function returnPath(value){return typeof value==='string'&&value.startsWith('/')&&!value.startsWith('//')&&!/[\\\r\n]/.test(value)?value:'/'}
export function createAuth(sqlite,{adminSetupToken,secure=true}){
 let active=0;
 function rate(key,max,now=Date.now()){const row=sqlite.prepare('SELECT * FROM railway_auth_limits WHERE key=?').get(key);if(!row||row.expires<now){sqlite.prepare('INSERT INTO railway_auth_limits VALUES (?,?,?) ON CONFLICT(key) DO UPDATE SET attempts=1,expires=excluded.expires').run(key,1,now+15*60*1000);return true}if(row.attempts>=max)return false;sqlite.prepare('UPDATE railway_auth_limits SET attempts=attempts+1 WHERE key=?').run(key);return true}
 function session(userId){const token=randomBytes(32).toString('hex');sqlite.prepare('DELETE FROM railway_sessions WHERE expires<?').run(Date.now());sqlite.prepare('INSERT INTO railway_sessions VALUES (?,?,?)').run(hash(token),userId,Date.now()+2592000000);return sessionCookie(token,secure)}
 return async function auth(req){const url=new URL(req.url),path=url.pathname;if(!path.startsWith('/api/auth/'))return null;
 if(path==='/api/auth/session'&&req.method==='GET'){const user=currentUser(req,sqlite);return json({user,ownerConfigured:!!sqlite.prepare("SELECT id FROM railway_users WHERE role='owner'").get()})}
 if(req.method!=='POST')return json({error:'Метод не поддерживается'},405);if(req.headers.get('Origin')!==url.origin)return json({error:'Недопустимый источник'},403);
 if(path==='/api/auth/logout'){const token=cookieToken(req);if(token)sqlite.prepare('DELETE FROM railway_sessions WHERE token_hash=?').run(hash(token));return json({ok:true},200,{'Set-Cookie':sessionCookie('',secure,0)})}
 if(!['/api/auth/login','/api/auth/register','/api/auth/recover','/api/auth/setup'].includes(path))return json({error:'Не найдено'},404);
 const raw=await req.text();if(raw.length>4096)return json({error:'Слишком много данных'},413);let data;try{data=JSON.parse(raw)}catch{return json({error:'Проверьте данные'},400)}
 const username=typeof data.username==='string'?data.username.trim().toLowerCase():'';if(!/^[a-z0-9][a-z0-9_.-]{2,63}$/.test(username)||typeof data.password!=='string'||data.password.length<12||data.password.length>128)return json({error:'Логин: 3–64 латинских символа. Пароль: от 12 до 128 символов.'},400);
 if(active>=4||!rate('global',80)||!rate('user:'+username,12))return json({error:'Слишком много попыток. Попробуйте через 15 минут.'},429);active++;
 try{let user=sqlite.prepare('SELECT * FROM railway_users WHERE username=?').get(username);
 if(path==='/api/auth/login'){
  const valid=await verify(data.password,user?.password_hash||'00000000000000000000000000000000:'+('0'.repeat(128)));if(!valid||!user)return json({error:'Неверный логин или пароль'},401);sqlite.prepare('DELETE FROM railway_auth_limits WHERE key=?').run('user:'+username);return json({ok:true,returnTo:returnPath(data.returnTo)},200,{'Set-Cookie':session(user.id)});
 }
 if(path==='/api/auth/recover'){
  if(!user||typeof data.recovery!=='string'||hash(data.recovery)!==user.recovery_hash)return json({error:'Неверный логин или код восстановления'},401);
  const recovery=randomBytes(24).toString('hex'),password=await passwordHash(data.password);sqlite.exec('BEGIN IMMEDIATE');try{sqlite.prepare('UPDATE railway_users SET password_hash=?,recovery_hash=? WHERE id=?').run(password,hash(recovery),user.id);sqlite.prepare('DELETE FROM railway_sessions WHERE user_id=?').run(user.id);sqlite.exec('COMMIT')}catch(e){sqlite.exec('ROLLBACK');throw e}return json({ok:true,recovery,returnTo:'/'},200,{'Set-Cookie':session(user.id)});
 }
 let role='customer';if(path==='/api/auth/setup'){if(!adminSetupToken||typeof data.setupToken!=='string'||hash(data.setupToken)!==hash(adminSetupToken))return json({error:'Доступ закрыт'},403);if(sqlite.prepare("SELECT id FROM railway_users WHERE role='owner'").get())return json({error:'Аккаунт владельца уже создан'},409);role='owner'}
 if(user)return json({error:'Этот логин уже занят'},409);const id=randomBytes(16).toString('hex'),recovery=randomBytes(24).toString('hex'),password=await passwordHash(data.password);
 try{if(role==='owner')sqlite.prepare("INSERT INTO railway_users SELECT ?,?,?,?,'owner',? WHERE NOT EXISTS (SELECT 1 FROM railway_users WHERE role='owner')").run(id,username,password,hash(recovery),Date.now());else sqlite.prepare("INSERT INTO railway_users VALUES (?,?,?,?,'customer',?)").run(id,username,password,hash(recovery),Date.now())}catch{return json({error:'Этот логин уже занят'},409)}
 if(!sqlite.prepare('SELECT id FROM railway_users WHERE id=?').get(id))return json({error:'Аккаунт владельца уже создан'},409);
 return json({ok:true,recovery,returnTo:role==='owner'?'/admin':returnPath(data.returnTo)},201,{'Set-Cookie':session(id)});
 }finally{active--}
 }
}
