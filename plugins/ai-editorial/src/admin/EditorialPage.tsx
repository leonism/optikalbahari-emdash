import * as React from "react";
import { apiFetch } from "@emdash-cms/admin";
import { Badge, Button, Input, InputArea, Tabs } from "@cloudflare/kumo";
import {
  ArrowsClockwiseIcon,
  ArrowUpIcon,
  ArrowDownIcon,
  CheckCircleIcon,
  FileTextIcon,
  MagnifyingGlassIcon,
  WarningCircleIcon,
} from "@phosphor-icons/react";
import { EditorialOperationsPanel } from "./EditorialOperationsPanel";
import { EditorialSettingsPanel } from "./EditorialSettingsPanel";

const exampleBrief = {
  topic: "Panduan memilih kacamata untuk aktivitas sehari-hari",
  primaryKeyword: "memilih kacamata",
  secondaryKeywords: ["tips memilih frame kacamata", "kacamata sesuai bentuk wajah"],
  searchIntent: "Informational",
  audience: "Konsumen di Indonesia yang mencari kacamata pertama atau mengganti frame.",
  gsc: {},
  ga4: {},
  existingUrls: [],
  sourceUrls: [],
  editorialNotes: "Tambahkan insight GSC/GA4 dan URL sumber tepercaya yang sudah diperiksa."
};

const muted: React.CSSProperties = { color: "var(--color-kumo-subtle)", fontSize: 13 };
const panel: React.CSSProperties = {
  border: "1px solid var(--color-kumo-line)",
  borderRadius: 8,
  padding: 16,
  background: "var(--color-kumo-elevated)",
  color: "var(--color-kumo-default)",
  minWidth: 0,
};

