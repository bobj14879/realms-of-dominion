import {mkdir,readFile,writeFile,rename} from 'node:fs/promises';
import {dirname,resolve} from 'node:path';
const url=process.env.SUPABASE_URL?.replace(/\/rest\/v1\/?$|\/$/,'');const key=process.env.SUPABASE_SECRET_KEY||process.env.SUPABASE_SERVICE_ROLE_KEY;
if(Boolean(url)!==Boolean(key))throw Error('Set both Supabase URL and secret key.');
if(process.env.RENDER&&!url)throw Error('Supabase is required on Render to prevent data loss.');
const path=resolve(process.env.DATA_FILE||'data/state.json');
const blank=()=>({schema:1,users:{},sessions:{},rooms:{}});
let state,revision=0,queue=Promise.resolve();
async function cloud(method,query='',body){const headers={apikey:key,'Content-Type':'application/json',Prefer:'return=representation'};if(!key.startsWith('sb_secret_'))headers.Authorization=`Bearer ${key}`;const r=await fetch(`${url}/rest/v1/rod_state${query}`,{method,headers,body:body?JSON.stringify(body):undefined,signal:AbortSignal.timeout(15000)});if(!r.ok){let detail={};try{detail=await r.json()}catch{}throw Error(`Supabase storage error (${r.status}${detail.code?' / '+detail.code:''}). Check project URL, Data API, public.rod_state and supabase.sql.`);}return r.json();}
async function load(){if(url){const rows=await cloud('GET','?id=eq.alpha&select=revision,payload');if(!rows.length)throw Error('Run supabase.sql first.');revision=Number(rows[0].revision);state=rows[0].payload;}else{try{state=JSON.parse(await readFile(path,'utf8'));}catch(e){if(e.code!=='ENOENT')throw e;state=blank();}}if(state.schema!==1)throw Error('Unknown save schema. Migration required.');}
export async function init(){await load();}
export function read(){return state;}
export function transact(fn){const job=queue.then(async()=>{const draft=structuredClone(state);const result=await fn(draft);if(url){const rows=await cloud('PATCH',`?id=eq.alpha&revision=eq.${revision}`,{payload:draft,revision:revision+1});if(rows.length!==1){await load();throw Error('Concurrent update. Retry action.');}revision++;}else{await mkdir(dirname(path),{recursive:true});await writeFile(path+'.tmp',JSON.stringify(draft),{mode:0o600});await rename(path+'.tmp',path);}state=draft;return result;});queue=job.catch(()=>{});return job;}
export const mode=url?'supabase':'local';
