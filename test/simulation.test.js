import test from 'node:test';
import assert from 'node:assert/strict';
import {scenarios,makeEvent,processEvent} from '../src/simulation.js';
import fs from 'node:fs';
const workflow=JSON.parse(fs.readFileSync(new URL('../workflows/vapi-call-logger-demo.json',import.meta.url)));
const normalize=workflow.nodes.find(n=>n.name==='Filter completed calls and normalize').parameters.jsCode;
test('all sample scenarios produce call logs and only the staff scenario alerts',()=>{
 const rows=scenarios.map((s,i)=>processEvent(makeEvent(s,new Date('2026-12-20T08:00:00Z'),i+1)));
 assert.deepEqual(rows.map(r=>r.row.Duration),[72,95,140]);
 assert.deepEqual(rows.map(r=>r.needsEscalation),[false,false,true]);
 assert.ok(rows.every(r=>r.row['Recording URL']===''));
 assert.equal(processEvent({body:{message:{type:'assistant.started'}}}),null);
});
test('browser demo matches reconstructed n8n normalization for all scenarios',()=>{
 for(const s of scenarios){const event=makeEvent(s,new Date('2026-12-20T08:00:00Z'));
 const [item]=new Function('$input',normalize)({all:()=>[{json:event}]});
 const out=processEvent(event);
 for(const key of Object.keys(out.row))assert.deepEqual(item.json[key],out.row[key]);
 assert.equal(item.json.needsEscalation,out.needsEscalation);}
});
