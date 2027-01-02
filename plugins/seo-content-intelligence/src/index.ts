import { definePlugin } from "emdash";
import type { PluginDescriptor } from "emdash";
import { DEFAULT_TOPIC_STRATEGY, normalizeTopicStrategy, discoverTopicProposals, parseTopicProposal, type TopicProposal } from "./topic-strategy";
import { analyzeEditorialContent } from "./seo-analysis";

export interface SeoContentIntelligenceOptions { siteOrigin?: string; }
const ID="seo-content-intelligence";
const VERSION="1.0.0";
const ADMIN="@optikalbahari/seo-content-intelligence/admin";
const SETTINGS_KEY="seo-content-intelligence:strategy:v1";
const PROPOSALS_KEY="seo-content-intelligence:proposals:v1";
const ANALYSES_KEY="seo-content-intelligence:analyses:v1";
async function readAnalyses(ctx:any):Promise<any[]> {
  const value=await ctx.kv.get(ANALYSES_KEY).catch(()=>[]);
  return Array.isArray(value)?value:[];
}
function taxonomyValues(value:unknown):string[] {
  if(Array.isArray(value))return value.map(item=>typeof item==="string"?item:String((item as any)?.name??(item as any)?.title??"")).map(item=>item.trim()).filter(Boolean);
  if(typeof value==="string")return value.split(/[,|]/).map(item=>item.trim()).filter(Boolean);
  return [];
}


