import * as React from "react";
import { ExistingContentWorkspace } from "./ExistingContentWorkspace.js";
// Shared legacy workspace UI; performance strategy is presented here under SEO & Content Intelligence ownership.
import { EditorialOperationsPanel } from "../../../ai-editorial/src/admin/EditorialOperationsPanel";
import { apiFetch } from "@emdash-cms/admin";
import { Badge, Button, Input, InputArea, Tabs } from "@cloudflare/kumo";
import { ArrowsClockwiseIcon, MagnifyingGlassIcon, FloppyDiskIcon, CheckCircleIcon, FileTextIcon, SparkleIcon } from "@phosphor-icons/react";

type Proposal={id:string;title:string;primaryKeyword:string;category:string;status:"proposed"|"approved"|"rejected";secondaryKeywords:string[];opportunityScore:number;rationale:string[];webSources?:Array<{title:string;url:string;snippet:string;query:string}>;searchIntent?:string;readerQuestion?:string;origin?:"ai"|"editor"|"web";briefStatus?:"not-created"|"draft"|"approved";contentBrief?:any;evidence:{analysedContent:number;closestMatches:Array<{title:string;slug:string;similarity:number}>;demandEvidence:string;searchSignals?:{clicks:number;impressions:number;ctrPercent:number;averagePosition:number}|null}};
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
   setStrategy(s);setCategoriesText(s.categories.join("\n"));setKeywordsText(s.focusKeywords.join("\n"));setSeedsText(s.seedTopics.map(x=>[x.title,x.primaryKeyword,x.category,x.secondaryKeywords?.join(", ")??"",x.searchIntent??"",x.readerQuestion??"",x.rationale??"",x.source??"editor"].join(" | ")).join("\n"));setSearchDemandText((s.searchDemand??[]).map(x=>[x.keyword,x.clicks,x.impressions,x.ctrPercent,x.averagePosition].join(" | ")).join("\n"));setExcludedText(s.excludedTopics.join("\n"));
   setProposals(topics.proposals??[]);setInventory(content.items??[]);setInventoryCount(content.published??0);
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setLoading(false);}
 }
 React.useEffect(()=>{void load();},[]);
 async function saveStrategy(){
  setBusy(true);setError("");setNotice("");
  try{
   const seeds=seedsText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(x=>x[0]&&x[1]).map(x=>({title:x[0],primaryKeyword:x[1],category:x[2]||"Umum",secondaryKeywords:x[3]?x[3].split(",").map(v=>v.trim()).filter(Boolean):[],searchIntent:x[4]||"",readerQuestion:x[5]||"",rationale:x[6]||"",source:x[7]==="ai"?"ai":"editor"}));
   const data=await request("settings/save",{...strategy,categories:categoriesText.split("\n").map(x=>x.trim()).filter(Boolean),focusKeywords:keywordsText.split("\n").map(x=>x.trim()).filter(Boolean),seedTopics:seeds,searchDemand:searchDemandText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(x=>x[0]&&x.length>=5).map(x=>({keyword:x[0],clicks:Number(x[1]),impressions:Number(x[2]),ctrPercent:Number(x[3]),averagePosition:Number(x[4])})),excludedTopics:excludedText.split("\n").map(x=>x.trim()).filter(Boolean)});
   setStrategy(data.settings);setNotice("Topic strategy saved and verified.");return true;
  }catch(e){setError(e instanceof Error?e.message:String(e));return false;}finally{setBusy(false);}
 }
 async function syncApproved(items:Proposal[]){
  const approved=items.filter(x=>x.status==="approved"&&x.briefStatus==="approved"&&x.contentBrief);
  const data=await apiFetch("/_emdash/api/plugins/ai-editorial/topic-queue/import",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({topics:approved.map(x=>({id:x.id,topic:x.title,primaryKeyword:x.primaryKeyword,secondaryKeywords:x.secondaryKeywords??[],category:x.category,opportunityScore:x.opportunityScore,rationale:x.rationale,sourceUrls:(x.webSources??[]).map(source=>source.url).slice(0,5),contentBrief:x.contentBrief}))})});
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
   setNotice((data.created??0)+" topic proposal(s) created from configured seed topics and focus keywords. "+(count??0)+" brief-approved topic(s) synced to AI Editorial.");
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 async function generateAiSuggestions(){
  setBusy(true);setError("");setNotice("");
  try{
   const response=await apiFetch("/_emdash/api/plugins/ai-editorial/topic-suggestions",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({businessFocus:strategy.businessFocus,audience:strategy.audience,categories:categoriesText.split("\n").map(x=>x.trim()).filter(Boolean),focusKeywords:keywordsText.split("\n").map(x=>x.trim()).filter(Boolean),existingTitles:inventory.map(x=>x.title).slice(0,80)})});
   const payload=await response.json() as any,data=payload?.data??payload;
   if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||"AI topic suggestions could not be generated.");
   const existing=seedsText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(row=>row[0]&&row[1]).map(row=>({title:row[0],primaryKeyword:row[1],category:row[2]||"Umum",secondaryKeywords:row[3]?row[3].split(",").map(v=>v.trim()).filter(Boolean):[],searchIntent:row[4]||"",readerQuestion:row[5]||"",rationale:row[6]||"",source:row[7]==="ai"?"ai":"editor"}));
   const generated=(data.suggestions??[]).map((item:any)=>({title:item.title,primaryKeyword:item.primaryKeyword,category:item.category||"Umum",secondaryKeywords:item.secondaryKeywords??[],searchIntent:item.searchIntent,readerQuestion:item.readerQuestion,rationale:item.rationale,source:"ai"}));
   const seen=new Set(existing.map(x=>x.primaryKeyword.toLocaleLowerCase("id")));
   const combined=[...existing,...generated.filter((x:any)=>!seen.has(String(x.primaryKeyword).toLocaleLowerCase("id")))];
   const nextStrategy={...strategy,categories:categoriesText.split("\n").map(x=>x.trim()).filter(Boolean),focusKeywords:keywordsText.split("\n").map(x=>x.trim()).filter(Boolean),seedTopics:combined,searchDemand:searchDemandText.split("\n").map(line=>line.split("|").map(x=>x.trim())).filter(x=>x[0]&&x.length>=5).map(x=>({keyword:x[0],clicks:Number(x[1]),impressions:Number(x[2]),ctrPercent:Number(x[3]),averagePosition:Number(x[4])})),excludedTopics:excludedText.split("\n").map(x=>x.trim()).filter(Boolean)};
   const saved=await request("settings/save",nextStrategy);setStrategy(saved.settings);setSeedsText(combined.map(x=>[x.title,x.primaryKeyword,x.category,x.secondaryKeywords?.join(", ")??"",x.searchIntent??"",x.readerQuestion??"",x.rationale??"",x.source??"editor"].join(" | ")).join("\n"));
   const discovered=await request("discover",{});
   setProposals(discovered.proposals??[]);
   setNotice((generated.length)+" AI-generated topic suggestion(s) added to your strategy. "+(discovered.created??0)+" new opportunity proposal(s) are ready for review. Estimated Workers AI usage: "+Number(data.neuronsUsed??0)+" neurons.");
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 async function researchAndDiscover(){
  setError("");setNotice("");
  const saved=await saveStrategy();if(!saved)return;
  setBusy(true);
  try{
   const queries=[...new Set([...keywordsText.split("\\n"),...seedsText.split("\\n").map(line=>line.split("|")[1]??"")].map(x=>x.trim()).filter(Boolean))].slice(0,5);
   if(!queries.length)throw new Error("Add at least one focus keyword or seed topic before researching the web.");
   const webResearch=[];
   for(const query of queries){webResearch.push(await request("research/search",{query}));}
   const usable=webResearch.filter(item=>item.sourceCount>0);
   if(!usable.length)throw new Error("The free web search returned no usable results. Check the query or try again later.");
   const data=await request("discover",{webResearch:usable});
   setProposals(data.proposals??[]);
   const queued=await syncApproved(data.createdProposals??[]);
   setNotice("Researched "+usable.length+" topic query(s) using free web search. "+(data.created??0)+" new proposal(s) created. "+(queued??0)+" approved briefs synced to AI Editorial.");
  }catch(e){setError(e instanceof Error?e.message:String(e));}finally{setBusy(false);}
 }
 async function approveBrief(item:Proposal){
  setBusy(true);setError("");setNotice("");
  try{
   const data=await request("brief/approve",{id:item.id});
   setProposals(data.proposals??[]);
   const count=await syncApproved([data.proposal]);
   setNotice("Content brief approved and "+count+" topic(s) sent to the AI Editorial execution queue.");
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
   const data=await request("proposal/save",{...item,...patch});
   if(data.proposal?.status==="approved"){
    const brief=await request("brief/generate",{id:data.proposal.id});
    if(item.briefStatus==="approved")await removeFromEditorialQueue(data.proposal.id);
    setProposals(brief.proposals??[]);
    setNotice("Opportunity approved. A content brief is ready for your review. It has not been sent to AI Editorial yet.");
   }else{
    setProposals(data.proposals??[]);
    await removeFromEditorialQueue(data.proposal?.id??item.id);
    setNotice("Topic updated.");
   }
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
  <Tabs variant="underline" value={tab} onValueChange={setTab} tabs={[{value:"existing",label:"Existing Content"},{value:"new",label:"New Content"},{value:"performance",label:"Performance & GEO"}]}/>
  {loading?<div style={{display:"grid",gap:12}}>{[1,2,3].map(i=><div key={i} style={{...panel,height:78,opacity:.55}}/> )}</div>:tab==="existing"?<ExistingContentWorkspace />:tab==="performance"?<div className="ai-editorial"><EditorialOperationsPanel mode="performance" /></div>:<div style={{display:"grid",gap:16}}>
   <div style={{...panel,display:"grid",gap:10}}><div><strong>Research pipeline</strong><p style={muted}>Use the website, free web search and AI suggestions together. Every opportunity remains editable and requires a reviewed content brief before it reaches AI Editorial.</p></div><div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(190px,1fr))",gap:10}}><div><Badge variant="success">Available</Badge><strong style={{display:"block",marginTop:6}}>Existing website content</strong><span style={muted}>Published posts and pages are compared for topic overlap and content gaps.</span></div><div><Badge variant="success">Available</Badge><strong style={{display:"block",marginTop:6}}>Free web research</strong><span style={muted}>DuckDuckGo search results provide source links and topic signals.</span></div><div><Badge variant="success">Available</Badge><strong style={{display:"block",marginTop:6}}>AI topic suggestions</strong><span style={muted}>Uses the existing AI Editorial Workers AI budget and safety controls.</span></div><div><Badge variant="secondary">Manual import</Badge><strong style={{display:"block",marginTop:6}}>Google Search Console</strong><span style={muted}>Paste a Search Console query export. Live GSC data is not currently connected to this plugin.</span></div></div></div>
   <div style={panel}><div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><div><h2 style={{margin:"0 0 6px"}}>Topic strategy</h2><p style={muted}>Configure the inputs that drive topic proposals. Discovery uses your seed topics and focus keywords, compares them with published posts and pages, and explains its content-fit score.</p></div><Badge variant="secondary">Strategy owned here</Badge></div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(260px,1fr))",gap:16}}>
     {field("Business focus","Describe products, services, expertise, locations and editorial priorities.",strategy.businessFocus,v=>setStrategy({...strategy,businessFocus:v}),4)}
     {field("Target audience","Who should benefit from this content?",strategy.audience,v=>setStrategy({...strategy,audience:v}),4)}
     {field("Topic categories","One category per line.",categoriesText,setCategoriesText,4)}
     {field("Focus keywords","One keyword per line. These become candidate topics.",keywordsText,setKeywordsText,5)}
     {field("Seed topics","The 30 starter ideas were carried over from the previous evergreen editorial plan. They are research inputs only, not approved or queued articles. Edit or remove them freely. Format: title | primary keyword | category | secondary keywords | search intent | reader question | rationale | source. One topic per line.",seedsText,setSeedsText,5)}
     {field("Search Console query evidence","Optional manual paste from a Search Console export. One per line: query | clicks | impressions | CTR percent | average position. Use one consistent reporting period.",searchDemandText,setSearchDemandText,5)}
     {field("Excluded topics","Topics or phrases the discovery process must not propose.",excludedText,setExcludedText,4)}
    </div>
    <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:16,alignItems:"end"}}>
     <label style={{display:"grid",gap:6}}><strong>Approval policy</strong><span style={muted}>Manual review or auto-approve eligible proposals.</span><select value={strategy.approvalMode} onChange={e=>setStrategy({...strategy,approvalMode:e.target.value as any})} style={{padding:10,borderRadius:8,background:"var(--color-kumo-elevated)",color:"inherit"}}><option value="manual">Require editorial approval</option><option value="automatic">Automatically approve</option></select></label>
     <label style={{display:"grid",gap:6}}><strong>Minimum opportunity score</strong><span style={muted}>0 to 100, based on business fit and content gap.</span><Input type="number" min={0} max={100} value={String(strategy.minimumOpportunityScore)} onChange={(e:any)=>setStrategy({...strategy,minimumOpportunityScore:Number(e.target.value)})}/></label>
     <label style={{display:"grid",gap:6}}><strong>Maximum proposals</strong><span style={muted}>Maximum topics created per discovery run.</span><Input type="number" min={1} max={50} value={String(strategy.maximumProposals)} onChange={(e:any)=>setStrategy({...strategy,maximumProposals:Number(e.target.value)})}/></label>
    </div>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}><Button icon={FloppyDiskIcon} loading={busy} onClick={()=>void saveStrategy()}>Save strategy</Button><Button variant="secondary" icon={SparkleIcon} loading={busy} onClick={()=>void discover()}>Discover topic opportunities</Button><Button variant="secondary" icon={SparkleIcon} loading={busy} onClick={()=>void generateAiSuggestions()}>Generate AI topic suggestions</Button><Button variant="secondary" icon={MagnifyingGlassIcon} loading={busy} onClick={()=>void researchAndDiscover()}>Research web &amp; discover</Button></div>
   </div>
   <div style={panel}><h2 style={{margin:"0 0 6px"}}>Topic proposals</h2><p style={muted}>Review the reason, closest existing-content matches and evidence limitations before approving a topic. Approval sends it to AI Editorial's execution queue.</p>
    {proposals.length===0?<p style={muted}>No proposals yet. Configure your focus keywords or seed topics, then run discovery.</p>:proposals.map(item=><article key={item.id} style={{borderTop:"1px solid var(--color-kumo-line)",padding:"14px 0",display:"grid",gap:8}}>
     {editing===item.id?<><Input value={item.title} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,title:e.target.value}:x))}/><Input value={item.primaryKeyword} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,primaryKeyword:e.target.value}:x))}/><Input value={item.category} onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,category:e.target.value}:x))}/><Input value={(item.secondaryKeywords??[]).join(", ")} placeholder="Secondary keywords, separated by commas" onChange={(e:any)=>setProposals(current=>current.map(x=>x.id===item.id?{...x,secondaryKeywords:e.target.value.split(",").map((v:string)=>v.trim()).filter(Boolean)}:x))}/><div style={{display:"flex",gap:8}}><Button size="sm" onClick={()=>{void updateProposal(item,{});setEditing(null)}}>Save</Button><Button size="sm" variant="secondary" onClick={()=>setEditing(null)}>Cancel</Button></div></>:<><div style={{display:"flex",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}><strong>{item.title}</strong><Badge variant={item.status==="approved"?"success":item.status==="rejected"?"error":"secondary"}>{item.status}</Badge></div><div style={muted}>Keyword: {item.primaryKeyword} · {item.category}{item.origin==="ai"?" · AI suggestion":item.origin==="web"?" · Web research":""}{item.secondaryKeywords?.length?" · Secondary: "+item.secondaryKeywords.join(", "):""} · Opportunity score: {item.opportunityScore}/100</div>{item.searchIntent&&<div style={muted}>Search intent: {item.searchIntent}</div>}{item.readerQuestion&&<div style={muted}>Reader question: {item.readerQuestion}</div>}<ul style={{margin:"4px 0",paddingLeft:20}}>{item.rationale.map((reason,i)=><li key={i} style={muted}>{reason}</li>)}</ul>{item.evidence.closestMatches?.length>0&&<div style={muted}>Closest existing content: {item.evidence.closestMatches.map(x=>x.title+" ("+x.similarity+"%)").join("; ")}</div>}{item.webSources?.length>0&&<div style={{...panel,display:"grid",gap:6}}><strong>Web research sources</strong>{item.webSources.map((source,i)=><div key={i}><a href={source.url} target="_blank" rel="noreferrer">{source.title}</a><p style={muted}>{source.snippet}</p></div>)}</div>}{item.contentBrief&&<div style={{...panel,display:"grid",gap:8}}><div style={{display:"flex",justifyContent:"space-between",gap:8,flexWrap:"wrap"}}><strong>Content brief</strong><Badge variant={item.briefStatus==="approved"?"success":"secondary"}>{item.briefStatus==="approved"?"Approved for queue":"Ready for review"}</Badge></div><p style={muted}>{item.contentBrief.objective}</p><p style={muted}>Audience: {item.contentBrief.audience} · Intent: {item.contentBrief.searchIntent}</p><p>{item.contentBrief.angle}</p><div><strong>Outline</strong><ol>{(item.contentBrief.outline??[]).map((section:any,i:number)=><li key={i}><strong>{section.heading}</strong><div style={muted}>{section.purpose}</div></li>)}</ol></div><div><strong>FAQ ideas</strong><ul>{(item.contentBrief.faqIdeas??[]).map((question:string,i:number)=><li key={i} style={muted}>{question}</li>)}</ul></div>{item.contentBrief.internalLinks?.length>0&&<div><strong>Suggested internal links</strong><ul>{item.contentBrief.internalLinks.map((link:any,i:number)=><li key={i}><a href={link.url} target="_blank" rel="noreferrer">{link.title}</a></li>)}</ul></div>}{item.contentBrief.sourceUrls?.length>0&&<div><strong>Research sources</strong><ul>{item.contentBrief.sourceUrls.map((url:string,i:number)=><li key={i}><a href={url} target="_blank" rel="noreferrer">{url}</a></li>)}</ul></div>}<div style={{display:"flex",gap:8,flexWrap:"wrap"}}>{item.briefStatus!=="approved"&&<Button size="sm" icon={CheckCircleIcon} loading={busy} onClick={()=>void approveBrief(item)}>Approve brief &amp; send to AI Editorial</Button>}</div></div>}<div style={muted}>{item.evidence.searchSignals?`Search Console evidence: ${item.evidence.searchSignals.clicks} clicks · ${item.evidence.searchSignals.impressions} impressions · ${item.evidence.searchSignals.ctrPercent}% CTR · average position ${item.evidence.searchSignals.averagePosition}.`:"No matching Search Console evidence supplied. This score does not represent search volume, traffic potential or ranking probability."}</div><div style={{display:"flex",gap:8,flexWrap:"wrap"}}><Button size="sm" variant="secondary" onClick={()=>setEditing(item.id)}>Edit</Button>{item.status!=="approved"&&<Button size="sm" icon={CheckCircleIcon} onClick={()=>void updateProposal(item,{status:"approved"})}>Approve opportunity &amp; create brief</Button>}{item.status==="approved"&&!item.contentBrief&&<Button size="sm" icon={SparkleIcon} onClick={()=>void request("brief/generate",{id:item.id}).then(data=>{setProposals(data.proposals??[]);setNotice("Content brief generated for review.");}).catch(e=>setError(e instanceof Error?e.message:String(e)))}>Generate brief</Button>}{item.status!=="rejected"&&<Button size="sm" variant="secondary" onClick={()=>void updateProposal(item,{status:"rejected"})}>Reject</Button>}</div></>}
    </article>)}
   </div>
  </div>}
 </section>;
}
