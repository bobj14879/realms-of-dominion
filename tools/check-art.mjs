// Separate release gate: file existence alone does not prove imported artwork.
import {existsSync} from 'node:fs';import {DEFINITIONS,TERRITORIES,FRONTIER} from '../src/cards.js';import {ART,TERRITORY_ART} from '../src/art-map.js';
const file=path=>typeof path==='string'&&path.startsWith('/art/pack/')&&existsSync(new URL('../public'+path,import.meta.url));
const missingCards=Object.keys(DEFINITIONS).filter(id=>!file(ART[id]));const missingTerritories=[...new Map([...TERRITORIES,...FRONTIER].map(t=>[t.id,t])).values()].filter(t=>!file(TERRITORY_ART[t.id])).map(t=>t.id);
console.log(JSON.stringify({cardsAndTokens:Object.keys(DEFINITIONS).length-missingCards.length,totalCardsAndTokens:Object.keys(DEFINITIONS).length,territories:9-missingTerritories.length,totalTerritories:9,missingCards,missingTerritories,notes:'Checks mapped files, not visual accuracy; inspect UI assets and illustrations separately.'},null,2));
if(missingCards.length||missingTerritories.length)process.exitCode=1;
