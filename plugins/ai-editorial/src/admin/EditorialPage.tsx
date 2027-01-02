import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Tabs } from "@cloudflare/kumo";
import { EditorialOperationsPanel } from "./EditorialOperationsPanel";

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
  const [activeTab,setActiveTab]=React.useState("overview");
  const [status,setStatus]=React.useState<any>(null);
  const [brief,setBrief]=React.useState(JSON.stringify(exampleBrief,null,2));
  const [loading,setLoading]=React.useState(false);
  const [refreshing,setRefreshing]=React.useState(false);
  const [error,setError]=React.useState("");
  const [result,setResult]=React.useState<any>(null);
  const [notice,setNotice]=React.useState("");
  const [scheduleTime,setScheduleTime]=React.useState("08:00");
  const [savingSchedule,setSavingSchedule]=React.useState(false);
  const [seoInput,setSeoInput]=React.useState({title:"",metaTitle:"",metaDescription:"",primaryKeyword:"",secondaryKeywords:"",imageAlt:"",content:""});
  const [seoAnalysis,setSeoAnalysis]=React.useState<any>(null);
  const [analyzing,setAnalyzing]=React.useState(false);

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

  async function analyzeContent(){
    setError("");setSeoAnalysis(null);setAnalyzing(true);
    try{
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/analyze",{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...seoInput,secondaryKeywords:seoInput.secondaryKeywords.split(",").map((value)=>value.trim()).filter(Boolean)})
      });
      const payload=await response.json() as any;
      const data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||payload?.error?.message||"SEO analysis failed.");
      setSeoAnalysis(data.analysis);
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setAnalyzing(false);}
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

  const panel:React.CSSProperties={border:"1px solid var(--color-kumo-line)",borderRadius:8,padding:16,marginBottom:16,background:"var(--color-kumo-elevated)",color:"var(--color-kumo-default)"};
  const muted:React.CSSProperties={color:"var(--color-kumo-subtle)",fontSize:13};
  const button:React.CSSProperties={border:"1px solid var(--color-kumo-brand)",borderRadius:6,padding:"8px 12px",background:"var(--color-kumo-brand)",color:"white",fontWeight:600,cursor:loading||!status?.ready?"not-allowed":"pointer",opacity:loading||!status?.ready?0.55:1};

  return <section className="ai-editorial" style={{maxWidth:1040,margin:"0 auto",padding:24}}>
    <style>{`.ai-editorial{color:var(--color-kumo-default);line-height:1.55;min-width:0}
.ai-editorial h1{font-size:1.75rem;font-weight:650;letter-spacing:-.03em;line-height:1.2}
.ai-editorial h2{font-size:1.125rem;font-weight:650;letter-spacing:-.02em;line-height:1.35;margin:0 0 8px}
.ai-editorial h3{font-size:.95rem;font-weight:650;margin:20px 0 8px}
.ai-editorial header{margin-bottom:20px}
.ai-editorial header p{margin:7px 0 0;max-width:62ch}
.ai-editorial [role=tabpanel],.ai-editorial>div[hidden]{display:none}
.ai-editorial [style*="var(--kumo-border"]{border-color:var(--color-kumo-line)!important}
.ai-editorial [style*="var(--kumo-panel"]{background:var(--color-kumo-elevated)!important;color:var(--color-kumo-default)!important}
.ai-editorial [role=alert]{color:var(--color-kumo-danger)!important;border-color:var(--color-kumo-line)!important;background:var(--color-kumo-elevated)}
.ai-editorial article[style*="var(--kumo-border"]{border-color:var(--color-kumo-line)!important}
.ai-editorial input,.ai-editorial textarea,.ai-editorial select{color:var(--color-kumo-default)!important;background:var(--color-kumo-base)!important;border-color:var(--color-kumo-line)!important;color-scheme:light dark;max-width:100%;min-width:0}
.ai-editorial input::placeholder,.ai-editorial textarea::placeholder{color:var(--color-kumo-subtle)!important;opacity:1}
.ai-editorial input:focus,.ai-editorial textarea:focus,.ai-editorial select:focus{outline:2px solid var(--color-kumo-accent);outline-offset:1px}
.ai-editorial label{line-height:1.45;color:var(--color-kumo-default)}
.ai-editorial p{line-height:1.6}
.ai-editorial button[style*="var(--kumo-button-primary"]{background:var(--color-kumo-brand)!important;color:white!important;border-color:var(--color-kumo-brand)!important}
.ai-editorial button{max-width:100%;transition:filter .15s ease,transform .15s ease}
.ai-editorial button:hover:not(:disabled){filter:brightness(1.08)}
.ai-editorial button:focus-visible{outline:2px solid var(--color-kumo-accent);outline-offset:2px}
.ai-editorial .ai-main-tab-gap{height:18px}
.ai-editorial .ai-integration-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px 24px;align-items:start}
.ai-editorial .ai-integration-grid>h2,.ai-editorial .ai-integration-grid>p:first-of-type{grid-column:1/-1}.ai-editorial .ai-integration-grid>p{margin:5px 0;min-width:0;overflow-wrap:anywhere}
.ai-editorial .ai-operations-shell{display:grid;gap:16px;min-width:0}
.ai-editorial .ai-ops-navigation-card{border:1px solid var(--color-kumo-line);border-radius:8px;background:var(--color-kumo-elevated);padding:12px;min-width:0;overflow-x:auto}
.ai-editorial .ai-ops-navigation-card [role=tablist]{max-width:100%;overflow-x:auto}
.ai-editorial .ai-ops-content-card{min-width:0}
.ai-editorial a{color:var(--color-kumo-accent)}
@media(max-width:760px){
 .ai-editorial{padding:16px!important}
 .ai-editorial .ai-integration-grid{grid-template-columns:minmax(0,1fr)}
 .ai-editorial [style*=grid-template-columns]{grid-template-columns:minmax(0,1fr)!important}
 .ai-editorial header{align-items:flex-start!important}
 .ai-editorial header>div:last-child{justify-items:start!important;width:100%}
 .ai-editorial header>div:last-child>span{text-align:left!important}
 .ai-editorial [role=tablist]{max-width:100%;overflow-x:auto;white-space:nowrap}
 .ai-editorial form{min-width:0}
 .ai-editorial button{min-height:36px}
}
@media(max-width:420px){.ai-editorial{padding:12px!important}.ai-editorial h1{font-size:1.45rem}}`}</style>
    <header style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
      <div><h1 style={{fontSize:28,fontWeight:750,margin:0}}>AI Editorial</h1><p style={muted}>Plan, analyse and prepare search-focused articles. Drafts stay unpublished until reviewed.</p></div>
      <div style={{display:"grid",justifyItems:"end",gap:10}}><button type="button" onClick={()=>void loadStatus()} disabled={refreshing} style={{...button,display:"inline-flex",alignItems:"center",gap:8}}><svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 7v5h-5"/><path d="M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.6-2L20 12M4 12l2.8 5a7 7 0 0 0 11.6-2"/></svg>{refreshing?"Refreshing…":"Refresh status"}</button><span style={{...muted,textAlign:"right",maxWidth:240}}>Updates integration health and the next scheduled run.</span></div>
    </header>
    <div style={{marginBottom:16}}><p style={{...muted,margin:0}}>WORKSPACE <span aria-hidden="true">·</span> Manage your editorial workflow from one place</p></div>
    <Tabs variant="underline" value={activeTab} onValueChange={setActiveTab} tabs={[
      {value:"overview",label:"Overview"},
      {value:"seo",label:"SEO Optimiser"},
      {value:"operations",label:"Editorial Operations"},
      {value:"draft",label:"Generate Draft"}
    ]}/>
    <div className="ai-main-tab-gap" aria-hidden="true" />
    <div hidden={activeTab!=="overview"}><div style={panel}><div className="ai-integration-grid">
      <h2>Integration status</h2><p style={muted}>Check connected services, usage limits and your daily draft schedule.</p>
      <p style={muted}>Workers AI uses models available on the Workers Free plan. The workflow's internal budget is limited to 1,000 neurons per day, below the free allocation of 10,000 neurons per day.</p>
      <p>Automation schedule: {status?.dailyAutomation?.enabled?"Active daily at "+status.dailyAutomation.time+" WIB":"Not active"}</p>
      <div style={{display:"flex",alignItems:"end",gap:10,flexWrap:"wrap",margin:"12px 0"}}>
        <label htmlFor="ai-editorial-schedule-time" style={{display:"grid",gap:5,fontWeight:600}}>Draft generation time (WIB)
          <input id="ai-editorial-schedule-time" type="time" value={scheduleTime} onChange={(event)=>setScheduleTime(event.target.value)} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:"9px 10px",background:"var(--kumo-panel, light-dark(#fff, #202832))",color:"light-dark(#17212b, #f3f6fa)",colorScheme:"light dark"}}/>
        </label>
        <button type="button" onClick={()=>void saveSchedule()} disabled={savingSchedule||!/^([01]\d|2[0-3]):[0-5]\d$/.test(scheduleTime)} style={{...button,cursor:savingSchedule?"wait":"pointer"}}>{savingSchedule?"Saving...":"Save schedule"}</button>
      </div>
      <p style={muted}>Time zone: Asia/Jakarta (WIB). Changes take effect on the next scheduled run.</p>
      {status?.dailyAutomation?.nextRunAt?<p style={muted}>Next scheduled run: {new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.nextRunAt))} WIB</p>:null}
      {status?.dailyAutomation?.lastRunAt?<p style={muted}>Last run: {new Intl.DateTimeFormat("en-US",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.lastRunAt))} WIB</p>:null}
      <p>Cloudflare API: {status?.cloudflareTokenReady?"Ready":"Not configured"}</p>
      <p>Workers AI model access: {status?.aiModelsReady?"Verified":"Not verified"}</p>
      {!status?.aiModelsReady&&status?.modelCheckError?<p role="alert" style={{color:"#b91c1c"}}>{status.modelCheckError}</p>:null}
      <p>Cloudinary: {status?.cloudinary?.plan??"Not verified"} {status?.cloudinary?"("+status.cloudinary.usedCredits+" / "+status.cloudinary.limitCredits+" credits)":" "}</p>
      {!status?.cloudinaryReady?<p role="alert" style={{color:"#b91c1c"}}>Cloudinary uploads are disabled until the Free plan and credit limit can be verified with a 5-credit safety buffer.</p>:null}
      <p>Text model: <code>{status?.textModel??"Checking..."}</code></p>
      <p>Image model: <code>{status?.imageModel??"Checking..."}</code></p>
      <p style={muted}>Workflow usage today: {status?.freeTier?.usedNeurons??0} / {status?.freeTier?.appSafetyBudgetNeurons??1000} neurons.</p>
      <p style={muted}>Estimated account-wide Workers AI usage today: {status?.freeTier?.accountNeuronsToday===null||status?.freeTier?.accountNeuronsToday===undefined?"Not verified":status.freeTier.accountNeuronsToday+" neurons"}; remaining free allocation: {status?.freeTier?.remainingNeurons===null||status?.freeTier?.remainingNeurons===undefined?"-":status.freeTier.remainingNeurons+" neurons"}.</p>
      {!status?.freeTier?.usageVerified?<p role="alert" style={{color:"#b91c1c"}}>Draft generation is locked until account usage can be verified. {status?.freeTier?.usageError??"Check the Account Analytics Read permission on the existing Cloudflare token."}</p>:null}
      {status?.freeTier?.accountNeuronsToday!==null&&status?.freeTier?.accountNeuronsToday!==undefined&&status.freeTier.accountNeuronsToday>(status.freeTier.maxAccountUsageBeforeRunNeurons??7000)?<p role="alert" style={{color:"#92400e"}}>The account's safe usage threshold has been reached. Inference is disabled to protect the free allocation.</p>:null}
      <p style={muted}>The system selects a topic from the evergreen editorial queue, checks for potential title/slug duplicates, and prepares at most one draft per day at your selected time. Articles remain unpublished drafts, require fact-checking, and are never published automatically.</p>
    </div></div></div>
    <div hidden={activeTab!=="seo"}><section style={panel}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>SEO Optimiser & Content Intelligence</h2>
      <p style={muted}>Analyse an article before publication. The analysis uses local content checks and the existing published EmDash library. It does not call an AI model or create or modify content.</p>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",gap:12}}>
        <label style={{display:"grid",gap:5,fontWeight:600}}>Article title
          <input value={seoInput.title} onChange={(event)=>setSeoInput((v)=>({...v,title:event.target.value}))} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, light-dark(#fff, #202832))",color:"light-dark(#17212b, #f3f6fa)",colorScheme:"light dark"}}/>
        </label>
        <label style={{display:"grid",gap:5,fontWeight:600}}>Primary keyword
          <input value={seoInput.primaryKeyword} onChange={(event)=>setSeoInput((v)=>({...v,primaryKeyword:event.target.value}))} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
        <label style={{display:"grid",gap:5,fontWeight:600}}>SEO title
          <input value={seoInput.metaTitle} onChange={(event)=>setSeoInput((v)=>({...v,metaTitle:event.target.value}))} placeholder="Leave blank to use the article title" style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
        <label style={{display:"grid",gap:5,fontWeight:600}}>Secondary keywords
          <input value={seoInput.secondaryKeywords} onChange={(event)=>setSeoInput((v)=>({...v,secondaryKeywords:event.target.value}))} placeholder="Separate keywords with commas" style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
        <label style={{display:"grid",gap:5,fontWeight:600}}>Featured image alt text
          <input value={seoInput.imageAlt} onChange={(event)=>setSeoInput((v)=>({...v,imageAlt:event.target.value}))} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
      </div>
      <label style={{display:"grid",gap:5,fontWeight:600,marginTop:12}}>Meta description
        <textarea value={seoInput.metaDescription} onChange={(event)=>setSeoInput((v)=>({...v,metaDescription:event.target.value}))} rows={3} style={{width:"100%",boxSizing:"border-box",border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
      </label>
      <label style={{display:"grid",gap:5,fontWeight:600,marginTop:12}}>Article content (plain text or Markdown)
        <textarea value={seoInput.content} onChange={(event)=>setSeoInput((v)=>({...v,content:event.target.value}))} rows={8} placeholder="Paste the article content you want to analyse..." style={{width:"100%",boxSizing:"border-box",border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:9,background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
      </label>
      <button type="button" onClick={()=>void analyzeContent()} disabled={analyzing||!seoInput.title.trim()||!seoInput.primaryKeyword.trim()||!seoInput.content.trim()} style={{...button,marginTop:12,cursor:analyzing?"wait":"pointer"}}>{analyzing?"Analysing content...":"Analyse SEO & content opportunities"}</button>
      {seoAnalysis?<div style={{marginTop:18}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
          <strong>SEO readiness score</strong><strong style={{fontSize:28}}>{seoAnalysis.score}/100</strong>
        </div>
        <div style={{height:8,background:"var(--kumo-panel, #e5e7eb)",borderRadius:99,overflow:"hidden",margin:"8px 0 14px"}}><div style={{height:"100%",width:seoAnalysis.score+"%",background:seoAnalysis.score>=80?"#16a34a":seoAnalysis.score>=60?"#d97706":"#dc2626"}}/></div>
        <p style={muted}>{seoAnalysis.wordCount} words · {seoAnalysis.headingCount} headings · {seoAnalysis.corpus?.publishedArticles??0} published articles analysed</p>
        <h3>Suggested SEO metadata</h3>
        <div style={{border:"1px solid var(--kumo-border, #d1d5db)",borderRadius:8,padding:12,marginBottom:12}}>
          <strong>Suggested SEO title</strong>
          <p>{seoAnalysis.suggestedMetaTitle||"No suggestion available."}</p>
          <button type="button" onClick={()=>setSeoInput((v)=>({...v,metaTitle:seoAnalysis.suggestedMetaTitle||v.metaTitle}))} style={{...button,cursor:"pointer"}}>Use suggested title</button>
          <strong style={{display:"block",marginTop:12}}>Suggested meta description</strong>
          <p>{seoAnalysis.suggestedMetaDescription||"Add article content to generate a suggestion."}</p>
          <button type="button" onClick={()=>setSeoInput((v)=>({...v,metaDescription:seoAnalysis.suggestedMetaDescription||v.metaDescription}))} style={{...button,cursor:"pointer"}}>Use suggested description</button>
        </div>
        {seoAnalysis.secondaryKeywordCoverage?.length?<><h3>Secondary keyword coverage</h3><ul>{seoAnalysis.secondaryKeywordCoverage.map((item:any)=><li key={item.keyword}>{item.found?"✓":"○"} {item.keyword}: {item.found?"Found in article":"Not found in article"}</li>)}</ul></>:null}
        <h3>SEO checks</h3>
        <ul>{seoAnalysis.checks?.map((check:any)=><li key={check.key} style={{marginBottom:6}}><strong>{check.passed?"✓":"○"} {check.label}:</strong> {check.detail}</li>)}</ul>
        <h3>Internal link recommendations</h3>
        {seoAnalysis.internalLinks?.length?<ul>{seoAnalysis.internalLinks.map((item:any)=><li key={item.slug}><a href={item.url}>{item.title}</a> · {item.score}% topic similarity · suggested anchor: “{item.anchorText}”</li>)}</ul>:<p style={muted}>No strong related articles found in the analysed library.</p>}
        <h3>Internal links needing verification</h3>
        {seoAnalysis.brokenInternalLinks?.length?<ul>{seoAnalysis.brokenInternalLinks.map((item:any)=><li key={item.href}><code>{item.path}</code> {item.anchorText?("(“"+item.anchorText+"”)"):""} · {item.reason}</li>)}</ul>:<p style={muted}>No unresolved internal links detected in the available content sample.</p>}
        <h3>Potential orphaned content</h3>
        {seoAnalysis.orphanedContent?.length?<ul>{seoAnalysis.orphanedContent.slice(0,8).map((item:any)=><li key={item.slug}><a href={item.url}>{item.title}</a></li>)}</ul>:<p style={muted}>No orphaned articles detected in the available content sample.</p>}
        <h3>Keyword clusters</h3>
        {seoAnalysis.keywordClusters?.length?<ul>{seoAnalysis.keywordClusters.slice(0,8).map((item:any)=><li key={item.cluster}><strong>{item.cluster}</strong> · {item.keywords.join(", ")} · {item.supportingArticles} supporting articles</li>)}</ul>:<p style={muted}>Not enough recurring phrases to form keyword clusters.</p>}
        <h3>Topic opportunities</h3>
        {seoAnalysis.topicSuggestions?.length?<ul>{seoAnalysis.topicSuggestions.slice(0,8).map((item:any)=><li key={item.topic}><strong>{item.topic}</strong> · appears across {item.supportingArticles} published articles</li>)}</ul>:<p style={muted}>No recurring topic gaps detected yet.</p>}
        <h3>Possible keyword overlap</h3>
        {seoAnalysis.cannibalization?.length?<ul>{seoAnalysis.cannibalization.map((item:any)=><li key={item.slug}><a href={item.url}>{item.title}</a> · {item.score}% overlap</li>)}</ul>:<p style={muted}>No strong keyword overlap detected in the available content sample.</p>}
        <p style={muted}>Scores and similarity are heuristic editorial signals, not Google ranking predictions. Results cover the first 100 posts and 100 pages returned by EmDash.</p>
      </div>:null}
    </section></div>
    <div hidden={activeTab!=="operations"}><EditorialOperationsPanel /></div>
    <div hidden={activeTab!=="draft"}><form onSubmit={submit} style={panel}>
      <label htmlFor="ai-editorial-brief" style={{display:"block",fontWeight:650,marginBottom:8}}>SEO brief (JSON)</label>
      <p style={muted}>Paste summarized GSC and GA4 data, the primary keyword, search intent, existing content URLs, and trusted source URLs. Use aggregated data, not visitors' personal information.</p>
      <textarea id="ai-editorial-brief" value={brief} onChange={(event)=>setBrief(event.target.value)} rows={22} spellCheck={false}
        style={{width:"100%",boxSizing:"border-box",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:13,lineHeight:1.5,border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:12,background:"var(--kumo-panel, #fff)",color:"inherit"}} />
      <div style={{display:"flex",alignItems:"center",gap:12,marginTop:12,flexWrap:"wrap"}}>
        <button type="submit" disabled={loading||!status?.ready} style={button}>{loading?"Generating article and image...":"Generate article draft"}</button>
        <span style={muted}>No automatic publishing. Articles are created as drafts.</span>
      </div>
    </form></div>
    {error?<p role="alert" style={{color:"#b91c1c",...panel}}>{error}</p>:null}
    {notice?<p style={{...panel,...muted}}>Potentially overlapping content: {notice}</p>:null}
    {result?<section style={panel}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>Draft created successfully</h2>
      <p><strong>{result.title}</strong></p>
      <p>Status: {result.status}. Estimated usage: {result.estimatedNeurons} neurons.</p>
      {result.needsFactCheck?<p role="status" style={{color:"#92400e"}}>Fact-checking and source verification are required before publication.</p>:null}
      {result.imageUrl?<img src={result.imageUrl} alt={result.title} style={{display:"block",width:"100%",maxWidth:560,height:"auto",borderRadius:10,margin:"12px 0"}}/>:null}
      <a href={result.adminPath}>Open draft in EmDash</a>
    </section>:null}
  </section>;
}
