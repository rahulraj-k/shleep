"use client";

import { useEffect, useMemo, useState } from "react";
import { Activity, Bell, CalendarDays, Check, ChevronRight, Compass, Home, Moon, Plus, Settings2, Sparkles, Sunrise, Waves, X, Trash2, PencilLine } from "lucide-react";

type Tab = "Home" | "My plan" | "Dreamscape" | "Weekly story" | "Profile";
type Entry = { id: string; kind: "night" | "nap"; start: string; end: string; date: string; note: string; createdAt: string };
const STORAGE_KEY = "shleep-v2-entries";
const tabs: { label: Tab; icon: typeof Home }[] = [{label:"Home",icon:Home},{label:"My plan",icon:Compass},{label:"Dreamscape",icon:Sparkles},{label:"Weekly story",icon:Activity},{label:"Profile",icon:Settings2}];

function durationMinutes(start: string, end: string) {
  const [sh, sm] = start.split(":").map(Number); const [eh, em] = end.split(":").map(Number);
  let minutes = eh * 60 + em - (sh * 60 + sm); if (minutes <= 0) minutes += 1440; return minutes;
}
function formatDuration(total: number) { const h = Math.floor(total / 60); const m = total % 60; return h ? `${h}h ${m}m` : `${m}m`; }
function entryDateLabel(value: string) { return new Date(value + "T12:00:00").toLocaleDateString(undefined,{weekday:"short",month:"short",day:"numeric"}); }

