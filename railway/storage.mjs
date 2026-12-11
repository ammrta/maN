import {DatabaseSync} from 'node:sqlite';
import fs from 'node:fs';
import path from 'node:path';
export function openStorage(directory){
 fs.mkdirSync(directory,{recursive:true,mode:0o700});
 const sqlite=new DatabaseSync(path.join(directory,'app.sqlite'));
 sqlite.exec('PRAGMA foreign_keys=ON; PRAGMA journal_mode=WAL; PRAGMA busy_timeout=5000');
 sqlite.exec('CREATE TABLE IF NOT EXISTS railway_migrations (name TEXT PRIMARY KEY NOT NULL)');
 for(const name of fs.readdirSync(new URL('../drizzle/',import.meta.url)).filter(n=>n.endsWith('.sql')).sort()){
  if(sqlite.prepare('SELECT name FROM railway_migrations WHERE name=?').get(name))continue;
  sqlite.exec('BEGIN');try{sqlite.exec(fs.readFileSync(new URL('../drizzle/'+name,import.meta.url),'utf8'));sqlite.prepare('INSERT INTO railway_migrations (name) VALUES (?)').run(name);sqlite.exec('COMMIT')}catch(e){sqlite.exec('ROLLBACK');throw e}
 }
 sqlite.exec(fs.readFileSync(new URL('./auth.sql',import.meta.url),'utf8'));
 function statement(sql,args=[]){return {bind(...values){return statement(sql,values)},run(){return {meta:sqlite.prepare(sql).run(...args)}},first(){return sqlite.prepare(sql).get(...args)||null},all(){return {results:sqlite.prepare(sql).all(...args)}}}}
 const DB={prepare:sql=>statement(sql),batch(statements){sqlite.exec('BEGIN IMMEDIATE');try{const results=statements.map(s=>s.run());sqlite.exec('COMMIT');return results}catch(e){sqlite.exec('ROLLBACK');throw e}}};
 const objects=path.join(directory,'objects');fs.mkdirSync(objects,{recursive:true,mode:0o700});
 function objectPath(key){if(!/^(documents|deliveries)\/[a-f0-9-]{36}$/.test(key))throw Error('Invalid storage key');return path.join(objects,key)}
 const BUCKET={async put(key,bytes){const target=objectPath(key);fs.mkdirSync(path.dirname(target),{recursive:true,mode:0o700});const temp=target+'.tmp-'+crypto.randomUUID();fs.writeFileSync(temp,bytes,{mode:0o600});fs.renameSync(temp,target)},async get(key){try{return {body:fs.readFileSync(objectPath(key))}}catch(e){if(e.code==='ENOENT')return null;throw e}},async delete(key){fs.rmSync(objectPath(key),{force:true})}};
 return {DB,BUCKET,sqlite,close:()=>sqlite.close()};
}
