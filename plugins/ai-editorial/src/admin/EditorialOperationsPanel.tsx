import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Tabs } from "@cloudflare/kumo";
import { parsePerformanceCsv } from "../editorial-operations";

const field:React.CSSProperties={display:"grid",gap:6,fontWeight:600,color:"var(--color-kumo-default)"};
const control:React.CSSProperties={width:"100%",boxSizing:"border-box",border:"1px solid var(--color-kumo-line)",borderRadius:6,padding:"9px 11px",background:"var(--color-kumo-base)",color:"var(--color-kumo-default)",colorScheme:"light dark",minHeight:40};
const muted:React.CSSProperties={color:"var(--color-kumo-subtle)",fontSize:13};
const button:React.CSSProperties={border:"1px solid var(--color-kumo-brand)",borderRadius:6,padding:"8px 12px",background:"var(--color-kumo-brand)",color:"white",fontWeight:600,cursor:"pointer"};

async function request(path:string,body?:unknown){
  const response=await apiFetch("/_emdash/api/plugins/ai-editorial/"+path,{
    method:body===undefined?"GET":"POST",
    headers:body===undefined?{"Accept":"application/json"}:{"Content-Type":"application/json"},
    ...(body===undefined?{}:{body:JSON.stringify(body)})
  });
  const payload=await response.json() as any;
  const data=payload?.data??payload;
  if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||payload?.error?.message||"Request failed.");
  return data;
}

