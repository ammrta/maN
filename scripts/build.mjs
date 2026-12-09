import fs from 'node:fs';
const assets=Object.fromEntries(['index.html','app.js','style.css'].map(n=>['/'+n,fs.readFileSync('public/'+n,'utf8')]));
fs.mkdirSync('dist/server',{recursive:true});
fs.writeFileSync('dist/server/index.js', 'const assets='+JSON.stringify(assets)+';\n'+fs.readFileSync('worker/parse.js','utf8').replace('export function interpret','function interpret')+'\n'+fs.readFileSync('worker/api.js','utf8').replace("import { interpret } from './parse.js';",'').replace('export async function handle','async function handle')+'\nexport default {fetch: (req,env)=>handle(req,env,assets)};');
