import {test} from 'node:test';import assert from 'node:assert/strict';import {access} from 'node:fs/promises';import {DEFINITIONS} from '../src/cards.js';
test('all 310 card and token art paths resolve locally',async()=>{for(const c of Object.values(DEFINITIONS)){assert.ok(c.art.startsWith('/art/'));await access(new URL('../public'+c.art,import.meta.url));}});
