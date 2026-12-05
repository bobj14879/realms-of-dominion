import {test} from 'node:test';import assert from 'node:assert/strict';import {access} from 'node:fs/promises';import {DEFINITIONS} from '../src/cards.js';
test('all 443 card and token art paths resolve locally',async()=>{for(const c of Object.values(DEFINITIONS)){assert.ok(c.art.startsWith('/art/'));await access(new URL('../public'+c.art,import.meta.url));}});

import {readdirSync,existsSync} from 'node:fs';
import {ART_LAYOUT,placeholderArt} from '../src/art-layout.js';
import {CARDS,VERSION,RULESET_VERSION,starter} from '../src/cards.js';
import {createGame,view,act} from '../src/game.js';

test('every card and alternate face belongs to its release set with a valid fallback',()=>{
  for(const c of Object.values(DEFINITIONS)){
    if(c.type!=='Token')assert.ok(ART_LAYOUT[c.id].startsWith(`/art/sets/v${c.versionIntroduced}/`),c.id);
    assert.ok(existsSync(new URL('../public'+placeholderArt(c.id),import.meta.url)),c.id);
    if(c.alternate){assert.equal(ART_LAYOUT[c.id+'-B'].split('/')[3],ART_LAYOUT[c.id].split('/')[3]);assert.ok(existsSync(new URL('../public'+c.alternate.art,import.meta.url)));assert.ok(existsSync(new URL('../public'+placeholderArt(c.id+'-B'),import.meta.url)));}
  }
  const counts={};for(const path of Object.values(ART_LAYOUT))counts[path]=(counts[path]||0)+1;
  assert.ok(Object.values(counts).every(n=>n<=40),'leave room for one original and one fallback per ID');
});
test('art folders contain fewer than 100 direct files and no flat image files',()=>{
  const root=new URL('../public/art/',import.meta.url);
  function walk(dir){const items=readdirSync(dir,{withFileTypes:true});assert.ok(items.filter(x=>x.isFile()).length<100,dir.pathname);for(const x of items.filter(x=>x.isDirectory()))walk(new URL(x.name+'/',dir));}
  assert.ok(readdirSync(root,{withFileTypes:true}).every(x=>x.isDirectory()));walk(root);
});
test('asset-only app version bump retains v0.10.0 match compatibility',()=>{
  assert.equal(VERSION,'0.10.2');assert.equal(RULESET_VERSION,'0.10.0');
  const g=createGame({id:'a',name:'A',deck:starter('R')},{id:'b',name:'B',deck:starter('G')},42,false);
  assert.equal(g.rulesetVersion,'0.10.0');assert.equal(view(g,'a').legacy,undefined);
  assert.doesNotThrow(()=>act(g,'a',{type:'concede'}));
});

import {readFileSync} from 'node:fs';
test('UI-only releases contain their own real fallback files and referenced backgrounds',()=>{
 const manifest=JSON.parse(readFileSync(new URL('../docs/UI_ART_FALLBACKS.json',import.meta.url),'utf8'));
 for(const path of Object.values(manifest.assets)){assert.ok(existsSync(new URL('../public'+path,import.meta.url)),path);assert.ok(path.startsWith('/art/sets/v0.5.0/')||path.startsWith('/art/sets/v0.10.0/'));}
 for(const key of ['library_hub','commander_archive','deck_workshop','rules_codex','practice_table','library_empty','online_hub','account_entry'])assert.ok(manifest.assets[key],key);
 const css=readFileSync(new URL('../public/style.css',import.meta.url),'utf8');
 for(const key of ['library_hub','commander_archive','deck_workshop','rules_codex','practice_table','library_empty','online_hub','account_entry','selected'])assert.ok(css.includes(manifest.assets[key]),key);
});