export default function Page() {
 const [tab,setTab] = useState<Tab>("Home");
 const [entries,setEntries] = useState<Entry[]>([]);
 const [ready,setReady] = useState(false);
 const [showLog,setShowLog] = useState(false);
 const [kind,setKind] = useState<"night"|"nap">("night");
 const [start,setStart] = useState("23:00");
 const [end,setEnd] = useState("07:00");
 const [date,setDate] = useState(new Date().toLocaleDateString("en-CA"));
 const [note,setNote] = useState("");
 const [editingId,setEditingId] = useState<string|null>(null);

 useEffect(() => { try { const raw = localStorage.getItem(STORAGE_KEY); if (raw) setEntries(JSON.parse(raw) as Entry[]); } catch { /* ignore invalid local data */ } setReady(true); }, []);
 useEffect(() => { if (ready) localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); }, [entries,ready]);

 const sorted = useMemo(() => [...entries].sort((a,b) => b.date.localeCompare(a.date) || b.createdAt.localeCompare(a.createdAt)),[entries]);
 const nights = sorted.filter(e=>e.kind==="night");
 const latest = nights[0];
 const avg = nights.length ? Math.round(nights.reduce((sum,e)=>sum+durationMinutes(e.start,e.end),0)/nights.length) : 0;
 const thisWeek = nights.filter(e => { const d = new Date(e.date+"T12:00:00"); const now = new Date(); const from = new Date(now); from.setDate(now.getDate()-6); return d >= new Date(from.toDateString()) && d <= new Date(now.toDateString()); });
 const heading = tab === "Home" ? "A softer start to your day." : tab === "My plan" ? "A rhythm that fits real life." : tab === "Dreamscape" ? "Small steps. Brighter nights." : tab === "Weekly story" ? "Your week, gently understood." : "Make Shleep feel like yours.";
 const sub = tab === "Home" ? "Your sleep is a story, not a score. Let's see how last night felt." : "Patterns over perfection. Your progress, without the pressure.";

 function openNew() { setEditingId(null); setKind("night"); setStart("23:00"); setEnd("07:00"); setDate(new Date().toLocaleDateString("en-CA")); setNote(""); setShowLog(true); }
 function openEdit(entry: Entry) { setEditingId(entry.id); setKind(entry.kind); setStart(entry.start); setEnd(entry.end); setDate(entry.date); setNote(entry.note); setShowLog(true); }
 function saveEntry() {
   const entry: Entry = { id: editingId ?? crypto.randomUUID(), kind, start, end, date, note: note.trim(), createdAt: new Date().toISOString() };
   setEntries(current => editingId ? current.map(e=>e.id===editingId?entry:e) : [entry,...current]);
   setShowLog(false); setEditingId(null);
 }
 function removeEntry(id: string) { if (window.confirm("Delete this sleep entry?")) setEntries(current=>current.filter(e=>e.id!==id)); }

 return <main className="shell"><aside className="sidebar"><a className="brand" onClick={()=>setTab("Home")}><span className="brand-icon"><Moon size={19}/></span>shleep<span className="period">.</span></a><div className="side-label">YOUR SPACE</div><nav>{tabs.map(({label,icon:Icon})=><button key={label} className={tab===label?"nav active":"nav"} onClick={()=>setTab(label)}><Icon size={18}/>{label}</button>)}</nav><div className="side-bottom"><div className="quote"><Waves size={18}/><p>Rest is not a reward.<br/><b>It's part of the journey.</b></p></div><div className="user"><span>S</span><div><b>Your space</b><small>Personal dashboard</small></div></div></div></aside><section className="main"><header className="topbar"><span>SHLEEP <i>/</i> {tab.toUpperCase()}</span><div><span className="date"><CalendarDays size={15}/> TODAY</span><button className="round" aria-label="Notifications"><Bell size={17}/></button></div></header><div className="content"><div className="welcome"><div><div className="eyebrow">— YOUR NIGHT, YOUR PACE</div><h1>{heading}</h1><p>{sub}</p></div><div className="moon-art"><span>✦</span><Moon size={39} fill="currentColor"/><i>✧</i></div></div>
 {tab==="Home"&&<><div className="top-grid"><article className="hero"><div className="kicker">YOUR LAST NIGHT <span className="ready">● {ready?"YOUR PERSONAL LOG":"LOADING YOUR LOG"}</span></div><div className="hero-middle"><div><small>Time asleep</small><strong>{latest?formatDuration(durationMinutes(latest.start,latest.end)):"— —"}</strong><p>{latest? `Logged for ${entryDateLabel(latest.date)}.` : "Your sleep story starts with one small check-in."}</p></div><div className="landscape"><Moon size={43} fill="currentColor"/><span>✦</span></div></div><div className="hero-bottom"><span>{nights.length} night{nights.length===1?"":"s"} recorded</span><button onClick={openNew}>Log sleep <ChevronRight size={15}/></button></div></article><article className="stat"><div className="kicker">YOUR RECENT RHYTHM</div><strong>{avg?formatDuration(avg):"— —"}</strong><p>{avg?"Average duration across your logged nights.":"Your average will appear as you log sleep."}</p><hr/><div><span>Entries recorded</span><b>{entries.length}</b></div><div><span>Sleep target</span><b>8h 00m</b></div></article></div><div className="section-head"><div><small>A LITTLE CHECK-IN</small><h2>How are we doing?</h2></div><span>No grades. Just getting to know you.</span></div><div className="feature-grid"><article className="feature habit"><span><Sparkles size={19}/></span><small>SLEEP HABIT DETECTIVE</small><h3>What tends to keep you up?</h3><p>Notice the little things that shape your nights. We'll help you find a gentler way through.</p><button onClick={()=>setTab("My plan")}>Explore your habits ↗</button></article><article className="feature plan"><span><Sunrise size={19}/></span><small>YOUR SLEEP ROUTE</small><h3>Make space for rest.</h3><p>Shape a bedtime and wake-up rhythm around classes, work and everything in between.</p><button onClick={()=>setTab("My plan")}>Shape your plan ↗</button></article></div><div className="section-head weekly"><div><small>THE BIGGER PICTURE</small><h2>Recent sleep entries</h2></div><button onClick={()=>setTab("Weekly story")}>See weekly story →</button></div><EntriesList entries={sorted.slice(0,4)} onEdit={openEdit} onDelete={removeEntry}/></>}
 {tab==="My plan"&&<article className="panel"><h2>Your routine, on your terms</h2><p>Build a realistic route around the life you actually live.</p>{["Choose a wake-up time","Add real-life commitments","Adaptive sleep route"].map((x,i)=><div className="row" key={x}><span>{i+1}</span><div><b>{x}</b><small>{["Start with the time your day actually begins.","Classes, work, exams and the things you care about.","Small, manageable 15-minute adjustments over time."][i]}</small></div><em>COMING UP</em></div>)}</article>}
 {tab==="Dreamscape"&&<article className="dream"><Moon size={55} fill="currentColor"/><h2>Every small step leaves a little light.</h2><p>Log your sleep and build gentle momentum. No streak pressure, no lost progress when life happens.</p><div className="stars">STARS COLLECTED <b>{nights.length*10}</b></div></article>}
 {tab==="Weekly story"&&<><article className="panel story-stats"><div><small>LAST 7 DAYS</small><h2>Your sleep story</h2><p>{thisWeek.length} night{thisWeek.length===1?"":"s"} logged in the last seven days. These numbers come only from your entries.</p></div><div className="story-number">{thisWeek.length?formatDuration(Math.round(thisWeek.reduce((s,e)=>s+durationMinutes(e.start,e.end),0)/thisWeek.length)):"— —"}<small>AVERAGE DURATION</small></div></article><div className="section-head"><div><small>YOUR RECORDS</small><h2>Sleep history</h2></div><button onClick={openNew}>+ Add entry</button></div><EntriesList entries={sorted} onEdit={openEdit} onDelete={removeEntry}/></>}
 {tab==="Profile"&&<article className="panel"><h2>Your Shleep space</h2><p>Your sleep entries are currently stored in this browser on this device. Cloud sync and accounts are not connected yet.</p><div className="row"><span>✓</span><div><b>Private by default</b><small>Local browser storage only. Clearing site data may erase your records.</small></div></div><div className="row"><span>↗</span><div><b>Export your records</b><small>Download a JSON backup of your sleep log.</small></div><button className="text-action" onClick={()=>{const blob=new Blob([JSON.stringify(entries,null,2)],{type:"application/json"});const url=URL.createObjectURL(blob);const a=document.createElement("a");a.href=url;a.download="shleep-sleep-records.json";a.click();URL.revokeObjectURL(url);}}>Export</button></div><div className="row"><span>×</span><div><b>Clear all records</b><small>Delete sleep data saved in this browser.</small></div><button className="text-action danger" onClick={()=>{if(window.confirm("Delete all sleep records saved in this browser?"))setEntries([])}}>Clear</button></div></article>}
 <footer>SHLEEP © 2026 <span>REST IS A PRACTICE, NOT A PERFORMANCE.</span></footer></div></section>
 {showLog&&<div className="backdrop" onClick={()=>setShowLog(false)}><section className="modal" onClick={e=>e.stopPropagation()}><div className="modal-title"><div><small>A MOMENT FOR YOU</small><h2>{editingId?"Edit sleep entry":"Log your sleep"}</h2></div><button className="round" onClick={()=>setShowLog(false)}><X size={18}/></button></div><div className="kind-switch"><button className={kind==="night"?"selected":""} onClick={()=>setKind("night")}>Night sleep</button><button className={kind==="nap"?"selected":""} onClick={()=>setKind("nap")}>Daytime nap</button></div><label className="date-field">Date<input type="date" value={date} onChange={e=>setDate(e.target.value)} max={new Date().toLocaleDateString("en-CA")}/></label><div className="times"><label>{kind==="nap"?"Nap started":"Fell asleep"}<input type="time" value={start} onChange={e=>setStart(e.target.value)}/></label><label>{kind==="nap"?"Nap ended":"Woke up"}<input type="time" value={end} onChange={e=>setEnd(e.target.value)}/></label></div><label className="note-field">A note for this entry <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="How did you feel? Anything worth remembering?" rows={3}/></label><div className="duration-preview">Duration <b>{formatDuration(durationMinutes(start,end))}</b></div><button className="primary full" onClick={saveEntry}><Check size={16}/> Save {kind==="nap"?"nap":"sleep"} entry</button><p className="privacy">Saved privately in this browser. Cloud sync is not connected yet.</p></section></div>}
 </main>;
}

function EntriesList({entries,onEdit,onDelete}:{entries:Entry[];onEdit:(entry:Entry)=>void;onDelete:(id:string)=>void}) {
 if(!entries.length) return <article className="chart"><div className="chart-empty"><Activity size={24}/><span>No sleep entries yet. Add your first check-in to begin your story.</span></div></article>;
 return <div className="entries">{entries.map(e=><article className="entry" key={e.id}><div className="entry-icon"><Moon size={17}/></div><div className="entry-main"><b>{e.kind==="nap"?"Daytime nap":"Night sleep"}</b><small>{entryDateLabel(e.date)} · {e.start} – {e.end}{e.note? ` · ${e.note}`:""}</small></div><strong>{formatDuration(durationMinutes(e.start,e.end))}</strong><button aria-label="Edit entry" onClick={()=>onEdit(e)}><PencilLine size={15}/></button><button aria-label="Delete entry" onClick={()=>onDelete(e.id)}><Trash2 size={15}/></button></article>)}</div>;
}
