import { useEffect, useMemo, useState } from "react";
import { Activity, ArrowDownRight, ArrowUpRight, Bell, CalendarDays, ChartNoAxesCombined, ChevronDown, CircleHelp, FileText, FolderKanban, LayoutDashboard, Mail, Menu, Plus, Search, Settings, ShieldCheck, Users, X } from "lucide-react";

const API = import.meta.env.VITE_API_BASE || "/api";
type Lead = { id:string; full_name:string; email?:string; whatsapp?:string; service?:string; budget?:string; status:string; created_at:string };
type Metrics = { totalLeads:number; newLeads:number; qualifiedLeads:number; convertedClients:number; recent:Lead[] };
const nav = [
  {label:"Overview",icon:LayoutDashboard},
  {label:"Contacts & CRM",icon:Users},
  {label:"Website Editor",icon:FolderKanban},
  {label:"Marketing Automation",icon:Activity},
  {label:"Email Campaigns",icon:Mail},
  {label:"Analytics & Reports",icon:ChartNoAxesCombined},
  {label:"Bookings & Tasks",icon:CalendarDays},
  {label:"Proposals & Quotes",icon:FileText},
  {label:"Settings",icon:Settings},
];
const emptyMetrics:Metrics={totalLeads:0,newLeads:0,qualifiedLeads:0,convertedClients:0,recent:[]};
function App(){
  const [active,setActive]=useState("Overview");
  const [mobile,setMobile]=useState(false);
  const [metrics,setMetrics]=useState<Metrics>(emptyMetrics);
  const [leads,setLeads]=useState<Lead[]>([]);
  const [query,setQuery]=useState("");
  const [loading,setLoading]=useState(true);
  const [error,setError]=useState("");
  const [identity,setIdentity]=useState("admin@getcreativnow.com.ng");
  const [showNew,setShowNew]=useState(false);
  const [form,setForm]=useState({full_name:"",email:"",whatsapp:"",service:"",budget:""});
  const [demo,setDemo]=useState(false);
  const filtered=useMemo(()=>leads.filter(l=>[l.full_name,l.email,l.service].join(" ").toLowerCase().includes(query.toLowerCase())),[leads,query]);

  async function load(){
    setLoading(true);setError("");
    try{
      const [me,m,l]=await Promise.all([
        fetch(`${API}/me`,{credentials:"include"}),fetch(`${API}/metrics`,{credentials:"include"}),fetch(`${API}/leads`,{credentials:"include"})
      ]);
      if([me,m,l].some(r=>r.status===401)){setError("Sign in through the protected admin address to continue.");setLoading(false);return;}
      if([me,m,l].some(r=>!r.ok))throw new Error("The dashboard API is not connected yet.");
      const [mi,mm,ll]=await Promise.all([me.json(),m.json(),l.json()]);
      setIdentity(mi.email);setMetrics(mm);setLeads(ll.leads||[]);
    }catch(e){setError(e instanceof Error?e.message:"Unable to load dashboard data.");}
    finally{setLoading(false);}
  }
  useEffect(()=>{if(demo){const samples:Lead[]=[{id:"demo-1",full_name:"Amina Bello",email:"amina@example.com",service:"Website design",status:"new",created_at:new Date().toISOString()},{id:"demo-2",full_name:"Tunde Adebayo",email:"tunde@example.com",service:"Brand identity",status:"qualified",created_at:new Date(Date.now()-86400000).toISOString()},{id:"demo-3",full_name:"Moyo Stores",email:"hello@moyostores.example",service:"E-commerce website",status:"proposal_sent",created_at:new Date(Date.now()-172800000).toISOString()}];setLeads(samples);setMetrics({totalLeads:12,newLeads:5,qualifiedLeads:3,convertedClients:2,recent:samples});setLoading(false);}else{load();}},[demo]);
  async function createLead(e:React.FormEvent){
    e.preventDefault();
    if(demo){const row={...form,id:crypto.randomUUID(),status:"new",created_at:new Date().toISOString()};setLeads(p=>[row,...p]);setMetrics(p=>({...p,totalLeads:p.totalLeads+1,newLeads:p.newLeads+1,recent:[row,...p.recent].slice(0,6)}));setShowNew(false);return;}
    const r=await fetch(`${API}/leads`,{method:"POST",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify(form)});
    if(r.ok){setForm({full_name:"",email:"",whatsapp:"",service:"",budget:""});setShowNew(false);load();}else setError("Could not save this enquiry. Check your connection and try again.");
  }
  async function updateStatus(id:string,status:string){
    if(demo){setLeads(p=>p.map(l=>l.id===id?{...l,status}:l));return;}
    const r=await fetch(`${API}/leads/${id}`,{method:"PATCH",credentials:"include",headers:{"content-type":"application/json"},body:JSON.stringify({status})});
    if(r.ok)load();else setError("Could not update the lead status.");
  }
  const cards=[
    {label:"Total enquiries",value:metrics.totalLeads,sub:"All recorded enquiries",icon:Users},
    {label:"New leads",value:metrics.newLeads,sub:"Awaiting first response",icon:Mail},
    {label:"Qualified leads",value:metrics.qualifiedLeads,sub:"Ready for proposal",icon:ChartNoAxesCombined},
    {label:"Converted clients",value:metrics.convertedClients,sub:"Marked as won",icon:ShieldCheck},
  ];
  return <div className="shell">
    <aside className={mobile?"sidebar open":"sidebar"}>
      <div className="brand"><div className="brandmark">C<span>H</span></div><div><b>CreativHands</b><small>BUSINESS STUDIO</small></div><button className="mobile-close" onClick={()=>setMobile(false)}><X size={18}/></button></div>
      <div className="workspace-label">WORKSPACE</div>
      <nav>{nav.map(item=><button key={item.label} className={active===item.label?"nav-item active":"nav-item"} onClick={()=>{setActive(item.label);setMobile(false)}}><item.icon size={17}/><span>{item.label}</span>{item.label==="Contacts & CRM"&&<i>{leads.length}</i>}</button>)}</nav>
      <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><b>Need a hand?</b><span>Workspace support</span></div><div className="profile"><div className="avatar">CH</div><div><b>Studio Admin</b><small>{identity}</small></div><ChevronDown size={15}/></div></div>
    </aside>
    <main className="main">
      <header className="topbar"><button className="mobile-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">Workspace <span>/</span> <b>{active}</b></div><div className="top-actions">{demo&&<span className="demo-pill">PREVIEW MODE</span>}<button className="icon-btn" aria-label="Notifications"><Bell size={18}/></button><div className="top-avatar">CH</div></div></header>
      <div className="content">
        <div className="welcome"><div><p className="eyebrow">CREATIVE THINKING. DIGITAL PRECISION.</p><h1>{active==="Overview"?"Good morning, Studio Admin.":" "+active}</h1><p className="muted">{active==="Overview"?"Here's what's happening across your business today.":"Manage your business operations from one connected workspace."}</p></div><div className="welcome-actions"><button className="secondary" onClick={()=>setDemo(v=>!v)}>{demo?"Exit preview":"Preview sample data"}</button><button className="primary" onClick={()=>setShowNew(true)}><Plus size={17}/> Add enquiry</button></div></div>
        {error&&<div className="notice"><ShieldCheck size={17}/><span>{error}</span><button onClick={load}>Retry</button></div>}
        {active==="Overview"&&<><div className="stat-grid">{cards.map(c=><article className="stat-card" key={c.label}><div className="stat-top"><span>{c.label}</span><c.icon size={18}/></div><strong>{loading?"—":c.value.toLocaleString()}</strong><small>{c.sub}</small></article>)}</div><div className="panel-grid"><section className="panel chart-panel"><div className="panel-head"><div><h2>Enquiry pipeline</h2><p>Lead activity and conversion overview</p></div><button className="select-like">Last 30 days <ChevronDown size={14}/></button></div><div className="pipeline">{[{name:"New",n:metrics.newLeads,w:metrics.totalLeads?metrics.newLeads/metrics.totalLeads*100:0},{name:"Qualified",n:metrics.qualifiedLeads,w:metrics.totalLeads?metrics.qualifiedLeads/metrics.totalLeads*100:0},{name:"Converted",n:metrics.convertedClients,w:metrics.totalLeads?metrics.convertedClients/metrics.totalLeads*100:0}].map(x=><div className="pipe-row" key={x.name}><div><span>{x.name}</span><b>{x.n}</b></div><div className="track"><i style={{width:`${Math.max(x.w,1)}%`}}/></div></div>)}</div><div className="chart-foot"><span><ArrowUpRight size={15}/> Pipeline updates as enquiries are recorded</span><span>Live CRM data</span></div></section><section className="panel activity-panel"><div className="panel-head"><div><h2>Workspace health</h2><p>Connected business operations</p></div><span className="live-dot">●</span></div><div className="health-row"><span>Administrator access</span><b className="status-ok">Protected</b></div><div className="health-row"><span>CRM database</span><b>{demo?"Preview":"API connection"}</b></div><div className="health-row"><span>Business email</span><b>Created</b></div><div className="health-row"><span>Website editor</span><b>Coming in phase 2</b></div><div className="health-note">Email campaigns and automated workflows will be enabled after sender authentication is confirmed.</div></section></div></>}
        {active==="Contacts & CRM"&&<section className="panel crm-panel"><div className="panel-head"><div><h2>Contacts & enquiries</h2><p>Keep every opportunity organised and followed up.</p></div><button className="primary" onClick={()=>setShowNew(true)}><Plus size={16}/> Add contact</button></div><div className="table-tools"><div className="searchbox"><Search size={16}/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Search name, email or service"/></div><span>{filtered.length} records</span></div><div className="table-wrap"><table><thead><tr><th>CONTACT</th><th>SERVICE</th><th>STATUS</th><th>DATE ADDED</th></tr></thead><tbody>{filtered.map(l=><tr key={l.id}><td><b>{l.full_name}</b><small>{l.email||l.whatsapp||"No contact detail"}</small></td><td>{l.service||"—"}</td><td><select value={l.status} onChange={e=>updateStatus(l.id,e.target.value)}><option value="new">New</option><option value="contacted">Contacted</option><option value="qualified">Qualified</option><option value="proposal_sent">Proposal sent</option><option value="won">Won</option><option value="lost">Lost</option></select></td><td>{new Date(l.created_at).toLocaleDateString()}</td></tr>)}{!filtered.length&&<tr><td colSpan={4} className="empty">{loading?"Loading enquiries…":"No enquiries recorded yet. Add your first contact to begin."}</td></tr>}</tbody></table></div></section>}
        {!["Overview","Contacts & CRM"].includes(active)&&<section className="panel placeholder"><div className="placeholder-icon"><FolderKanban size={25}/></div><h2>{active}</h2><p>This module is included in the approved CreativHands system scope. It will be implemented in a later development phase after the secure CRM foundation.</p><span>PLANNED MODULE</span></section>}
        <footer className="footer"><span>© 2026 CreativHands Digital Studio</span><span>Where ideas become impact.</span></footer>
      </div>
    </main>
    {showNew&&<div className="modal-backdrop" onClick={()=>setShowNew(false)}><form className="modal" onSubmit={createLead} onClick={e=>e.stopPropagation()}><div className="modal-head"><div><h2>Add new enquiry</h2><p>Record a new business opportunity.</p></div><button type="button" className="icon-btn" onClick={()=>setShowNew(false)}><X/></button></div><label>Full name<input required value={form.full_name} onChange={e=>setForm({...form,full_name:e.target.value})} placeholder="Client's name"/></label><div className="form-two"><label>Email address<input type="email" value={form.email} onChange={e=>setForm({...form,email:e.target.value})} placeholder="name@example.com"/></label><label>WhatsApp number<input value={form.whatsapp} onChange={e=>setForm({...form,whatsapp:e.target.value})} placeholder="+234…"/></label></div><div className="form-two"><label>Requested service<input value={form.service} onChange={e=>setForm({...form,service:e.target.value})} placeholder="e.g. Website design"/></label><label>Budget range<input value={form.budget} onChange={e=>setForm({...form,budget:e.target.value})} placeholder="Optional"/></label></div><div className="modal-actions"><button type="button" className="secondary" onClick={()=>setShowNew(false)}>Cancel</button><button className="primary" type="submit">Save enquiry</button></div></form></div>}
  </div>;
}
export default App;
