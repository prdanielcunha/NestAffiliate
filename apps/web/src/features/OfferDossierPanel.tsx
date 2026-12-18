import {useState,type FormEvent} from 'react';
import {buildOfferDossier,type OfferDNA} from '../../../../packages/radar/offer-dossier';
import {CASH_GATES,GLOBAL_WEIGHTS,type Dimension,type Gate,type GateStatus} from '../../../../packages/radar/cash-first';
import {conceptDraft,evaluateDraftReview,reviewDraft,type CashReview,type ResearchDraft,type StoredResearchDraft} from '../../../../packages/radar/research-workspace';
import type {ResearchObservation} from '../../../../packages/radar/manual-mining';
const gapLabels:Record<string,string>={
 COMPARE_DISTINCT_OFFERS:'Comparar ofertas e vendedores distintos',INDEPENDENT_SOURCE_FAMILIES:'Obter sinais de famílias independentes',FREE_ALTERNATIVES:'Pesquisar alternativas gratuitas',DIFFERENTIATION_HYPOTHESIS:'Definir diferencial demonstrável',REVIEW_DEMAND_AND_TRENDS_30_90_365:'Verificar demanda em 30, 90 e 365 dias',VERIFY_CONSERVATIVE_MARGIN:'Validar margem conservadora',VERIFY_ELIGIBILITY:'Validar elegibilidade fiscal, jurídica e pagamentos',REVIEW_PRODUCT_QUALITY:'Testar qualidade do produto original'
};
const dimensions:Record<Dimension,string>={destinationDemand:'Demanda no destino',competitiveGap:'Lacuna competitiva',conservativeMargin:'Margem conservadora',originEvidence:'Evidência na origem',acquisitionCost:'Custo de aquisição',production:'Produção e localização',digitalGrowth:'Crescimento digital'};
const gateLabels:Record<Gate,string>={destinationDemand:'Demanda comercial no destino',competitors:'Concorrentes distintos',commercialPersistence:'Persistência comercial',demandTrend:'Tendência sem declínio inexplicado',pricePressure:'Pressão de preços administrável',differentiation:'Diferencial demonstrável',productViability:'Produto original testado',positiveMargin:'Margem positiva validada',eligibility:'Fiscalidade e pagamentos validados',budgetAndDemo:'Demonstração e limite aprovados'};
const holdGates:readonly Gate[]=['productViability','positiveMargin','eligibility','budgetAndDemo'];
const potentialLabels:Record<string,string>={HIGH:'Alto potencial — hipótese',EXTREME:'Potencial extremo — hipótese',MODERATE:'Moderado',LOW:'Baixo',INVESTIGATE:'Investigar',BLOCKED:'Bloqueado'};
type Save=(records:readonly ResearchDraft[])=>Promise<number>;
export function OfferDossierPanel({destination,rows,drafts,save,editable}:{destination:string;rows:readonly ResearchObservation[];drafts:readonly StoredResearchDraft[];save:Save;editable:boolean}){
 const [selected,setSelected]=useState('');
 const [ids,setIds]=useState<string[]>([]);
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const observations=rows.filter(row=>row.destination===destination);
 const concepts=drafts.flatMap(d=>d.kind==='CONCEPT'&&d.destination===destination?[d]:[]);
 const current=concepts.find(c=>c.id===selected)??concepts[0];
 const dossier=current?buildOfferDossier(current.payload,observations):null;
 const reviews=drafts.flatMap(d=>d.kind==='REVIEW'&&d.destination===destination&&d.payload.conceptId===current?.id?[d]:[]);
 const latest=reviews.slice().sort((a,b)=>b.payload.reviewedAt.localeCompare(a.payload.reviewedAt))[0];
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');setNotice('');
  const form=e.currentTarget,f=new FormData(form),get=(k:string)=>String(f.get(k)??'').trim();
  const next:OfferDNA={concept:get('concept'),destination,adultBuyer:get('buyer'),problem:get('problem'),format:get('format'),differentiationHypothesis:get('difference'),freeAlternatives:get('alternatives').split('\n').map(x=>x.trim()).filter(Boolean),productionRisks:get('risks').split('\n').map(x=>x.trim()).filter(Boolean),evidenceIds:ids.filter(id=>observations.some(o=>o.id===id))};
  try{
   const record=conceptDraft('concept:'+crypto.randomUUID(),next);
   if(concepts.some(c=>c.payload.concept.trim().toLocaleLowerCase('pt-BR')===next.concept.trim().toLocaleLowerCase('pt-BR')))throw new Error('Duplicate');
   await save([record]);setSelected(record.id);setIds([]);form.reset();setNotice('Conceito original salvo como hipótese. Avalie o dossiê abaixo.');
  }catch{setError('Não foi possível salvar. Revise os campos, a conexão e evite conceitos duplicados no mesmo destino.')}
 }
 function download(){
  if(!dossier)return;
  const review=latest&&evaluateDraftReview(latest.payload,dossier.dna,rows,new Date().toISOString());
  const url=URL.createObjectURL(new Blob([JSON.stringify({...dossier,review:latest?.payload??null,assessment:review??null},null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='nestaffiliate-dossie-'+destination.toLowerCase()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <section className="seasonal-detail">
 <header><p className="seasonal-eyebrow">Cash First · Offer DNA</p><h2>Conceitos e dossiês · {destination}</h2><p>Estude a utilidade de uma oferta sem copiar conteúdo. A demanda de cada conceito precisa ser pesquisada no destino.</p></header>
 <details open={concepts.length===0}><summary>Registrar conceito original</summary>
 <form className="manual-research-form" onSubmit={e=>void submit(e)}>
 <label>Conceito original<input name="concept" disabled={!editable} required maxLength={150}/></label>
 <label>Comprador adulto<input name="buyer" disabled={!editable} required maxLength={200}/></label>
 <label>Problema a resolver<textarea name="problem" disabled={!editable} required rows={2} maxLength={2000}/></label>
 <label>Formato e entregáveis<textarea name="format" disabled={!editable} required rows={2} maxLength={2000}/></label>
 <label>Diferencial a testar<textarea name="difference" disabled={!editable} rows={2} maxLength={2000}/></label>
 <label>Alternativas gratuitas (uma por linha)<textarea name="alternatives" disabled={!editable} rows={2} maxLength={4000}/></label>
 <label>Riscos de produção (um por linha)<textarea name="risks" disabled={!editable} rows={2} maxLength={4000}/></label>
 <fieldset className="research-note"><legend>Vincular observações do destino (até 200)</legend>{observations.length===0?<p>Registre ou importe observações primeiro.</p>:observations.map(o=><label key={o.id} className="dossier-evidence-choice"><input type="checkbox" disabled={!editable||ids.length>=200&&!ids.includes(o.id)} checked={ids.includes(o.id)} onChange={e=>setIds(old=>e.target.checked?[...old,o.id]:old.filter(id=>id!==o.id))}/><span>{o.title||o.query} · {o.source} · {o.outcome}</span></label>)}</fieldset>
 {error&&<p role="alert">{error}</p>}<button type="submit" disabled={!editable}>Gerar e salvar dossiê</button>
 </form></details>
 {notice&&<p role="status">{notice}</p>}
 {concepts.length>0&&<div className="seasonal-controls"><label>Conceito salvo<select value={current?.id??''} onChange={e=>setSelected(e.target.value)}>{concepts.map(c=><option key={c.id} value={c.id}>{c.payload.concept}</option>)}</select></label><span>{concepts.length} hipóteses registradas neste destino</span></div>}
 {dossier&&current&&<div className="seasonal-detail" aria-live="polite"><h3>{dossier.dna.concept}</h3><p>{dossier.dna.adultBuyer} · {dossier.dna.format}</p><p>{dossier.dna.problem}</p><p>{dossier.summary.distinctOffers} ofertas distintas · {dossier.summary.sourceFamilies.length} famílias de fontes.</p><p>Saturação: dados insuficientes até avaliação temporal. Demanda não comprovada.</p><h3>Próximas ações gratuitas</h3><ul>{dossier.gaps.map(g=><li key={g}>{gapLabels[g]||g}</li>)}</ul><button onClick={download}>Exportar dossiê JSON</button>
 <CashReviewPanel key={current.id+':'+(latest?.id??'new')} conceptId={current.id} dna={dossier.dna} rows={rows} existing={latest?.payload} save={save} editable={editable}/>
 </div>}
 </section>;
}
function CashReviewPanel({conceptId,dna,rows,existing,save,editable}:{conceptId:string;dna:OfferDNA;rows:readonly ResearchObservation[];existing?:CashReview;save:Save;editable:boolean}){
 const [message,setMessage]=useState('');
 const [error,setError]=useState('');
 const now=new Date().toISOString();
 const eligible=rows.filter(r=>dna.evidenceIds.includes(r.id)&&r.destination===dna.destination&&r.outcome==='OFFER'&&Date.parse(r.observedAt)<=Date.parse(now)&&Date.parse(now)-Date.parse(r.observedAt)<30*86400000);
 const result=existing?evaluateDraftReview(existing,dna,rows,now):null;
 async function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');setMessage('');
  const data=new FormData(e.currentTarget),get=(key:string)=>String(data.get(key)??'').trim();
  const review:CashReview={conceptId,reviewedAt:new Date().toISOString(),dimensions:{},gates:{}};
  try{
   for(const key of Object.keys(GLOBAL_WEIGHTS) as Dimension[]){
    const grade=get('rating-'+key);if(grade==='')continue;
    const evidenceId=get('dim-evidence-'+key),justification=get('dim-note-'+key);
    if(!eligible.some(r=>r.id===evidenceId)||!justification)throw new Error('Unsupported rating');
    review.dimensions[key]={rating:Number(grade),evidenceId,justification};
   }
   for(const key of CASH_GATES){
    const status=get('gate-'+key) as GateStatus;if(status==='PENDING')continue;
    const evidenceId=get('gate-evidence-'+key),justification=get('gate-note-'+key);
    if(!eligible.some(r=>r.id===evidenceId)||!justification)throw new Error('Unsupported gate');
    if(holdGates.includes(key)&&status==='PASS')throw new Error('Unavailable gate');
    review.gates[key]={status,evidenceId,justification};
   }
   await save([reviewDraft('review:'+crypto.randomUUID(),dna.destination,review)]);setMessage('Revisão registrada como hipótese humana; nenhuma venda ou gasto autorizado.');
  }catch{setError('Cada nota ou gate avaliado precisa de justificativa e referência válida. Gates operacionais exigem validação externa.')}
 }
 const options=eligible.map(r=><option key={r.id} value={r.id}>{r.title||r.query} · {r.origin} · {r.source}</option>);
 return <section className="research-review-status">
 <h3>Avaliação Cash First</h3><p>Notas de 0 a 5, com justificativa e evidência vinculada observada nos últimos 30 dias. Sinais de anúncios não pontuam. O score não representa chance de venda.</p>
 {result?<div role="status"><strong>{result.score.toFixed(1)}/100 · cobertura {result.coverage}%</strong><p>{potentialLabels[result.potential]} · {result.pending.length} gates pendentes ou reprovados</p><p>Revisão humana em {existing?.reviewedAt.slice(0,10)}. Evidências expiradas ou arquivadas deixam de pontuar. Venda e mídia bloqueadas.</p><ul>{result.pending.map(g=><li key={g}>{gateLabels[g]}</li>)}</ul></div>:<p>Sem avaliação registrada; cobertura não confirmada.</p>}
 {!eligible.length&&<p>Vincule ofertas recentes a um novo conceito. Nenhuma nota será atribuída só com anúncios.</p>}
 <details><summary>Registrar revisão com evidências</summary>
 <form className="manual-research-form cash-review-grid" onSubmit={e=>void submit(e)}>
 {Object.entries(dimensions).map(([key,label])=>{const k=key as Dimension;const old=existing?.dimensions[k];return <fieldset key={k} className="research-note"><legend>{label} · {GLOBAL_WEIGHTS[k]}%</legend><label>Nota<select aria-label="Nota" name={'rating-'+k} disabled={!editable} defaultValue={old?.rating??''}><option value="">Não avaliado</option>{[0,1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label><label>Evidência<select aria-label="Evidência" name={'dim-evidence-'+k} disabled={!editable} defaultValue={old?.evidenceId??''}><option value="">Selecione</option>{options}</select></label><label>Justificativa<input aria-label="Justificativa" name={'dim-note-'+k} disabled={!editable} maxLength={500} defaultValue={old?.justification??''}/></label></fieldset>})}
 <h3 className="research-note">Gates de caixa</h3>
 {CASH_GATES.map(k=>{const old=existing?.gates[k];return <fieldset key={k} className="research-note"><legend>{gateLabels[k]}</legend><label>Estado<select name={'gate-'+k} disabled={!editable} defaultValue={old?.status??'PENDING'}><option value="PENDING">Pendente</option>{!holdGates.includes(k)&&<option value="PASS">Hipótese favorável</option>}<option value="FAIL">Reprovado</option></select></label><label>Evidência<select name={'gate-evidence-'+k} disabled={!editable} defaultValue={old?.evidenceId??''}><option value="">Selecione</option>{options}</select></label><label>Justificativa<input name={'gate-note-'+k} disabled={!editable} maxLength={500} defaultValue={old?.justification??''}/></label>{holdGates.includes(k)&&<p>Validação operacional necessária; não é possível confirmar neste formulário.</p>}</fieldset>})}
 {error&&<p role="alert">{error}</p>}{message&&<p role="status">{message}</p>}<button disabled={!editable||!eligible.length} type="submit">Salvar avaliação de caixa</button>
 </form></details>
 </section>;
}
