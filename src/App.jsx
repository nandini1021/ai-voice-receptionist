import React, {useState, useRef} from 'react';
import { LayoutDashboard, Workflow, Mic, ArrowUpRight, Play, ChevronRight, CheckCircle2, Phone, Mail, Table2, Code2, Webhook, GitBranch, Bot, ShieldCheck, CircleDot, ArrowRight, Download, RotateCcw, FileJson } from 'lucide-react';
import Dashboard from './Dashboard.jsx';
import {scenarios,makeEvent,processEvent} from './simulation.js';
import workflowRaw from '../workflows/vapi-call-logger-demo.json?raw';
import './showcase.css';

const pages=[{id:'dashboard',label:'Dashboard',icon:LayoutDashboard},{id:'automation',label:'Automation',icon:Workflow},{id:'voice',label:'Voice agent',icon:Mic}];
const nodes=[
 {id:'event',title:'Vapi event',subtitle:'End-of-call report',icon:Webhook,description:'The original Vapi assistant sent call events to an n8n webhook. This demo starts from a synthetic completed-call payload and accepts no network requests.'},
 {id:'normalize',title:'Normalize',subtitle:'Filter + map fields',icon:Code2,description:'Discard non-completed events, map transcript and summary, convert duration to seconds and use a consistent UTC date.'},
 {id:'route',title:'Escalation?',subtitle:'Conditional routing',icon:GitBranch,description:'The original workflow checked the transcript for a team mention. The demo uses a case-insensitive whole-word check. This is a heuristic, not intent classification.'},
 {id:'alert',title:'Gmail alert',subtitle:'Simulated · true path',icon:Mail,description:'When follow-up is needed, create a fictional staff alert. The original used Gmail; the portfolio demo never sends a message.'},
 {id:'log',title:'Google Sheets',subtitle:'Simulated · all calls',icon:Table2,description:'Both routes produce the same call-log row structure. The demo keeps the row locally in this browser session; no spreadsheet is accessed.'}
];
const config=[['Transcriber','Soniox','STT RT v5 · English'],['Language model','Vapi Sapien','Conversational reasoning'],['Voice','ElevenLabs','Multilingual v2']];
const prompt='You are the receptionist for a fictional hospitality venue. Welcome guests warmly, answer general venue questions, and note reservation requests without promising availability. If information is missing, explain that a team member will confirm it. Keep responses concise, natural and professional. Never invent prices, policies or confirmations.';
function downloadWorkflow(){const url=URL.createObjectURL(new Blob([workflowRaw],{type:'application/json'}));const a=document.createElement('a');a.href=url;a.download='vapi-call-logger-demo.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),500);}
function Header({page,go}){
 return <aside className="site-header"><div className="header-inner">
   <button className="brand" onClick={()=>go('dashboard')} aria-label="Front of House home"><span className="brand-icon"><Mic size={21}/></span><span><strong>Front of House</strong><small>Voice operations</small></span></button>
   <div className="nav-caption">Workspace</div>
   <nav aria-label="Project sections">{pages.map(({id,label,icon:Icon})=><button key={id} onClick={()=>go(id)} aria-current={page===id?'page':undefined} className={page===id?'active':''}><Icon size={18}/>{label}</button>)}</nav>
   <div className="sidebar-bottom"><a className="repo-link" href="https://github.com/nandini1021/ai-voice-receptionist" target="_blank" rel="noreferrer">Source code <ArrowUpRight size={15}/></a><div className="author"><span className="author-avatar">NA</span><span><strong>Nandini Agnihotri</strong><small>Portfolio project</small></span></div></div>
 </div></aside>;
}
function SectionHead({eyebrow,title,subtitle,action}){return <div className="section-head"><div><div className="eyebrow">{eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div>{action}</div>;}
function ScenarioPicker({value,onChange}){return <div className="scenario-picker" aria-label="Choose a demonstration scenario">{scenarios.map(s=><button key={s.id} className={value===s.id?'selected':''} onClick={()=>onChange(s.id)} aria-pressed={value===s.id}><span>{s.label}</span><small>{s.type}</small></button>)}</div>;}
function Automation({scenario,setScenario,run,result,reset,go}) {
 const [node,setNode]=useState('event');
 const [view,setView]=useState('row');
 const selected=nodes.find(n=>n.id===node);
 const Node=({id})=>{const n=nodes.find(x=>x.id===id),Icon=n.icon;const skipped=!!result&&id==='alert'&&!result.needsEscalation;const executed=!!result&&!skipped;return <button className={'flow-node '+(node===id?'selected ':'')+(executed?'executed ':'')+(skipped?'skipped':'')} onClick={()=>setNode(id)} aria-pressed={node===id}><span className="node-icon"><Icon size={20}/></span><span><strong>{n.title}</strong><small>{n.subtitle}</small></span>{executed&&<CheckCircle2 size={15} className="node-check"/>}{skipped&&<span className="muted">Skipped</span>}</button>};
 return <main className="showcase-main">
  <SectionHead eyebrow="WORKFLOW" title="From call to action" subtitle="Explore the reconstructed n8n workflow and run a fictional call through its routing logic." action={<button className="outline-btn" onClick={downloadWorkflow}><Download size={16}/> Workflow JSON</button>}/>
  <div className="panel simulation-controls"><div><h2>Run a demonstration</h2><p>No live APIs, emails or spreadsheet writes.</p></div><ScenarioPicker value={scenario} onChange={setScenario}/><button className="primary-btn" onClick={run}><Play size={16}/> Run workflow</button></div>
  <div className="automation-grid">
   <section className="panel flow-panel"><div className="panel-heading"><div><h2>Workflow map</h2><p>Select a node to inspect its role.</p></div><span className="pill"><CircleDot size={12}/> {result?'Execution complete':'Ready'}</span></div>
    <div className="flow-canvas"><Node id="event"/><div className="connector"/><Node id="normalize"/><div className="connector"/><Node id="route"/><div className="connector split-stem"/><div className="branch-grid"><div className="branch"><span className="branch-label true">True · staff follow-up</span><div className="connector"/><Node id="alert"/><div className="connector"/></div><div className="branch"><span className="branch-label false">False · no alert</span><div className="bypass"><span>Continue to call log</span></div></div></div><div className="merge-line"/><div className="connector"/><Node id="log"/></div>
    <div className="flow-footer"><span>Reconstructed n8n demonstration</span><a href="https://github.com/nandini1021/ai-voice-receptionist/blob/main/docs/workflow-guide.md" target="_blank" rel="noreferrer">Integration guide <ArrowUpRight size={13}/></a></div>
   </section>
   <div className="side-stack"><section className="panel node-info"><div className="eyebrow">NODE INSPECTOR</div><h2>{selected.title}</h2><p>{selected.description}</p><div className="note">Original service integrations are documented; this interactive run is simulated in the browser.</div></section>
   <section className="panel output-panel"><div className="panel-heading"><div><h2>Execution output</h2><p>{result?result.row.Summary:'Run a scenario to view generated data.'}</p></div>{result&&<button className="icon-btn" onClick={reset} title="Clear simulation" aria-label="Clear simulation"><RotateCcw size={16}/></button>}</div>
   {result?<><div className="summary-pills"><span className="pill good"><CheckCircle2 size={13}/> 1 call logged</span><span className={'pill '+(result.needsEscalation?'warn':'')}>{result.needsEscalation?'1 simulated alert':'No alert required'}</span></div><div className="mini-tabs">{[['row','Sheet row'],['event','Vapi event'],['alert','Alert']].map(([id,label])=><button key={id} className={view===id?'active':''} onClick={()=>setView(id)}>{label}</button>)}</div><pre className="json-output">{JSON.stringify(view==='row'?result.row:view==='event'?result.event:result.alert??{simulated:true,skipped:true},null,2)}</pre><button className="outline-btn full" onClick={()=>go('dashboard')}>View updated dashboard <ArrowRight size={16}/></button></>:<div className="empty-output"><FileJson size={30}/><p>Execution data will appear here.</p></div>}
   </section></div>
  </div>
 </main>;
}
function Voice({scenario,setScenario,runAndGo}) {
 const sample=scenarios.find(s=>s.id===scenario);
 return <main className="showcase-main">
 <SectionHead eyebrow="VOICE ASSISTANT" title="A digital front desk" subtitle="A closer look at the original Vapi assistant configuration and example call behavior." action={<span className="pill"><ShieldCheck size={15}/> Text simulation only</span>}/>
 <div className="config-grid">{config.map(([label,value,detail])=><section className="panel config-card" key={label}><span className="eyebrow">{label}</span><h2>{value}</h2><p>{detail}</p></section>)}</div>
 <div className="voice-grid"><section className="panel conversation"><div className="panel-heading"><div><h2>Sample conversation</h2><p>Choose a scripted fictional example.</p></div><span className="pill">Simulated</span></div><ScenarioPicker value={scenario} onChange={setScenario}/><div className="chat-messages">{sample.conversation.map(([speaker,text],i)=><div key={i} className={'message '+(speaker==='Guest'?'guest':'assistant')}><span className="message-avatar">{speaker==='Guest'?<Phone size={16}/>:<Bot size={17}/>}</span><div><small>{speaker}</small><p>{text}</p></div></div>)}</div><button className="primary-btn full" onClick={runAndGo}><Workflow size={16}/> Process this call in automation <ArrowRight size={16}/></button></section>
 <section className="panel prompt-panel"><div className="eyebrow">SYSTEM PROMPT</div><h2>Assistant behavior</h2><p className="prompt-copy">{prompt}</p><div className="note">Anonymized reconstruction of the original assistant instructions, not an exported Vapi configuration. The conversation examples are scripted; this site does not connect to Vapi or place calls.</div><h3>Capabilities</h3><ul className="capabilities"><li><CheckCircle2 size={16}/> General venue inquiries</li><li><CheckCircle2 size={16}/> Verbal reservation requests</li><li><CheckCircle2 size={16}/> Staff follow-up escalation</li></ul><p className="muted">Live booking confirmation and audio playback are not included.</p></section></div>
 </main>;
}
export default function App(){
 const [page,setPage]=useState('dashboard');
 const [scenario,setScenarioState]=useState('hours');
 const [result,setResult]=useState(null);
 const [extraRows,setExtraRows]=useState([]);
 const seq=useRef(0);
 const go=id=>{setPage(id);window.scrollTo({top:0,behavior:'instant'});};
 const setScenario=id=>{setScenarioState(id);setResult(null);};
 const run=()=>{const s=scenarios.find(x=>x.id===scenario),event=makeEvent(s,new Date(),++seq.current),out=processEvent(event);setResult({...out,event});setExtraRows(rows=>[out.row,...rows]);};
 const reset=()=>setResult(null);
 return <div className="portfolio-app"><Header page={page} go={go}/><div className="workspace-content">{page==='dashboard'?<Dashboard extraRows={extraRows} go={go}/>:page==='automation'?<Automation scenario={scenario} setScenario={setScenario} run={run} result={result} reset={reset} go={go}/>:<Voice scenario={scenario} setScenario={setScenario} runAndGo={()=>{run();go('automation');}}/>}<footer className="site-footer"><span>Portfolio demonstration · Synthetic data only</span><span>React · Vapi · n8n</span></footer></div></div>;
}
