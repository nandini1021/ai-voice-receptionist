import React, { useState, useMemo } from "react";
import { Phone, Clock3, PhoneMissed, CalendarDays, Search, ChevronDown, ChevronUp, RefreshCw, ArrowUpRight, SlidersHorizontal, X, ArrowRight } from "lucide-react";
import { getDemoCalls } from "./demoCalls.js";

const COL = {date:"Date",time:"Time",caller:"Caller Number",duration:"Duration",summary:"Summary",transcript:"Transcript"};
function seconds(value) {
  if (value === null || value === undefined || value === "") return 0;
  if (Number.isFinite(Number(value))) return Math.max(0, Number(value));
  const [m,s] = String(value).split(":").map(Number);
  return Number.isFinite(m) && Number.isFinite(s) ? Math.max(0,m*60+s) : 0;
}
function duration(value) {
  const s=Math.round(seconds(value));
  return Math.floor(s/60)+":"+String(s%60).padStart(2,"0");
}
function missed(row) {
  return /no answer|missed/i.test(row[COL.summary]||"") || seconds(row[COL.duration])<5;
}
const iso = date => date.toISOString().slice(0,10);
function prettyDate(value) {
  if (!value) return "—";
  const date=new Date(value+"T00:00:00Z");
  return Number.isNaN(date.getTime())?value:date.toLocaleDateString("en-US",{month:"short",day:"numeric",timeZone:"UTC"});
}
function Metric({icon:Icon,label,value,detail,kind}) {
  return <article className="metric"><div className="metric-top"><span>{label}</span><Icon size={17} className={kind==="warning"?"metric-warning":""}/></div><strong>{value}</strong><small>{detail}</small></article>;
}
function CallActivity({rows,now}) {
  const days=Array.from({length:7},(_,i)=>{const d=new Date(now);d.setUTCDate(d.getUTCDate()-6+i);const matching=rows.filter(r=>r.Date===iso(d));return {key:iso(d),label:d.toLocaleDateString("en-US",{weekday:"short",timeZone:"UTC"}),date:prettyDate(iso(d)),normal:matching.filter(r=>!missed(r)).length,missed:matching.filter(missed).length};});
  const max=Math.max(4,...days.map(d=>d.normal+d.missed));
  const top=Math.ceil(max/4)*4;
  return <section className="surface activity-panel">
    <div className="dashboard-panel-heading"><div><h2>Call activity</h2><p>Last 7 days · UTC</p></div><div className="chart-legend"><span><i/> Completed</span><span><i className="missed-dot"/> Missed / short</span></div></div>
    <div className="activity-chart" role="img" aria-label={days.map(d=>d.date+": "+d.normal+" completed, "+d.missed+" missed or short").join("; ")}>
      <div className="chart-y">{[top,top*.75,top*.5,top*.25,0].map(x=><span key={x}>{x}</span>)}</div>
      <div className="chart-body"><div className="chart-gridlines">{Array.from({length:5},(_,i)=><i key={i}/>)}</div>
        <div className="chart-bars">{days.map(d=><div key={d.key} className="chart-col"><div className="bar-slot"><div className="bar-stack" style={{height:((d.normal+d.missed)/top*100)+"%"}} title={d.date+" · "+(d.normal+d.missed)+" calls"}>{d.normal+d.missed>0&&<span className="bar-count">{d.normal+d.missed}</span>}<i className="bar-missed" style={{flex:d.missed||0,display:d.missed?"block":"none"}}/><i className="bar-normal" style={{flex:d.normal||0,display:d.normal?"block":"none"}}/></div></div><span className="day-label">{d.label}<small>{d.date}</small></span></div>)}</div>
      </div>
    </div>
  </section>;
}
function Outcomes({rows,go}) {
  const total=rows.length, short=rows.filter(missed).length, completed=total-short, rate=total?Math.round(completed/total*100):0;
  return <section className="surface outcome-panel"><div className="dashboard-panel-heading"><div><h2>Call outcomes</h2><p>All demo records</p></div><Phone size={18}/></div><div className="outcome-main"><div className="ring" style={{background:"conic-gradient(var(--accent) "+rate+"%, var(--short-color) 0)"}}><div><strong>{rate}%</strong><small>completed</small></div></div><div className="outcome-list"><div><span><i/> Completed</span><strong>{completed}</strong></div><div><span><i className="missed-dot"/> Missed / short</span><strong>{short}</strong></div><div className="outcome-total"><span>Total calls</span><strong>{total}</strong></div></div></div>
    <button className="workflow-link" onClick={go}>Explore call automation <ArrowRight size={15}/></button>
  </section>;
}
export default function Dashboard({extraRows=[],go}) {
  const [now,setNow]=useState(()=>new Date());
  const [search,setSearch]=useState("");
  const [status,setStatus]=useState("all");
  const [expanded,setExpanded]=useState(null);
  const rows=useMemo(()=>[...extraRows,...getDemoCalls(now)],[extraRows,now]);
  const filtered=useMemo(()=>rows.filter(row=>(status==="all"||(status==="missed"?missed(row):!missed(row)))&&Object.values(row).some(v=>String(v??"").toLowerCase().includes(search.toLowerCase().trim()))),[rows,search,status]);
  const total=rows.length,today=rows.filter(r=>r.Date===iso(now)).length,short=rows.filter(missed).length,avg=total?rows.reduce((sum,r)=>sum+seconds(r.Duration),0)/total:0;
  const refreshed=now.toLocaleTimeString("en-US",{hour:"numeric",minute:"2-digit"});
  const clear=()=>{setSearch("");setStatus("all");setExpanded(null);};
  return <main className="dashboard-main">
    <div className="dash-heading"><div><div className="breadcrumb">Operations <span>/</span> Overview</div><h1>Call overview</h1><p>Monitor receptionist activity and review recent conversations.</p></div><div className="dash-actions"><span className="data-tag"><span/> Demo data</span><button className="outline-btn refresh-action" onClick={()=>{setNow(new Date());setExpanded(null);}}><RefreshCw size={15}/> Refresh</button></div></div>
    <div className="metrics-grid">
      <Metric icon={Phone} label="Total calls" value={total} detail="All call records"/>
      <Metric icon={CalendarDays} label="Calls today" value={today} detail={prettyDate(iso(now))+" · UTC"}/>
      <Metric icon={Clock3} label="Avg. duration" value={duration(avg)} detail="Across all recorded calls"/>
      <Metric icon={PhoneMissed} label="Missed / short" value={short} detail={(total?Math.round(short/total*100):0)+"% of total calls"} kind="warning"/>
    </div>
    <div className="analytics-grid"><CallActivity rows={rows} now={now}/><Outcomes rows={rows} go={()=>go?.("automation")}/></div>
    <section className="surface call-table-panel">
      <div className="table-heading"><div><h2>Call history <span className="record-count">{rows.length}</span></h2><p>Review call details and expand transcripts.</p></div><div className="table-controls"><label className="table-search"><Search size={16}/><input aria-label="Search call logs" placeholder="Search calls..." value={search} onChange={e=>{setSearch(e.target.value);setExpanded(null);}}/>{search&&<button aria-label="Clear search" onClick={()=>{setSearch("");setExpanded(null);}}><X size={14}/></button>}</label><label className="status-filter"><SlidersHorizontal size={15}/><select aria-label="Filter by call status" value={status} onChange={e=>{setStatus(e.target.value);setExpanded(null);}}><option value="all">All statuses</option><option value="completed">Completed</option><option value="missed">Missed / short</option></select></label></div></div>
      <div className="table-scroll"><table className="calls-table"><thead><tr><th>Caller</th><th>Date & time (UTC)</th><th>Duration</th><th>Status</th><th>Summary</th><th><span className="sr-only">Details</span></th></tr></thead><tbody>
       {filtered.map((row,index)=>{const key=rows.indexOf(row);const isOpen=expanded===key;const isMissed=missed(row);return <React.Fragment key={key}><tr><td><div className="caller-cell"><div className="caller-icon"><Phone size={14}/></div><strong>{row[COL.caller]||"—"}</strong></div></td><td><span className="date-cell">{prettyDate(row[COL.date])}<small>{row[COL.time]||"—"}</small></span></td><td className="numeric">{duration(row[COL.duration])}</td><td><span className={"status-label "+(isMissed?"status-missed":"status-completed")}><i/>{isMissed?"Missed / short":"Completed"}</span></td><td className="summary-cell" title={row[COL.summary]}>{row[COL.summary]||"—"}</td><td><button className="expand-btn" aria-label={isOpen?"Hide transcript":"Show transcript"} aria-expanded={isOpen} onClick={()=>setExpanded(isOpen?null:key)}>{isOpen?<ChevronUp size={16}/>:<ChevronDown size={16}/>}</button></td></tr>{isOpen&&<tr className="transcript-row"><td colSpan={6}><div className="transcript-content"><h3>Call transcript</h3><p>{row[COL.transcript]||"No transcript is available for this call."}</p><small>Recordings are not included in this portfolio demonstration.</small></div></td></tr>}</React.Fragment>;})}
       {!filtered.length&&<tr><td colSpan={6}><div className="no-results"><Search size={24}/><strong>No matching calls</strong><button className="outline-btn" onClick={clear}>Clear filters</button></div></td></tr>}
      </tbody></table></div><div className="table-footer"><span>Showing {filtered.length} of {rows.length} calls</span><span>Updated {refreshed} · local simulation</span></div>
    </section>
  </main>;
}
