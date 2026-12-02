import {createServer} from 'node:http';
import {randomBytes,randomUUID,scryptSync,timingSafeEqual,createHash} from 'node:crypto';
import {readFile} from 'node:fs/promises';
import {resolve,extname} from 'node:path';
import {fileURLToPath} from 'node:url';
import {CARDS,COLORS,VERSION,starter,validateDeck} from './cards.js';
import {createGame,act,view} from './game.js';
import {init,read,transact,mode} from './store.js';
const root=fileURLToPath(new URL('../public/',import.meta.url));
const secretHash=s=>createHash('sha256').update(s).digest('hex');
const passwordHash=(p,s)=>scryptSync(p,s,64).toString('hex');
const cookieName='rod_session';const secure=process.env.RENDER||process.env.NODE_ENV==='production';
function cookie(token,age=604800){return `${cookieName}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${age}${secure?'; Secure':''}`;}
function token(req){return (req.headers.cookie||'').split(';').map(x=>x.trim()).find(x=>x.startsWith(cookieName+'='))?.slice(cookieName.length+1)||'';}
function user(s,req){const v=s.sessions[secretHash(token(req))];if(!v||v.expires<Date.now()||!s.users[v.user])return null;return s.users[v.user];}
function requireUser(s,req){const u=user(s,req);if(!u)throw Object.assign(Error('Sign in first.'),{status:401});return u;}
function session(s,u){for(const [k,v] of Object.entries(s.sessions))if(v.expires<Date.now())delete s.sessions[k];const t=randomBytes(32).toString('hex');s.sessions[secretHash(t)]={user:u.id,expires:Date.now()+604800000};return t;}
const profile=u=>({id:u.id,name:u.name,decks:u.decks});
function deckFor(u,id){const d=u.decks.find(d=>d.id===id);if(!d)throw Error('Choose a saved deck.');return validateDeck(d);}
function roomFor(s,code,u){const r=s.rooms[code];if(!r||!r.members.some(m=>m.id===u.id))throw Object.assign(Error('Room not found.'),{status:404});return r;}
function roomView(r,u){return {code:r.code,version:r.version,created:r.created,members:r.members.map(m=>({id:m.id,name:m.name})),game:r.game?view(r.game,u.id):null};}
function send(res,status,data,headers={}){res.writeHead(status,{'Content-Type':'application/json; charset=utf-8','Cache-Control':'no-store','X-Content-Type-Options':'nosniff',...headers});res.end(JSON.stringify(data));}
async function body(req){let total=0,chunks=[];for await(const c of req){total+=c.length;if(total>65536)throw Object.assign(Error('Request too large.'),{status:413});chunks.push(c);}try{return JSON.parse(Buffer.concat(chunks).toString()||'{}');}catch{throw Error('Invalid JSON.');}}
const attempts=new Map();function limit(req){const k=req.socket.remoteAddress||'local';const now=Date.now();if(attempts.size>1000)for(const [a,b] of attempts)if(b.until<now)attempts.delete(a);let a=attempts.get(k);if(!a||a.until<now)a={count:0,until:now+60000};a.count++;attempts.set(k,a);if(a.count>40)throw Object.assign(Error('Too many attempts. Try again in a minute.'),{status:429});}
async function api(req,res,path){const method=req.method;
 if(method==='GET'&&path==='/api/meta')return send(res,200,{version:VERSION,colors:COLORS,cards:CARDS,inviteRequired:!!process.env.INVITE_CODE});
 if(method==='GET'&&path==='/api/me'){const u=user(read(),req);return send(res,200,{user:u?profile(u):null});}
 if(method==='POST'&&['/api/register','/api/login'].includes(path)){limit(req);const b=await body(req);const name=typeof b.name==='string'?b.name.trim():'',pass=typeof b.password==='string'?b.password:'';if(!/^[a-zA-Z0-9_ -]{3,24}$/.test(name)||pass.length<8||pass.length>128)throw Error('Username: 3–24 letters, numbers, spaces, _ or -. Password: 8–128 characters.');const result=await transact(s=>{let u=Object.values(s.users).find(x=>x.name.toLowerCase()===name.toLowerCase());if(path.endsWith('register')){if(process.env.INVITE_CODE&&b.invite!==process.env.INVITE_CODE)throw Error('Invalid invite code.');if(u)throw Error('Username already exists.');const salt=randomBytes(16).toString('hex');u={id:randomUUID(),name,salt,hash:passwordHash(pass,salt),decks:['R','G'].map(c=>({id:randomUUID(),...starter(c)}))};s.users[u.id]=u;}else if(!u||!timingSafeEqual(Buffer.from(u.hash,'hex'),Buffer.from(passwordHash(pass,u.salt),'hex')))throw Object.assign(Error('Invalid username or password.'),{status:401});return {user:profile(u),token:session(s,u)};});return send(res,200,{user:result.user},{'Set-Cookie':cookie(result.token)});}
 if(method==='POST'&&path==='/api/logout'){await transact(s=>{delete s.sessions[secretHash(token(req))];});return send(res,200,{ok:true},{'Set-Cookie':cookie('',0)});}
 const u=requireUser(read(),req);
 if(method==='GET'&&path==='/api/rooms')return send(res,200,{rooms:Object.values(read().rooms).filter(r=>r.members.some(m=>m.id===u.id)).map(r=>({code:r.code,created:r.created,names:r.members.map(m=>m.name),status:!r.game?'Waiting':r.game.winner?'Finished':'In progress'})).reverse()});
 if(method==='GET'&&/^\/api\/rooms\/[A-F0-9]{8}$/.test(path))return send(res,200,roomView(roomFor(read(),path.split('/').pop(),u),u));
 if(method!=='POST')return send(res,404,{error:'Not found.'});
 const b=await body(req);const result=await transact(s=>{const u=requireUser(s,req);
 if(path==='/api/decks'){const d=validateDeck(b.deck);if(b.id){const idx=u.decks.findIndex(x=>x.id===b.id);if(idx<0)throw Error('Deck not found.');u.decks[idx]={id:b.id,...d};}else{if(u.decks.length>=30)throw Error('Deck limit reached.');u.decks.push({id:randomUUID(),...d});}return {user:profile(u)};}
 if(path==='/api/decks/delete'){if(u.decks.length<2)throw Error('Keep at least one deck.');u.decks=u.decks.filter(d=>d.id!==b.id);return {user:profile(u)};}
 if(path==='/api/password'){if(typeof b.old!=='string'||b.old.length>128||typeof b.password!=='string'||b.password.length<8||b.password.length>128||passwordHash(b.old,u.salt)!==u.hash)throw Error('Invalid current password or new password too short.');u.salt=randomBytes(16).toString('hex');u.hash=passwordHash(b.password,u.salt);for(const [k,v] of Object.entries(s.sessions))if(v.user===u.id&&k!==secretHash(token(req)))delete s.sessions[k];return {ok:true};}
 if(path==='/api/rooms/create'){const deck=deckFor(u,b.deckId);let code;do{code=randomBytes(4).toString('hex').toUpperCase();}while(s.rooms[code]);const r={code,version:0,created:Date.now(),members:[{id:u.id,name:u.name,deck}],game:null};s.rooms[code]=r;return roomView(r,u);}
 if(path==='/api/rooms/join'){const code=String(b.code||'').trim().toUpperCase();if(!/^[A-F0-9]{8}$/.test(code))throw Error('Enter an eight-character room code.');const r=s.rooms[code];if(!r)throw Error('Room not found.');if(r.members.some(m=>m.id===u.id))return roomView(r,u);if(r.members.length!==1||r.game)throw Error('Room is full.');r.members.push({id:u.id,name:u.name,deck:deckFor(u,b.deckId)});r.game=createGame(...r.members);r.version++;return roomView(r,u);}
 if(path==='/api/rooms/action'){const r=roomFor(s,String(b.code||''),u);if(!r.game)throw Error('Waiting for a second player.');if(b.version!==r.version)throw Error('Match changed. Refresh and try again.');if(!b.action||typeof b.action!=='object')throw Error('Invalid action.');act(r.game,u.id,b.action);r.version++;return roomView(r,u);}
 throw Object.assign(Error('Not found.'),{status:404});});return send(res,200,result);
}
await init();
const mime={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.svg':'image/svg+xml','.png':'image/png','.jpg':'image/jpeg','.webp':'image/webp'};
createServer(async(req,res)=>{try{const path=new URL(req.url,'http://local').pathname;if(path==='/health')return send(res,200,{ok:true,version:VERSION,storage:mode});if(path.startsWith('/api/')){if(req.method==='POST'&&!String(req.headers['content-type']||'').startsWith('application/json'))return send(res,415,{error:'JSON required.'});return await api(req,res,path);}if(req.method!=='GET'&&req.method!=='HEAD')return send(res,405,{error:'Method not allowed.'});const file=resolve(root,'.'+(path==='/'?'/index.html':path));if(!file.startsWith(root)||!mime[extname(file)])return send(res,404,{error:'Not found.'});let bytes;try{bytes=await readFile(file);}catch{return send(res,404,{error:'Not found.'});}res.writeHead(200,{'Content-Type':mime[extname(file)],'Cache-Control':'no-cache','X-Content-Type-Options':'nosniff','Content-Security-Policy':"default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self'; connect-src 'self'; frame-ancestors 'none'"});res.end(req.method==='HEAD'?undefined:bytes);}catch(e){if(!res.headersSent)send(res,e.status||400,{error:e.message||'Request failed.'});else res.end();}}).listen(Number(process.env.PORT)||3000,'0.0.0.0',()=>console.log(`Realms of Dominion v${VERSION} listening (${mode})`));
