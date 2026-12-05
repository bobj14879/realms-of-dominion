import {expansionCatalog,PAIRS,pairNames,BASIC} from './alliance-catalog.js';
import {ART,TERRITORY_ART} from './art-map.js';
import {placeholderArt} from './art-layout.js';
// Stable card IDs are the save-file contract. Never recycle IDs after release.
export const VERSION='0.10.1';
// Artwork-only patch: existing game snapshots remain compatible.
export const RULESET_VERSION='0.10.0';
export const COLORS={R:{name:'Red',identity:'Aggression, haste, direct damage',hex:'#d76a4c'},G:{name:'Green',identity:'Growth, resilience, territorial control',hex:'#70b887'},W:{name:'White',hex:'#e7d6a4',identity:'Order and protection'},U:{name:'Blue',hex:'#63a4eb',identity:'Knowledge and control'},B:{name:'Black',hex:'#a0a0aa',identity:'Sacrifice and attrition'},P:{name:'Purple',hex:'#ba8be7',identity:'Arcane manipulation'},O:{name:'Orange',hex:'#e5a24e',identity:'Industry and invention'},T:{name:'Teal',hex:'#42b8ac',identity:'Adaptation and tides'},M:{name:'Multicolor',hex:'#cfae6c',identity:'Alliance'},N:{name:'Neutral',identity:'Shared tools',hex:'#b9a78b'}};
const cards=[];
function add(id,name,type,cost,power,hp,ability,text,rarity='Common'){cards.push({id,name,color:id[0],type,cost,power,hp,ability,text,rarity,art:ART[id]||placeholderArt(id)});}
const unit=(id,n,c,p,h,a,t,r)=>add(id,n,'Unit',c,p,h,a,t,r);
const spell=(id,n,c,a,t,r)=>add(id,n,'Spell',c,0,0,a,t,r);
const relic=(id,n,c,a,t,r)=>add(id,n,'Relic',c,0,0,a,t,r);
const res=(id,n)=>add(id,n,'Resource',0,0,0,'basic','Basic. Play once per turn. Exhaust while holding priority to gain one mana; readies at Preparation.');
// Canonical First Battlefield definitions, restored from the 0.1 roadmap.
unit('R001','Ember Raider',2,2,2,'haste','Haste.');
unit('R002','Cinder Imp',1,1,1,'summonPing','On summon, deal 1 damage to a local enemy creature, if present.');
unit('R003','Ashfang Hound',2,3,1,'haste','Haste.');
unit('R004','Flameguard',3,3,3,'guardian','Guardian.');
unit('R005','Warborn Berserker',3,4,2,'berserker','Gains +1 attack when attacking.');
unit('R006','Scorch Archer',3,2,3,'summonPing','On summon, deal 1 damage to a local enemy creature, if present.');
unit('R007','Magma Brute',4,5,3,'none','No additional ability.','Uncommon');
unit('R008','Emberwing Drake',5,5,4,'summonBurn','On summon, deal 2 damage to a local enemy creature, if present.','Rare');
unit('R009','Inferno Colossus',7,8,6,'haste','Haste.','Rare');
spell('R010','Firebolt',1,'damage2','Deal 2 damage to an enemy creature.');
spell('R011','Flame Surge',2,'fury','Give a friendly creature +3 attack this turn.');
spell('R012','Scorched Earth',4,'sweep','Deal 2 damage to every creature in a chosen territory.','Uncommon');
spell('R013','Forced March',2,'march','Move a ready, eligible friendly creature one additional territory.');
spell('R014','Incinerate',3,'damage4','Deal 4 damage to an enemy creature.','Rare');
add('R015','War Drums','Enchantment',3,0,0,'drums','Friendly creatures gain +1 attack while attacking.','Uncommon');
relic('R016','Burning Banner',3,'banner','Friendly creatures at controlled non-capital territories gain +1 attack.','Uncommon');
res('R017','Emberstone');
add('R018','Kael, the Ember Tyrant','Commander',5,5,4,'haste','Haste. First time each turn another friendly creature here attacks, it gets +1/+0 this turn.','Legendary');
unit('G001','Mossling',1,1,2,'none','No additional ability.');
unit('G002','Grove Scout',2,2,2,'haste','Haste.');
unit('G003','Thornback Wolf',2,2,3,'none','No additional ability.');
unit('G004','Barkhide Guardian',3,2,5,'guardian','Guardian.');
unit('G005','Wildwood Druid',3,1,3,'druid','Exhaust: generate one Green resource.');
unit('G006','Ironroot Beast',4,4,5,'none','No additional ability.');
unit('G007','Ancient Treant',6,5,7,'guardian','Guardian.','Uncommon');
unit('G008','Verdant Wurm',7,8,8,'none','No additional ability.','Rare');
unit('G009','Bloomscale Hydra',6,4,4,'hydra','At your End step, gain +1/+1 permanently.','Rare');
spell('G010','Natural Growth',1,'growth1','Give a friendly creature +1/+1 permanently.');
spell('G011','Healing Rain',2,'healPlayer5','Restore 5 player health.');
spell('G012','Root Bind',2,'snare','Target enemy creature cannot move during its next turn.','Uncommon');
spell('G013','Nature’s Strength',3,'strength','Friendly creature gains +3/+3 this turn.');
spell('G014','Renewed Earth',3,'renewEarth','Put a basic resource from your deck into play exhausted, then shuffle.','Rare');
add('G015','Grove’s Blessing','Enchantment',3,0,0,'blessing','Friendly creatures at controlled non-capital territories gain +0/+1.','Uncommon');
relic('G016','Heart of the Forest',4,'heart','At Production, generate one additional Green resource.','Uncommon');
res('G017','Verdant Spring');
add('G018','Thalara, the Rootmother','Commander',5,3,6,'guardian','Guardian. At your End step, another friendly creature here gets +1/+1 permanently.','Legendary');
unit('N001','Wandering Mercenary',2,2,2,'none','No additional ability.');
spell('N002','Expedition Supplies',2,'draw1','Draw one card.');
unit('N003','Iron Sentinel',3,2,4,'guardian','Guardian.');
relic('N004','Traveler’s Compass',2,'compass','Exhaust during Development: grant a friendly creature one additional move this turn.');
// Alpha 0.2: cost number is total; colored requirement defaults to one for colored cards.
const reaction=(id,n,c,a,t)=>add(id,n,'Reaction',c,0,0,a,t);
reaction('R019','Cinder Reflex',1,'ping','Deal 1 damage to target enemy creature.');
reaction('R020','Reckless Fury',2,'fury','Target friendly creature gets +3/+0 this turn.');
reaction('R021','Ashen Reprisal',3,'reprisal','Deal 3 damage to target attacking enemy creature.');
reaction('R022','Ember Shield',2,'shield2','Prevent the next 2 damage to target friendly creature this turn.');
unit('R023','Sparkcaller',3,2,2,'sparkEntry','On summon, create an Ember Spark here.');
unit('R024','Cinder Captain',4,3,3,'soldierEntry','On summon, create an Ash Soldier here.');
unit('R025','Pyre Adept',2,1,3,'adept','Exhaust: deal 1 damage to target enemy creature here.');
unit('R026','Bloodfire Raider',3,3,2,'bloodfire','When another friendly creature here dies, +1/+0 this turn.');
relic('R027','Furnace Standard',3,'furnace','Once per turn when you capture, create an Ash Soldier there.');
reaction('R028','Flashpoint',3,'flashpoint','Deal 1 damage to every creature in target territory.');
spell('R029','Fuel the Flame',1,'fuel','Sacrifice a friendly creature as an additional cost. Draw 2 cards.');
unit('R030','Blazing Vanguard',5,4,3,'vanguard','Haste. On attack, create an Ember Spark here (not attacking).');
reaction('G019','Barkskin',1,'barkskin','Target friendly creature gets +0/+3 this turn.');
reaction('G020','Rooted Resolve',2,'shield3','Prevent the next 3 damage to target friendly creature this turn.');
reaction('G021','Thornlash',2,'thornlash','Deal 2 damage to target attacking enemy creature.');
reaction('G022','Wild Renewal',2,'renew','Remove up to 3 marked damage from target friendly creature.');
unit('G023','Seedkeeper',2,1,2,'seedEntry','On summon, create a Sapling here.');
unit('G024','Grove Matron',4,2,4,'matron','On death, create two Saplings here.');
unit('G025','Briar Tender',3,1,3,'tender','Exhaust: give another friendly creature here +1/+1 permanently.');
add('G026','Territorial Bloom','Enchantment',3,0,0,'bloom','Once per turn when you capture, create a Sapling there.');
add('G027','Living Canopy','Enchantment',3,0,0,'canopy','Friendly tokens get +0/+1.');
spell('G028','Verdant Muster',3,'muster','Create two Saplings in target friendly controlled territory.');
reaction('G029','Primal Challenge',3,'challenge','Target friendly creature and enemy creature in the same territory deal damage to each other simultaneously.');
unit('G030','Ancient Grovekeeper',6,4,6,'grovekeeper','Guardian. At your End step, give another friendly creature here +1/+1 permanently.');
reaction('N005','Emergency Rations',1,'rations','Gain 2 capital health.');
unit('N006','Field Medic',2,1,2,'medic','Exhaust: remove 2 marked damage from another friendly creature here.');
unit('N007','Militia Veteran',3,3,2,'vigilance','Vigilance.');
spell('N008','Construct Kit',3,'construct','Create an Iron Construct in target friendly controlled territory.');
relic('N009','Signal Horn',2,'horn','Pay 1, exhaust: target friendly creature gets +1/+0 this turn.');
reaction('N010','Tactical Withdrawal',2,'withdraw','Move target friendly creature to an adjacent friendly controlled territory.');
// v0.3 printed cost and metadata.
add("R031","Ashfield Recruit","Unit",1,1,2,"recruit","On summon, if you control a non-capital territory, +1/+0 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R032","Coalblade Duelist","Unit",2,2,2,"duelist","When attacking alone in this territory, +1/+0 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R033","Cinder Courier","Unit",2,2,1,"courier","Haste. On summon, you may draw then discard a card.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R034","Flamefront Veteran","Unit",3,3,2,"vigilance","Vigilance.","Common");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R035","Ember Sapper","Unit",3,2,2,"sapper","Exhaust: deal 2 damage to target enemy creature here.","Common");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R036","Ash Legion Drummer","Unit",3,2,3,"drummer","Other friendly tokens here get +1/+0.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R037","Charhound Packmaster","Unit",4,3,3,"soldierEntry","On summon, create an Ash Soldier here.","Common");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R038","Molten Scavenger","Unit",3,2,3,"scavenger","Once per turn when another local friendly creature dies, draw then discard.","Common");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R039","Borderfire Scout","Unit",2,2,1,"borderScout","Haste. Once per turn when you capture its territory, draw then discard.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R040","Pyreblade Champion","Unit",5,4,4,"pyreblade","Haste. When attacking, another friendly creature here gets +2/+0 this turn.","Rare");
Object.assign(cards.at(-1),{printedCost:"3RR",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("R041","Furnace Behemoth","Unit",6,7,5,"none","No additional ability.","Common");
Object.assign(cards.at(-1),{printedCost:"5R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R042","Ashen Bulwark","Unit",4,3,5,"guardian","Guardian.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R043","Flare Adept","Unit",2,1,2,"flareAdept","Once per turn when you cast a reaction, +2/+0 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R044","Crimson Trailblazer","Unit",4,3,3,"trailblazer","On summon, another friendly creature gets one extra normal move this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R045","Emberfall Giant","Unit",6,6,5,"giant","On summon, deal 2 damage to each enemy creature here.","Rare");
Object.assign(cards.at(-1),{printedCost:"4RR",coloredCost:2,legendary:false,versionIntroduced:"0.3.0"});
add("R046","Ignite","Spell",1,0,0,"ignite","Deal 2 damage to target enemy creature.","Common");
Object.assign(cards.at(-1),{printedCost:"R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R047","Desperate Flare","Reaction",1,0,0,"buff2","Target friendly creature gets +2/+0 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R048","Searing Interruption","Reaction",3,0,0,"interrupt","Deal 2 damage to target attacker or blocker.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R049","Ashen Rally","Spell",3,0,0,"rally","Create two Ash Soldiers in target friendly controlled territory.","Common");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R050","Scorching Volley","Spell",4,0,0,"volley","Deal 3 damage to each enemy creature in target territory.","Rare");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R051","Last Spark","Reaction",1,0,0,"lastSpark","Sacrifice a friendly token as an additional cost. Deal 2 damage to target enemy creature.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R052","Fires of Resolve","Reaction",2,0,0,"attackerShield","Prevent next 2 damage to target friendly attacker this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R053","Crimson Bargain","Spell",2,0,0,"bargain","Draw two cards, then discard one.","Common");
Object.assign(cards.at(-1),{printedCost:"1R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R054","Blazing Advance","Spell",3,0,0,"extraMove","Up to two ready eligible friendly creatures get one extra normal move each.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R055","Ember Ambush","Reaction",3,0,0,"ambush","Create an Ember Spark in target friendly controlled territory.","Common");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R056","Warfront Anthem","Enchantment",4,0,0,"warfront","Friendly attackers in non-capital territories get +1/+0.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R057","Pyre Covenant","Enchantment",3,0,0,"covenant","Once per turn when a friendly token dies, deal 1 damage to target enemy creature.","Rare");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R058","Marshal’s Standard","Relic",4,0,0,"marshalStandard","Friendly tokens in controlled territories get +1/+0.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R059","Cinder Reservoir","Relic",3,0,0,"manaRelic","Exhaust: generate R immediately.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("R060","Flamebound Sigil","Relic",3,0,0,"sigil","Once per turn when your commander attacks, draw then discard.","Rare");
Object.assign(cards.at(-1),{printedCost:"2R",coloredCost:1,legendary:true,versionIntroduced:"0.3.0"});
add("R061","Varek, Ash Legion Marshal","Commander",4,3,4,"varek","Once each turn when another friendly token dies, create an Ash Soldier here.","Mythic");
Object.assign(cards.at(-1),{printedCost:"2RR",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("R062","Seryn, the Living Flame","Commander",4,3,3,"seryn","First reaction you cast each turn: deal 1 damage to target enemy creature here.","Mythic");
Object.assign(cards.at(-1),{printedCost:"2RR",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("R063","Drom, Breaker of Borders","Commander",5,4,5,"drom","Haste. Once each turn when you capture a territory, create an Ash Soldier there and draw then discard.","Mythic");
Object.assign(cards.at(-1),{printedCost:"3RR",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("R064","Azhara, the Crimson Fang","Commander",6,6,5,"azhara","Haste. When attacking alone in its territory, +2/+0 this turn.","Mythic");
Object.assign(cards.at(-1),{printedCost:"4RR",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("G031","Seedling Tender","Unit",1,1,2,"druid","Exhaust: generate G immediately.","Common");
Object.assign(cards.at(-1),{printedCost:"G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G032","Fernpath Scout","Unit",2,2,2,"haste","Haste.","Common");
Object.assign(cards.at(-1),{printedCost:"1G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G033","Rootwall Defender","Unit",2,1,4,"guardian","Guardian.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"1G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G034","Mossback Elk","Unit",3,3,3,"none","No additional ability.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G035","Sapling Shepherd","Unit",3,2,3,"shepherd","Other friendly tokens here get +0/+1.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G036","Oakheart Forager","Unit",3,2,2,"forager","On summon, search for a basic resource, reveal it, put it in hand, shuffle.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G037","Thornbark Sentinel","Unit",4,3,5,"guardian","Guardian.","Common");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G038","Wildseed Oracle","Unit",3,2,2,"seedEntry","On summon, create a Sapling here.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G039","Rootweave Shaper","Unit",4,2,4,"tender","Exhaust: give another friendly creature here +1/+1 permanently.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G040","Elder of the Canopy","Unit",5,4,5,"elder","Guardian. At your End, another friendly token here gets +1/+1 permanently.","Rare");
Object.assign(cards.at(-1),{printedCost:"3GG",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("G041","Verdant Mammoth","Unit",6,6,7,"none","No additional ability.","Common");
Object.assign(cards.at(-1),{printedCost:"5G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G042","Grovebound Stag","Unit",4,3,4,"vigilance","Vigilance.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G043","Brambleguard","Unit",3,2,4,"bramble","Once per turn when it blocks or intercepts, +0/+2 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G044","Deepwood Giant","Unit",6,6,6,"deepwood","On summon, create two Saplings here.","Common");
Object.assign(cards.at(-1),{printedCost:"4GG",coloredCost:2,legendary:false,versionIntroduced:"0.3.0"});
add("G045","Bloomhorn Beast","Unit",4,3,3,"bloomhorn","At your End, if here is controlled by you, +1/+1 permanently.","Rare");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G046","Rapid Bloom","Reaction",1,0,0,"rapid","Target friendly creature gets +1/+2 this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G047","Sheltering Vines","Reaction",2,0,0,"shield3","Prevent next 3 damage to target friendly creature this turn.","Common");
Object.assign(cards.at(-1),{printedCost:"1G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G048","Nature’s Respite","Reaction",2,0,0,"respite","Gain 3 health; remove up to 2 marked damage from target friendly creature.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"1G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G049","Seedfall","Spell",2,0,0,"seedfall","Create a Sapling in target friendly controlled territory, then draw a card.","Common");
Object.assign(cards.at(-1),{printedCost:"1G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G050","Rooted Ambush","Reaction",3,0,0,"muster","Create two Saplings in target friendly controlled territory.","Rare");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G051","Bounty of the Land","Spell",4,0,0,"bounty","Search for up to two basics; deploy exhausted, shuffle.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G052","Primal Growth","Spell",3,0,0,"growth2","Target friendly creature gets two permanent +1/+1 counters.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G053","Thorn Duel","Reaction",3,0,0,"challenge","Friendly and enemy creature in same territory deal damage to each other simultaneously.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G054","Renewing Canopy","Spell",3,0,0,"renewCanopy","Draw two if you control a non-capital territory, otherwise one.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G055","Wildwood Migration","Spell",3,0,0,"extraMove","Up to two ready eligible friendly creatures get one extra normal move each.","Common");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G056","Grove Communion","Enchantment",4,0,0,"communion","Once per own turn when a friendly token enters, gain 2 health.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G057","Blooming Frontier","Enchantment",3,0,0,"frontier","Once per turn when you capture, give a friendly creature there +1/+1 permanently.","Rare");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G058","Rootstone Totem","Relic",3,0,0,"manaRelic","Exhaust: generate G immediately.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G059","Verdant Heartwood","Relic",4,0,0,"heartwood","Friendly creatures with a +1/+1 counter get +0/+1.","Rare");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:true,versionIntroduced:"0.3.0"});
add("G060","Guardian’s Oath","Enchantment",4,0,0,"oath","Friendly Guardians in controlled territories get +0/+2.","Rare");
Object.assign(cards.at(-1),{printedCost:"3G",coloredCost:1,legendary:false,versionIntroduced:"0.3.0"});
add("G061","Elaria, Keeper of Seeds","Commander",4,2,4,"elaria","Once each turn when friendly tokens enter, create a Sapling in their territory.","Mythic");
Object.assign(cards.at(-1),{printedCost:"2GG",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("G062","Brannik, the Deeproot","Commander",5,3,5,"brannik","At Production generate G. Once per own turn when a basic enters, another friendly creature here gets +1/+1.","Mythic");
Object.assign(cards.at(-1),{printedCost:"3GG",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("G063","Sylva, the Evergrowing","Commander",4,2,4,"sylva","Once per turn when another friendly creature gets a +1/+1 counter, put one on Sylva.","Mythic");
Object.assign(cards.at(-1),{printedCost:"2GG",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("G064","Orun, Shield of the Wild","Commander",5,3,7,"orun","Guardian. Once each turn when another local friendly creature blocks or intercepts, prevent next 2 damage to it.","Mythic");
Object.assign(cards.at(-1),{printedCost:"3GG",coloredCost:2,legendary:true,versionIntroduced:"0.3.0"});
add("N011","Frontier Sellsword","Unit",2,2,2,"vigilance","Vigilance.","Common");
Object.assign(cards.at(-1),{printedCost:"2",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N012","Mapkeeper","Unit",2,1,3,"mapkeeper","On summon, draw then discard.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"2",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N013","Borderland Guard","Unit",3,2,5,"guardian","Guardian.","Common");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N014","Ironframe Golem","Unit",4,4,4,"none","No additional ability.","Common");
Object.assign(cards.at(-1),{printedCost:"4",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N015","Supply Caravan","Relic",3,0,0,"manaRelic","Exhaust: generate one resource of your commander’s color.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N016","Field Barricade","Reaction",2,0,0,"blockerShield","Prevent next 2 damage to target friendly blocker.","Common");
Object.assign(cards.at(-1),{printedCost:"2",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N017","Scouting Orders","Spell",1,0,0,"loot","Draw a card then discard a card.","Common");
Object.assign(cards.at(-1),{printedCost:"1",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N018","Expedition Charter","Spell",3,0,0,"charter","Search for a basic, reveal it, put it in hand, shuffle; draw a card.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N019","Reinforcement Kit","Spell",3,0,0,"construct","Create an Iron Construct in target friendly controlled territory.","Common");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N020","Banner of the Vanguard","Relic",3,0,0,"vanguardBanner","Friendly creatures sharing your commander’s territory get +1/+0 while attacking.","Uncommon");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N021","Commander’s Reserve","Relic",3,0,0,"reserve","Your commander spells cost 1 less generic resource.","Rare");
Object.assign(cards.at(-1),{printedCost:"3",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});
add("N022","Safe Passage","Reaction",2,0,0,"withdraw","Move target friendly creature to adjacent controlled territory, ignoring readiness and movement allowance.","Common");
Object.assign(cards.at(-1),{printedCost:"2",coloredCost:0,legendary:false,versionIntroduced:"0.3.0"});

// Alpha 0.4–0.7 catalogue (immutable roadmap IDs).
add("R065","Emberfront Barracks","Structure",3,0,0,"barracks","Forward deployment.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 6});
add("R066","Ashen Watchtower","Structure",3,0,0,"watchtower","Once each global turn when an enemy creature enters here, deal 1 damage to that creature; recheck locality.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 4});
add("R067","Furnace Outpost","Structure",3,0,0,"outpost","During own Production, generate 1 Red resource (territory income cap).","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 4});
add("R068","Warforge","Structure",4,0,0,"warforge","Friendly creatures here get +1 attack while attacking.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 5});
add("R069","Ember Palisade","Structure",2,0,0,"palisade","Once each turn when a friendly creature here blocks, prevent the next 1 damage to it this turn.","Common"); Object.assign(cards.at(-1),{"printedCost": "1R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 5});
add("R070","Cinder Siegehand","Unit",2,2,2,"none","Siege 2.","Common"); Object.assign(cards.at(-1),{"printedCost": "1R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "siege": 2});
add("R071","Ashram Breaker","Unit",4,4,3,"none","Siege 3.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "siege": 3});
add("R072","Border Legionnaire","Unit",3,3,2,"legionnaire","Haste; once each own turn when this creature moves into an enemy-owned territory, +1 attack until cleanup.","Common"); Object.assign(cards.at(-1),{"printedCost": "2R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("R073","Breach the Gates","Spell",3,0,0,"breach","Deal 4 damage to target enemy structure.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("R074","Scorched Foundations","Spell",4,0,0,"foundations","Deal 2 damage to each enemy structure in target territory and 1 damage to each enemy creature there.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("R075","Siege Orders","Reaction",2,0,0,"siegeOrders","Target friendly creature gains Siege 2 until cleanup.","Common"); Object.assign(cards.at(-1),{"printedCost": "1R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("R076","Emergency Reinforcement","Reaction",2,0,0,"reinforce","Create an Ash Soldier in target owned, uncontested noncapital territory.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1R", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G065","Rootwatch Barracks","Structure",3,0,0,"barracks","Forward deployment.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 6});
add("G066","Living Rampart","Structure",2,0,0,"rampart","Friendly creatures here get +0/+1 while blocking or intercepting.","Common"); Object.assign(cards.at(-1),{"printedCost": "1G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 6});
add("G067","Verdant Nursery","Structure",3,0,0,"nursery","At own End, if functioning, create a Sapling here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 4});
add("G068","Rootwell Grove","Structure",3,0,0,"outpost","During own Production, generate 1 Green resource (territory income cap).","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 4});
add("G069","Sanctuary of Renewal","Structure",4,0,0,"sanctuaryRenewal","During own Production, heal your player 2 if functioning.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "durability": 5});
add("G070","Stonebark Ram","Unit",3,3,3,"none","Siege 1.","Common"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false, "siege": 1});
add("G071","Grove Mason","Unit",2,1,3,"mason","Exhaust: repair 2 damage from target friendly structure here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G072","Frontier Treant","Unit",4,3,5,"frontierTreant","Guardian. When summoned in an owned, uncontested noncapital territory, create a Sapling here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G073","Rebuild the Walls","Reaction",2,0,0,"repair3","Repair up to 3 damage from target friendly structure.","Common"); Object.assign(cards.at(-1),{"printedCost": "1G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G074","Roots of Resistance","Reaction",3,0,0,"structureShield","Prevent next 3 damage to target friendly structure this turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G075","Uproot Foundations","Spell",4,0,0,"uproot","Deal 5 damage to target enemy structure.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("G076","Settlement Bloom","Spell",3,0,0,"settlement","Put one +1/+1 counter on up to two distinct friendly creatures in target owned, uncontested noncapital territory.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2G", "coloredCost": 1, "versionIntroduced": "0.4.0", "legendary": false});
add("N023","Stonewall Bastion","Structure",3,0,0,"stonewall","Once each turn when this structure is attacked, prevent next 2 damage to it this turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false, "durability": 7});
add("N024","Frontier Workshop","Structure",3,0,0,"outpost","During own Production, generate 1 resource of commander color (territory income cap).","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false, "durability": 5});
add("N025","Siege Automaton","Unit",4,3,4,"none","Siege 2.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "4", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false, "siege": 2});
add("N026","Field Repairs","Reaction",2,0,0,"repair2","Repair 2 damage from target friendly structure.","Common"); Object.assign(cards.at(-1),{"printedCost": "2", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false});
add("N027","Supply Expedition","Spell",2,0,0,"supplyExpedition","Draw 1 card; if you control an uncontested noncapital territory, then draw 1 more and discard 1.","Common"); Object.assign(cards.at(-1),{"printedCost": "2", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false});
add("N028","Marching Orders","Spell",2,0,0,"compass","Grant target friendly creature one additional normal movement this turn; does not bypass summoning or readiness restrictions.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2", "coloredCost": 0, "versionIntroduced": "0.4.0", "legendary": false});
add("W001","Dawnstone","Resource",0,0,0,"basic","Basic resource. Exhaust: generate one White resource.","Common"); Object.assign(cards.at(-1),{"printedCost": "0", "coloredCost": 0, "versionIntroduced": "0.6.0", "legendary": false});
add("W002","Sunward Recruit","Unit",1,1,2,"none","No additional ability.","Common"); Object.assign(cards.at(-1),{"printedCost": "W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W003","Sanctum Squire","Unit",2,2,2,"squire","When summoned, prevent the next 1 damage to another friendly creature here this turn, if eligible.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W004","Shieldline Guard","Unit",2,1,4,"guardian","Guardian.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W005","Dawnfield Scout","Unit",2,2,1,"haste","Haste.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W006","Chapel Attendant","Unit",2,1,3,"attendant","Exhaust: restore 2 player health.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W007","Silver Banneret","Unit",3,2,3,"banneret","Other friendly Soldier tokens here have +0/+1.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W008","Oathbound Knight","Unit",3,3,3,"vigilance","Vigilance.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W009","Sanctum Captain","Unit",4,3,4,"soldierWhite","When summoned, create a Soldier token here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W010","Merciful Warden","Unit",3,2,4,"wardenWhite","Guardian. When summoned, remove up to 2 marked damage from another friendly creature here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W011","Radiant Chaplain","Unit",4,2,4,"chaplain","Once each turn when you restore player health, create a Soldier token here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W012","Citadel Champion","Unit",5,4,5,"citadel","Vigilance. Other friendly creatures here have +0/+1 while defending.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("W013","Dawnshield Titan","Unit",7,6,8,"titanWhite","Guardian. When summoned, prevent the next 3 damage to your player this turn.","Rare"); Object.assign(cards.at(-1),{"printedCost": "5WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("W014","Oathkeeper Seraph","Unit",6,4,6,"lightwarden","When summoned, create a Lightwarden token here. No Flying in this release.","Rare"); Object.assign(cards.at(-1),{"printedCost": "4WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("W015","Radiant Guard","Reaction",1,0,0,"radiantGuard","Prevent the next 2 damage to target friendly creature or your player this turn.","Common"); Object.assign(cards.at(-1),{"printedCost": "W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W016","Sanctuary Veil","Reaction",2,0,0,"sanctuaryVeil","Target friendly creature gains Sanctuary until end of turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W017","Stand Together","Reaction",2,0,0,"standTogether","Up to two distinct friendly creatures in one territory each gain +0/+2 this turn.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W018","Dawn Prayer","Spell",2,0,0,"healPlayer5","Restore 5 player health.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W019","Rally the Watch","Spell",3,0,0,"rallyWatch","Create two Soldier tokens in one controlled territory free of enemies.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W020","Judgment of Steel","Reaction",3,0,0,"judgment","Deal 4 damage to target attacking or blocking enemy creature.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W021","Sacred Repairs","Reaction",2,0,0,"repair3","Repair up to 3 damage on target friendly structure.","Common"); Object.assign(cards.at(-1),{"printedCost": "1W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W022","Hold the Line","Reaction",3,0,0,"holdLine","Prevent the next 2 damage to each of up to two distinct friendly creatures in one territory this turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W023","Renewed Oath","Spell",3,0,0,"renewedOath","Draw a card; if you control at least two uncontested non-capital territories, draw another.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W024","Sanctum Barracks","Structure",3,0,0,"barracks","Enable standard forward deployment while functioning.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 6});
add("W025","Dawnshield Tower","Structure",3,0,0,"dawnshield","First damage event to a local friendly blocker each turn: prevent 2 of that damage.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 5});
add("W026","Chapel of Renewal","Structure",4,0,0,"chapel","During own Production while functioning, restore 3 player health.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 5});
add("W027","Banner of Unity","Enchantment",4,0,0,"unity","Friendly Soldier and Lightwarden tokens have +1/+0.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3W", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("W028","Aurelia, the Dawnwarden","Commander",5,3,6,"aurelia","Guardian. Once each turn when another local friendly creature blocks or intercepts, prevent the next 2 damage to it this turn.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("W029","Seraphine, Voice of Unity","Commander",4,3,4,"seraphine","Once each own turn when one or more friendly tokens enter, create a Soldier token in Seraphine’s territory.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "2WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("W030","Garrick, Citadel Oathkeeper","Commander",5,4,5,"garrick","Your first structure cast each own turn costs 1 less generic. Once each own turn when a friendly structure resolves, restore 3 player health.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3WW", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("U001","Aetherwell","Resource",0,0,0,"basic","Basic resource. Exhaust: generate one Blue resource.","Common"); Object.assign(cards.at(-1),{"printedCost": "0", "coloredCost": 0, "versionIntroduced": "0.6.0", "legendary": false});
add("U002","Mist Initiate","Unit",1,1,2,"none","No additional ability.","Common"); Object.assign(cards.at(-1),{"printedCost": "U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U003","Aether Scholar","Unit",2,1,2,"scholar","When summoned, draw a card, then discard a card.","Common"); Object.assign(cards.at(-1),{"printedCost": "1U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U004","Mirror Scout","Unit",2,2,1,"haste","Haste.","Common"); Object.assign(cards.at(-1),{"printedCost": "1U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U005","Mistbound Sentinel","Unit",3,2,4,"guardian","Guardian.","Common"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U006","Illusion Weaver","Unit",3,2,2,"illusionEntry","When summoned, create an Illusion token here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U007","Rune Analyst","Unit",3,1,3,"analyst","Exhaust: inspect and reorder the top two cards of your deck.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U008","Tide of Thought Adept","Unit",4,2,3,"thoughtAdept","Once each own turn when you cast a reaction, draw a card, then discard a card.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U009","Echo Archivist","Unit",4,2,4,"archivist","When summoned, draw a card.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U010","Mirrorbound Captain","Unit",4,3,3,"mirrorCaptain","Other friendly Illusions here have +1/+0.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U011","Aether Disruptor","Unit",5,3,4,"disruptor","When summoned, return target local enemy non-commander creature to its owner’s hand, if eligible.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("U012","Veiled Colossus","Unit",7,6,6,"illusionTwo","When summoned, create two Illusion tokens here.","Rare"); Object.assign(cards.at(-1),{"printedCost": "5UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("U013","Mistway Guide","Unit",3,2,3,"mistGuide","Exhaust: grant another local friendly creature one extra movement allowance this turn; own Development only.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U014","Sapphire Savant","Unit",6,4,5,"savant","When summoned, inspect and reorder top three cards of your deck, then draw one.","Rare"); Object.assign(cards.at(-1),{"printedCost": "4UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("U015","Arcane Denial","Reaction",3,0,0,"counterSpell","Counter target spell on the stack.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": false});
add("U016","Disrupt Summoning","Reaction",2,0,0,"counterSmall","Counter target creature or commander spell with printed total cost 3 or less.","Common"); Object.assign(cards.at(-1),{"printedCost": "1U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U017","Unravel Design","Reaction",3,0,0,"counterStructure","Counter target structure or artifact spell.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U018","Return to Mist","Reaction",2,0,0,"bounce","Return target non-commander creature to its owner’s hand.","Common"); Object.assign(cards.at(-1),{"printedCost": "1U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U019","Arcane Retreat","Reaction",1,0,0,"retreat","Return target friendly creature to its owner’s hand.","Common"); Object.assign(cards.at(-1),{"printedCost": "U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U020","Study the Aether","Spell",3,0,0,"draw2","Draw two cards.","Common"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U021","Foresee","Reaction",1,0,0,"foresee","Inspect and reorder top three cards of your deck.","Common"); Object.assign(cards.at(-1),{"printedCost": "U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U022","Mirror Muster","Spell",3,0,0,"mirrorMuster","Create two Illusion tokens in a controlled territory free of enemies.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U023","Binding Current","Reaction",2,0,0,"snare","Target enemy creature cannot move voluntarily until the end of its controller’s next turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U024","Arcanum Barracks","Structure",3,0,0,"barracks","Enable standard forward deployment while functioning.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 5});
add("U025","Sapphire Archive","Structure",4,0,0,"archive","During own Production while functioning, you may draw one card, then discard one.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 4});
add("U026","Mistward Spire","Structure",3,0,0,"mistward","First enemy creature to enter here each turn cannot make another voluntary move this turn; triggered ability.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false, "durability": 4});
add("U027","Mirror Lens","Relic",3,0,0,"mirrorLens","Pay 1, exhaust: create an Illusion token at your capital. Own Development only.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2U", "coloredCost": 1, "versionIntroduced": "0.6.0", "legendary": false});
add("U028","Vaelis, Master of the Stack","Commander",5,3,4,"vaelis","Once each turn, after you counter an opponent’s spell with a reaction you control, draw a card.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("U029","Miralith, Weaver of Echoes","Commander",4,2,4,"miralith","Once each own turn when you cast a non-token creature spell, create an Illusion token in Miralith’s territory.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "2UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("U030","Thessan, the Grand Archivist","Commander",5,3,5,"thessan","At your End step, if you cast at least two spells this turn, draw a card. Once each own turn, after you draw outside the Draw phase, you may inspect and reorder top two cards.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3UU", "coloredCost": 2, "versionIntroduced": "0.6.0", "legendary": true});
add("B001","Gravestone","Resource",0,0,0,"basic","Basic resource. Exhaust: generate one Black resource.","Common"); Object.assign(cards.at(-1),{"printedCost": "0", "coloredCost": 0, "versionIntroduced": "0.7.0", "legendary": false});
add("B002","Graveyard Rat","Unit",1,1,1,"rat","When this dies, restore 1 player health.","Common"); Object.assign(cards.at(-1),{"printedCost": "B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B003","Hollow Acolyte","Unit",2,1,3,"acolyte","Exhaust, sacrifice another friendly creature: generate 1 Black resource. Resolve immediately as a resource ability.","Common"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B004","Boneblade Raider","Unit",2,2,2,"none","Gravecast 2B.","Common"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "gravecast": 3});
add("B005","Crypt Guardian","Unit",3,2,4,"guardian","Guardian.","Common"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B006","Graveborn Harvester","Unit",4,3,4,"harvester","Once each turn when another local friendly creature dies, restore 1 player health and put a +1/+1 counter on this.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B007","Blood Pact Adept","Unit",3,2,3,"bloodPact","Pay 2 health and exhaust: draw a card. Activate only during your Development with empty stack.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B008","Rotwood Stalker","Unit",3,3,2,"rotwood","When summoned, place 1 Corruption counter on target non-capital territory.","Common"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B009","Crypt Summoner","Unit",4,2,3,"cryptSummoner","When summoned, create two Hollow Thralls here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B010","Ashen Revenant","Unit",4,4,3,"none","Gravecast 4BB.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "gravecast": 6});
add("B011","Soul Collector","Unit",5,3,5,"soulCollector","Once each turn when another friendly creature dies, drain opponent for 1.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("B012","Dread Legionnaire","Unit",5,4,5,"dreadLegion","When summoned, create a Grave Sentinel here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "4B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B013","Plaguebound Horror","Unit",6,5,5,"plaguebound","When summoned, put 1 Corruption counter on up to two distinct non-capital territories.","Rare"); Object.assign(cards.at(-1),{"printedCost": "4BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("B014","Lord of the Crypt","Unit",7,6,6,"lordCrypt","When summoned, resurrect target non-commander creature card with printed cost 3 or less to your capital.","Rare"); Object.assign(cards.at(-1),{"printedCost": "5BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("B015","Grave Offering","Spell",2,0,0,"graveOffering","Additional cost: sacrifice a friendly creature. Draw two cards.","Common"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B016","Blood Bargain","Spell",1,0,0,"bloodBargain","Additional cost: pay 2 health. Draw a card.","Common"); Object.assign(cards.at(-1),{"printedCost": "B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B017","Soul Siphon","Reaction",2,0,0,"drain2","Drain opponent for 2.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B018","Fatal Decree","Spell",4,0,0,"fatal","Destroy target enemy non-commander creature.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("B019","Raise the Fallen","Spell",3,0,0,"resurrect","Resurrect target non-commander creature card with printed cost 3 or less to your capital.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B020","Grave Recall","Reaction",1,0,0,"graveRecall","Return target non-commander creature card from your discard to your hand.","Common"); Object.assign(cards.at(-1),{"printedCost": "B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B021","Blight the Land","Spell",2,0,0,"blight","Put 2 Corruption counters on target non-capital territory.","Common"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B022","Final Tribute","Reaction",2,0,0,"tribute","Additional cost: sacrifice a friendly creature. Target enemy creature gets -2/-2 until end of turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B023","March of Bones","Spell",4,0,0,"marchBones","Create two Hollow Thralls and one Grave Sentinel at your capital.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B024","Hollow Barracks","Structure",3,0,0,"barracks","Enable normal forward deployment while functioning.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 6});
add("B025","Crypt of Whispers","Structure",4,0,0,"crypt","At your End step, if functioning, create a Hollow Thrall here.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 5});
add("B026","Blight Altar","Structure",3,0,0,"blightAltar","At your Production, if functioning, place 1 Corruption counter on target non-capital territory.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 4});
add("B027","Covenant of Ashes","Enchantment",4,0,0,"covenant","Once each turn when a friendly nontoken creature dies, draw a card, then lose 1 health (not damage or a payment).","Rare"); Object.assign(cards.at(-1),{"printedCost": "3B", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("B028","Morvath, Lord of the Fallen","Commander",5,4,5,"morvath","Once each own turn, when another nontoken friendly creature dies, you may pay 2 health. If paid, create a Hollow Thrall in Morvath’s territory.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
add("B029","Nyssara, the Graveweaver","Commander",4,2,4,"nyssara","Once each own turn during Development with empty stack: pay 2B and exhaust Nyssara; return target non-commander creature card with printed cost 3 or less from your discard to your capital.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "2BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
add("B030","Vhalek, Crown of Blight","Commander",5,4,5,"vhalek","Once each own turn, when you cast your first reaction or spell that targets an enemy creature or non-capital territory, place one Corruption counter on target non-capital territory. At your End step, if you control a corrupted territory, drain opponent for 1.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3BB", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
add("P001","Riftstone","Resource",0,0,0,"basic","Basic resource. Exhaust: generate one Purple resource.","Common"); Object.assign(cards.at(-1),{"printedCost": "0", "coloredCost": 0, "versionIntroduced": "0.7.0", "legendary": false});
add("P002","Void Initiate","Unit",1,1,2,"none","No additional ability.","Common"); Object.assign(cards.at(-1),{"printedCost": "P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P003","Rift Scout","Unit",2,2,1,"haste","Haste.","Common"); Object.assign(cards.at(-1),{"printedCost": "1P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P004","Phase Adept","Unit",2,1,3,"phaseAdept","Pay 1P and exhaust: phase out another local friendly creature. Activate in Development with empty stack.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "1P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P005","Astral Sentinel","Unit",3,2,4,"guardian","Guardian.","Common"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P006","Void Caller","Unit",3,2,2,"voidEntry","When summoned, create a Voidling here.","Common"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P007","Riftway Stalker","Unit",4,3,3,"riftStalker","When summoned, teleport another eligible local friendly creature to a non-capital territory.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P008","Chronicle Scribe","Unit",3,2,2,"scribe","When summoned, schedule a draw of one card at your next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P009","Echo Warden","Unit",4,2,4,"echoWarden","Once each turn when another local friendly creature phases in, draw a card.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P010","Dimensional Hunter","Unit",5,4,3,"dimHunter","When summoned, temporarily exile target local non-commander enemy creature until your next Preparation.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("P011","Voidglass Oracle","Unit",4,2,4,"voidOracle","At your End step, schedule creation of a Voidling at your capital next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P012","Riftborne Colossus","Unit",7,6,6,"voidTwo","When summoned, create two Voidlings here.","Rare"); Object.assign(cards.at(-1),{"printedCost": "5PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("P013","Astral Marauder","Unit",5,4,4,"marauder","Haste. Once each own turn when this teleports, it gains +2 attack until end of turn.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "4P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P014","Paradox Titan","Unit",7,5,7,"paradoxTitan","Guardian. When summoned, schedule exile of target non-commander enemy creature at your next Preparation.","Rare"); Object.assign(cards.at(-1),{"printedCost": "5PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("P015","Dimensional Step","Reaction",2,0,0,"teleport","Teleport target eligible friendly creature to target non-capital territory.","Common"); Object.assign(cards.at(-1),{"printedCost": "1P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P016","Phase Veil","Reaction",1,0,0,"phaseFriendly","Phase out target friendly creature.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P017","Void Sentence","Spell",5,0,0,"exile","Exile target non-commander enemy creature.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": false});
add("P018","Rift Prison","Spell",3,0,0,"tempExile","Temporarily exile target non-commander enemy creature until your next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P019","Echo of Tomorrow","Spell",2,0,0,"scheduleDraw2","Schedule a draw of two cards at your next Preparation.","Common"); Object.assign(cards.at(-1),{"printedCost": "1P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P020","Temporal Strike","Spell",3,0,0,"scheduleDamage","Schedule 4 damage to target enemy creature at your next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P021","Dimensional Muster","Spell",3,0,0,"dimMuster","Create two Voidlings in target controlled non-capital territory free of enemies.","Common"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P022","Rift Reversal","Reaction",3,0,0,"phaseEnemy","Phase out target non-commander enemy creature until its controller’s next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P023","Reality Fracture","Spell",4,0,0,"fracture","Temporarily exile up to two distinct non-commander enemy creatures in one territory until your next Preparation.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P024","Riftgate Barracks","Structure",3,0,0,"barracks","Enable normal forward deployment while functioning.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 5});
add("P025","Astral Observatory","Structure",4,0,0,"observatory","At your Production, if functioning, schedule a draw of one card at your next Preparation.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 4});
add("P026","Voidward Spire","Structure",3,0,0,"voidward","Once each turn when an enemy creature enters this territory, you may phase out target friendly creature here.","Uncommon"); Object.assign(cards.at(-1),{"printedCost": "2P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false, "durability": 5});
add("P027","Paradox Engine","Relic",4,0,0,"paradoxEngine","Pay 2 and exhaust: schedule creation of a Voidling at your capital next Preparation. Activate only during your Development with empty stack.","Rare"); Object.assign(cards.at(-1),{"printedCost": "3P", "coloredCost": 1, "versionIntroduced": "0.7.0", "legendary": false});
add("P028","Xyrel, the Riftwalker","Commander",4,3,4,"xyrel","Once each own turn during Development with empty stack: pay 1P and exhaust Xyrel; teleport another eligible friendly creature to a non-capital territory.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "2PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
add("P029","Ilyth, Keeper of the Void","Commander",5,3,5,"ilyth","Once each turn when a nontoken enemy creature moves from battlefield to exile due to an effect you control, create a Voidling in Ilyth’s territory.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
add("P030","Chronara, the Unwritten","Commander",5,2,6,"chronara","At your End step, if you cast at least two spells this turn, schedule a draw of two cards at your next Preparation.","Mythic"); Object.assign(cards.at(-1),{"printedCost": "3PP", "coloredCost": 2, "versionIntroduced": "0.7.0", "legendary": true});
cards.push(...expansionCatalog().map(c=>({...c,art:ART[c.id]||placeholderArt(c.id),...(c.alternate?{alternate:{...c.alternate,art:ART[c.id+'-B']||placeholderArt(c.id+'-B')}}:{})})));
const tokens=[['T001','Ember Spark','R',1,1,'spark','Haste. Sacrifice at end of turn.'],['T002','Ash Soldier','R',2,1,'none','Token.'],['T003','Sapling','G',1,1,'none','Token.'],['T004','Iron Construct','N',1,3,'none','Token.'],['T005','Soldier','W',1,2,'none','Token.'],['T006','Lightwarden','W',2,2,'guardian','Guardian.'],['T007','Illusion','U',1,1,'none','Token.'],['T008','Hollow Thrall','B',1,1,'none','Token.'],['T009','Grave Sentinel','B',2,2,'guardian','Guardian.'],['T010','Voidling','P',1,2,'none','Token.'],['T011','Gearling','O',1,1,'none','Machine.'],['T012','Siege Walker','O',2,2,'none','Machine; Siege 1.'],['T013','Tidekin','T',1,2,'none','Token.']];
export const TOKENS=Object.freeze(Object.fromEntries(tokens.map(([id,name,color,power,hp,ability,text])=>[id,{id,name,color,power,hp,ability,text,type:'Token',cost:0,rarity:'Token',machine:['T004','T011','T012'].includes(id),siege:id==='T012'?1:0,art:ART[id]||placeholderArt(id)}])));
export const DEFINITIONS=Object.freeze({...Object.fromEntries(cards.map(c=>[c.id,c])),...TOKENS});
for(const c of cards){c.identity??=c.color==='N'?[]:[c.color];c.coloredCost??=c.type==='Resource'||c.color==='N'?0:c.type==='Commander'||['R008','R009','R012','G007','G008','G009','R030','G030'].includes(c.id)?2:1;c.printedCost??=(c.type==='Resource'?'0':String(c.cost-c.coloredCost||'')+c.color.repeat(c.coloredCost));c.versionIntroduced??=Number(c.id.slice(1))<=(c.color==='N'?4:18)?'0.1.0':'0.2.0';c.legendary??=c.type==='Commander';}
export const CARDS=Object.freeze(Object.fromEntries(cards.map(c=>[c.id,Object.freeze(c)])));
// Keep old numeric tile indices for clients; canonical stable IDs and symmetric routes.
export const TERRITORIES=[{id:'emberhold',name:'Emberhold',kind:'capital',owner:0,adjacent:[1,2,3],bonus:'capital'},{id:'wildwood',name:'Wildwood',kind:'frontier',adjacent:[0,4],bonus:'mana'},{id:'ironridge_mine',name:'Ironridge Mine',kind:'frontier',adjacent:[0,4],bonus:'mana'},{id:'ancient_crossroads',name:'Ancient Crossroads',kind:'frontier',adjacent:[0,4],bonus:'loot'},{id:'rootspire',name:'Rootspire',kind:'capital',owner:1,adjacent:[1,2,3],bonus:'capital'}].map((t,i)=>({...t,art:TERRITORY_ART[t.id]||TERRITORY_ART[i]||null}));
export function adjacent(from,to){return Number.isInteger(from)&&Number.isInteger(to)&&!!TERRITORIES[from]?.adjacent.includes(to);}
export function starter(color){if(!['R','G'].includes(color))throw Error('Unknown starter color.');return {format:'skirmish',name:color==='R'?'Ember Offensive':'Wildwood Ascension',commander:color+'018',cards:[...Array.from({length:16},(_,i)=>color+String(i+1).padStart(3,'0')),...Array(10).fill(color+'017'),'N001','N002',color==='R'?'N004':'N003']};}
export function validateDeck(d){if(!d||typeof d.name!=='string'||!d.name.trim()||d.name.length>80)throw Error('Deck name must be 1–80 characters.');const cmd=CARDS[d.commander];if(cmd?.type!=='Commander')throw Error('Choose a commander.');const format=d.format??'skirmish';if(!FORMATS[format])throw Error('Unknown deck format.');if(!Array.isArray(d.cards)||d.cards.length!==FORMATS[format].size-1)throw Error(`Deck needs ${FORMATS[format].size-1} cards plus commander.`);const seen=new Set();for(const id of d.cards){const c=CARDS[id];if(!c||c.type==='Commander'||c.identity.some(x=>!cmd.identity.includes(x)))throw Error('Card violates commander color identity.');if((c.type!=='Resource'||c.nonbasic)&&seen.has(id))throw Error('Only basic resources may repeat.');seen.add(id);}return {format,name:d.name.trim(),commander:d.commander,cards:[...d.cards]};}

export function variant(color){const d=starter(color);const remove=color==='R'?['R006','R007','R011','R014','R016','N004']:['G003','G006','G008','G011','G013','N003'];const add=color==='R'?['R019','R020','R021','R022','R023','N010']:['G019','G020','G023','G024','G029','N006'];return validateDeck({...d,name:color==='R'?'Ember Counteroffensive':'Wildwood Defenders',cards:d.cards.filter(x=>!remove.includes(x)).concat(add)});}

export const FORMATS=Object.freeze({grand:{name:'Grand Commander',size:100},skirmish:{name:'Skirmish',size:30}});
const recipes=[
['R018','Ember Offensive','03 06 07 14 22 26 34 38 42 48 53 60','02 05 06 08 13 14 18'],
['R061','Ash Legion','06 07 08 09 11 13 20 21 35 40 41 54','03 05 06 07 12 14 16'],
['R062','Living Flame','04 07 09 15 16 24 27 32 37 41 42 49','03 07 08 11 13 14 19'],
['R063','Border Breakers','06 08 09 11 20 22 25 26 32 43 47 52','05 06 07 11 13 14 16'],
['R064','Crimson Champion','02 06 13 23 24 26 27 36 37 49 55 58','03 06 08 13 14 19 22'],
['G018','Rootmother’s Grove','03 06 08 11 12 21 26 30 34 41 48 55','02 05 07 08 11 14 16'],
['G061','Seedborn Legion','06 07 08 09 12 13 21 25 34 40 41 53','03 05 07 11 13 14 16'],
['G062','Deeproot Economy','02 03 04 10 12 19 21 23 25 32 38 60','03 06 07 11 13 16 22'],
['G063','Evergrowing','02 06 08 11 12 21 26 27 35 38 50 55','02 05 07 08 11 13 16'],
['G064','Wild Shield','02 06 08 09 10 23 26 28 32 41 52 56','02 05 08 11 14 17 19']];
function originalGrandPreset(id){const row=recipes.find(r=>r[0]===id);if(!row)throw Error('Unknown preset.');const [commander,name,exC,exN]=row,c=commander[0];const excluded=new Set([...exC.split(' ').map(x=>c+'0'+x),...exN.split(' ').map(x=>'N0'+x)]);return validateDeck({format:'grand',name,commander,cards:[...Array(38).fill(c+'017'),...cards.filter(x=>x.type!=='Commander'&&x.type!=='Resource'&&Number(x.id.slice(1))<=(x.color==='N'?22:60)&&(x.color===c||x.color==='N')&&!excluded.has(x.id)).map(x=>x.id)]});}


const expansionRecipes=[
['W028','Dawnshield Order','05 09','25','Dawnshield Guard','02 03 04 06 08 10 12 14 15 16 17 18 20 22 25','03 08 23 26'],
['W029','United Sanctum','12 13','25','United Watch','02 03 05 07 08 09 10 11 14 15 17 19 22 24 27','01 02 09 25'],
['W030','Citadel of Light','05 19','07','Citadel Watch','02 03 04 06 08 10 11 15 18 20 21 23 24 25 26','03 23 24 26'],
['U028','Arcane Authority','04 12','25','Stackkeeper','02 03 05 06 08 09 11 15 16 17 18 19 20 21 23','02 06 08 12'],
['U029','Mirror Legion','07 17','23','Echo Patrol','02 03 04 05 06 08 09 10 12 15 18 19 22 24 27','01 02 09 25'],
['U030','Sapphire Wisdom','04 25','25','Archive Guard','02 03 05 07 08 09 13 14 15 18 19 20 21 25 27','02 06 08 12'],
['B028','Legion of the Fallen','05 17','25','Hollow Offering','02 03 04 06 07 09 10 11 12 15 16 17 22 23 27','01 02 09 12'],
['B029','Graveweaver’s Covenant','12 21','25','Crypt Patrol','02 04 05 06 07 09 10 12 14 15 18 19 22 23 25','02 03 08 12'],
['B030','Kingdom of Blight','03 16','07','Blight Watch','02 05 06 07 08 09 11 13 15 17 18 21 22 24 26','03 08 23 26'],
['P028','Riftwalker’s Passage','14 20','25','Rift Patrol','02 03 04 05 06 07 09 13 15 16 18 21 22 24 26','01 02 04 12'],
['P029','Void Dominion','03 19','07','Void Watch','02 05 06 07 10 11 12 14 16 17 18 21 22 23 26','02 03 08 12'],
['P030','Chronara’s Paradox','03 13','25','Tomorrow’s Guard','02 04 05 06 08 09 10 11 14 16 19 20 21 25 27','02 03 08 12']];
expansionRecipes.push(...[["O028", "Iron Assembly", "20 23", "27", "Iron Workshop", "02 03 04 05 06 08 09 13 15 16 17 18 19 24 27", "01 03 08 25"], ["O029", "Clockwork Legion", "16 21", "26", "Gearling Patrol", "02 03 04 05 06 07 09 11 12 13 14 19 22 25 27", "01 03 08 25"], ["O030", "Industrial Dominion", "05 18", "01", "Smelter Watch", "03 04 06 07 09 10 12 13 17 19 20 21 23 25 26", "12 23 24 26"], ["TE028", "Shifting Shoal", "23 24", "25", "Morph Patrol", "02 03 04 05 06 07 08 09 12 13 14 17 18 20 21", "01 03 08 12"], ["TE029", "March of Currents", "08 12", "23", "Current Watch", "02 03 04 05 07 09 10 11 13 15 16 19 20 23 27", "01 04 12 28"], ["TE030", "Wandering Stronghold", "06 22", "25", "Driftwatch Guard", "03 04 05 07 09 10 11 13 16 18 19 24 25 26 27", "03 12 23 26"]]);
export function grandPreset(id){if(id.startsWith("M"))return alliancePreset(id,"grand");const row=expansionRecipes.find(x=>x[0]===id);if(row){const [commander,name,ec,en]=row,c=id.replace(/\d/g,"");const ids=Array.from({length:26},(_,i)=>String(i+2).padStart(2,'0')).filter(x=>!ec.split(' ').includes(x)).map(x=>c+'0'+x);const ns=Array.from({length:28},(_,i)=>String(i+1).padStart(2,'0')).filter(x=>x!==en).map(x=>'N0'+x);return validateDeck({format:'grand',name,commander,cards:[...Array(48).fill(c+'001'),...ids,...ns]});}if(id==='R063-conquest'||id==='G064-conquest'){const d=originalGrandPreset(id.split('-')[0]),remove=d.cards.filter(x=>x[0]===d.commander[0]&&CARDS[x].type!=='Resource').sort().slice(0,6);return validateDeck({...d,name:id[0]==='R'?'Kingdom Breakers':'Living Fortress',cards:d.cards.filter(x=>!remove.includes(x)).concat(id[0]==='R'?['R065','R067','R068','R070','R073','N025']:['G065','G066','G068','G071','G073','N023'])});}return originalGrandPreset(id);}
export function skirmishPreset(id){if(id.startsWith("M"))return alliancePreset(id,"skirmish");const row=expansionRecipes.find(x=>x[0]===id);if(!row)throw Error('Unknown expansion preset.');const [commander,,,,name,cs,ns]=row;return validateDeck({format:'skirmish',name,commander,cards:[...Array(10).fill(id.replace(/\d/g,'')+'001'),...cs.split(' ').map(x=>id.replace(/\d/g,'')+'0'+x),...ns.split(' ').map(x=>'N0'+x)]});}
const allianceRecipes=[["01 03 05 11 15 20 23 04 10 12 13 16 19 21 22 24 25 26 27", "02 09 10 13 24 07 01 04 05 11 12 14 15 16 19 20 21 22"], ["23 24 26 27 29 30 20 01 03 04 05 10 11 12 13 15 16 19 21", "03 06 07 09 11 15 02 04 05 08 10 12 13 14 16 17 18 19"], ["01 05 15 16 25 26 70 03 04 10 11 12 13 19 20 21 22 23 24", "07 08 15 16 17 18 02 03 04 05 06 09 10 11 12 13 14 19"], ["01 03 13 20 23 24 72 04 05 10 11 12 15 16 19 21 22 25 26", "03 05 09 10 15 19 02 04 06 07 08 11 12 13 14 16 17 18"], ["04 10 13 19 23 24 28 01 02 05 07 09 11 12 14 15 16 20 21", "04 07 09 14 15 19 02 03 05 06 08 10 11 12 13 16 17 18"], ["02 09 10 13 24 25 30 01 04 05 07 11 12 14 15 16 19 20 21", "04 07 15 16 18 22 02 03 05 06 08 09 10 11 12 13 14 17"], ["02 09 10 13 24 25 28 01 04 05 07 11 12 14 15 16 19 20 21", "06 08 12 14 17 09 02 03 04 05 07 10 11 13 15 16 18 19"], ["04 10 15 16 17 20 22 02 03 05 06 07 08 09 11 12 13 14 18", "03 07 15 16 17 18 02 04 05 06 08 09 10 11 12 13 14 19"], ["06 09 10 14 15 18 19 02 03 04 05 07 08 11 12 13 16 17 20", "03 06 09 11 15 19 02 04 05 07 08 10 12 13 14 16 17 18"], ["04 08 12 21 24 25 26 02 03 05 06 07 09 10 11 13 14 15 16", "07 08 10 15 16 25 02 03 04 05 06 09 11 12 13 14 17 18"], ["03 07 09 15 16 20 21 02 04 05 06 08 10 11 12 13 14 17 18", "08 11 18 19 20 25 02 03 04 05 06 07 09 10 12 13 14 15"], ["04 06 10 18 19 22 27 02 03 05 07 08 09 11 12 13 14 15 16", "03 05 09 10 15 19 02 04 06 07 08 11 12 13 14 16 17 18"], ["03 07 09 17 20 24 25 02 04 05 06 08 10 11 12 13 14 15 16", "03 06 08 09 25 27 02 04 05 07 10 11 12 13 14 15 16 17"], ["03 04 06 09 15 19 20 02 05 07 08 10 11 12 13 14 16 17 18", "06 10 17 18 21 23 02 03 04 05 07 08 09 11 12 13 14 15"]];
function alliancePreset(id,format){const i=(Number(id.slice(1))-1)/4;if(!Number.isInteger(i)||!PAIRS[i])throw Error('Unknown alliance');const [a,b]=PAIRS[i],grand=format==='grand',prefix=c=>c==='T'?'TE':c, [first,second]=allianceRecipes[i], m=n=>'M'+String(i*4+n).padStart(3,'0');const neutral=[34,40,42,31,29+i,1,...Array.from({length:40},(_,j)=>j+3)];return validateDeck({format,commander:id,name:pairNames[i]+(grand?' Dominion':' Patrol'),cards:[...Array(grand?19:5).fill(BASIC[a]),...Array(grand?18:4).fill(BASIC[b]),m(2),m(3),m(4),...first.split(' ').slice(0,grand?19:7).map(n=>prefix(a)+'0'+n),...second.split(' ').slice(0,grand?18:6).map(n=>prefix(b)+'0'+n),...[...new Set(neutral)].slice(0,grand?22:4).map(n=>'N'+String(n).padStart(3,'0'))]});}
const allianceIds=PAIRS.map((_,i)=>'M'+String(i*4+1).padStart(3,'0'));
export const GRAND_PRESETS=[...recipes.map(r=>({...grandPreset(r[0]),presetId:r[0]})),...['R063-conquest','G064-conquest'].map(id=>({...grandPreset(id),presetId:id})),...expansionRecipes.map(r=>({...grandPreset(r[0]),presetId:r[0]}))];
export const SKIRMISH_PRESETS=[starter('R'),starter('G'),variant('R'),variant('G'),...expansionRecipes.map(r=>({...skirmishPreset(r[0]),presetId:r[0]}))];
GRAND_PRESETS.push(...allianceIds.map(id=>({...grandPreset(id),presetId:id})));
SKIRMISH_PRESETS.push(...allianceIds.map(id=>({...skirmishPreset(id),presetId:id})));
export const ALL_PRESETS=[...GRAND_PRESETS,...SKIRMISH_PRESETS];

// Keep capital indices 0 and 4 to preserve existing engine and UI contracts.
export const FRONTIER=[{id:'emberhold',name:'Emberhold',kind:'capital',owner:0,adjacent:[1,5],bonus:'capital'},{id:'wildwood',name:'Wildwood',kind:'frontier',adjacent:[0,5,3,7,8],bonus:'mana'},{id:'ironridge_mine',name:'Ironridge Mine',kind:'frontier',adjacent:[4,6,3,7,8],bonus:'mana'},{id:'ancient_crossroads',name:'Ancient Crossroads',kind:'frontier',adjacent:[5,6,1,2,7,8],bonus:'loot'},{id:'rootspire',name:'Rootspire',kind:'capital',owner:1,adjacent:[2,6],bonus:'capital'},{id:'northwatch',name:'Northwatch',kind:'frontier',adjacent:[0,1,3],bonus:'defense'},{id:'southwatch',name:'Southwatch',kind:'frontier',adjacent:[4,2,3],bonus:'defense'},{id:'dawnspring',name:'Dawnspring',kind:'frontier',adjacent:[1,2,3],bonus:'heal'},{id:'nexus',name:'World Nexus',kind:'frontier',adjacent:[1,2,3],bonus:'none'}].map(t=>({...t,art:TERRITORY_ART[t.id]||TERRITORY_ART[t.id==='ironridge_mine'?'ironridge':t.id==='ancient_crossroads'?'crossroads':t.id]||null}));
export const MAPS={borderlands:{name:'The Borderlands',tiles:TERRITORIES},kingdom_frontier:{name:'Kingdom Frontier',tiles:FRONTIER}};
