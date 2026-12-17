'use client';

import { useCallback, useEffect, useState, type FormEvent } from 'react';

const sourceTypes = ['COMPANY_FILING','COMPANY_ANNOUNCEMENT','COMPANY_DOCUMENTATION','REGULATORY_FILING','FOUNDER_INTERVIEW','BUSINESS_JOURNALISM','RESEARCH_PAPER','INDUSTRY_REPORT','CUSTOMER_FEEDBACK','OTHER'];
const evidence = ['VERIFIED','REPORTED','ESTIMATED','INTERPRETATION','ILLUSTRATIVE','UNKNOWN'];
const groups = ['HIGH','MEDIUM','LOW'];
const input = 'mt-1 block w-full rounded-lg border border-input bg-background px-3 py-2 text-sm';
const panel = 'space-y-3 rounded-xl border border-border bg-card p-5';
const button = 'rounded-lg bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground disabled:opacity-60';
function human(s: string) { return s.replaceAll('_',' ').toLowerCase(); }

type Source = { id:string; title:string; url:string; publisher?:string|null; author?:string|null; sourceType:string; publishedAt?:string|null; accessedAt?:string|null; _count?:Record<string,number> };
type Claim = { id:string; claimText:string; companyId:string; evidenceStatus:string; confidence:string; verificationStatus:string|null; updatedAt:string; sources:{ sourceId:string; source:Source; supportingContext:string|null }[] };
type State = { companies:{id:string;name:string;slug:string}[]; sources:Source[]; claims:Claim[] };
type Citation = {sourceId:string; supportingContext:string};
const empty:State = {companies:[],sources:[],claims:[]};

