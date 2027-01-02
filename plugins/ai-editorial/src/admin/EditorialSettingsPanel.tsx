import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Button, Badge, Tabs } from "@cloudflare/kumo";
import { CheckCircleIcon, GearIcon, FloppyDiskIcon, WarningCircleIcon, CalendarBlankIcon, ArticleIcon, ChatCircleTextIcon, MagnifyingGlassIcon } from "@phosphor-icons/react";

type Settings = {
  dailyEnabled:boolean; articlesPerWeek:number; wordCountMin:number; wordCountTarget:number; wordCountMax:number;
  toneOfVoice:string; audience:string; articleType:string; searchIntent:string; researchDepth:"standard"|"deep";
  faqCount:number; includeFaq:boolean; includeSchema:boolean; includeInternalLinks:boolean; includeSourceResearch:boolean;
  useSearchConsole:boolean; useAnalytics:boolean; editorialGuardrails:string; trustedSourceUrls:string[];
};
const defaults:Settings = {
  dailyEnabled:true, articlesPerWeek:7, wordCountMin:1500, wordCountTarget:2000, wordCountMax:2500,
  toneOfVoice:"Profesional, berpengetahuan, edukatif, hangat, mudah dipahami, dan persuasif secara natural tanpa terdengar seperti iklan. Gunakan bahasa Indonesia yang luwes dan tidak terasa seperti terjemahan.",
  audience:"Konsumen Indonesia yang membutuhkan informasi tepercaya tentang kacamata, lensa, frame, dan kenyamanan penglihatan.",
  articleType:"Informational guide", searchIntent:"Informational", researchDepth:"deep", faqCount:5,
  includeFaq:true, includeSchema:true, includeInternalLinks:true, includeSourceResearch:true, useSearchConsole:true, useAnalytics:true,
  editorialGuardrails:"Utamakan akurasi dan manfaat nyata. Jangan mengarang statistik, harga, spesifikasi, kutipan, sumber, atau klaim medis. Bedakan fakta, rekomendasi, dan opini. Jangan mendiagnosis atau meresepkan. Hindari keyword stuffing, pengulangan, paragraf generik, dan promosi berlebihan. Setiap bagian harus memberi informasi baru dan praktis.", trustedSourceUrls:[]
};
const field:React.CSSProperties={display:"grid",gap:6,minWidth:0};
const label:React.CSSProperties={fontSize:13,fontWeight:600};
const input:React.CSSProperties={width:"100%",minHeight:38,border:"1px solid var(--color-kumo-line)",borderRadius:7,padding:"8px 10px",background:"var(--color-kumo-elevated)",color:"var(--color-kumo-default)",font:"inherit"};
const card:React.CSSProperties={border:"1px solid var(--color-kumo-line)",borderRadius:10,padding:16,background:"var(--color-kumo-elevated)",minWidth:0};
export function EditorialSettingsPanel(){
 const [value,setValue]=React.useState<Settings>(defaults),[activeSection,setActiveSection]=React.useState("automation"),[loading,setLoading]=React.useState(true),[saving,setSaving]=React.useState(false),[error,setError]=React.useState(""),[notice,setNotice]=React.useState("");
 const update=(key:keyof Settings,next:any)=>setValue(current=>({...current,[key]:next}));
 React.useEffect(()=>{void (async()=>{try{const r=await apiFetch("/_emdash/api/plugins/ai-editorial/settings");const p=await r.json() as any;const d=p?.data??p;if(!r.ok||p?.success===false||d?.ok===false)throw new Error(d?.error||"Unable to load editorial settings.");setValue({...defaults,...d.settings});}catch(e){setError(e instanceof Error?e.message:String(e));}finally{setLoading(false);}})();},[]);
 async function save(){setSaving(true);setError("");setNotice("");try{const r=await apiFetch("/_emdash/api/plugins/ai-editorial/settings/save",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(value)});const p=await r.json() as any;const d=p?.data??p;if(!r.ok||p?.success===false||d?.ok!==true)throw new Error(d?.error||"Settings were not saved.");const verify=await apiFetch("/_emdash/api/plugins/ai-editorial/settings");const vp=await verify.json() as any;const vd=vp?.data??vp;if(!verify.ok||vp?.success===false||JSON.stringify(vd?.settings)!==JSON.stringify(d.settings))throw new Error("Settings were accepted but could not be verified after reload.");setValue({...defaults,...vd.settings});setNotice("Editorial settings saved and verified.");}catch(e){setError(e instanceof Error?e.message:String(e));}finally{setSaving(false);}}
 const toggle=(key:keyof Settings,title:string,description:string)=><label style={{display:"flex",gap:10,alignItems:"flex-start",cursor:"pointer"}}><input type="checkbox" checked={Boolean(value[key])} onChange={e=>update(key,e.target.checked)} /><span><strong>{title}</strong><br/><small style={{color:"var(--color-kumo-subtle)"}}>{description}</small></span></label>;
 return <section style={{display:"grid",gap:16}}>
  <header style={{display:"flex",gap:10,alignItems:"center"}}><GearIcon size={22}/><div><h2 style={{margin:0}}>Editorial settings</h2><p style={{margin:"4px 0 0",color:"var(--color-kumo-subtle)",fontSize:13}}>Set reusable defaults for daily automation and manual article generation. Article briefs can override these defaults.</p></div></header>
  <Tabs variant="underline" value={activeSection} onValueChange={setActiveSection} tabs={[{value:"automation",label:"Automation"},{value:"article",label:"Article length and format"},{value:"voice",label:"Writing voice and audience"},{value:"seo",label:"SEO and research controls"}]}/>
  {loading?<p>Loading settings…</p>:<>
   <div hidden={activeSection!=="automation"}><div style={card}><h3 style={{marginTop:0,display:"flex",alignItems:"center",gap:8}}><CalendarBlankIcon size={18}/> Automation</h3><div style={{display:"grid",gap:14}}>
    {toggle("dailyEnabled","Enable daily draft automation","Pause or resume automatic draft creation without removing the existing scheduler.")}
    <div style={{...field,maxWidth:260}}><span style={label}>Articles per week</span><select style={input} value={value.articlesPerWeek} onChange={e=>update("articlesPerWeek",Number(e.target.value))}>{[1,2,3,4,5,6,7].map(n=><option key={n} value={n}>{n} per week</option>)}</select><small style={{color:"var(--color-kumo-subtle)"}}>The scheduler will distribute eligible runs across the week.</small></div>
   </div></div></div>
   <div hidden={activeSection!=="article"}><div style={card}><h3 style={{marginTop:0,display:"flex",alignItems:"center",gap:8}}><ArticleIcon size={18}/> Article length and format</h3><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(150px,1fr))",gap:12}}>
    <label style={field}><span style={label}>Minimum words</span><input style={input} type="number" min={1000} max={5000} step={100} value={value.wordCountMin} onChange={e=>update("wordCountMin",Number(e.target.value))}/></label>
    <label style={field}><span style={label}>Target words</span><input style={input} type="number" min={1000} max={6000} step={100} value={value.wordCountTarget} onChange={e=>update("wordCountTarget",Number(e.target.value))}/></label>
    <label style={field}><span style={label}>Maximum words</span><input style={input} type="number" min={1000} max={6000} step={100} value={value.wordCountMax} onChange={e=>update("wordCountMax",Number(e.target.value))}/></label>
    <label style={field}><span style={label}>Article type</span><select style={input} value={value.articleType} onChange={e=>update("articleType",e.target.value)}>{["Informational guide","Buying guide","Brand comparison","Product comparison","How-to tutorial","Supporting article","Evergreen explainer"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label style={field}><span style={label}>Search intent</span><select style={input} value={value.searchIntent} onChange={e=>update("searchIntent",e.target.value)}>{["Informational","Commercial investigation","Transactional","Navigational","Mixed"].map(x=><option key={x}>{x}</option>)}</select></label>
    <label style={field}><span style={label}>Research depth</span><select style={input} value={value.researchDepth} onChange={e=>update("researchDepth",e.target.value)}><option value="standard">Standard</option><option value="deep">Deep research</option></select></label>
    <label style={field}><span style={label}>FAQ count</span><input style={input} type="number" min={0} max={10} value={value.faqCount} onChange={e=>update("faqCount",Number(e.target.value))}/></label>
   </div></div></div>
   <div hidden={activeSection!=="voice"}><div style={card}><h3 style={{marginTop:0,display:"flex",alignItems:"center",gap:8}}><ChatCircleTextIcon size={18}/> Writing voice and audience</h3><div style={{display:"grid",gap:12}}>
    <label style={field}><span style={label}>Tone of voice</span><textarea style={{...input,minHeight:100,resize:"vertical"}} value={value.toneOfVoice} onChange={e=>update("toneOfVoice",e.target.value)}/></label>
    <label style={field}><span style={label}>Target audience</span><textarea style={{...input,minHeight:76,resize:"vertical"}} value={value.audience} onChange={e=>update("audience",e.target.value)}/></label>
    <label style={field}><span style={label}>Editorial guardrails</span><textarea style={{...input,minHeight:100,resize:"vertical"}} value={value.editorialGuardrails} onChange={e=>update("editorialGuardrails",e.target.value)}/></label>
    <label style={field}><span style={label}>Trusted research source URLs</span><textarea style={{...input,minHeight:110,resize:"vertical"}} placeholder="https://www.aao.org/...\nhttps://www.who.int/..." value={value.trustedSourceUrls.join("\n")} onChange={e=>update("trustedSourceUrls",e.target.value.split("\n").map(v=>v.trim()).filter(Boolean) .slice(0,3))}/><small style={{color:"var(--color-kumo-subtle)"}}>Up to 3 HTTPS sources. These pages are fetched and used as research evidence for scheduled drafts when source research is enabled.</small></label>
   </div></div></div>
   <div hidden={activeSection!=="seo"}><div style={card}><h3 style={{marginTop:0,display:"flex",alignItems:"center",gap:8}}><MagnifyingGlassIcon size={18}/> SEO and research controls</h3><div style={{display:"grid",gap:14}}>
    {toggle("includeSourceResearch","Research source material","Retrieve and ground article claims in supplied or approved public sources.")}
    {toggle("useSearchConsole","Use Google Search Console insights","Use the latest imported Search Console page-performance snapshot in daily briefs, when available. Missing data is omitted, never fabricated.")}
    {toggle("useAnalytics","Use Google Analytics insights","Use the latest imported GA4 page-performance snapshot in daily briefs, when available. Missing data is omitted, never fabricated.")}
    {toggle("includeInternalLinks","Recommend internal links","Use the existing Optikal Bahari content library; never invent URLs.")}
    {toggle("includeFaq","Generate useful FAQs","Include reader questions only when they add distinct value.")}
    {toggle("includeSchema","Recommend structured data","Recommend appropriate schema types without claiming they have been deployed.")}
   </div></div></div>
   <div style={{display:"flex",gap:12,alignItems:"center",flexWrap:"wrap"}}><Button type="button" variant="primary" icon={FloppyDiskIcon} loading={saving} onClick={()=>void save()}>Save editorial settings</Button><Badge variant="secondary">Indonesian only</Badge>{notice?<span role="status" style={{color:"var(--color-kumo-success)"}}><CheckCircleIcon size={16}/> {notice}</span>:null}</div>
  </>}
  {error?<p role="alert" style={{color:"var(--color-kumo-danger)"}}><WarningCircleIcon size={16}/> {error}</p>:null}
 </section>;
}
