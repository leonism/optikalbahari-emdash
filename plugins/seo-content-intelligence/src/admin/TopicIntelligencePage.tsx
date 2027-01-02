import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Badge, Button, Input, InputArea, Tabs } from "@cloudflare/kumo";
import { ArrowsClockwiseIcon, MagnifyingGlassIcon, FloppyDiskIcon, CheckCircleIcon, FileTextIcon, SparkleIcon } from "@phosphor-icons/react";

type Proposal={id:string;title:string;primaryKeyword:string;category:string;status:"proposed"|"approved"|"rejected";secondaryKeywords:string[];opportunityScore:number;rationale:string[];evidence:{analysedContent:number;closestMatches:Array<{title:string;slug:string;similarity:number}>;demandEvidence:string;searchSignals?:{clicks:number;impressions:number;ctrPercent:number;averagePosition:number}|null}};
type Strategy={businessFocus:string;audience:string;categories:string[];focusKeywords:string[];seedTopics:Array<{title:string;primaryKeyword:string;category:string}>;searchDemand:Array<{keyword:string;clicks:number;impressions:number;ctrPercent:number;averagePosition:number}>;excludedTopics:string[];approvalMode:"manual"|"automatic";minimumOpportunityScore:number;maximumProposals:number};
const muted:React.CSSProperties={color:"var(--color-kumo-subtle)",fontSize:13};
const panel:React.CSSProperties={border:"1px solid var(--color-kumo-line)",borderRadius:10,padding:16,background:"var(--color-kumo-elevated)",minWidth:0};
async function request(path:string,body?:unknown){
 const response=await apiFetch("/_emdash/api/plugins/seo-content-intelligence/"+path,{method:body===undefined?"GET":"POST",headers:body===undefined?{Accept:"application/json"}:{"Content-Type":"application/json"},...(body===undefined?{}:{body:JSON.stringify(body)})});
 const payload=await response.json() as any,data=payload?.data??payload;
 if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||payload?.error?.message||"Request failed.");
 return data;
}
const emptyStrategy:Strategy={businessFocus:"",audience:"",categories:[],focusKeywords:[],seedTopics:[],searchDemand:[],excludedTopics:[],approvalMode:"manual",minimumOpportunityScore:55,maximumProposals:20};
export function TopicIntelligencePage(){
 const [tab,setTab]=React.useState("existing"),[strategy,setStrategy]=React.useState<Strategy>(emptyStrategy),[proposals,setProposals]=React.useState<Proposal[]>([]),[inventory,setInventory]=React.useState<any[]>([]),[inventoryCount,setInventoryCount]=React.useState(0),[loading,setLoading]=React.useState(true),[busy,setBusy]=React.useState(false),[error,setError]=React.useState(""),[notice,setNotice]=React.useState(""),[analysis,setAnalysis]=React.useState<any>(null),[selected,setSelected]=React.useState<any>(null);
 const [categoriesText,setCategoriesText]=React.useState(""),[keywordsText,setKeywordsText]=React.useState(""),[seedsText,setSeedsText]=React.useState(""),[searchDemandText,setSearchDemandText]=React.useState(""),[excludedText,setExcludedText]=React.useState("");
 const [editing,setEditing]=React.useState<string|null>(null);
 async function load(){
  setLoading(true);setError("");
  try{
   const [settings,topics,content]=await Promise.all([request("settings"),request("proposals"),request("inventory")]);
   const s={...emptyStrategy,...settings.settings};
   setStrategy(s);setCategoriesText(s.categories.join("\n"));setKeywordsText(s.focusKeywords.join("\n"));setSeedsText(s.seedTopics.map(x=>[x.title,x.primaryKeyword,x.category].join(" | ")).join("\n"));setSearchDemandText((s.searchDemand??[]).map(x=>[x.keyword,x.clicks,x.impressions,x.ctrPercent,x.averagePosition].join(" | ")).join("\n"));setExcludedText(s.excludedTopics.join("\n"));
   setProposals(topics.proposals??[]);setInventory(content.items??[]);setInventoryCount(content.published??0);
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setLoading(false);}
 }
 React.useEffect(()=>{void load();},[]);
 async function saveStrategy(){
  setBusy(true);setError("");setNotice("");
  try{
   const seeds=seedsText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(x=>x[0]&&x[1]).map(x=>({title:x[0],primaryKeyword:x[1],category:x[2]||"Umum"}));
   const data=await request("settings/save",{...strategy,categories:categoriesText.split("\n").map(x=>x.trim()).filter(Boolean),focusKeywords:keywordsText.split("\n").map(x=>x.trim()).filter(Boolean),seedTopics:seeds,searchDemand:searchDemandText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(x=>x[0]&&x.length>=5).map(x=>({keyword:x[0],clicks:Number(x[1]),impressions:Number(x[2]),ctrPercent:Number(x[3]),averagePosition:Number(x[4])})),excludedTopics:excludedText.split("\n").map(x=>x.trim()).filter(Boolean)});
   setStrategy(data.settings);setNotice("Topic strategy saved and verified.");return true;
  }catch(e){setError(e instanceof Error?e.message:String(e));return false;}finally{setBusy(false);}
 }
 async function syncApproved(items:Proposal[]){
  const approved=items.filter(x=>x.status==="approved");
  const data=await apiFetch("/_emdash/api/plugins/ai-editorial/topic-queue/import",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topics:approved.map(x=>({id:x.id,topic:x.title,primaryKeyword:x.primaryKeyword,secondaryKeywords:x.secondaryKeywords??[],category:x.category,opportunityScore:x.opportunityScore,rationale:x.rationale}))})});
  const payload=await data.json() as any,result=payload?.data??payload;
  if(!data.ok||payload?.success===false||result?.ok===false)throw new Error(result?.error||"Approved topics could not be transferred to AI Editorial.");
  return Number(result.imported??0)+Number(result.updated??0);
 }
 async function discover(){
  setBusy(true);setError("");setNotice("");
  try{
   const saved=await saveStrategy();if(!saved)return;
   const data=await request("discover",{});
   setProposals(data.proposals??[]);
   const count=await syncApproved(data.createdProposals??[]);
   setNotice((data.created??0)+" topic proposal(s) created from configured seed topics and focus keywords. "+(count??0)+" approved topic(s) synced to AI Editorial.");
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 async function removeFromEditorialQueue(id:string){
  const response=await apiFetch("/_emdash/api/plugins/ai-editorial/topic-queue/remove",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({id,source:"seo-content-intelligence"})});
  const payload=await response.json() as any,data=payload?.data??payload;
  if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||"The topic was updated, but its execution-queue entry could not be removed.");
 }
 async function updateProposal(item:Proposal,patch:Partial<Proposal>){
  setBusy(true);setError("");setNotice("");
  try{
   const data=await request("proposal/save",{...item,...patch});setProposals(data.proposals??[]);
   if(data.proposal?.status==="approved")await syncApproved([data.proposal]);
   else await removeFromEditorialQueue(data.proposal?.id??item.id);
   setNotice(data.proposal?.status==="approved"?"Topic approved and sent to the AI Editorial execution queue.":"Topic updated.");
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 async function analyseExisting(item:any){
  setBusy(true);setError("");setAnalysis(null);setSelected(item);
  try{const data=await request("analyze-existing",{id:item.id,slug:item.slug});setAnalysis(data.analysis);}
  catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 const field=(label:string,help:string,value:string,onChange:(v:string)=>void,rows=3)=><label style={{display:"grid",gap:6}}><strong>{label}</strong><span style={muted}>{help}</span><InputArea value={value} rows={rows} onChange={(e:any)=>onChange(e.target.value)}/></label>;
 return <section style={{maxWidth:1120,margin:"0 auto",padding:24,color:"var(--color-kumo-default)",display:"grid",gap:18}}>
  <header style={{display:"flex",justifyContent:"space-between",alignItems:"center",gap:16,flexWrap:"wrap"}}>
   <div><h1 style={{fontSize:28,fontWeight:700,margin:0}}>SEO &amp; Content Intelligence</h1><p style={muted}>Understand what to improve, discover what to create, and keep every editorial recommendation explainable.</p></div>
   <Button variant="secondary" size="sm" icon={ArrowsClockwiseIcon} loading={loading} onClick={()=>void load()}>Refresh workspace</Button>
  </header>
  {error&&<div role="alert" style={{...panel,color:"var(--color-kumo-danger)"}}>{error}</div>}
  {notice&&<div role="status" style={panel}>{notice}</div>}
  <Tabs variant="underline" value={tab} onValueChange={setTab} tabs={[{value:"existing",label:"Existing Content"},{value:"new",label:"New Content"}]}/>
  {loading?<div style={{display:"grid",gap:12}}>{[1,2,3].map(i=><div key={i} style={{...panel,height:78,opacity:.55}}/> )}</div>:tab==="existing"?<div style={{display:"grid",gap:14}}>
   <div style={panel}><h2 style={{margin:"0 0 6px"}}>Content inventory</h2><p style={muted}>Published posts and pages are included. Reviews and unpublished drafts are excluded. {inventoryCount} published items were found in the available inventory sample.</p></div>
   {inventory.length===0?<div style={panel}>No published posts or pages were returned. Refresh after checking content access.</div>:inventory.map(item=><article key={item.id||item.slug} style={{...panel,display:"flex",alignItems:"center",justifyContent:"space-between",gap:16,flexWrap:"wrap"}}>
    <div style={{minWidth:0}}><strong>{item.title}</strong><div style={muted}>/{item.slug}/ · {item.updatedAt?new Date(item.updatedAt).toLocaleDateString():"Published content"}</div></div>
    <Button size="sm" variant="secondary" icon={MagnifyingGlassIcon} loading={busy&&selected?.id===item.id} onClick={()=>void analyseExisting(item)}>Analyse content</Button>
   </article>)}
   {analysis&&<div style={panel}><h2 style={{marginTop:0}}>Analysis: {selected?.title}</h2><p style={muted}>Editorial heuristic score, not a Google ranking prediction.</p><strong style={{fontSize:28}}>{analysis.score}/100</strong><div style={{display:"grid",gap:8,marginTop:12}}>{(analysis.checks??[]).map((check:any)=><div key={check.key} style={{display:"flex",justifyContent:"space-between",gap:12,borderTop:"1px solid var(--color-kumo-line)",paddingTop:8}}><span>{check.label}</span><Badge color={check.passed?"green":"yellow"}>{check.passed?"Good":"Review"}</Badge></div>)}</div>{(analysis.checks??[]).some((check:any)=>!check.passed)&&<div><h3>Recommended improvements</h3><ul style={{paddingLeft:20}}>{analysis.checks.filter((check:any)=>!check.passed).map((check:any)=><li key={check.key} style={muted}>{check.detail}</li>)}</ul></div>}{(analysis.topicSuggestions??[]).length>0&&<div><h3>Related content opportunities</h3>{analysis.topicSuggestions.map((x:any,i:number)=><p key={i}>{x.title??x.topic??String(x)}</p>)}</div>}</div>}
  </div>:<div style={{display:"grid",gap:16}}>
   <div style={panel}><div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><div><h2 style={{margin:"0 0 6px"}}>Topic strategy</h2><p style={muted}>Configure the inputs that drive topic proposals. Discovery uses your seed topics and focus keywords, compares them with published posts and pages, and explains its content-fit score.</p></div><Badge variant="secondary">Strategy owned here</Badge></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16}}>
     {field("Business focus","Describe products, services, expertise, locations and editorial priorities.",strategy.businessFocus,v=>setStrategy({...strategy,businessFocus:v}),4)}
     {field("Target audience","Who should benefit from this content?",strategy.audience,v=>setStrategy({...strategy,audience:v}),4)}
     {field("Topic categories","One category per line.",categoriesText,setCategoriesText,4)}
     {field("Focus keywords","One keyword per line. These become candidate topics.",keywordsText,setKeywordsText,5)}
     {field("Seed topics","The 30 starter ideas were carried over from the previous evergreen editorial plan. They are research inputs only, not approved or queued articles. Edit or remove them freely. Format: Article title | primary keyword | category.",seedsText,setSeedsText,5)}
     {field("Search Console query evidence","Optional manual paste from a Search Console export. One per line: query | clicks | impressions | CTR percent | average position. Use one consistent reporting period.",searchDemandText,setSearchDemandText,5)}
     {field("Excluded topics","Topics or phrases the discovery process must not propose.",excludedText,setExcludedText,4)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16,alignItems:"end"}}>
     <label style={{display:"grid",gap:6}}><strong>Approval policy</strong><span style={muted}>Manual review or auto-approve eligible proposals.</span><select value={strategy.approvalMode} onChange={e=>setStrategy({...strategy,approvalMode:e.target.value as any})} style={{padding:10,borderRadius:8,background:"var(--color-kumo-elevated)",color:"inherit"}}><option value="manual">Require editorial approval</option><option value="automatic">Automatically approve</option></select></label>
     <label style={{display:"grid",gap:6}}><strong>Minimum opportunity score</strong><span style={muted}>0 to 100, based on business fit and content gap.</span><Input type="number" min={0} max={100} value={String(strategy.minimumOpportunityScore)} onChange={(e:any)=>setStrategy({...strategy,minimumOpportunityScore:Number(e.target.value)})}/></label>
     <label style={{display:"grid",gap:6}}><strong>Maximum proposals</strong><span style={muted}>Maximum topics created per discovery run.</span><Input type="number" min={1} max={50} value={String(strategy.maximumProposals)} onChange={(e:any)=>setStrategy({...strategy,maximumProposals:Number(e.target.value)})}/></label>
    </div>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}><Button icon={FloppyDiskIcon} loading={busy} onClick={()=>void saveStrategy()}>Save strategy</Button><Button variant="secondary" icon={SparkleIcon} loading={busy} onClick={()=>void discover()}>Discover topic opportunities</Button></div>
   </div>
   <div style={panel}><h2 style={{margin:"0 0 6px"}}>Topic proposals</h2><p style={muted}>Review the reason, closest existing-content matches and evidence limitations before approving a topic. Approval sends it to AI Editorial's execution queue.</p>
    {proposals.length===0?<p style={muted}>No proposals yet. Configure your focus keywords or seed topics, then run discovery.</p>:proposals.map(item=><article key={item.id} style={{borderTop:"1px solid var(--color-kumo-line)",padding:"14px 0",display:"grid",gap:8}}>
     {editing===item.id?<><Input value={item.title} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,title:e.target.value}:x))}/><Input value={item.primaryKeyword} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,primaryKeyword:e.target.value}:x))}/><Input value={item.category} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,category:e.target.value}:x))}/><Input value={(item.secondaryKeywords??[]).join(", ")} placeholder="Secondary keywords, separated by commas" onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,secondaryKeywords:e.target.value.split(",").map((v:string)=>v.trim()).filter(Boolean)}:x))}/><div style={{display:"flex",gap:8}}><Button size="sm" onClick={()=>{void updateProposal(item,{});setEditing(null)}}>Save</Button><Button size="sm" variant="secondary" onClick={()=>setEditing(null)}>Cancel</Button></div></>:<><div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><strong>{item.title}</strong><Badge variant={item.status==="approved"?"success":item.status==="rejected"?"error":"secondary"}>{item.status}</Badge></div><div style={muted}>Keyword: {item.primaryKeyword} · {item.category}{item.secondaryKeywords?.length?" · Secondary: "+item.secondaryKeywords.join(", "):""} · Opportunity score: {item.opportunityScore}/100</div><ul style={{margin:"4px 0",paddingLeft:20}}>{item.rationale.map((reason,i)=><li key={i} style={muted}>{reason}</li>)}</ul>{item.evidence.closestMatches?.length>0&&<div style={muted}>Closest existing content: {item.evidence.closestMatches.map(x=>x.title+" ("+x.similarity+"%)").join("; ")}</div>}<div style={muted}>{item.evidence.searchSignals?`Search Console evidence: ${item.evidence.searchSignals.clicks} clicks · ${item.evidence.searchSignals.impressions} impressions · ${item.evidence.searchSignals.ctrPercent}% CTR · average position ${item.evidence.searchSignals.averagePosition}.`:"No matching Search Console evidence supplied. This score does not represent search volume, traffic potential or ranking probability."}</div><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><Button size="sm" variant="secondary" onClick={()=>setEditing(item.id)}>Edit</Button>{item.status!=="approved"&&<Button size="sm" icon={CheckCircleIcon} onClick={()=>void updateProposal(item,{status:"approved"})}>Approve and queue</Button>}{item.status!=="rejected"&&<Button size="sm" variant="secondary" onClick={()=>void updateProposal(item,{status:"rejected"})}>Reject</Button>}</div></>}
    </article>)}
   </div>
  </div>}
 </section>;
}
