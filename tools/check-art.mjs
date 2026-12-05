// File existence is not proof of original illustration quality.
import {existsSync,readdirSync} from 'node:fs';
import {DEFINITIONS,TERRITORIES,FRONTIER} from '../src/cards.js';
import {ART,TERRITORY_ART} from '../src/art-map.js';
import {ART_LAYOUT} from '../src/art-layout.js';
const file=(key,path)=>typeof path==='string'&&path.startsWith(ART_LAYOUT[key]+'/originals/')&&existsSync(new URL('../public'+path,import.meta.url));
const missingFaces=Object.values(DEFINITIONS).filter(c=>c.alternate&&!file(c.id+'-B',ART[c.id+'-B'])).map(c=>c.id+'-B');
const missingCards=Object.keys(DEFINITIONS).filter(id=>!file(id,ART[id]));
const territories=[...new Map([...TERRITORIES,...FRONTIER].map(t=>[t.id,t])).values()];
const missingTerritories=territories.filter(t=>!file('territory:'+t.id,TERRITORY_ART[t.id])).map(t=>t.id);
const overfull=[];
function walk(dir){const items=readdirSync(dir,{withFileTypes:true});if(items.filter(x=>x.isFile()).length>=100)overfull.push(dir.pathname);for(const d of items.filter(x=>x.isDirectory()))walk(new URL(d.name+'/',dir));}
walk(new URL('../public/art/',import.meta.url));
console.log(JSON.stringify({cardsAndTokens:Object.keys(DEFINITIONS).length-missingCards.length,totalCardsAndTokens:Object.keys(DEFINITIONS).length,territories:territories.length-missingTerritories.length,totalTerritories:territories.length,missingCards,missingTerritories,missingFaces,overfull,notes:'Checks mapped original files and directory sizes, not visual accuracy.'},null,2));
if(missingCards.length||missingTerritories.length||missingFaces.length||overfull.length)process.exitCode=1;
