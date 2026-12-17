import {useState,type FormEvent} from 'react';
import {buildOfferDossier,type OfferDNA} from '../../../../packages/radar/offer-dossier';
import type {ResearchObservation} from '../../../../packages/radar/manual-mining';
const gapLabels:Record<string,string>={
 COMPARE_DISTINCT_OFFERS:'Comparar ofertas e vendedores distintos',
 INDEPENDENT_SOURCE_FAMILIES:'Obter sinais de famílias independentes',
 FREE_ALTERNATIVES:'Pesquisar alternativas gratuitas',
 DIFFERENTIATION_HYPOTHESIS:'Definir diferencial demonstrável',
 REVIEW_DEMAND_AND_TRENDS_30_90_365:'Verificar demanda em 30, 90 e 365 dias',
 VERIFY_CONSERVATIVE_MARGIN:'Validar margem conservadora',
 VERIFY_ELIGIBILITY:'Validar elegibilidade fiscal, jurídica e pagamentos',
 REVIEW_PRODUCT_QUALITY:'Testar qualidade do produto original'
};
export function OfferDossierPanel({destination,rows}:{destination:string;rows:readonly ResearchObservation[]}){
 const [dna,setDna]=useState<OfferDNA|null>(null);
 const [ids,setIds]=useState<string[]>([]);
 const [error,setError]=useState('');
 const observations=rows.filter(row=>row.destination===destination);
 const dossier=dna?buildOfferDossier(dna,observations):null;
 function submit(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');
  const f=new FormData(e.currentTarget),get=(k:string)=>String(f.get(k)??'').trim();
  const next:OfferDNA={concept:get('concept'),destination,adultBuyer:get('buyer'),problem:get('problem'),format:get('format'),differentiationHypothesis:get('difference'),freeAlternatives:get('alternatives').split('\n').filter(Boolean),productionRisks:get('risks').split('\n').filter(Boolean),evidenceIds:ids.filter(id=>observations.some(o=>o.id===id))};
  try{buildOfferDossier(next,observations);setDna(next);}catch{setError('Preencha conceito, comprador adulto, necessidade e formato.');}
 }
 function download(){
  if(!dossier)return;
  const url=URL.createObjectURL(new Blob([JSON.stringify(dossier,null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='nestaffiliate-dossie-'+destination.toLowerCase()+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <section className="seasonal-detail">
 <header><p className="seasonal-eyebrow">CASH-FIRST / OFFER DNA</p><h2>Dossiê comercial · {destination}</h2><p>Estude a utilidade de uma oferta sem copiar conteúdo. Cada conceito precisa de evidência no destino. O dossiê não libera venda nem publicidade.</p></header>
 <form className="manual-research-form" onSubmit={submit} onChange={()=>setDna(null)}>
 <label>Conceito original<input name="concept" required maxLength={150}/></label>
 <label>Comprador adulto<input name="buyer" required maxLength={200}/></label>
 <label>Problema a resolver<textarea name="problem" required rows={2}/></label>
 <label>Formato e entregáveis<textarea name="format" required rows={2}/></label>
 <label>Diferencial a testar<textarea name="difference" rows={2}/></label>
 <label>Alternativas gratuitas (uma por linha)<textarea name="alternatives" rows={2}/></label>
 <label>Riscos de produção (um por linha)<textarea name="risks" rows={2}/></label>
 <fieldset className="research-note"><legend>Vincular observações do destino</legend>{observations.length===0?<p>Registre ou importe observações primeiro.</p>:observations.map(o=><label key={o.id} className="dossier-evidence-choice"><input type="checkbox" checked={ids.includes(o.id)} onChange={e=>setIds(old=>e.target.checked?[...old,o.id]:old.filter(id=>id!==o.id))}/><span>{o.title||o.query} · {o.source} · {o.outcome}</span></label>)}</fieldset>
 {error&&<p role="alert">{error}</p>}<button type="submit">Gerar dossiê</button>
 </form>
 {dossier&&<div className="seasonal-detail" aria-live="polite"><h3>{dossier.dna.concept}</h3><p>{dossier.summary.distinctOffers} ofertas distintas · {dossier.summary.sourceFamilies.length} famílias de fontes.</p><p>Saturação: dados insuficientes. Demanda não comprovada.</p><h3>Próximas ações gratuitas</h3><ul>{dossier.gaps.map(g=><li key={g}>{gapLabels[g]||g}</li>)}</ul><button onClick={download}>Exportar dossiê JSON</button></div>}
 </section>;
}