export function EditorialPage() {
  const [activeTab, setActiveTab] = React.useState("overview");
  const [planningTab, setPlanningTab] = React.useState("automation");
  const [status, setStatus] = React.useState<any>(null);
  const [statusLoaded, setStatusLoaded] = React.useState(false);
  const [statusLoadError, setStatusLoadError] = React.useState("");
  const [queueEdits, setQueueEdits] = React.useState<Record<string,{topic:string;primaryKeyword:string}>>({});
  const [brief, setBrief] = React.useState(JSON.stringify(exampleBrief, null, 2));
  const [loading, setLoading] = React.useState(false);
  const [refreshing, setRefreshing] = React.useState(false);
  const [error, setError] = React.useState("");
  const [result, setResult] = React.useState<any>(null);
  const [notice, setNotice] = React.useState("");
  const [scheduleTime, setScheduleTime] = React.useState("08:00");
  const [savingSchedule, setSavingSchedule] = React.useState(false);
  const [retrying, setRetrying] = React.useState(false);
  const [automationEnabled, setAutomationEnabled] = React.useState(true);
  const [articlesPerWeek, setArticlesPerWeek] = React.useState(7);
  const [seoInput, setSeoInput] = React.useState({
    title: "",
    metaTitle: "",
    metaDescription: "",
    primaryKeyword: "",
    secondaryKeywords: "",
    imageAlt: "",
    content: ""
  });
  const [seoAnalysis, setSeoAnalysis] = React.useState<any>(null);
  const [analyzing, setAnalyzing] = React.useState(false);
  const [articleOverrides, setArticleOverrides] = React.useState({wordCountMin:"",wordCountTarget:"",wordCountMax:"",toneOfVoice:"",audience:"",articleType:"",searchIntent:"",primaryKeyword:"",secondaryKeywords:""});

  async function loadStatus() {
    setRefreshing(true);
    setStatusLoadError("");
    try {
      const response = await apiFetch("/_emdash/api/plugins/ai-editorial/status");
      const payload = await response.json() as any;
      if (!response.ok || payload?.success === false) throw new Error(payload?.error?.message || "Unable to load status.");
      const data = payload?.data ?? payload;
      setStatus(data);
      if (typeof data?.dailyAutomation?.time === "string") setScheduleTime(data.dailyAutomation.time);
      setAutomationEnabled(data?.editorialSettings?.dailyEnabled ?? data?.dailyAutomation?.automationEnabled ?? true);
      setArticlesPerWeek(Number(data?.editorialSettings?.articlesPerWeek ?? data?.dailyAutomation?.articlesPerWeek ?? 7));
    } catch (e) {
      setStatusLoadError(e instanceof Error ? e.message : String(e));
    } finally {
      setRefreshing(false);
      setStatusLoaded(true);
    }
  }
  React.useEffect(() => { void loadStatus(); }, []);

  async function saveQueuedTopic(item:any,remove=false) {
    setError("");setNotice("");
    try {
      const edit=queueEdits[item.id]??{topic:item.topic,primaryKeyword:item.primaryKeyword};
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/"+(remove?"topic-queue/remove":"topic-queue/update"),{
        method:"POST",headers:{"Content-Type":"application/json"},
        body:JSON.stringify(remove?{id:item.id}:{id:item.id,topic:edit.topic,primaryKeyword:edit.primaryKeyword})
      });
      const payload=await response.json() as any,data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok!==true)throw new Error(data?.error||"The topic queue change could not be verified.");
      setQueueEdits(current=>{const next={...current};delete next[item.id];return next;});
      await loadStatus();
      setNotice(remove?"Topic removed from the execution queue.":"Topic updated and saved in the execution queue.");
    } catch(e) { setError(e instanceof Error?e.message:String(e)); }
  }

  async function reorderQueue(index:number,direction:number) {
    const items=[...(status?.dailyAutomation?.topicQueue??[])],target=index+direction;
    if(target<0||target>=items.length)return;
    [items[index],items[target]]=[items[target],items[index]];
    setError("");setNotice("");
    try {
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/topic-queue/reorder",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({ids:items.map(item=>item.id)})});
      const payload=await response.json() as any,data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok!==true)throw new Error(data?.error||"Queue order could not be saved.");
      await loadStatus();setNotice("Execution queue order saved. The scheduler follows this priority order.");
    } catch(e){setError(e instanceof Error?e.message:String(e));}
  }

  async function saveSchedule() {
    setError("");
    setNotice("");
    setSavingSchedule(true);
    try {
      const response = await apiFetch("/_emdash/api/plugins/ai-editorial/daily-schedule", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ time: scheduleTime })
      });
      const payload = await response.json() as any;
      const data = payload?.data ?? payload;
      if (!response.ok || payload?.success === false || data?.ok !== true || !data?.dailyAutomation) {
        throw new Error(data?.error || payload?.error?.message || "The server did not confirm that the schedule was saved.");
      }

      const currentSettingsResponse = await apiFetch("/_emdash/api/plugins/ai-editorial/settings");
      const currentSettingsPayload = await currentSettingsResponse.json() as any;
      const currentSettingsData = currentSettingsPayload?.data ?? currentSettingsPayload;
      if (!currentSettingsResponse.ok || currentSettingsPayload?.success === false || currentSettingsData?.ok === false) {
        throw new Error(currentSettingsData?.error || "Unable to load the latest editorial settings.");
      }
      const settingsResponse = await apiFetch("/_emdash/api/plugins/ai-editorial/settings/save", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...(currentSettingsData.settings ?? {}), dailyEnabled: automationEnabled, articlesPerWeek })
      });
      const settingsPayload = await settingsResponse.json() as any;
      const settingsData = settingsPayload?.data ?? settingsPayload;
      if (!settingsResponse.ok || settingsPayload?.success === false || settingsData?.ok !== true) {
        throw new Error(settingsData?.error || settingsPayload?.error?.message || "The schedule time was saved, but automation settings could not be saved.");
      }

      const verifyResponse = await apiFetch("/_emdash/api/plugins/ai-editorial/status");
      const verifyPayload = await verifyResponse.json() as any;
      const verified = verifyPayload?.data ?? verifyPayload;
      if (!verifyResponse.ok || verifyPayload?.success === false || verified?.dailyAutomation?.time !== scheduleTime || verified?.editorialSettings?.dailyEnabled !== automationEnabled || Number(verified?.editorialSettings?.articlesPerWeek) !== articlesPerWeek) {
        throw new Error("The schedule update was accepted, but the saved time could not be verified. Refresh status and try again.");
      }

      setStatus(verified);
      setScheduleTime(verified.dailyAutomation.time);
      setAutomationEnabled(verified.editorialSettings.dailyEnabled);
      setArticlesPerWeek(verified.editorialSettings.articlesPerWeek);
      setNotice("Schedule and automation settings saved and verified.");
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setSavingSchedule(false);
    }
  }

  async function retryFailedRun() {
    setError("");
    setNotice("");
    setRetrying(true);
    try {
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/daily-retry",{method:"POST"});
      const payload=await response.json() as any;
      const data=payload?.data??payload;
      await loadStatus();
      if(!response.ok||payload?.success===false||data?.ok!==true) throw new Error(data?.error||payload?.error?.message||"The daily retry did not complete successfully.");
      setNotice(data.result?.status==="success"?"The retry created today's unpublished draft.":"The retry completed.");
    } catch(e) {
      setError(e instanceof Error?e.message:String(e));
    } finally {
      setRetrying(false);
    }
  }

  async function analyzeContent() {
    setError("");
    setSeoAnalysis(null);
    setAnalyzing(true);
    try {
      const response = await apiFetch("/_emdash/api/plugins/ai-editorial/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...seoInput,
          secondaryKeywords: seoInput.secondaryKeywords.split(",").map((value) => value.trim()).filter(Boolean)
        })
      });
      const payload = await response.json() as any;
      const data = payload?.data ?? payload;
      if (!response.ok || payload?.success === false || data?.ok === false) {
        throw new Error(data?.error || payload?.error?.message || "SEO analysis failed.");
      }
      setSeoAnalysis(data.analysis);
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setAnalyzing(false);
    }
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setError("");
    setNotice("");
    setResult(null);
    let parsed: unknown;
    try {
      parsed = JSON.parse(brief);
      if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("The SEO brief must be a JSON object.");
      const keywordOverrides = Object.fromEntries(Object.entries(articleOverrides).filter(([key, value]) => value !== "" && ["primaryKeyword","secondaryKeywords"].includes(key)).map(([key,value]) => [key,key==="secondaryKeywords"?value.split(",").map(item=>item.trim()).filter(Boolean):value]));
      const overrides = Object.fromEntries(Object.entries(articleOverrides).filter(([key, value]) => value !== "" && !["primaryKeyword","secondaryKeywords"].includes(key)).map(([key, value]) => [key, ["wordCountMin","wordCountTarget","wordCountMax"].includes(key) ? Number(value) : value]));
      if (Object.keys(overrides).length || Object.keys(keywordOverrides).length) parsed = { ...(parsed as Record<string, unknown>), ...keywordOverrides, editorialSettings: { ...((parsed as any).editorialSettings ?? {}), ...overrides } };
    } catch {
      setError("The SEO brief must be valid JSON.");
      return;
    }
    setLoading(true);
    try {
      const response = await apiFetch("/_emdash/api/plugins/ai-editorial/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ brief: parsed })
      });
      const payload = await response.json() as any;
      const data = payload?.data ?? payload;
      if (!response.ok || payload?.success === false || data?.ok === false) {
        if (data?.candidates?.length) setNotice(data.candidates.map((item: any) => item.title + " (" + item.slug + ")").join(", "));
        throw new Error(data?.error || payload?.error?.message || "Draft generation failed.");
      }
      setResult(data.draft);
      await loadStatus();
    } catch (e) {
      setError(e instanceof Error ? e.message : String(e));
    } finally {
      setLoading(false);
    }
  }

  const freeTier = status?.freeTier ?? {};
  const daily = status?.dailyAutomation ?? {};
  const editorialSettings = status?.editorialSettings ?? {};
  const cloudinary = status?.cloudinary ?? null;
  const formatTime = (value: string) => new Intl.DateTimeFormat("en-GB", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Jakarta"
  }).format(new Date(value));

  return (
    <section className="ai-editorial" style={{ maxWidth: 1040, margin: "0 auto", padding: 24, color: "var(--color-kumo-default)", minWidth: 0 }}>
      <style>{".ai-editorial{line-height:1.55}.ai-editorial h1{font-size:1.75rem;font-weight:650;letter-spacing:-.03em;line-height:1.2}.ai-editorial h2{font-size:1.125rem;font-weight:650;line-height:1.35;margin:0 0 8px}.ai-editorial h3{font-size:.95rem;font-weight:650;margin:20px 0 8px}.ai-editorial [hidden]{display:none!important}.ai-editorial .ai-main-tabs{margin-bottom:20px}.ai-editorial .ai-integration-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px 24px;align-items:start}.ai-editorial .ai-integration-item{display:flex;align-items:center;justify-content:space-between;gap:12px;min-width:0;padding:5px 0}.ai-editorial .ai-integration-item strong{font-size:.9rem;font-weight:600}.ai-editorial .ai-integration-item span{font-size:.875rem;overflow-wrap:anywhere}.ai-editorial .ai-status-value{display:flex;align-items:center;justify-content:flex-end;gap:8px;flex-wrap:wrap;text-align:right;min-width:0}.ai-editorial .ai-page-heading{flex:1;min-width:260px}.ai-editorial .ai-page-heading p{margin:7px 0 0;max-width:620px}.ai-editorial .ai-page-actions{display:flex;align-items:center;justify-content:flex-end;gap:12px;flex-wrap:wrap}.ai-editorial .ai-page-actions span{max-width:240px}.ai-editorial .ai-seo-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:16px;align-items:start}.ai-editorial .ai-seo-grid>*{min-width:0}.ai-editorial .ai-seo-full{grid-column:1/-1}.ai-editorial a{color:var(--color-kumo-accent)}.ai-editorial code{overflow-wrap:anywhere}.ai-editorial [role=alert]{color:var(--color-kumo-danger)}@media(max-width:760px){.ai-editorial{padding:16px!important}.ai-editorial .ai-integration-grid,.ai-editorial .ai-seo-grid{grid-template-columns:minmax(0,1fr)}.ai-editorial .ai-seo-full{grid-column:auto}.ai-editorial header.ai-page-header{align-items:center!important}.ai-editorial .ai-page-actions{justify-content:flex-start}.ai-editorial .ai-page-actions span{text-align:left}}@media(max-width:420px){.ai-editorial{padding:12px!important}.ai-editorial h1{font-size:1.45rem}}"}
      </style>

      <header className="ai-page-header" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, flexWrap: "wrap", marginBottom: 20 }}>
        <div className="ai-page-heading">
          <h1 style={{ margin: 0 }}>AI Editorial</h1>
          <p style={muted}>Plan, analyse and prepare search-focused articles. Drafts remain unpublished until reviewed. <span aria-hidden="true">·</span> <strong>WORKSPACE</strong> · Manage your editorial workflow from one place.</p>
        </div>
        <div className="ai-page-actions">
          <Button type="button" variant="secondary" size="sm" icon={ArrowsClockwiseIcon} loading={refreshing} onClick={() => void loadStatus()}>
            Refresh status
          </Button>
          <span style={muted}>Updates service health and usage.</span>
        </div>
      </header>

      <div className="ai-main-tabs">
        <Tabs variant="underline" value={activeTab} onValueChange={(value)=>{setActiveTab(value);if(value==="planning"||value==="overview")void loadStatus();}} tabs={[
          { value: "overview", label: "Overview" },
          { value: "planning", label: "Plan & Schedule" },
          { value: "research", label: "Research & Fact Check" },
          { value: "draft", label: "Generate Draft" },
          { value: "settings", label: "Settings" }
        ]} />
      </div>

      <div hidden={activeTab !== "overview"} style={panel}>
        <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(160px,1fr))",gap:10,marginBottom:20}}>
          <div style={panel}><strong style={{display:"flex",alignItems:"center",gap:7}}><FileTextIcon size={16}/> Topic queue</strong><div style={{fontSize:22,fontWeight:650,marginTop:6}}>{daily.topicQueueSize ?? "—"}</div><small style={muted}>Approved and ready to generate</small></div>
          <div style={panel}><strong style={{display:"flex",alignItems:"center",gap:7}}><CheckCircleIcon size={16}/> Weekly cadence</strong><div style={{fontSize:22,fontWeight:650,marginTop:6}}>{articlesPerWeek} drafts</div><small style={muted}>Configured in Settings</small></div>
          <div style={panel}><strong style={{display:"flex",alignItems:"center",gap:7}}><ArrowsClockwiseIcon size={16}/> Automatic recovery</strong><div style={{fontSize:22,fontWeight:650,marginTop:6}}>Enabled</div><small style={muted}>Retry after transient generation failures</small></div>
        </div>
        <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: 16, flexWrap: "wrap", marginBottom: 16 }}>
          <div>
            <h2>Integration status</h2>
            <p style={{ ...muted, margin: 0 }}>Service connections, model access and usage safeguards at a glance.</p>
          </div>

        </div>
        <div className="ai-integration-grid">
          <div className="ai-integration-item">
            <strong>Cloudflare API</strong>
            <div className="ai-status-value"><Badge variant={!status ? "secondary" : status.cloudflareTokenReady ? "success" : "error"} icon={!status ? undefined : status.cloudflareTokenReady ? CheckCircleIcon : WarningCircleIcon}>{!status ? "Checking…" : status.cloudflareTokenReady ? "Connected" : "Not connected"}</Badge></div>
          </div>
          <div className="ai-integration-item">
            <strong>Workers AI access</strong>
            <div className="ai-status-value"><Badge variant={!status ? "secondary" : status.aiModelsReady ? "success" : "error"} icon={!status ? undefined : status.aiModelsReady ? CheckCircleIcon : WarningCircleIcon}>{!status ? "Checking…" : status.aiModelsReady ? "Verified" : "Not verified"}</Badge></div>
          </div>
          <div className="ai-integration-item">
            <strong>Text model</strong>
            <span className="ai-status-value"><code>{status?.textModel ?? "Checking…"}</code></span>
          </div>
          <div className="ai-integration-item">
            <strong>Image model</strong>
            <span className="ai-status-value"><code>{status?.imageModel ?? "Checking…"}</code></span>
          </div>
          <div className="ai-integration-item">
            <strong>Cloudinary plan and usage</strong>
            <span className="ai-status-value">{!status ? "Checking…" : cloudinary ? cloudinary.plan + " · " + cloudinary.usedCredits + " / " + cloudinary.limitCredits + " credits" : "Not verified"} <Badge variant={!status ? "secondary" : status.cloudinaryReady ? "success" : "error"}>{!status ? "Checking…" : status.cloudinaryReady ? "Ready" : "Unavailable"}</Badge></span>
          </div>
          <div className="ai-integration-item">
            <strong>Daily workflow budget</strong>
            <span>{freeTier.usedNeurons ?? 0} / {freeTier.appSafetyBudgetNeurons ?? 1000} neurons used</span>
          </div>
          <div className="ai-integration-item">
            <strong>Account Workers AI usage today</strong>
            <span className="ai-status-value">{!status ? "Checking…" : freeTier.accountNeuronsToday == null ? "Not verified" : freeTier.accountNeuronsToday + " neurons"} · {!status ? "Checking allocation" : freeTier.remainingNeurons == null ? "Remaining allocation unavailable" : freeTier.remainingNeurons + " free neurons remaining"} <Badge variant={!status ? "secondary" : freeTier.usageVerified ? "success" : "error"}>{!status ? "Checking…" : freeTier.usageVerified ? "Verified" : "Unverified"}</Badge></span>
          </div>
          <div className="ai-integration-item">
            <strong>Daily draft schedule</strong>
            <span className="ai-status-value"><Badge variant={daily.enabled ? "success" : "secondary"}>{!status ? "Checking…" : daily.enabled ? "Active" : "Inactive"}</Badge>{!status ? "" : daily.enabled ? daily.time + " WIB" : "No daily run scheduled"}</span>
          </div>
        </div>

        {status ? <>{!status.aiModelsReady && status.modelCheckError ? <p role="alert"><WarningCircleIcon size={16} /> {status.modelCheckError}</p> : null}{!status.cloudinaryReady ? <p role="alert"><WarningCircleIcon size={16} /> Image uploads are paused because the Cloudinary plan or five-credit safety buffer could not be verified.</p> : null}{!freeTier.usageVerified ? <p role="alert"><WarningCircleIcon size={16} /> Draft generation is locked because account-wide Workers AI usage could not be verified. {freeTier.usageError ?? "Check the existing token's Account Analytics Read permission."}</p> : null}{freeTier.accountNeuronsToday != null && freeTier.accountNeuronsToday > (freeTier.maxAccountUsageBeforeRunNeurons ?? 7000) ? <p role="alert"><WarningCircleIcon size={16} /> The account usage safety threshold has been reached. Inference is paused to protect the free allocation.</p> : null}</> : !statusLoaded ? <div aria-busy="true" style={{display:"grid",gap:8}}><div style={{height:12,width:"70%",borderRadius:6,background:"var(--color-kumo-line)"}}/><div style={{height:12,width:"55%",borderRadius:6,background:"var(--color-kumo-line)"}}/><p style={muted}>Verifying integrations and usage safeguards…</p></div> : <p role="alert"><WarningCircleIcon size={16}/> Workspace status could not be verified. {statusLoadError || "Refresh the status check and try again."}</p>}
        <p style={{ ...muted, marginBottom: 0 }}>The workflow selects from the approved topic queue managed in SEO & Content Intelligence, checks for likely title and slug duplicates, and prepares at most one draft per Jakarta day. Drafts require editorial review and fact-checking. Nothing is published automatically.</p>
      </div>

      
      <div hidden={activeTab !== "planning"} style={panel}>
        <div style={{marginBottom:18}}><Tabs variant="underline" value={planningTab} onValueChange={setPlanningTab} tabs={[{value:"automation",label:"Daily Automation"},{value:"queue",label:"Topic Queue"},{value:"calendar",label:"Editorial Calendar"},{value:"history",label:"Generation History"}]}/></div>
        <div hidden={planningTab !== "automation"}>
        <div style={{ ...panel, display:"grid", gap:14, marginBottom:14 }}>
          <div>
            <h2>Daily draft schedule</h2>
            <p style={muted}>Control the daily draft runner, its weekly cadence, and generation time. All generated articles remain unpublished. Time zone: Asia/Jakarta (WIB).</p>
          </div>
          <label style={{display:"flex",alignItems:"flex-start",gap:10,cursor:"pointer"}}>
            <input type="checkbox" checked={automationEnabled} onChange={(event)=>setAutomationEnabled(event.target.checked)} />
            <span><strong>Enable daily draft automation</strong><br/><small style={muted}>Pause or resume scheduled article generation without removing the existing Worker scheduler.</small></span>
          </label>
          <div className="ai-seo-grid">
            <Input label="Draft generation time (WIB)" type="time" size="base" value={scheduleTime} onChange={(event) => setScheduleTime(event.target.value)} />
            <div style={{display:"grid",gap:6,alignContent:"start"}}><span style={{fontSize:13,fontWeight:600}}>Weekly cadence</span><strong>{articlesPerWeek} articles per week</strong><small style={muted}>Managed in Settings. This schedule panel controls only the daily run time and pause state.</small></div>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap"}}>
            <Button type="button" variant="primary" size="sm" loading={savingSchedule} icon={CheckCircleIcon} onClick={() => void saveSchedule()} disabled={!/^([01]\d|2[0-3]):[0-5]\d$/.test(scheduleTime)}>
              Save schedule and automation
            </Button>
            <Badge variant={daily.enabled ? "success" : "secondary"}>{daily.enabled ? "Automation active" : "Automation paused"}</Badge>
            <Badge variant="secondary">{articlesPerWeek} / 7 days per week</Badge>
          </div>
        </div>
        <div style={{...panel,display:"grid",gap:12,marginBottom:12}}>
          <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",gap:12,flexWrap:"wrap"}}>
            <div><h3 style={{margin:0}}>Next draft configuration</h3><p style={muted}>The global writing instructions and quality controls applied to the next scheduled draft. Manual drafts can use per-article overrides.</p></div>
            <Button type="button" variant="secondary" size="sm" onClick={()=>setActiveTab("settings")}>Edit writing defaults</Button>
          </div>
          {status ? <>
            <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(170px,1fr))",gap:10}}>
              <div><small style={muted}>Language</small><div><strong>{editorialSettings.language==="id"?"Indonesian (Bahasa Indonesia)":editorialSettings.language??"Indonesian"}</strong></div></div>
              <div><small style={muted}>Article type</small><div><strong>{editorialSettings.articleType||"Not configured"}</strong></div></div>
              <div><small style={muted}>Search intent</small><div><strong>{editorialSettings.searchIntent||"Not configured"}</strong></div></div>
              <div><small style={muted}>Research depth</small><div><strong>{editorialSettings.researchDepth==="deep"?"Deep research":"Standard research"}</strong></div></div>
              <div><small style={muted}>Word-count range</small><div><strong>{editorialSettings.wordCountMin??"—"}–{editorialSettings.wordCountTarget??"—"}–{editorialSettings.wordCountMax??"—"} words</strong></div></div>
              <div><small style={muted}>FAQ</small><div><strong>{editorialSettings.includeFaq ? "Included, up to " + editorialSettings.faqCount + " questions" : "Disabled"}</strong></div></div>
              <div><small style={muted}>Structured data</small><div><strong>{editorialSettings.includeSchema?"Recommendations enabled":"Disabled"}</strong></div></div>
              <div><small style={muted}>Internal links</small><div><strong>{editorialSettings.includeInternalLinks?"Recommendations enabled":"Disabled"}</strong></div></div>
              <div><small style={muted}>Source research</small><div><strong>{editorialSettings.includeSourceResearch?"Enabled":"Disabled"}</strong></div></div>
              <div><small style={muted}>Search Console context</small><div><strong>{editorialSettings.useSearchConsole?"Enabled when supplied":"Disabled"}</strong></div></div>
              <div><small style={muted}>Analytics context</small><div><strong>{editorialSettings.useAnalytics?"Enabled when supplied":"Disabled"}</strong></div></div>
            </div>
            <div style={{borderTop:"1px solid var(--color-kumo-line)",paddingTop:10}}>
              <strong>Brand tone of voice</strong><p style={{...muted,whiteSpace:"pre-wrap",marginBottom:10}}>{editorialSettings.toneOfVoice||"No tone configured."}</p>
              <strong>Target audience</strong><p style={{...muted,whiteSpace:"pre-wrap",marginBottom:10}}>{editorialSettings.audience||"No audience configured."}</p>
              <strong>Editorial guardrails</strong><p style={{...muted,whiteSpace:"pre-wrap",marginBottom:10}}>{editorialSettings.editorialGuardrails||"No guardrails configured."}</p>
              <strong>Trusted research sources</strong><p style={muted}>{editorialSettings.trustedSourceUrls?.length?editorialSettings.trustedSourceUrls.join(" · "):"No trusted source URLs configured."}</p>
            </div>
          </> : <div aria-busy="true" style={{height:80,borderRadius:8,background:"var(--color-kumo-line)",opacity:.45}}/>}
        </div>
        
        <ul style={{ margin: "12px 0 0", paddingLeft: 20, display: "grid", gap: 6 }}>
          <li style={muted}>{daily.nextRunAt ? <>Next run: {formatTime(daily.nextRunAt)} WIB</> : "Next run: Not scheduled"}</li>
          <li style={muted}>{daily.lastRunAt ? <>Last run: {formatTime(daily.lastRunAt)} WIB</> : "Last run: No previous run"}</li>
          {daily.lastResult?.status === "success" && daily.lastResult?.title ? <li style={muted}>Latest draft created: {daily.lastResult.title}</li> : null}
          {daily.lastResult?.status === "failed" ? <li role="alert" style={{ color: "var(--color-kumo-danger)" }}>Last generation failed: {daily.lastResult.error || "Unknown error"}</li> : null}
          {daily.lastResult?.status === "success" && daily.lastResult?.queueWarning ? <li role="alert" style={{ color: "var(--color-kumo-danger)" }}>{daily.lastResult.queueWarning}</li> : null}
          {daily.lastResult?.status === "success" && daily.lastResult?.imageWarning ? <li style={muted}>Draft saved without a featured image: {daily.lastResult.imageWarning}</li> : null}
          {daily.lastResult?.status === "skipped" ? <li style={muted}>Today's run was skipped: {daily.lastResult.error || "No eligible topic was available."}</li> : null}
          {daily.lastResult?.status === "failed" && daily.lastResult?.nextRetryAt ? <li style={muted}>Automatic retry scheduled: {formatTime(daily.lastResult.nextRetryAt)} WIB</li> : null}
        </ul>
        {daily.lastResult?.status === "failed" && daily.lastResult?.date === daily.today && Number(daily.lastResult?.attempts ?? 1) < 2 ? <div style={{display:"flex",alignItems:"center",gap:12,flexWrap:"wrap",marginTop:8}}><Button type="button" variant="secondary" size="sm" icon={ArrowsClockwiseIcon} loading={retrying} onClick={()=>void retryFailedRun()}>Retry failed draft now</Button><small style={muted}>Uses the one remaining retry allowed for today's schedule.</small></div>:null}
        {notice ? <p role="status" style={{ ...muted, margin: 0 }}>{notice}</p> : null}
        </div>
        <div hidden={planningTab !== "queue"}><div style={{...panel,display:"grid",gap:10,marginBottom:12}}>{notice ? <p role="status" style={{ ...muted, margin: 0 }}>{notice}</p> : null}
          <div><strong>Upcoming topic queue</strong><p style={muted}>This is the actual execution queue. SEO &amp; Content Intelligence researches and approves topics; AI Editorial owns the final queued title, keyword, order and generation schedule. A topic is removed automatically after a draft is successfully created.</p></div>
          {daily.topicQueue?.length ? daily.topicQueue.map((topic:any,index:number)=><div key={topic.id??index} style={{display:"grid",gridTemplateColumns:"minmax(0,1fr) auto",gap:10,alignItems:"end",borderTop:"1px solid var(--color-kumo-line)",paddingTop:10}}>
            <div style={{display:"grid",gap:8,minWidth:0}}>
              <Input size="sm" label="Article topic" value={queueEdits[topic.id]?.topic??topic.topic} onChange={(event)=>setQueueEdits(current=>({...current,[topic.id]:{topic:event.target.value,primaryKeyword:current[topic.id]?.primaryKeyword??topic.primaryKeyword}}))}/>
              <Input size="sm" label="Primary keyword" value={queueEdits[topic.id]?.primaryKeyword??topic.primaryKeyword} onChange={(event)=>setQueueEdits(current=>({...current,[topic.id]:{topic:current[topic.id]?.topic??topic.topic,primaryKeyword:event.target.value}}))}/>
              <small style={muted}>Source: {topic.source==="seo-content-intelligence"?"SEO & Content Intelligence":topic.source==="manual-override"?"Edited in AI Editorial":"Manual editorial entry"}{topic.category?" · "+topic.category:""}</small>
            </div>
            <div style={{display:"grid",gap:6}}><Button size="xs" variant="secondary" icon={ArrowUpIcon} disabled={index===0} onClick={()=>void reorderQueue(index,-1)}>Move up</Button><Button size="xs" variant="secondary" icon={ArrowDownIcon} disabled={index===(daily.topicQueue.length-1)} onClick={()=>void reorderQueue(index,1)}>Move down</Button><Button size="xs" variant="secondary" onClick={()=>void saveQueuedTopic(topic,false)}>Save</Button><Button size="xs" variant="secondary" onClick={()=>void saveQueuedTopic(topic,true)}>Remove</Button></div>
          </div>) : <p style={muted}>No approved topics are queued. Open SEO &amp; Content Intelligence → New Content to discover and approve topics. Automation will skip generation while this queue is empty.</p>}
        </div>
        </div>
        <div hidden={planningTab !== "calendar"}>{notice ? <p role="status" style={{ ...muted, margin: "0 0 12px" }}>{notice}</p> : null}<EditorialOperationsPanel mode="calendar" /></div>
        <div hidden={planningTab !== "history"}>{notice ? <p role="status" style={{ ...muted, margin: "0 0 12px" }}>{notice}</p> : null}{daily.history?.length ? <div style={{marginTop:14,borderTop:"1px solid var(--color-kumo-line)",paddingTop:12}}>
          <h3 style={{display:"flex",alignItems:"center",gap:8,marginTop:0}}><ArrowsClockwiseIcon size={17}/> Recent generation history</h3>
          <div style={{display:"grid",gap:8}}>{daily.history.slice(0,8).map((entry:any,index:number)=><div key={(entry.startedAt??entry.date??"run")+"-"+index} style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",gap:12,flexWrap:"wrap",padding:"8px 0",borderBottom:"1px solid var(--color-kumo-line)"}}>
            <div><strong>{entry.title || (entry.status==="failed"?"Generation failed":entry.status==="skipped"?"Run skipped":"Generation run")}</strong><div style={muted}>{entry.date}{entry.wordCount? " · "+entry.wordCount+" words":""}{entry.qualityScore!=null?" · quality "+entry.qualityScore+"/100":""}</div>{entry.error?<small style={{color:"var(--color-kumo-danger)"}}>{entry.error}</small>:null}</div>
            <Badge variant={entry.status==="success"?"success":entry.status==="failed"?"error":"secondary"}>{entry.status}</Badge>
          </div>)}</div>
        </div>:null}
      </div>

      <div hidden={activeTab !== "seo"} style={panel}>
        <h2>SEO Optimiser & Content Intelligence</h2>
        <p style={muted}>Analyse an article before publication. This read-only analysis checks content quality and the existing EmDash library. It does not call an AI model or modify saved content.</p>
        <div className="ai-seo-grid">
          <Input label="Article title" size="base" value={seoInput.title} onChange={(event) => setSeoInput((v) => ({ ...v, title: event.target.value }))} />
          <Input label="Primary keyword" size="base" value={seoInput.primaryKeyword} onChange={(event) => setSeoInput((v) => ({ ...v, primaryKeyword: event.target.value }))} />
          <Input label="SEO title" size="base" placeholder="Leave blank to use the article title" value={seoInput.metaTitle} onChange={(event) => setSeoInput((v) => ({ ...v, metaTitle: event.target.value }))} />
          <Input label="Secondary keywords" size="base" placeholder="Separate keywords with commas" value={seoInput.secondaryKeywords} onChange={(event) => setSeoInput((v) => ({ ...v, secondaryKeywords: event.target.value }))} />
          <Input label="Featured image alt text" size="base" value={seoInput.imageAlt} onChange={(event) => setSeoInput((v) => ({ ...v, imageAlt: event.target.value }))} />
          <InputArea className="ai-seo-full" label="Meta description" size="base" rows={3} value={seoInput.metaDescription} onChange={(event) => setSeoInput((v) => ({ ...v, metaDescription: event.target.value }))} />
          <InputArea className="ai-seo-full" label="Article content (plain text or Markdown)" size="base" rows={8} placeholder="Paste the article content you want to analyse…" value={seoInput.content} onChange={(event) => setSeoInput((v) => ({ ...v, content: event.target.value }))} />
        </div>
        <div style={{ marginTop: 16 }}>
          <Button type="button" variant="primary" size="sm" icon={MagnifyingGlassIcon} loading={analyzing} disabled={!seoInput.title.trim() || !seoInput.primaryKeyword.trim() || !seoInput.content.trim()} onClick={() => void analyzeContent()}>
            Analyse SEO & content
          </Button>
        </div>
        {seoAnalysis ? <div style={{ marginTop: 20 }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12, flexWrap: "wrap" }}>
            <strong>SEO readiness score</strong><strong style={{ fontSize: 28 }}>{seoAnalysis.score}/100</strong>
          </div>
          <div style={{ height: 8, background: "var(--color-kumo-line)", borderRadius: 99, overflow: "hidden", margin: "8px 0 14px" }}>
            <div style={{ height: "100%", width: seoAnalysis.score + "%", background: "var(--color-kumo-brand)" }} />
          </div>
          <p style={muted}>{seoAnalysis.wordCount} words · {seoAnalysis.headingCount} headings · {seoAnalysis.corpus?.publishedArticles ?? 0} published articles analysed</p>
          <h3>Suggested SEO metadata</h3>
          <div style={{ ...panel, marginBottom: 12 }}>
            <strong>Suggested SEO title</strong>
            <p>{seoAnalysis.suggestedMetaTitle || "No suggestion available."}</p>
            <Button type="button" size="xs" variant="secondary" onClick={() => setSeoInput((v) => ({ ...v, metaTitle: seoAnalysis.suggestedMetaTitle || v.metaTitle }))}>Use suggested title</Button>
            <strong style={{ display: "block", marginTop: 12 }}>Suggested meta description</strong>
            <p>{seoAnalysis.suggestedMetaDescription || "Add article content to generate a suggestion."}</p>
            <Button type="button" size="xs" variant="secondary" onClick={() => setSeoInput((v) => ({ ...v, metaDescription: seoAnalysis.suggestedMetaDescription || v.metaDescription }))}>Use suggested description</Button>
          </div>
          {seoAnalysis.secondaryKeywordCoverage?.length ? <><h3>Secondary keyword coverage</h3><ul>{seoAnalysis.secondaryKeywordCoverage.map((item: any) => <li key={item.keyword}>{item.found ? "✓" : "○"} {item.keyword}: {item.found ? "Found in article" : "Not found in article"}</li>)}</ul></> : null}
          <h3>SEO checks</h3>
          <ul>{seoAnalysis.checks?.map((check: any) => <li key={check.key} style={{ marginBottom: 6 }}><strong>{check.passed ? "✓" : "○"} {check.label}:</strong> {check.detail}</li>)}</ul>
          <h3>Internal link recommendations</h3>
          {seoAnalysis.internalLinks?.length ? <ul>{seoAnalysis.internalLinks.map((item: any) => <li key={item.slug}><a href={item.url}>{item.title}</a> · {item.score}% topic similarity · suggested anchor: “{item.anchorText}”</li>)}</ul> : <p style={muted}>No strong related articles found in the analysed library.</p>}
          <h3>Internal links needing verification</h3>
          {seoAnalysis.brokenInternalLinks?.length ? <ul>{seoAnalysis.brokenInternalLinks.map((item: any) => <li key={item.href}><code>{item.path}</code> {item.anchorText ? "(“" + item.anchorText + "”)" : ""} · {item.reason}</li>)}</ul> : <p style={muted}>No unresolved internal links detected in the available content sample.</p>}
          <h3>Potential orphaned content</h3>
          {seoAnalysis.orphanedContent?.length ? <ul>{seoAnalysis.orphanedContent.slice(0, 8).map((item: any) => <li key={item.slug}><a href={item.url}>{item.title}</a></li>)}</ul> : <p style={muted}>No orphaned articles detected in the available content sample.</p>}
          <h3>Keyword clusters</h3>
          {seoAnalysis.keywordClusters?.length ? <ul>{seoAnalysis.keywordClusters.slice(0, 8).map((item: any) => <li key={item.cluster}><strong>{item.cluster}</strong> · {item.keywords.join(", ")} · {item.supportingArticles} supporting articles</li>)}</ul> : <p style={muted}>Not enough recurring phrases to form keyword clusters.</p>}
          <h3>Topic opportunities</h3>
          {seoAnalysis.topicSuggestions?.length ? <ul>{seoAnalysis.topicSuggestions.slice(0, 8).map((item: any) => <li key={item.topic}><strong>{item.topic}</strong> · appears across {item.supportingArticles} published articles</li>)}</ul> : <p style={muted}>No recurring topic gaps detected yet.</p>}
          <h3>Possible keyword overlap</h3>
          {seoAnalysis.cannibalization?.length ? <ul>{seoAnalysis.cannibalization.map((item: any) => <li key={item.slug}><a href={item.url}>{item.title}</a> · {item.score}% overlap</li>)}</ul> : <p style={muted}>No strong keyword overlap detected in the available content sample.</p>}
          <p style={muted}>Scores and similarity are editorial heuristics, not Google ranking predictions. Results cover the first 100 posts and 100 pages returned by EmDash.</p>
        </div> : null}</div>
      </div>

      <div hidden={activeTab !== "research"} style={panel}>
        {notice ? <p role="status" style={{ ...muted, margin: 0 }}>{notice}</p> : null}
        <EditorialOperationsPanel mode="research" />
      </div>
      
      <div hidden={activeTab !== "settings"} style={panel}>
        {notice ? <p role="status" style={{ ...muted, margin: 0 }}>{notice}</p> : null}
        <EditorialSettingsPanel />
      </div>

      <div hidden={activeTab !== "draft"} style={panel}>
        {notice ? <p role="status" style={{ ...muted, margin: 0 }}>{notice}</p> : null}
        <form onSubmit={submit} style={{ display: "grid", gap: 12 }}>
          <div>
            <h2>Generate article draft</h2>
            <p style={muted}>Provide a structured SEO brief with aggregated GSC/GA4 context, target keywords, existing URLs and trusted source URLs. Do not include visitor-level personal information.</p>
          </div>
          <div style={{ ...panel, display:"grid", gap:12 }}>
            <div><h3 style={{margin:"0 0 4px"}}>Per-article overrides</h3><p style={muted}>Optional. Leave any field blank to inherit your global Editorial Settings.</p></div>
            <div className="ai-seo-grid">
              <Input label="Primary keyword" size="base" placeholder="Use the keyword in your SEO brief" value={articleOverrides.primaryKeyword} onChange={(event)=>setArticleOverrides(v=>({...v,primaryKeyword:event.target.value}))}/>
              <Input label="Secondary keywords" size="base" placeholder="Comma-separated; optional override" value={articleOverrides.secondaryKeywords} onChange={(event)=>setArticleOverrides(v=>({...v,secondaryKeywords:event.target.value}))}/>
              <Input label="Minimum words" type="number" size="base" placeholder="Use global default" value={articleOverrides.wordCountMin} onChange={(event)=>setArticleOverrides(v=>({...v,wordCountMin:event.target.value}))}/>
              <Input label="Target words" type="number" size="base" placeholder="Use global default" value={articleOverrides.wordCountTarget} onChange={(event)=>setArticleOverrides(v=>({...v,wordCountTarget:event.target.value}))}/>
              <Input label="Maximum words" type="number" size="base" placeholder="Use global default" value={articleOverrides.wordCountMax} onChange={(event)=>setArticleOverrides(v=>({...v,wordCountMax:event.target.value}))}/>
              <Input label="Article type" size="base" placeholder="Use global default" value={articleOverrides.articleType} onChange={(event)=>setArticleOverrides(v=>({...v,articleType:event.target.value}))}/>
              <Input label="Search intent" size="base" placeholder="Use global default" value={articleOverrides.searchIntent} onChange={(event)=>setArticleOverrides(v=>({...v,searchIntent:event.target.value}))}/>
              <Input label="Target audience" size="base" placeholder="Use global default" value={articleOverrides.audience} onChange={(event)=>setArticleOverrides(v=>({...v,audience:event.target.value}))}/>
              <InputArea className="ai-seo-full" label="Tone of voice override" size="base" rows={2} placeholder="Leave blank to use your global brand voice" value={articleOverrides.toneOfVoice} onChange={(event)=>setArticleOverrides(v=>({...v,toneOfVoice:event.target.value}))}/>
            </div>
          </div>
          <InputArea label="SEO brief (JSON)" size="base" rows={22} spellCheck={false} value={brief} onChange={(event) => setBrief(event.target.value)} />
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <Button type="submit" variant="primary" size="sm" icon={FileTextIcon} loading={loading} disabled={!status?.ready}>
              Generate article draft
            </Button>
            <span style={muted}>Generation creates an unpublished draft only.</span>
          </div>
        </form>
      </div>

      {error ? <p role="alert" style={panel}><WarningCircleIcon size={16} /> {error}</p> : null}
      {result ? <section style={{ ...panel, marginTop: 16 }}>
        <h2>Draft created successfully</h2>
        <p><strong>{result.title}</strong></p>
        <p>Status: {result.status}. Estimated usage: {result.estimatedNeurons} neurons. · {result.wordCount ?? "—"} words.</p>
        <div style={{display:"flex",alignItems:"center",gap:10,flexWrap:"wrap"}}><strong>Editorial quality score: {result.qualityScore ?? "—"}/100</strong><Badge variant={Number(result.qualityScore)>=80?"success":"secondary"}>{Number(result.qualityScore)>=80?"Ready for editor review":"Needs improvement"}</Badge>{result.needsFactCheck?<Badge variant="secondary">Fact-check required</Badge>:null}{result.editorialReviewed?<Badge variant="success">AI editorial review completed</Badge>:<Badge variant="secondary">First-pass draft</Badge>}</div>
        {result.qualityChecks?.some((check:any)=>!check.passed)?<ul>{result.qualityChecks.filter((check:any)=>!check.passed).map((check:any)=><li key={check.key}>{check.detail}</li>)}</ul>:null}
        {result.needsFactCheck ? <p role="status"><WarningCircleIcon size={16} /> Fact-checking and source verification are required before publication.</p> : null}
        {result.imageUrl ? <img src={result.imageUrl} alt={result.imageAlt || result.title} style={{ display: "block", width: "100%", maxWidth: 560, height: "auto", borderRadius: 8, margin: "12px 0" }} /> : null}
        {result.schemaRecommendations?.length ? <div style={{...panel,marginTop:12}}><h3 style={{display:"flex",alignItems:"center",gap:8,marginTop:0}}><MagnifyingGlassIcon size={17}/> Structured data recommendations</h3><ul>{result.schemaRecommendations.map((item:string,index:number)=><li key={index}>{item}</li>)}</ul><p style={muted}>Recommendations only. Confirm that the site template implements the corresponding schema before assuming it is live.</p></div>:null}
        <a href={result.adminPath}>Open draft in EmDash</a>
      </section> : null}
    </section>
  );
}