export function EditorialOperationsPanel(){
  const [activeTab,setActiveTab]=React.useState("research");
  const [sourceUrls,setSourceUrls]=React.useState("");
  const [claims,setClaims]=React.useState("");
  const [research,setResearch]=React.useState<any>(null);
  const [researching,setResearching]=React.useState(false);
  const [calendar,setCalendar]=React.useState<any[]>([]);
  const [refreshCandidates,setRefreshCandidates]=React.useState<any[]>([]);
  const [calendarForm,setCalendarForm]=React.useState({id:"",title:"",primaryKeyword:"",scheduledDate:new Date().toISOString().slice(0,10),status:"planned",notes:"",contentId:""});
  const [calendarLoading,setCalendarLoading]=React.useState(false);
  const [provider,setProvider]=React.useState("gsc");
  const [periodStart,setPeriodStart]=React.useState("");
  const [periodEnd,setPeriodEnd]=React.useState("");
  const [rowsJson,setRowsJson]=React.useState('[\n  { "url": "https://www.optikalbahari.com/example-page/", "clicks": 12, "impressions": 1000, "ctrPercent": 1.2, "averagePosition": 8 }\n]');
  const [performance,setPerformance]=React.useState<any>(null);
  const [importing,setImporting]=React.useState(false);
  const [platform,setPlatform]=React.useState("ChatGPT");
  const [visibilityQuery,setVisibilityQuery]=React.useState("");
  const [mentioned,setMentioned]=React.useState("false");
  const [citedUrl,setCitedUrl]=React.useState("");
  const [message,setMessage]=React.useState("");
  const [error,setError]=React.useState("");

  async function load(){
    setError("");
    try{
      const [calendarData,performanceData]=await Promise.all([request("calendar"),request("performance")]);
      setCalendar(calendarData.items??[]);
      setRefreshCandidates(calendarData.refreshCandidates??[]);
      setPerformance(performanceData);
    }catch(e){setError(e instanceof Error?e.message:String(e));}
  }
  React.useEffect(()=>{void load();},[]);

  async function auditSources(){
    setError("");setMessage("");setResearch(null);setResearching(true);
    try{
      const data=await request("research",{sourceUrls:sourceUrls.split(/\r?\n/).map(v=>v.trim()).filter(Boolean),claims:claims.split(/\r?\n/).map(v=>v.trim()).filter(Boolean)});
      setResearch(data);setMessage("Source audit completed. Review the retrieved passages before relying on any claim.");
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setResearching(false);}
  }

  async function saveCalendar(event:React.FormEvent){
    event.preventDefault();setError("");setMessage("");setCalendarLoading(true);
    try{
      await request("calendar/save",{item:calendarForm});
      setCalendarForm({id:"",title:"",primaryKeyword:"",scheduledDate:new Date().toISOString().slice(0,10),status:"planned",notes:"",contentId:""});
      await load();setMessage("Editorial calendar item saved.");
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setCalendarLoading(false);}
  }
  async function deleteCalendar(id:string){
    setError("");setMessage("");
    try{await request("calendar/delete",{id});await load();setMessage("Calendar item deleted.");}
    catch(e){setError(e instanceof Error?e.message:String(e));}
  }
  async function importPerformance(event:React.FormEvent){
    event.preventDefault();setError("");setMessage("");setImporting(true);
    try{
      let rows:unknown[];
      let parsed:unknown = null;
      try { parsed = JSON.parse(rowsJson); } catch { parsed = null; }
      if (Array.isArray(parsed)) rows = parsed;
      else if (parsed !== null) throw new Error("Performance JSON must be an array of page rows.");
      else rows = parsePerformanceCsv(rowsJson,provider as "gsc"|"ga4");
      const data=await request("performance/import",{provider,periodStart,periodEnd,rows});
      setMessage("Imported "+data.snapshot.rowCount+" "+provider.toUpperCase()+" page rows.");
      await load();
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setImporting(false);}
  }
  async function saveVisibility(event:React.FormEvent){
    event.preventDefault();setError("");setMessage("");
    try{
      await request("performance/visibility",{platform,query:visibilityQuery,mentioned:mentioned==="true",citedUrl});
      setVisibilityQuery("");setCitedUrl("");await load();setMessage("AI-search observation saved.");
    }catch(e){setError(e instanceof Error?e.message:String(e));}
  }

  return <section className="ai-operations-shell">
    <style>{`.ai-editorial .ai-operations-shell{display:grid;gap:16;min-width:0}.ai-editorial .ai-ops-navigation-card{border:1px solid var(--color-kumo-line);border-radius:8px;background:var(--color-kumo-elevated);padding:12px;overflow-x:auto}.ai-editorial .ai-ops-navigation-card [role=tablist]{max-width:100%;overflow-x:auto;white-space:nowrap}.ai-editorial .ai-ops-content-card{min-width:0}.ai-editorial .ai-operations-shell section{border-color:var(--color-kumo-line)!important;background:var(--color-kumo-elevated)!important;color:var(--color-kumo-default)!important;border-radius:8px!important;padding:16px!important}.ai-editorial .ai-operations-shell input,.ai-editorial .ai-operations-shell textarea,.ai-editorial .ai-operations-shell select{background:var(--color-kumo-base)!important;color:var(--color-kumo-default)!important;border-color:var(--color-kumo-line)!important;max-width:100%;min-width:0}.ai-editorial .ai-operations-shell button{max-width:100%}@media(max-width:760px){.ai-editorial .ai-operations-shell [style*=grid-template-columns]{grid-template-columns:minmax(0,1fr)!important}.ai-editorial .ai-operations-shell form{min-width:0}}`}</style>
    <div className="ai-ops-navigation-card"><Tabs variant="underline" value={activeTab} onValueChange={setActiveTab} tabs={[
      {value:"research",label:"Research & Fact Check"},
      {value:"calendar",label:"Editorial Calendar"},
      {value:"performance",label:"Performance & GEO"}
    ]}/></div>
    <div className="ai-ops-content-card">
    <div hidden={activeTab!=="research"}><section style={{border:"1px solid var(--kumo-border, #d1d5db)",borderRadius:12,padding:16}}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>Research & Fact-check Workbench</h2>
      <p style={muted}>Retrieve up to three HTTPS sources, inspect their excerpts, and compare claims against the retrieved text. This is an evidence-assistance tool, not an automated truth verdict.</p>
      <label style={field}>Source URLs (one per line)<textarea value={sourceUrls} onChange={e=>setSourceUrls(e.target.value)} rows={3} style={control} placeholder="https://www.who.int/..."/></label>
      <label style={{...field,marginTop:10}}>Claims to review (one per line)<textarea value={claims} onChange={e=>setClaims(e.target.value)} rows={3} style={control} placeholder="Example: Polycarbonate is a lightweight lens material."/></label>
      <button type="button" onClick={()=>void auditSources()} disabled={researching||!sourceUrls.trim()} style={{...button,marginTop:10,opacity:researching?0.6:1}}>{researching?"Checking sources...":"Verify sources & review claims"}</button>
      {research?<div style={{marginTop:14}}>
        <h3>Source retrieval</h3>
        {research.sources?.map((source:any)=><article key={source.url} style={{borderTop:"1px solid var(--kumo-border, #d1d5db)",padding:"10px 0"}}>
          <strong>{source.title}</strong> · {source.status==="retrieved"?"Retrieved":"Unavailable"}
          <p style={muted}><a href={source.url} target="_blank" rel="noreferrer">{source.url}</a> · {source.wordCount} words</p>
          {source.text?<p>{source.text.slice(0,900)}{source.text.length>900?"…":""}</p>:<p style={muted}>The page could not be retrieved or did not provide supported text content.</p>}
        </article>)}
        {research.claimChecks?.length?<><h3>Claim evidence signals</h3>{research.claimChecks.map((item:any,i:number)=><article key={i} style={{borderTop:"1px solid var(--kumo-border, #d1d5db)",padding:"10px 0"}}>
          <strong>{item.coveragePercent}% term overlap</strong> · Human review required
          <p>{item.claim}</p>
          <p style={muted}>Matched terms: {item.matchedTerms.join(", ")||"None"}</p>
          {item.supportingSources.map((source:any)=><p key={source.url} style={muted}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a></p>)}
        </article>)}</>:null}
        <p style={muted}>{research.disclaimer}</p>
      </div>:null}
    </section></div>

    <div hidden={activeTab!=="calendar"}><section style={{border:"1px solid var(--kumo-border, #d1d5db)",borderRadius:12,padding:16}}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>Editorial Calendar & Content Refresh</h2>
      <p style={muted}>Plan topics and track editorial status. Refresh suggestions combine page age with imported Search Console and Analytics signals.</p>
      <form onSubmit={saveCalendar} style={{display:"grid",gap:10}}>
        <label style={field}>Article / topic title<input required value={calendarForm.title} onChange={e=>setCalendarForm(v=>({...v,title:e.target.value}))} style={control}/></label>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10}}>
          <label style={field}>Primary keyword<input required value={calendarForm.primaryKeyword} onChange={e=>setCalendarForm(v=>({...v,primaryKeyword:e.target.value}))} style={control}/></label>
          <label style={field}>Target date<input required type="date" value={calendarForm.scheduledDate} onChange={e=>setCalendarForm(v=>({...v,scheduledDate:e.target.value}))} style={control}/></label>
          <label style={field}>Editorial status<select value={calendarForm.status} onChange={e=>setCalendarForm(v=>({...v,status:e.target.value}))} style={control}>{["planned","researching","drafting","review","completed"].map(v=><option key={v} value={v}>{v}</option>)}</select></label>
        </div>
        <label style={field}>Notes<textarea rows={2} value={calendarForm.notes} onChange={e=>setCalendarForm(v=>({...v,notes:e.target.value}))} style={control}/></label>
        <div style={{display:"flex",gap:8,flexWrap:"wrap"}}><button type="submit" disabled={calendarLoading} style={button}>{calendarLoading?"Saving...":calendarForm.id?"Update calendar item":"Add to calendar"}</button>{calendarForm.id?<button type="button" onClick={()=>setCalendarForm({id:"",title:"",primaryKeyword:"",scheduledDate:new Date().toISOString().slice(0,10),status:"planned",notes:"",contentId:""})} style={{...button,background:"transparent",color:"inherit"}}>Cancel edit</button>:null}</div>
      </form>
      <h3>Planned content</h3>
      {calendar.length?<ul>{calendar.map(item=><li key={item.id} style={{marginBottom:8}}>
        <strong>{item.scheduledDate} · {item.title}</strong> <span style={muted}>({item.status})</span>
        <div style={muted}>Keyword: {item.primaryKeyword}{item.notes?" · "+item.notes:""}</div>
        <button type="button" onClick={()=>setCalendarForm({...item})} style={{...button,padding:"5px 8px",marginTop:5,background:"transparent",color:"inherit"}}>Edit</button>{" "}
        <button type="button" onClick={()=>void deleteCalendar(item.id)} style={{...button,padding:"5px 8px",marginTop:5,background:"transparent",color:"inherit"}}>Delete</button>
      </li>)}</ul>:<p style={muted}>No editorial items yet.</p>}
      <h3>Refresh recommendations</h3><p style={muted}>Prioritised pages that may benefit from a content update.</p>
      {refreshCandidates.length?<ul>{refreshCandidates.map((item:any)=><li key={item.id||item.slug} style={{marginBottom:8}}><a href={item.url} target="_blank" rel="noreferrer">{item.title}</a> · {item.priority} priority<p style={muted}>{item.reasons.join(" ")} {item.action}</p></li>)}</ul>:<p style={muted}>No refresh candidates found in the available content and performance data.</p>}
    </section></div>

    <div hidden={activeTab!=="performance"}><section style={{border:"1px solid var(--kumo-border, #d1d5db)",borderRadius:12,padding:16}}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>SEO & GEO Performance</h2>
      <p style={muted}>Import aggregated page-level exports from Google Search Console or GA4. Imports are stored in the existing EmDash KV store. Live Google API sync is not configured, so no live metrics are implied.</p>
      <form onSubmit={importPerformance} style={{display:"grid",gap:10}}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10}}>
          <label style={field}>Data source<select value={provider} onChange={e=>setProvider(e.target.value)} style={control}><option value="gsc">Google Search Console</option><option value="ga4">Google Analytics 4</option></select></label>
          <label style={field}>Period start<input type="date" required value={periodStart} onChange={e=>setPeriodStart(e.target.value)} style={control}/></label>
          <label style={field}>Period end<input type="date" required value={periodEnd} onChange={e=>setPeriodEnd(e.target.value)} style={control}/></label>
        </div>
        <label style={field}>Page metrics as JSON or CSV<textarea value={rowsJson} onChange={e=>setRowsJson(e.target.value)} rows={7} spellCheck={false} style={{...control,fontFamily:"ui-monospace,monospace",fontSize:12}}/></label>
        <p style={muted}>{provider==="gsc"?'Fields: url or path, clicks, impressions, ctrPercent (0–100), averagePosition.':'Fields: path or url, sessions, engagementRate, keyEvents.'} Paste a JSON array or a Google-exported CSV with its header row. Maximum 500 rows per import. Use aggregate page-level metrics only.</p>
        <button type="submit" disabled={importing||!periodStart||!periodEnd} style={{...button,opacity:importing?0.6:1}}>{importing?"Importing...":"Import performance snapshot"}</button>
      </form>
      {performance?<div style={{marginTop:16}}>
        <h3>Imported reporting periods</h3>
        {performance.snapshots?.length?<ul>{performance.snapshots.map((item:any)=><li key={item.id}>{item.provider.toUpperCase()} · {item.periodStart} to {item.periodEnd} · {item.rowCount} pages</li>)}</ul>:<p style={muted}>No performance snapshots imported yet.</p>}
        <h3>Content performance opportunities</h3>
        {performance.recommendations?.length?<ul>{performance.recommendations.map((item:any,i:number)=><li key={i}><strong>{item.title}</strong> · {item.priority} priority<p style={muted}>{item.reason} {item.action}</p></li>)}</ul>:<p style={muted}>Import at least one GSC period, and two periods to detect declines.</p>}
        <h3>Generative Engine Optimisation readiness</h3>
        <strong style={{fontSize:24}}>{performance.geoReadiness?.score??0}/100</strong> · {performance.geoReadiness?.analysedPages??0} published pages analysed
        <p style={muted}>{performance.geoReadiness?.note}</p>
        {performance.geoReadiness?.topImprovements?.slice(0,8).map((item:any,i:number)=><p key={i} style={muted}><strong>{item.title}:</strong> {item.recommendation}</p>)}
        <h3>Manual AI-search visibility observations</h3>
        <form onSubmit={saveVisibility} style={{display:"grid",gap:8}}>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:8}}>
            <label style={field}>Platform<select value={platform} onChange={e=>setPlatform(e.target.value)} style={control}>{["ChatGPT","Gemini","Perplexity","Other"].map(v=><option key={v}>{v}</option>)}</select></label>
            <label style={field}>Was Optikal Bahari mentioned?<select value={mentioned} onChange={e=>setMentioned(e.target.value)} style={control}><option value="true">Yes</option><option value="false">No</option></select></label>
          </div>
          <label style={field}>Search prompt / question<input required value={visibilityQuery} onChange={e=>setVisibilityQuery(e.target.value)} style={control}/></label>
          <label style={field}>Cited page URL (optional)<input value={citedUrl} onChange={e=>setCitedUrl(e.target.value)} style={control}/></label>
          <button type="submit" style={button}>Save observation</button>
        </form>
        {performance.visibilityObservations?.length?<ul>{performance.visibilityObservations.slice().reverse().slice(0,10).map((item:any)=><li key={item.id}>{new Date(item.observedAt).toLocaleDateString()} · {item.platform} · {item.mentioned?"Mentioned":"Not mentioned"} · {item.query}</li>)}</ul>:<p style={muted}>No manual AI-search observations recorded yet. This is not automated AI-search monitoring.</p>}
      </div>:null}
    </section></div>
    {error?<p role="alert" style={{color:"#b91c1c",border:"1px solid #fecaca",borderRadius:8,padding:10}}>{error}</p>:null}
    {message?<p role="status" style={{border:"1px solid var(--color-kumo-line)",borderRadius:8,padding:10,background:"var(--color-kumo-elevated)"}}>{message}</p>:null}
    </div>
  </section>;
}
