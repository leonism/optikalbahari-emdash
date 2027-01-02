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
      discover:{methods:["POST"],request:{body:"json"},permission:"editorial:manage",handler:async(ctx)=>{
        const [strategy,existing,records]=await Promise.all([readStrategy(ctx),readProposals(ctx),listContent(ctx)]);
        const found=discoverTopicProposals(strategy,records,existing);
        const merged=[...found,...existing].slice(0,200);
        await ctx.kv.set(PROPOSALS_KEY,merged);
        return {ok:true,created:found.length,createdProposals:found,proposals:merged,strategy,contentAnalysed:records.filter((record:any)=>String(record.status??record.data?.status??"").toLowerCase()==="published").length};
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
