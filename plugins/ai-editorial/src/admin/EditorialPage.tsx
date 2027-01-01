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
      if(!response.ok||payload?.success===false)throw new Error(payload?.error?.message||"Status tidak dapat dimuat.");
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
      if(!response.ok||payload?.success===false||data?.ok===false)throw new Error(data?.error||payload?.error?.message||"Jadwal tidak dapat disimpan.");
      setStatus((current:any)=>({...current,dailyAutomation:data.dailyAutomation}));
      setNotice("Jadwal harian berhasil disimpan.");
    }catch(e){setError(e instanceof Error?e.message:String(e));}
    finally{setSavingSchedule(false);}
  }

  async function submit(event:React.FormEvent){
    event.preventDefault();setError("");setNotice("");setResult(null);
    let parsed:unknown;
    try{parsed=JSON.parse(brief);}catch{setError("SEO brief harus berupa JSON yang valid.");return;}
    setLoading(true);
    try{
      const response=await apiFetch("/_emdash/api/plugins/ai-editorial/generate",{
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({brief:parsed})
      });
      const payload=await response.json() as any;
      const data=payload?.data??payload;
      if(!response.ok||payload?.success===false||data?.ok===false){
        if(data?.candidates?.length)setNotice(data.candidates.map((item:any)=>item.title+" ("+item.slug+")").join(", "));
        throw new Error(data?.error||payload?.error?.message||"Pembuatan draft gagal.");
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
      <div><h1 style={{fontSize:24,fontWeight:700,margin:0}}>AI Editorial</h1><p style={muted}>Buat draft SEO Bahasa Indonesia dari brief manual atau jadwal editorial harian.</p></div>
      <button type="button" onClick={()=>void loadStatus()} disabled={refreshing} style={button}>{refreshing?"Memuat...":"Perbarui status"}</button>
    </header>
    <div style={panel}>
      <strong>Status integrasi</strong>
      <p style={muted}>Workers AI menggunakan model yang tersedia pada Workers Free. Anggaran internal workflow dibatasi 1.000 neuron per hari, di bawah alokasi gratis 10.000 neuron per hari.</p>
      <p>Jadwal otomatis: {status?.dailyAutomation?.enabled?"Aktif setiap hari pukul "+status.dailyAutomation.time+" WIB":"Belum aktif"}</p>
      <div style={{display:"flex",alignItems:"end",gap:10,flexWrap:"wrap",margin:"12px 0"}}>
        <label htmlFor="ai-editorial-schedule-time" style={{display:"grid",gap:5,fontWeight:600}}>Waktu pembuatan draft (WIB)
          <input id="ai-editorial-schedule-time" type="time" value={scheduleTime} onChange={(event)=>setScheduleTime(event.target.value)} style={{border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:"9px 10px",background:"var(--kumo-panel, #fff)",color:"inherit"}}/>
        </label>
        <button type="button" onClick={()=>void saveSchedule()} disabled={savingSchedule||!/^([01]\\d|2[0-3]):[0-5]\\d$/.test(scheduleTime)} style={{...button,cursor:savingSchedule?"wait":"pointer"}}>{savingSchedule?"Menyimpan...":"Simpan jadwal"}</button>
      </div>
      <p style={muted}>Zona waktu: Asia/Jakarta (WIB). Perubahan berlaku pada jadwal berikutnya.</p>
      {status?.dailyAutomation?.nextRunAt?<p style={muted}>Jadwal berikutnya: {new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.nextRunAt))} WIB</p>:null}
      {status?.dailyAutomation?.lastRunAt?<p style={muted}>Terakhir berjalan: {new Intl.DateTimeFormat("id-ID",{dateStyle:"medium",timeStyle:"short",timeZone:"Asia/Jakarta"}).format(new Date(status.dailyAutomation.lastRunAt))} WIB</p>:null}
      <p>Cloudflare API: {status?.cloudflareTokenReady?"Siap":"Belum dikonfigurasi"}</p>
      <p>Workers AI model access: {status?.aiModelsReady?"Terverifikasi":"Belum terverifikasi"}</p>
      {!status?.aiModelsReady&&status?.modelCheckError?<p role="alert" style={{color:"#b91c1c"}}>{status.modelCheckError}</p>:null}
      <p>Cloudinary: {status?.cloudinary?.plan??"Belum terverifikasi"} {status?.cloudinary?"("+status.cloudinary.usedCredits+" / "+status.cloudinary.limitCredits+" credits)":" "}</p>
      {!status?.cloudinaryReady?<p role="alert" style={{color:"#b91c1c"}}>Upload Cloudinary dinonaktifkan sampai paket Free dan batas kreditnya dapat diverifikasi dengan buffer 5 credits.</p>:null}
      <p>Model teks: <code>{status?.textModel??"Memeriksa..."}</code></p>
      <p>Model gambar: <code>{status?.imageModel??"Memeriksa..."}</code></p>
      <p style={muted}>Pemakaian workflow hari ini: {status?.freeTier?.usedNeurons??0} / {status?.freeTier?.appSafetyBudgetNeurons??1000} neuron.</p>
      <p style={muted}>Estimasi pemakaian Workers AI seluruh akun hari ini: {status?.freeTier?.accountNeuronsToday===null||status?.freeTier?.accountNeuronsToday===undefined?"Belum terverifikasi":status.freeTier.accountNeuronsToday+" neuron"}; sisa alokasi gratis: {status?.freeTier?.remainingNeurons===null||status?.freeTier?.remainingNeurons===undefined?"-":status.freeTier.remainingNeurons+" neuron"}.</p>
      {!status?.freeTier?.usageVerified?<p role="alert" style={{color:"#b91c1c"}}>Pembuatan draft dikunci sampai penggunaan akun dapat diverifikasi. {status?.freeTier?.usageError??"Periksa izin Account Analytics Read pada token Cloudflare yang sudah ada."}</p>:null}
      {status?.freeTier?.accountNeuronsToday!==null&&status?.freeTier?.accountNeuronsToday!==undefined&&status.freeTier.accountNeuronsToday>(status.freeTier.maxAccountUsageBeforeRunNeurons??7000)?<p role="alert" style={{color:"#92400e"}}>Batas aman penggunaan akun tercapai. Inferensi dinonaktifkan untuk menjaga alokasi gratis.</p>:null}
      <p style={muted}>Sistem memilih topik dari antrean editorial evergreen, memeriksa potensi duplikasi judul/slug, lalu menyiapkan maksimal satu draft per hari pada waktu yang Anda tentukan. Artikel tetap berstatus draft, perlu pemeriksaan fakta, dan tidak pernah dipublikasikan otomatis.</p>
    </div>
    <form onSubmit={submit} style={panel}>
      <label htmlFor="ai-editorial-brief" style={{display:"block",fontWeight:650,marginBottom:8}}>SEO brief (JSON)</label>
      <p style={muted}>Tempel data ringkas GSC dan GA4, keyword utama, intent, URL konten yang sudah ada, serta URL sumber tepercaya. Gunakan data agregat, bukan data pribadi pengunjung.</p>
      <textarea id="ai-editorial-brief" value={brief} onChange={(event)=>setBrief(event.target.value)} rows={22} spellCheck={false}
        style={{width:"100%",boxSizing:"border-box",fontFamily:"ui-monospace, SFMono-Regular, Menlo, monospace",fontSize:13,lineHeight:1.5,border:"1px solid var(--kumo-border, #9ca3af)",borderRadius:8,padding:12,background:"var(--kumo-panel, #fff)",color:"inherit"}} />
      <div style={{display:"flex",alignItems:"center",gap:12,marginTop:12,flexWrap:"wrap"}}>
        <button type="submit" disabled={loading||!status?.ready} style={button}>{loading?"Menyusun artikel dan gambar...":"Buat draft artikel"}</button>
        <span style={muted}>Tidak ada publikasi otomatis. Artikel dibuat sebagai draft.</span>
      </div>
    </form>
    {error?<p role="alert" style={{color:"#b91c1c",...panel}}>{error}</p>:null}
    {notice?<p style={{...panel,...muted}}>Konten yang berpotensi tumpang tindih: {notice}</p>:null}
    {result?<section style={panel}>
      <h2 style={{fontSize:18,fontWeight:700,marginTop:0}}>Draft berhasil dibuat</h2>
      <p><strong>{result.title}</strong></p>
      <p>Status: {result.status}. Estimasi pemakaian: {result.estimatedNeurons} neuron.</p>
      {result.needsFactCheck?<p role="status" style={{color:"#92400e"}}>Perlu pemeriksaan fakta dan referensi sebelum publikasi.</p>:null}
      {result.imageUrl?<img src={result.imageUrl} alt={result.title} style={{display:"block",width:"100%",maxWidth:560,height:"auto",borderRadius:10,margin:"12px 0"}}/>:null}
      <a href={result.adminPath}>Buka draft di EmDash</a>
    </section>:null}
  </section>;
}