export function ResearchSourceEditor() {
  const [data,setData] = useState(empty);
  const [company,setCompany] = useState('');
  const [search,setSearch] = useState('');
  const [activeSearch,setActiveSearch] = useState('');
  const [source,setSource] = useState<Source|null>(null);
  const [claim,setClaim] = useState<Claim|null>(null);
  const [picked,setPicked] = useState<Citation[]>([]);
  const [choice,setChoice] = useState('');
  const [nonce,setNonce] = useState(0);
  const [busy,setBusy] = useState(false);
  const [message,setMessage] = useState('');
  const [confirming,setConfirming] = useState(false);
  const load = useCallback(async (signal?:AbortSignal) => {
    try {
      const res = await fetch(`/api/admin/research?${new URLSearchParams({company,source:activeSearch})}`,{cache:'no-store',signal});
      if (!res.ok) throw new Error('Research records could not be loaded. Check your editing access.');
      const next = await res.json() as State;
      setData(next);
    } catch(err) { if (!signal?.aborted) setMessage(err instanceof Error ? err.message : 'Research records could not be loaded.'); }
  },[company,activeSearch]);
  useEffect(()=>{const c=new AbortController(); void load(c.signal); return ()=>c.abort();},[load]);

  async function save(payload:object) {
    if (busy) return false;
    setBusy(true); setMessage('Saving research…');
    try {
      const res=await fetch('/api/admin/research',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload)});
      const body=await res.json();
      if (!res.ok) throw new Error(body.error?.details?.[0]?.message ?? body.error?.message ?? 'The change could not be saved.');
      await load(); setMessage('Research saved.'); return true;
    } catch(err){setMessage(err instanceof Error ? err.message : 'The change could not be saved.');return false;}
    finally {setBusy(false);}
  }
  function resetSource() { setSource(null); setConfirming(false); setNonce(n=>n+1); }
  function selectClaim(c:Claim|null) {
    setClaim(c); setChoice(''); setPicked(c?.sources.map(s=>({sourceId:s.sourceId,supportingContext:s.supportingContext ?? ''})) ?? []);
  }
  async function saveSource(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); const fields=Object.fromEntries(new FormData(e.currentTarget));
    if (await save({action:'save-source',id:source?.id,...fields})) resetSource();
  }
  async function saveClaim(e:FormEvent<HTMLFormElement>) {
    e.preventDefault(); const form=e.currentTarget; const fields=Object.fromEntries(new FormData(form));
    if (await save({action:'save-claim',id:claim?.id,revision:claim?.updatedAt,companyId:company,...fields,citations:picked})) {form.reset(); selectClaim(null);}
  }
  const allSources=[...new Map([...data.sources,...(claim?.sources.map(c=>c.source) ?? [])].map(s=>[s.id,s])).values()];
  const canRemove=source && !Object.values(source._count ?? {}).some(n=>n>0);
  return <div className="space-y-5">
    <p role="status" aria-live="polite" className="min-h-5 text-sm text-primary">{message}</p>
    <section className={panel}><div><h2 className="font-semibold">Source registry</h2><p className="mt-1 text-sm text-muted-foreground">Add public evidence links or update source details. Cited URLs are kept stable so existing research does not change silently.</p></div>
      <form className="flex flex-wrap items-end gap-2" onSubmit={e=>{e.preventDefault();setActiveSearch(search);}}><label className="min-w-44 grow text-sm">Search sources<input className={input} value={search} onChange={e=>setSearch(e.target.value)} placeholder="Title or URL"/></label><button className="rounded-lg border border-border px-3 py-2 text-sm" type="submit">Search</button></form>
      <label className="block text-sm">Choose source to edit<select aria-label="Choose source to edit" className={input} value={source?.id ?? ''} onChange={e=>{setSource(data.sources.find(s=>s.id===e.target.value)??null);setConfirming(false);setNonce(n=>n+1);}}><option value="">New source</option>{data.sources.map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label>
      <form key={`source-${source?.id ?? 'new'}-${nonce}`} onSubmit={saveSource} className="space-y-3">
        <label className="block text-sm">Source title<input className={input} name="title" defaultValue={source?.title} required minLength={2} maxLength={220}/></label>
        <label className="block text-sm">Public HTTPS URL<input className={input} name="url" type="url" defaultValue={source?.url} required maxLength={1700}/></label>
        <div className="grid gap-3 sm:grid-cols-2"><label className="text-sm">Publisher<input className={input} name="publisher" defaultValue={source?.publisher ?? ''} maxLength={180}/></label><label className="text-sm">Author<input className={input} name="author" defaultValue={source?.author ?? ''} maxLength={180}/></label>
          <label className="text-sm">Published date<input className={input} name="publishedAt" type="date" defaultValue={source?.publishedAt?.slice(0,10)}/></label><label className="text-sm">Date retrieved<input className={input} name="accessedAt" type="date" defaultValue={source?.accessedAt?.slice(0,10)}/></label>
        </div>
        <label className="block text-sm">Source type<select className={`${input} capitalize`} name="sourceType" defaultValue={source?.sourceType ?? 'COMPANY_DOCUMENTATION'}>{sourceTypes.map(t=><option key={t} value={t}>{human(t)}</option>)}</select></label>
        <button className={button} type="submit" disabled={busy}>{source ? 'Save source changes' : 'Add source'}</button>
      </form>
      {canRemove && <div className="flex flex-wrap items-center gap-3 text-sm">{confirming ? <><span>Delete this unlinked source?</span><button className="underline" type="button" disabled={busy} onClick={async()=>{if(await save({action:'delete-source',id:source.id})) resetSource();}}>Delete source</button><button type="button" onClick={()=>setConfirming(false)}>Cancel</button></> : <button className="text-muted-foreground underline" type="button" onClick={()=>setConfirming(true)}>Remove unlinked source</button>}</div>}
    </section>
    <section className={panel}><div><h2 className="font-semibold">Claims and citations</h2><p className="mt-1 text-sm text-muted-foreground">Published claims appear in the company dossier. Mark a claim verified only after checking a primary source.</p></div>
      <label className="block text-sm">Company<select aria-label="Company" className={input} value={company} onChange={e=>{setCompany(e.target.value);selectClaim(null);}}><option value="">Choose company</option>{data.companies.map(c=><option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
      {company && <><label className="block text-sm">Choose claim to edit<select aria-label="Choose claim to edit" className={input} value={claim?.id ?? ''} onChange={e=>selectClaim(data.claims.find(c=>c.id===e.target.value)??null)}><option value="">New claim</option>{data.claims.filter(c=>c.companyId===company).map(c=><option key={c.id} value={c.id}>{c.claimText.slice(0,115)}</option>)}</select></label>
      <form key={`${company}-${claim?.id ?? 'new'}`} className="space-y-3" onSubmit={saveClaim}>
        <label className="block text-sm">Claim text<textarea className={input} rows={4} name="claimText" defaultValue={claim?.claimText} required minLength={6} maxLength={2500}/></label>
        <div className="grid gap-3 sm:grid-cols-3"><label className="text-sm">Evidence label<select className={`${input} capitalize`} name="evidenceStatus" aria-label="Evidence label" defaultValue={claim?.evidenceStatus ?? 'REPORTED'}>{evidence.map(v=><option key={v} value={v}>{human(v)}</option>)}</select></label><label className="text-sm">Confidence<select className={`${input} capitalize`} name="confidence" defaultValue={claim?.confidence ?? 'MEDIUM'}>{groups.map(v=><option key={v} value={v}>{human(v)}</option>)}</select></label><label className="text-sm">Review status<select className={`${input} capitalize`} name="verificationStatus" aria-label="Review status" defaultValue={claim?.verificationStatus === 'verified' ? 'reviewed' : claim?.verificationStatus ?? 'pending'}>{['pending','reviewed','disputed'].map(v=><option key={v} value={v}>{v}</option>)}</select></label></div>
        <div className="flex flex-wrap items-end gap-2"><label className="min-w-44 grow text-sm">Source to cite<select aria-label="Source to cite" className={input} value={choice} onChange={e=>setChoice(e.target.value)}><option value="">Choose from the registry</option>{allSources.filter(s=>!picked.some(p=>p.sourceId===s.id)).map(s=><option key={s.id} value={s.id}>{s.title}</option>)}</select></label><button className="rounded-lg border border-border px-3 py-2 text-sm" type="button" disabled={!choice || picked.length>=12} onClick={()=>{setPicked(v=>[...v,{sourceId:choice,supportingContext:''}]);setChoice('');}}>Attach source</button></div>
        {picked.map(p=><div key={p.sourceId} className="rounded-lg border border-border p-3 text-sm"><div className="flex items-start justify-between gap-3"><strong>{allSources.find(s=>s.id===p.sourceId)?.title ?? 'Selected source'}</strong><button className="text-muted-foreground underline" type="button" onClick={()=>setPicked(v=>v.filter(c=>c.sourceId!==p.sourceId))}>Unlink</button></div><label className="mt-2 block">What this source supports<input className={input} value={p.supportingContext} maxLength={800} onChange={e=>setPicked(v=>v.map(c=>c.sourceId===p.sourceId ? {...c,supportingContext:e.target.value} : c))}/></label></div>)}
        <button className={button} type="submit" disabled={busy}>{claim ? 'Save claim changes' : 'Publish claim'}</button>
      </form></>}
    </section>
  </div>;
}