async function searchPublicWeb(query:string){
  const cleanQuery=query.trim().slice(0,160);
  if(!cleanQuery)throw new Error("Enter a topic or keyword to research.");
  const response=await fetch("https://html.duckduckgo.com/html/?q="+encodeURIComponent(cleanQuery),{headers:{Accept:"text/html"},signal:AbortSignal.timeout(12000)});
  if(!response.ok)throw new Error("The free web search provider returned HTTP "+response.status+". Try again later.");
  const html=await response.text();
  const decode=(value:string)=>value.replace(/<[^>]*>/g," ").replace(/&amp;/g,"&").replace(/&quot;/g,'"').replace(/&#x27;|&#39;/g,"'").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&#(\d+);/g,(_,n)=>String.fromCharCode(Number(n))).replace(/\s+/g," ").trim();
  const anchors=[...html.matchAll(/<a[^>]*class=["'][^"']*result__a[^"']*["'][^>]*href=["']([^"']+)["'][^>]*>([\s\S]*?)<\/a>/gi)];
  const snippets=[...html.matchAll(/<a[^>]*class=["'][^"']*result__snippet[^"']*["'][^>]*>([\s\S]*?)<\/a>/gi)].map(match=>decode(match[1]));
  const sources=anchors.slice(0,5).flatMap((match,index)=>{
    let href=decode(match[1]);
    try{const parsed=new URL(href.startsWith("//")?"https:"+href:href);if(parsed.hostname.endsWith("duckduckgo.com")&&parsed.searchParams.has("uddg"))href=parsed.searchParams.get("uddg")??href;}catch{}
    try{const url=new URL(href);if(!["http:","https:"].includes(url.protocol))return[];return[{title:decode(match[2]).slice(0,240),url:url.toString(),snippet:snippets[index]??"",query:cleanQuery}];}catch{return[];}
  }).filter(item=>item.title&&item.url);
  return {query:cleanQuery,provider:"DuckDuckGo HTML search",sources,sourceCount:sources.length,researchedAt:new Date().toISOString(),note:"Free web-search results are discovery evidence, not verified keyword volume, rankings or endorsement. Review each source before using it."};
}

async function readProposals(ctx:any):Promise<TopicProposal[]> {
  const value=await ctx.kv.get(PROPOSALS_KEY).catch(()=>[]);
  return Array.isArray(value)?value as TopicProposal[]:[];
}
async function readStrategy(ctx:any) {
  const value=await ctx.kv.get(SETTINGS_KEY).catch(()=>null);
  return normalizeTopicStrategy(value??DEFAULT_TOPIC_STRATEGY);
}
async function listContent(ctx:any) {
  const [posts,pages]=await Promise.all([
    ctx.content.list("posts",{limit:200}),
    ctx.content.list("pages",{limit:200}),
  ]);
  return [...(posts.items??[]).map((item:any)=>({...item,collection:"posts"})),...(pages.items??[]).map((item:any)=>({...item,collection:"pages"}))];
}
export function seoContentIntelligence(options:SeoContentIntelligenceOptions={}):PluginDescriptor<SeoContentIntelligenceOptions> {
  return {id:ID,version:VERSION,format:"native",entrypoint:"@optikalbahari/seo-content-intelligence",adminEntry:ADMIN,options};
}
export function createPlugin(_options:SeoContentIntelligenceOptions={}) {
  return definePlugin({
    id:ID,
    version:VERSION,
    capabilities:["content:read"],
    admin:{entry:ADMIN,pages:[{path:"/intelligence",label:"SEO & Content Intelligence",icon:"chart-line",group:"Content Strategy"}]},
    routes:{
      status:{methods:["GET"],permission:"content:read",handler:async(ctx)=>{
        const strategy=await readStrategy(ctx),proposals=await readProposals(ctx);
        return {version:VERSION,strategy,proposalCount:proposals.length,proposedCount:proposals.filter(item=>item.status==="proposed").length,approvedCount:proposals.filter(item=>item.status==="approved").length};
      }},
      settings:{methods:["GET"],permission:"content:read",handler:async(ctx)=>({ok:true,settings:await readStrategy(ctx)})},
      "settings/save":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const settings=normalizeTopicStrategy(body);
        await ctx.kv.set(SETTINGS_KEY,settings);
        const verified=await readStrategy(ctx);
        if(JSON.stringify(settings)!==JSON.stringify(verified))return {ok:false,error:"Topic strategy was saved but could not be verified."};
        return {ok:true,settings:verified};
      }},
      inventory:{methods:["GET"],permission:"content:read",handler:async(ctx)=>{
        const records=await listContent(ctx);
        const published=records.filter((record:any)=>String(record.status??record.data?.status??"").toLowerCase()==="published");
        return {ok:true,total:records.length,published:published.length,posts:published.filter((record:any)=>record.collection==="posts").length,pages:published.filter((record:any)=>record.collection==="pages").length,items:published.slice(0,400).map((record:any)=>({id:String(record.id??""),slug:String(record.slug??""),title:String(record.data?.title??record.slug??"Untitled"),collection:record.collection,updatedAt:record.updatedAt??record.updated_at??null,categories:taxonomyValues(record.data?.categories??record.data?.category),tags:taxonomyValues(record.data?.tags??record.data?.tag)}))};
      }},
      "research/search":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        try{return {ok:true,...await searchPublicWeb(typeof body.query==="string"?body.query:"")};}catch(error){return {ok:false,error:error instanceof Error?error.message:"Web research failed."};}
      }},
      discover:{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const [strategy,existing,records]=await Promise.all([readStrategy(ctx),readProposals(ctx),listContent(ctx)]);
        const webResearch=Array.isArray(body.webResearch)?body.webResearch as any[]:[];
        const configuredKeywords=new Set(strategy.focusKeywords.map(value=>value.toLocaleLowerCase("id")));
        const webSeeds=webResearch.flatMap(group=>configuredKeywords.has(String(group?.query??"").toLocaleLowerCase("id"))?[]:Array.isArray(group?.sources)?group.sources.slice(0,1).map((source:any)=>({title:String(source.title??"").slice(0,180),primaryKeyword:String(group.query??"").slice(0,120),category:strategy.categories[0]??"Umum"})).filter(item=>item.title&&item.primaryKeyword):[]);
        const researchStrategy=webSeeds.length?{...strategy,seedTopics:[...strategy.seedTopics,...webSeeds].slice(0,50)}:strategy;
        const found=discoverTopicProposals(researchStrategy,records,existing);
        for(const proposal of found){const matches=webResearch.filter(group=>String(group.query??"").toLocaleLowerCase("id")===proposal.primaryKeyword.toLocaleLowerCase("id"));proposal.webSources=matches.flatMap(group=>(group.sources??[]).slice(0,5)).slice(0,10);}
        const merged=[...found,...existing].slice(0,200);
        await ctx.kv.set(PROPOSALS_KEY,merged);
        return {ok:true,created:found.length,createdProposals:found,proposals:merged,strategy,contentAnalysed:records.filter((record:any)=>String(record.status??record.data?.status??"").toLowerCase()==="published").length};
      }},
      "analyze-batch":{methods:["POST"],request:{body:"json"},permission:"content:read",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const ids=Array.isArray(body.ids)?[...new Set(body.ids.filter((value):value is string=>typeof value==="string"&&value.trim()).map(value=>value.trim()))].slice(0,25):[];
        if(!ids.length)return {ok:false,error:"Select at least one content item to analyze."};
        const records=await listContent(ctx);
        const results=ids.map(id=>{
          const record=records.find((item:any)=>String(item.id??"")===id);
          if(!record)return {id,title:id,slug:"",collection:"unknown",score:0,checks:[],suggestions:[],analysedAt:new Date().toISOString(),error:"The requested post or page was not found in the available content inventory."};
          const data=record.data??{};
          if(String(record.status??data.status??"").toLowerCase()!=="published")return {id,title:String(data.title??record.slug??id),slug:String(record.slug??""),collection:record.collection,score:0,checks:[],suggestions:[],analysedAt:new Date().toISOString(),error:"Only published posts and pages can be analyzed here."};
          const analysis=analyzeEditorialContent({title:String(data.title??record.slug??""),metaTitle:String(data.seo_title??data.metaTitle??data.title??""),metaDescription:String(data.seo_description??data.metaDescription??data.excerpt??""),primaryKeyword:String(data.primary_keyword??data.primaryKeyword??""),secondaryKeywords:Array.isArray(data.secondary_keywords)?data.secondary_keywords:Array.isArray(data.secondaryKeywords)?data.secondaryKeywords:[],content:data.content??"",imageAlt:String(data.image_alt??data.imageAlt??"")},records);
          return {id,slug:String(record.slug??""),title:String(data.title??record.slug??"Untitled"),collection:record.collection,score:analysis.score,checks:analysis.checks,suggestions:analysis.suggestions,analysedAt:new Date().toISOString()};
        });
        return {ok:true,results};
      }},
      "analyze-existing":{methods:["POST"],request:{body:"json"},permission:"content:read",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const id=typeof body.id==="string"?body.id:"",slug=typeof body.slug==="string"?body.slug:"";
        if(!id&&!slug)return {ok:false,error:"Provide a content ID or slug."};
        const records=await listContent(ctx);
        const record=records.find((item:any)=>(id&&String(item.id??"")===id)||(slug&&String(item.slug??"")===slug));
        if(!record)return {ok:false,error:"The requested post or page was not found in the available content inventory."};
        if(String(record.status??record.data?.status??"").toLowerCase()!=="published")return {ok:false,error:"Only published posts and pages can be analysed here."};
        const data=record.data??{};
        const analysis=analyzeEditorialContent({title:String(data.title??record.slug??""),metaTitle:String(data.seo_title??data.metaTitle??data.title??""),metaDescription:String(data.seo_description??data.metaDescription??data.excerpt??""),primaryKeyword:String(data.primary_keyword??data.primaryKeyword??""),secondaryKeywords:Array.isArray(data.secondary_keywords)?data.secondary_keywords:Array.isArray(data.secondaryKeywords)?data.secondaryKeywords:[],content:data.content??"",imageAlt:String(data.image_alt??data.imageAlt??"")},records);
        return {ok:true,content:{id:String(record.id??""),slug:String(record.slug??""),title:String(data.title??record.slug??"Untitled"),collection:record.collection,updatedAt:record.updatedAt??record.updated_at??null},analysis};
      }},
      "brief/generate":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>,id=typeof body.id==="string"?body.id:"";
        const proposals=await readProposals(ctx),proposal=proposals.find(item=>item.id===id);
        if(!proposal)return {ok:false,error:"Topic proposal was not found."};
        const strategy=await readStrategy(ctx);
        const closest=proposal.evidence?.closestMatches??[];
        const internalLinks=closest.map((match:any)=>{
          const slug=String(match.slug??"").split("/").filter(Boolean).join("/");
          return {title:String(match.title??"Related article"),url:slug?"/"+slug+"/":"/"};
        });
        const brief={
          objective:"Create a useful, evidence-led article that supports "+strategy.businessFocus,
          audience:strategy.audience,
          searchIntent:proposal.searchIntent||"Informational: help readers understand "+proposal.primaryKeyword+" and make a more informed decision.",
          angle:"Answer the reader's practical question behind "+proposal.primaryKeyword+" with clear explanations, useful comparisons and actionable guidance.",
          outline:[
            {heading:"Introduction: the reader's question",purpose:"Explain the problem and why the topic matters to the intended audience."},
            {heading:"What readers need to understand",purpose:"Define the key concepts and clarify common misconceptions."},
            {heading:"Options, factors and practical considerations",purpose:"Compare relevant options and explain how readers can evaluate them."},
            {heading:"How to choose or take the next step",purpose:"Provide a practical checklist or step-by-step guidance without unsupported claims."},
            {heading:"Common mistakes and how to avoid them",purpose:"Address frequent questions and decisions that can lead to confusion."},
            {heading:"Conclusion and next step",purpose:"Summarise the key points and suggest a relevant Optikal Bahari service or resource where appropriate."}
          ],
          faqIdeas:[
            "What should readers know about "+proposal.primaryKeyword+"?",
            "How can readers choose the option that suits their needs?",
            "What should readers check or ask before making a decision?"
          ],
          internalLinks,
          sourceUrls:(proposal.webSources??[]).map((source:any)=>source.url).slice(0,5),
          guardrails:[
            "Do not diagnose eye conditions or prescribe treatment.",
            "Do not invent prices, product specifications, statistics or clinical claims.",
            "Verify technical and medical statements against authoritative sources.",
            "Use natural Indonesian and explain technical terms in plain language.",
            "Keep the article original and do not paraphrase sources as if they were first-hand experience."
          ],
          createdAt:new Date().toISOString()
        };
        const updated={...proposal,briefStatus:"draft" as const,contentBrief:brief,updatedAt:new Date().toISOString()};
        const next=[updated,...proposals.filter(item=>item.id!==id)];
        await ctx.kv.set(PROPOSALS_KEY,next);
        return {ok:true,proposal:updated,proposals:next};
      }},
      "brief/approve":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>,id=typeof body.id==="string"?body.id:"";
        const proposals=await readProposals(ctx),proposal=proposals.find(item=>item.id===id);
        if(!proposal||!proposal.contentBrief)return {ok:false,error:"Generate and review the content brief before approving it."};
        const updated={...proposal,status:"approved" as const,briefStatus:"approved" as const,updatedAt:new Date().toISOString()};
        const next=[updated,...proposals.filter(item=>item.id!==id)];
        await ctx.kv.set(PROPOSALS_KEY,next);
        return {ok:true,proposal:updated,proposals:next};
      }},
      "analysis/results":{methods:["GET"],permission:"content:read",handler:async(ctx)=>({ok:true,results:await readAnalyses(ctx)})},
      "analysis/save":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const incoming=Array.isArray(body.results)?body.results.slice(0,400):[];
        const existing=await readAnalyses(ctx),byId=new Map(existing.map((item:any)=>[String(item.id),item]));
        for(const item of incoming){if(item&&typeof item==="object"&&typeof (item as any).id==="string")byId.set((item as any).id,item);}
        const results=[...byId.values()].sort((a:any,b:any)=>String(b.analysedAt??"").localeCompare(String(a.analysedAt??""))).slice(0,1000);
        await ctx.kv.set(ANALYSES_KEY,results);
        return {ok:true,saved:incoming.length,results};
      }},
      proposals:{methods:["GET"],permission:"content:read",handler:async(ctx)=>({ok:true,proposals:await readProposals(ctx)})},
      "proposal/save":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const proposals=await readProposals(ctx);
        const previous=proposals.find(item=>item.id===body.id);
        let next:TopicProposal;
        try{next=parseTopicProposal(body,previous);}catch(error){return {ok:false,error:error instanceof Error?error.message:"Invalid topic proposal."};}
        const updated=[next,...proposals.filter(item=>item.id!==next.id)].slice(0,200);
        await ctx.kv.set(PROPOSALS_KEY,updated);
        return {ok:true,proposal:next,proposals:updated};
      }},
      "proposal/delete":{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const body=(ctx.input&&typeof ctx.input==="object"?ctx.input:{}) as Record<string,unknown>;
        const id=typeof body.id==="string"?body.id:"";
        const proposals=(await readProposals(ctx)).filter(item=>item.id!==id);
        await ctx.kv.set(PROPOSALS_KEY,proposals);
        return {ok:true,proposals};
      }},
    },
  });
}
