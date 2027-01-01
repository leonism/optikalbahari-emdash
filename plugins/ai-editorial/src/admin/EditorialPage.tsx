import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";

const exampleBrief = {
  topic: "Panduan memilih kacamata untuk aktivitas sehari-hari",
  primaryKeyword: "memilih kacamata",
  secondaryKeywords: ["tips memilih frame kacamata", "kacamata sesuai bentuk wajah"],
  searchIntent: "Informational",
  audience: "Konsumen di Indonesia yang mencari kacamata pertama atau mengganti frame.",
  gsc: { impressions: 0, clicks: 0, ctr: 0, averagePosition: 0, topQueries: [] },
  ga4: { organicSessions: 0, engagementRate: 0, keyEvents: 0 },
  existingUrls: [],
  sourceUrls: [],
  editorialNotes: "Tambahkan insight GSC/GA4 dan URL sumber tepercaya yang sudah diperiksa."
};

export function EditorialPage() {
  const [status,setStatus]=React.useState<any>(null);
  const [brief,setBrief]=React.useState(JSON.stringify(exampleBrief,null,2));
  const [loading,setLoading]=React.useState(false);
  const [refreshing,setRefreshing]=React.useState(false);
  const [error,setError]=React.useState("");
  const [result,setResult]=React.useState<any>(null);
  const [notice,setNotice]=React.useState("");
  const [scheduleTime,setScheduleTime]=React.useState("08:00");
  const [savingSchedule,setSavingSchedule]=React.useState(false);

  async function loadStatus(){
    setRefreshing(true);
    try{
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/status");
      const payload=await response.json() as any;
      if(!response.ok||payload?.success===false)throw new Error(payload?.error?.message||"Unable to load status.");
      const data=payload?.data??payload;
      setStatus(data);
      if(typeof data?.dailyAutomation?.time==="string")setScheduleTime(data.dailyAutomation.time);
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setRefreshing(false);}
  }
  React.useEffect(()=>{void loadStatus();},[]);

  async function saveSchedule(){
    setError("");setNotice("");setSavingSchedule(true);
    try{
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/schedule",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({time:scheduleTime})});
      const payload=await response.json() as any;
      const data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||payload?.error?.message||"Unable to save the schedule.");
      setStatus((current:any)=>({...current,dailyAutomation:data.dailyAutomation}));
      setNotice("Daily schedule saved successfully.");
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setSavingSchedule(false);}
  }

  async function submit(event:React.FormEvent){
    event.preventDefault();setError("");setNotice("");setResult(null);
    let parsed:unknown;
    try{parsed=JSON.parse(brief);}catch{setError("The SEO brief must be valid JSON.");return;}
    setLoading(true);
    try{
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/generate",{
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({brief:parsed})
      });
      const payload=await response.json() as any;
      const data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok===false){
        if(data?.candidates?.length)setNotice(data.candidates.map((item:any)=>item.title+" ("+item.slug+")").join(", "));
        throw new Error(data?.error||payload?.error?.message||"Draft generation failed.");
      }
      setResult(data.draft);await loadStatus();
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setLoading(false);}
  }

  const panel:React.CSSProperties={border:"1px solid var(--kumo-border, #d1d5db)",borderRadius:12,padding:16,marginBottom:16};
  const muted:React.CSSProperties={color:"var(--kumo-muted, #6b7280)",fontSize:13};
  const button:React.CSSProperties={border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:"10px 14px",background:"#111827",color:"white",fontWeight:600,cursor:loading||!status?.ready?"not-allowed":"pointer",opacity:loading||!status?.ready?0.55:1};

  return <section style={{maxWidth:980,margin:"0 auto",padding:24}}>
    <header style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
      <div><h1 style={{fontSize:24,fontWeight:700,margin:0}}>AI Editorial</h1><p style={muted}>Generate Indonesian-language SEO drafts from a manual brief or the daily editorial schedule.</p></div>
      <button type="button" onClick={()=>void loadStatus()} disabled={refreshing} style={button}>{refreshing?"Loading...":"Refresh status"}</button>
    </header>
    <div style={panel}>
      <strong>Integration status</strong>
      <p style={muted}>Workers AI uses models available on the Workers Free plan. The workflow's internal budget is limited to 1,000 neurons per day, below the free allocation of 10,000 neurons per day.</p>
      <p>Automation schedule: {status?.dailyAutomation?.enabled?"Active daily at "+status.dailyAutomation.time+" WIB":"Not active"}</p>
      <div style={{display:"flex",alignItems:"end",gap:10,flexWrap:"wrap",margin:"12px 0"}}>
        <label htmlFor="ai-editorial-schedule-time" style={{display:"grid",gap:5,fontWeight:600}}>Draft generation time (WIB)
          <input id="ai-editorial-schedule-time" type="time" value={scheduleTime} onChange={(event)=>setScheduleTime(event.target.value)} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:"9px 10px",background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
        <button type="button" onClick={()=>void saveSchedule()} disabled={savingSchedule||!/^([01]\d|2[0-3]):[0-5]\d$/.test(scheduleTime)} style={{...button,cursor:savingSchedule?"wait":"pointer"}}>{savingSchedule?"Saving...":"Save schedule"}</button>
      </div>
      <p style={muted}>Time zone: Asia/Jakarta (WIB). Changes take effect on the next scheduled run.</p>
      {status?.dailyAutomation?.nextRunAt?<p style={muted}>Next scheduled run: {new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.nextRunAt))} WIB</p>:null}
      {status?.dailyAutomation?.lastRunAt?<p style={muted}>Last run: {new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.lastRunAt))} WIB</p>:null}
      <p>Cloudflare API: {status?.cloudflareTokenReady?"Ready":"Not configured"}</p>
      <p>Workers AI model access: {status?.aiModelsReady?"Verified":"Not verified"}</p>
      {!status?.aiModelsReady&&status?.modelCheckError?<p role="alert" style={{color:"#b91c1c"}}>{status.modelCheckError}</p>:null}
      <p>Cloudinary: {status?.cloudinary?.plan??"Not verified"} {status?.cloudinary?"("+status.cloudinary.usedCredits+" / "+status.cloudinary.limitCredits+" credits)":" "}</p>
      {!status?.cloudinaryReady?<p role="alert" style={{color:"#b91c1c"}}>Cloudinary uploads are disabled until the Free plan and credit limit can be verified with a 5-credit safety buffer.</p>:null}
      <p>Model teks: <code>{status?.textModel??"Memeriksa..."}</code></p>
      <p>Model gambar: <code>{status?.imageModel??"Memeriksa..."}</code></p>
      <p style={muted}>Workflow usage today: {status?.freeTier?.usedNeurons??0} / {status?.freeTier?.appSafetyBudgetNeurons??1000} neuron.</p>
      <p style={muted}>Estimated account-wide Workers AI usage today: {status?.freeTier?.accountNeuronsToday===null||status?.freeTier?.accountNeuronsToday===undefined?"Not verified":status.freeTier.accountNeuronsToday+" neuron"}; remaining free allocation: {status?.freeTier?.remainingNeurons===null||status?.freeTier?.remainingNeurons===undefined?"-":status.freeTier.remainingNeurons+" neuron"}.</p>
      {!status?.freeTier?.usageVerified?<p role="alert" style={{color:"#b91c1c"}}>Draft generation is locked until account usage can be verified. {status?.freeTier?.usageError??"Check the Account Analytics Read permission on the existing Cloudflare token."}</p>:null}
      {status?.freeTier?.accountNeuronsToday!==null&&status?.freeTier?.accountNeuronsToday!==undefined&&status.freeTier.accountNeuronsToday>(status.freeTier.maxAccountUsageBeforeRunNeurons??7000)?<p role="alert" style={{color:"#92400e"}}>The account's safe usage threshold has been reached. Inference is disabled to protect the free allocation.</p>:null}
      <p style={muted}>The system selects a topic from the evergreen editorial queue, checks for potential title/slug duplicates, and prepares at most one draft per day at your selected time. Articles remain unpublished drafts, require fact-checking, and are never published automatically.</p>
    </div>
    <form onSubmit={submit} style={panel}>
      <label htmlFor="ai-editorial-brief" style={{display:"block",fontWeight:650,marginBottom:8}}>SEO brief (JSON)</label>
      <p style={muted}>Paste summarized GSC and GA4 data, the primary keyword, search intent, existing content URLs, and trusted source URLs. Use aggregated data, not visitors' personal information.</p>
      <textarea id="ai-editorial-brief" value={brief} onChange={(event)=>setBrief(event.target.value)} rows={22} spellCheck={false}
        style={{width:"100%",boxSizing:"border-box",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:13,lineHeight:1.5,border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:12,background:"var(--kumo-panel, #fff)",color:"inherit"}} />
      <div style={{display:"flex",alignItems:"center",gap:12,marginTop:12,flexWrap:"wrap"}}>
        <button type="submit" disabled={loading||!status?.ready} style={button}>{loading?"Generating article and image...":"Generate article draft"}</button>
        <span style={muted}>No automatic publishing. Articles are created as drafts.</span>
      </div>
    </form>
    {error?<p role="alert" style={{color:"#b91c1c",...panel}}>{error}</p>:null}
    {notice?<p style={{...panel,...muted}}>Potentially overlapping content: {notice}</p>:null}
    {result?<section style={panel}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>Draft created successfully</h2>
      <p><strong>{result.title}</strong></p>
      <p>Status: {result.status}. Estimasi pemakaian: {result.estimatedNeurons} neuron.</p>
      {result.needsFactCheck?<p role="status" style={{color:"#92400e"}}>Fact-checking and source verification are required before publication.</p>:null}
      {result.imageUrl?<img src={result.imageUrl} alt={result.title} style={{display:"block",width:"100%",maxWidth:560,height:"auto",borderRadius:10,margin:"12px 0"}}/>:null}
      <a href={result.adminPath}>Open draft in EmDash</a>
    </section>:null}
  </section>;
}
