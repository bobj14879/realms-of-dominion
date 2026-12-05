// Canonical v0.8 and v0.9 catalog. Printed rules remain visible even where a handler is partial.
const raw08=`O001|Forgecore|Resource|0|0|C|basic|Basic resource. Exhaust: generate O.
O002|Scrap Runner|Unit|O|1/2|C|none|Machine.
O003|Gearsmith Apprentice|Unit|1O|1/3|C|gearEntry|When summoned, create a Gearling here.
O004|Copperplate Guard|Unit|1O|2/2|C|guardian|Machine; Guardian.
O005|Foundry Courier|Unit|1O|2/1|C|haste|Machine; Haste.
O006|Assembly Technician|Unit|2O|2/3|U|assemble|Once each own turn in Development, exhaust: create a Gearling here.
O007|Ironclad Bruiser|Unit|2O|3/3|C|none|Machine; Siege 1.
O008|Rivetmaster|Unit|2O|2/3|U|rivetmaster|Your first Equip activation each own turn costs one less generic.
O009|Clockwork Legionnaire|Unit|3O|3/4|U|clockwork|Machine. Other friendly Machines here gain +0/+1.
O010|Furnace Engineer|Unit|3O|2/4|U|mason|Exhaust during own Development: repair up to 2 damage to target local friendly structure.
O011|Scrapline Salvager|Unit|3O|3/3|U|scrapline|Once each turn when another friendly artifact goes from battlefield to discard, draw then discard.
O012|Industrial Titan|Unit|5OO|7/6|R|none|Machine; Siege 3.
O013|Siegeframe Captain|Unit|3OO|4/4|R|walkerEntry|Machine. When summoned, create a Siege Walker here.
O014|Foundry Colossus|Unit|5OO|6/7|R|gearTwo|Machine. When summoned, create two Gearlings here.
O015|Rivetblade|Relic|1O|0|C|equip|Equip 1. Attached creature has +2 attack.
O016|Bulwark Plating|Relic|2O|0|U|equip|Equip 2. Attached creature has +0/+3 and Guardian.
O017|Siege Harness|Relic|2O|0|U|equip|Equip 2. Attached creature has +1 attack and Siege 2.
O018|Crown of Cogs|Relic|3O|0|R|equip|Legendary. Equip 2. Attached creature has +2/+1. Once each own turn when it attacks, create a Gearling here.
O019|Assembly Order|Spell|2O|0|C|gearMuster|Create two Gearlings in target owned territory free of enemies.
O020|Emergency Welding|Reaction|1O|0|C|repair3|Repair up to 3 damage to target friendly structure.
O021|Sabotage Circuit|Spell|2O|0|U|sabotage|Destroy target enemy artifact (not a structure).
O022|Overdrive Protocol|Reaction|1O|0|U|overdrive|Target friendly Machine gains +2/+2 until End.
O023|Precision Barrage|Spell|3O|0|U|precision|Deal 4 damage to target enemy structure or 3 to target enemy creature.
O024|Foundry Barracks|Structure|2O|6|U|barracks|Forward deployment under existing rules.
O025|Assembly Plant|Structure|3O|5|R|plant|At own Production, if functional and supply-linked, create a Gearling here.
O026|Smelter Station|Structure|2O|4|U|smelter|At own Production, if functional and supply-linked, generate one temporary O (territorial cap).
O027|Automaton Blueprint|Relic|3O|0|R|blueprint|Once each own turn during Development, pay 2O and exhaust: create a Siege Walker at your capital.
O028|Korrin, the Iron Architect|Commander|3OO|3/5|M|korrin|Once each own turn when your Equipment becomes attached to a friendly creature, create a Gearling in Korrin’s territory.
O029|Brassix, Forgeheart Overseer|Commander|2OO|3/4|M|brassix|Once each own turn when a friendly Machine token enters, you may draw then discard. Other friendly Machines here have +1 attack.
O030|Valdra, the Industrial Sovereign|Commander|3OO|4/5|M|valdra|At Production if two supply-linked noncapital territories contain functional structures, generate O (territorial cap). Once each own turn when a structure resolves, repair 2 damage from target friendly structure in a linked territory.
TE001|Tidestream|Resource|0|0|C|basic|Basic resource. Exhaust: generate T.
TE002|Shoreline Initiate|Unit|T|1/2|C|none|No additional ability.
TE003|Reefpath Scout|Unit|1T|2/1|C|haste|Haste.
TE004|Tidal Guardian|Unit|1T|1/3|C|guardian|Guardian. Formation: +0/+1.
TE005|Current Guide|Unit|2T|2/3|U|currentGuide|Once each own turn when summoned, grant another local friendly creature one additional normal move this turn.
TE006|Reefshifter|Unit|2T|2/3|U|guardian|Transform 1. A: Reefshifter, 2/3 Guardian. B: Riptide Hunter, 3/2 Haste.
TE007|Waveborn Adept|Unit|2T|2/2|C|tideEntry|When summoned, create a Tidekin here.
TE008|Shellback Morph|Unit|3T|2/5|U|guardian|Transform 1T. A: Shellback Morph, 2/5 Guardian. B: Crestbreaker, 4/3 Siege 1.
TE009|Flowline Captain|Unit|3T|3/3|U|flowline|Formation: +1/+1. Other friendly Tidekin here have +0/+1.
TE010|Tidepath Harrier|Unit|3T|3/2|U|harrier|Haste. Once each own turn when this moves along an edge, +1 attack until End.
TE011|Shoal Weaver|Unit|3T|2/4|U|shoal|Once each own turn when another friendly creature moves along an edge into this territory, create a Tidekin here.
TE012|Deepwater Shaper|Unit|4TT|3/6|R|guardian|Transform 2. A: Deepwater Shaper, 3/6 Guardian. B: Surge Leviathan, 5/4 Vigilance.
TE013|Coral Colossus|Unit|5TT|6/7|R|tideTwo|Formation: +2/+0. When summoned, create two Tidekin here.
TE014|Tideglass Sentinel|Unit|3TT|3/5|R|guardian|Transform 1T. A: Tideglass Sentinel, 3/5 Guardian. B: Breakwater Striker, 5/3 Siege 2.
TE015|Slipstream|Reaction|T|0|C|moveBonus|Grant target friendly creature one extra normal move until End.
TE016|Coordinated Advance|Spell|2T|0|U|extraMove|Grant up to two distinct friendly creatures one extra normal move each this turn.
TE017|Adaptive Shift|Reaction|1T|0|U|shift|Transform target friendly double-faced creature if its quota is unused.
TE018|Reefguard Formation|Reaction|1T|0|C|reefguard|Target friendly creature in formation gains +0/+3 until End.
TE019|Ebb and Flow|Reaction|2T|0|U|ebb|Move target eligible friendly creature one edge to target adjacent owned territory free of enemies, granting and consuming an extra move.
TE020|Muster the Shoal|Spell|2T|0|C|tideMuster|Create two Tidekin in target owned territory free of enemies.
TE021|Tidal Recovery|Spell|1T|0|C|tidalRecovery|Remove up to 3 marked damage from target friendly creature; if in formation restore 2 player health.
TE022|Current Sweep|Reaction|2T|0|U|currentSweep|Target eligible non-commander enemy creature moves one edge to an adjacent noncapital territory owned by its controller and free of enemies.
TE023|Rallying Currents|Enchantment|3T|0|R|rallyCurrents|Once each own turn when you capture a territory, grant target friendly creature there +1/+1 and one extra normal move until End.
TE024|Driftwatch Barracks|Structure|2T|5|U|barracks|Mobile; Relocate 2. Forward deployment.
TE025|Floating Sanctuary|Structure|3T|5|U|floatingSanctuary|Mobile; Relocate 1T. Local friendly creatures in formation have +0/+1.
TE026|Currentway Station|Structure|2T|4|U|currentway|Mobile; Relocate 2. At own Production, if functional and supply-linked, grant target friendly creature here one extra normal move.
TE027|Tideglass Compass|Relic|2T|0|R|tideCompass|Once each own turn in Development, pay 1 and exhaust: grant target friendly creature one extra normal move.
TE028|Nerissa, the Shifting Tide|Commander|2TT|2/5|M|nerissa|Once each own turn when another friendly creature transforms, put a +1/+1 counter on it. Formation: +1/+1.
TE029|Kaivos, Current Marshal|Commander|3TT|3/5|M|kaivos|Once each own turn when another friendly creature moves along an edge into Kaivos’s territory, you may create a Tidekin here. Other friendly creatures in formation here have +1 attack.
TE030|Thalor, the Wandering Citadel|Commander|3TT|3/6|M|thalor|Guardian. First Mobile relocation activation each own turn costs one less generic. Once each own turn when a friendly structure relocates successfully, restore 2 health and draw then discard.`;
const raw09=`M001|Rhovan, the Wildfire King|Commander|3RG|4/5|M|rhovan|Haste. Once each own turn when another friendly creature attacks here, put a +1/+1 counter on it.
M002|Ashroot Crossing|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either R or G. Nonbasic.
M003|Wildfire Cub|Unit|1(R/G)|2/2|C|wildfire|Haste. When summoned, if you control a non-capital territory, put a +1/+1 counter on this creature.
M004|Blazing Canopy|Enchantment|2RG|0|R|blazingCanopy|Once each own turn when a friendly creature with a +1/+1 counter attacks, it gains +2 attack until End.
M005|Malgrin, the Cinder Reaper|Commander|2RB|3/4|M|malgrin|Once each turn when another friendly creature is sacrificed, drain opponent for 1 and create an Ember Spark here.
M006|Cindercrypt Pass|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either R or B. Nonbasic.
M007|Ashbound Offering|Spell|1(R/B)|0|U|ashOffering|Additional cost: sacrifice a friendly creature. Draw two cards then discard one.
M008|Pyre of the Fallen|Structure|2RB|5|R|pyreFallen|Once each own turn when another friendly non-token creature dies here, deal 2 damage to target enemy creature here.
M009|Braxus, Furnace Warlord|Commander|3RO|4/4|M|braxus|Siege 2. Once each own turn when Equipment becomes attached to another friendly creature, that creature gains +2 attack until End.
M010|Molten Railworks|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either R or O. Nonbasic.
M011|Forgefire Blade|Relic|1(R/O)|0|U|equip|Equip 1. Attached creature has +1 attack and Siege 1.
M012|Breach Engine|Unit|2RO|4/3|R|breachEntry|Machine; Siege 2. When summoned, deal 2 damage to target enemy structure here if any.
M013|Sarka, the Stormrider|Commander|2RT|3/4|M|sarka|Haste. Once each own turn when another friendly creature moves along an edge here, it gains +2 attack until End.
M014|Emberwake Strait|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either R or T. Nonbasic.
M015|Surging Advance|Reaction|1(R/T)|0|C|surging|Target friendly creature gains +2 attack and one extra normal movement allowance until End.
M016|Stormwake Cavalry|Unit|2RT|3/3|R|harrier|Haste. Formation: +1/+1. Once each own turn after moving along an edge, +1 attack until End.
M017|Elowen, the Sunroot Matriarch|Commander|3GW|3/6|M|elowen|Guardian. Once each own turn when friendly tokens enter, put a +1/+1 counter on one and restore 2 player health.
M018|Sunroot Meadow|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either G or W. Nonbasic.
M019|Seedward Blessing|Reaction|1(G/W)|0|C|seedward|Target friendly creature gets +0/+2 and a shield preventing next 2 damage until End.
M020|Sanctuary Grove|Structure|2GW|5|R|nursery|At your End if functional, create a Sapling here. Friendly tokens here have +0/+1.
M021|Oryn, Keeper of the Starwood|Commander|3GP|4/5|M|oryn|Once each own turn when another friendly creature teleports, put a +1/+1 counter on it. At own End you may phase out another friendly creature here.
M022|Starroot Glade|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either G or P. Nonbasic.
M023|Astral Growth|Reaction|1(G/P)|0|U|astralGrowth|Target friendly creature gains a +1/+1 counter; you may phase it out until its controller’s next Preparation.
M024|Starwood Wayfarer|Unit|2GP|3/4|R|riftStalker|When summoned, you may teleport another eligible local friendly creature to a friendly-controlled noncapital territory.
M025|Maelora, the Everchanging Reef|Commander|2GT|3/4|M|maelora|Once each own turn when another friendly creature transforms, put a +1/+1 counter on it. Once each own turn when another friendly creature with a +1/+1 counter moves along an edge here, draw then discard.
M026|Bloomtide Estuary|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either G or T. Nonbasic.
M027|Adaptive Bloom|Reaction|1(G/T)|0|U|adaptiveBloom|Target friendly creature gains a +1/+1 counter. If it can transform legally, you may transform it.
M028|Reefroot Champion|Unit|2GT|3/4|R|reefroot|Formation: +1/+1. Once each own turn when another friendly creature with a +1/+1 counter moves along an edge here, put a +1/+1 counter on this creature.
M029|Celestian, the Aether Justiciar|Commander|3WU|3/5|M|celestian|Guardian. Once each turn after you counter an enemy spell, grant target friendly creature a shield preventing next 2 damage until End.
M030|Sapphire Citadel|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either W or U. Nonbasic.
M031|Veil of Accord|Reaction|1(W/U)|0|C|sanctuaryVeil|Grant target friendly creature Sanctuary until End.
M032|Judgment of Silence|Reaction|1WU|0|R|counterFour|Counter target enemy spell with printed total casting cost 4 or less. Restore 2 player health if countered.
M033|Mirelle, Saint of the Fallen|Commander|3WB|3/6|M|mirelle|Guardian. Once each own turn when another friendly non-token creature dies, you may pay 2 health to return that card from your discard to hand.
M034|Twilight Chapel|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either W or B. Nonbasic.
M035|Merciful Tribute|Reaction|1(W/B)|0|U|merciful|Additional cost: sacrifice a friendly creature. Restore 4 player health and draw one card.
M036|Twilight Reliquary|Structure|2WB|5|R|reliquary|At own Production if functional and uncontested, you may pay 2 health to resurrect target noncommander creature of printed cost 2 or less at capital.
M037|Aurelix, the Gilded Defender|Commander|3WO|3/6|M|aurelix|Guardian. Once each own turn when a friendly structure spell resolves, create a Gearling here. Prevent first 1 damage each turn to each friendly structure here.
M038|Gilded Causeway|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either W or O. Nonbasic.
M039|Reinforced Plate|Relic|1(W/O)|0|U|equip|Equip 2. Attached creature has +0/+2 and Guardian.
M040|Gilded Fortress|Structure|2WO|7|R|gilded|Friendly blockers here have +0/+1. At own Production if functional and supply-linked, repair up to 2 damage from this structure.
M041|Zerath, the Chrono Magister|Commander|3UP|3/5|M|zerath|Once each own turn when a delayed effect you control resolves, draw then discard. Once each turn when you counter an enemy spell, schedule a draw at your next Preparation.
M042|Chronoglass Rift|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either U or P. Nonbasic.
M043|Echoed Insight|Spell|1(U/P)|0|C|echoInsight|Inspect and reorder top two cards, then schedule a draw at next Preparation.
M044|Temporal Verdict|Reaction|2UP|0|R|temporalVerdict|Temporarily exile target noncommander enemy creature until its owner’s next Preparation. Schedule a draw at your next Preparation.
M045|Lyris, the Mirror Admiral|Commander|2UT|2/4|M|lyris|Once each own turn when another friendly creature moves along an edge here, create an Illusion here. Other friendly creatures in formation here have +0/+1.
M046|Mirrorwater Channel|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either U or T. Nonbasic.
M047|Miststream Scout|Unit|1(U/T)|2/1|C|miststream|Haste. When summoned, inspect and reorder top two cards.
M048|Mirror Shoal|Spell|2UT|0|R|mirrorShoal|Create two Illusions in a friendly-controlled uncontested territory. Then you may choose a friendly creature there to gain one extra movement until End.
M049|Vexin, the Arcforge Savant|Commander|3UO|3/5|M|vexin|Once each own turn after your artifact spell resolves, draw then discard. Once each own turn when a friendly Machine token enters a supply-linked territory, grant it +1 attack until End.
M050|Arcforge Junction|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either U or O. Nonbasic.
M051|Arcane Gear|Relic|1(U/O)|0|U|arcaneGear|Pay 1 and exhaust: inspect and reorder top two cards of your deck.
M052|Aether Assembly|Structure|2UO|5|R|aetherAssembly|At own Production if functional and supply-linked, create a Gearling here and draw then discard.
M053|Nhalos, the Void Necromancer|Commander|3BP|4/4|M|nhalos|Once each own turn when a friendly non-token creature is exiled from discard by your effect, create a Voidling here. At own End you may exile a noncommander creature from discard to drain 2.
M054|Voidcrypt Gate|Resource|0|0|U|dual|Enters exhausted. Exhaust: generate either B or P. Nonbasic.
M055|Beyond the Grave|Spell|1(B/P)|0|U|beyondGrave|Additional cost: exile a noncommander creature from discard. Create two Hollow Thralls at capital.
M056|Eternal Rebirth|Spell|3BP|0|R|eternalRebirth|Resurrect target noncommander creature of printed cost 4 or less from your discard at capital. Apply Gravecast replacement.
N029|Alliance Wayfarer|Unit|2|2/2|C|wayfarer|When summoned, inspect and reorder top two cards.
N030|Borderland Envoy|Unit|2|1/3|C|courier|When summoned, you may draw then discard.
N031|Prismatic Guardian|Unit|3|2/4|U|prismatic|Machine; Guardian. When summoned, grant itself a shield preventing next 1 damage until End.
N032|Coalition Quartermaster|Unit|3|2/3|U|quartermaster|Exhaust during own Development: generate one resource of chosen commander color.
N033|Alliance Pathfinder|Unit|3|2/3|U|pathfinder|Haste. Once each own turn after moving along an edge into a controlled noncapital territory, gain +1 attack until End.
N034|Chromatic Lens|Relic|2|0|U|chromatic|Exhaust during own Development: generate one resource of chosen commander color.
N035|Diplomatic Seal|Relic|2|0|U|diplomatic|Pay 1 and exhaust during own Development: convert one already-floating resource into one of a chosen commander color.
N036|Alliance Standard|Relic|3|0|R|allianceStandard|Once each own turn when you capture a territory, target friendly creature there gains +1/+1 until End.
N037|Wayfarer Harness|Relic|2|0|U|equip|Equip 1. Attached creature has +0/+1. Once each own turn pay 1: grant attached creature extra normal move until End (Development only).
N038|Concordant Archive|Structure|3|4|U|archive|At own Production if functional, you may draw then discard.
N039|Alliance Supply Depot|Structure|3|5|U|smelter|At own Production if functional and supply-linked, generate one temporary resource of a chosen commander color (territorial cap).
N040|Frontier Compact|Spell|2|0|C|searchBasic|Search your deck for a basic resource of a color in your commander identity, reveal it, put it in hand, then shuffle.
N041|United Defense|Reaction|2|0|C|unitedDefense|Target friendly creature gains +0/+2 until End; if in formation also prevent next 1 damage.
N042|Concordant Reserves|Spell|3|0|U|concordant|Draw two then discard one. If you control at least two uncontested noncapital territories, you may instead discard no card.`;
export const PAIRS=['RG','RB','RO','RT','GW','GP','GT','WU','WB','WO','UP','UT','UO','BP'];
export const pairNames=['Emberwild','Ashen Covenant','Iron Inferno','Riptide Vanguard','Verdant Order','Astral Grove','Living Current','Sapphire Accord','Twilight Covenant','Gilded Bastion','Paradox Conclave','Mirror Current','Aether Foundry','Eternal Hollow'];
export const BASIC={R:'R017',G:'G017',W:'W001',U:'U001',B:'B001',P:'P001',O:'O001',T:'TE001'};
export function parseCost(s){const generic=Number(/^\d+/.exec(s)?.[0]||0),symbols=[...s.replace(/^\d+/,'').matchAll(/\(([RGWUBPOT])\/([RGWUBPOT])\)|([RGWUBPOT])/g)].map(m=>m[3]?[m[3]]:[m[1],m[2]]);return {generic,symbols,total:generic+symbols.length};}
const faceData={TE006:[1,'Riptide Hunter',3,2,'haste',0],TE008:[2,'Crestbreaker',4,3,'none',1],TE012:[2,'Surge Leviathan',5,4,'vigilance',0],TE014:[2,'Breakwater Striker',5,3,'none',2]};
const equipData={O015:[1,2,0,0],O016:[2,0,3,0,'guardian'],O017:[2,1,0,2],O018:[2,2,1,0],M011:[1,1,0,1],M039:[2,0,2,0,'guardian'],N037:[1,0,1,0]};
const formationData={TE004:[0,1],TE009:[1,1],TE013:[2,0],TE028:[1,1],M016:[1,1],M028:[1,1]};
export function expansionCatalog(){return [raw08,raw09].flatMap((raw,ix)=>raw.split('\n').map(line=>{const [id,name,type,printedCost,stat,rarity,ability,text]=line.split('|'),cost=parseCost(printedCost),identity=id[0]==='M'?[...PAIRS[Math.floor((Number(id.slice(1))-1)/4)]]:id[0]==='N'?[]:[id[0]==='T'?'T':id[0]], [power,hp]=stat.split('/').map(Number),f=faceData[id],eq=equipData[id],formation=formationData[id];return {id,name,type,printedCost,cost:cost.total,coloredCost:cost.symbols.length,identity,color:id[0]==='M'?'M':identity[0]||'N',power:type==='Structure'?0:power,hp:hp||0,ability,text,rarity:({C:'Common',U:'Uncommon',R:'Rare',M:'Mythic'})[rarity],versionIntroduced:ix?'0.9.0':'0.8.0',legendary:type==='Commander'||id==='O018',...(type==='Structure'?{durability:power}:{}),...(ability==='dual'?{nonbasic:true}:{}),...(f?{transformCost:f[0],transformPrinted:['TE008','TE014'].includes(id)?'1T':String(f[0]),alternate:{name:f[1],power:f[2],hp:f[3],ability:f[4],siege:f[5]}}:{}),...(eq?{equipment:{cost:eq[0],power:eq[1],hp:eq[2],siege:eq[3],keyword:eq[4]}}:{}),...(formation?{formation}:{}),...(text.startsWith('Machine')||id==='N031'?{machine:true}:{}),...(/Siege \d/.test(text)&&!f&&!eq?{siege:Number(/Siege (\d)/.exec(text)[1])}:{}),...(['TE024','TE025','TE026'].includes(id)?{mobile:2,mobilePrinted:id==='TE025'?'1T':'2'}:{})};}));}
// Backtracking across hybrid symbols; strict colors are consumed first. Pure and atomic.
export function solvePayment(pool,printed,total=parseCost(printed).total){const {symbols}=parseCost(printed),generic=total-symbols.length;if(!Number.isInteger(generic)||generic<0)return null;const keys=[...Object.keys(pool)].sort(),remain={...pool};if(keys.some(k=>!Number.isInteger(remain[k])||remain[k]<0))return null;const ordered=[...symbols].sort((a,b)=>a.length-b.length);function visit(i){if(i===ordered.length){if(keys.reduce((s,k)=>s+remain[k],0)<generic)return false;let n=generic;for(const k of keys){const use=Math.min(n,remain[k]);remain[k]-=use;n-=use;}return true;}for(const k of ordered[i])if(remain[k]>0){remain[k]--;if(visit(i+1))return true;remain[k]++;}return false;}return visit(0)?Object.fromEntries(keys.map(k=>[k,pool[k]-remain[k]])):null;}
