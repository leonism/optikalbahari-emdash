import test from "node:test";
import assert from "node:assert/strict";
import { DEFAULT_TOPIC_STRATEGY, normalizeTopicStrategy, discoverTopicProposals, parseTopicProposal } from "../src/topic-strategy.ts";

test("strategy normalization applies safe bounds and manual approval by default",()=>{
 const value=normalizeTopicStrategy({approvalMode:"invalid",minimumOpportunityScore:140,maximumProposals:999,focusKeywords:[" lensa kacamata ","lensa kacamata",""]});
 assert.equal(value.approvalMode,"manual"); assert.equal(value.minimumOpportunityScore,100); assert.equal(value.maximumProposals,50);
 assert.deepEqual(value.focusKeywords,["lensa kacamata"]);
});
test("discovery scores against published posts and pages only and explains missing demand evidence",()=>{
 const strategy={...DEFAULT_TOPIC_STRATEGY,seedTopics:[],focusKeywords:["lensa polycarbonate"],minimumOpportunityScore:0};
 const proposals=discoverTopicProposals(strategy,[{slug:"draft",status:"draft",data:{title:"Lensa polycarbonate"}},{slug:"published",status:"published",data:{title:"Perawatan frame kacamata",content:"Panduan perawatan frame."}}]);
 assert.equal(proposals.length,1); assert.equal(proposals[0].evidence.analysedContent,1);
 assert.equal(proposals[0].evidence.demandEvidence,"not-connected");
 assert.ok(proposals[0].rationale.some(item=>item.includes("not a demand forecast")));
});
test("automatic approval policy marks discovered proposals approved",()=>{
 const proposals=discoverTopicProposals({...DEFAULT_TOPIC_STRATEGY,approvalMode:"automatic",focusKeywords:["frame titanium"],minimumOpportunityScore:0},[]);
 assert.equal(proposals[0].status,"approved");
});
test("manual proposal validation requires a title and primary keyword",()=>{
 assert.throws(()=>parseTopicProposal({title:"Only title"}),/primary keyword/);
});

test("matching editor-supplied Search Console evidence is attached to the proposal",()=>{
 const strategy={...DEFAULT_TOPIC_STRATEGY,seedTopics:[],focusKeywords:["lensa polycarbonate"],minimumOpportunityScore:0,searchDemand:[{keyword:"lensa polycarbonate",clicks:30,impressions:1500,ctrPercent:2,averagePosition:8}]};
 const proposal=discoverTopicProposals(strategy,[])[0];
 assert.equal(proposal.evidence.demandEvidence,"provided-by-editor");
 assert.equal(proposal.evidence.searchSignals.impressions,1500);
 assert.ok(proposal.rationale.some(item=>item.includes("Search Console metrics were supplied")));
});

test("default topic strategy provides editable starter ideas without auto-approving them",()=>{
 assert.equal(DEFAULT_TOPIC_STRATEGY.seedTopics.length,30);
 const proposals=discoverTopicProposals(DEFAULT_TOPIC_STRATEGY,[]);
 assert.ok(proposals.length>0);
 assert.ok(proposals.every(item=>item.status==="proposed"));
});

test("very large Search Console volumes cannot push an opportunity score above 100",()=>{
 const strategy={...DEFAULT_TOPIC_STRATEGY,seedTopics:[],focusKeywords:["kacamata premium titanium"],minimumOpportunityScore:0,searchDemand:[{keyword:"kacamata premium titanium",clicks:500000,impressions:10000000,ctrPercent:100,averagePosition:1}]};
 const proposal=discoverTopicProposals(strategy,[])[0];
 assert.ok(proposal.opportunityScore<=100);
});
