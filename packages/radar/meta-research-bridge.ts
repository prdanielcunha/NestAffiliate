import type {Evidence} from './src/europe';
import {normalizeResearchObservation,type ResearchObservation} from './manual-mining';

/** Ads are discovery signals, never counted as verified commercial offers.
 * Destination is a hypothesis selected by the operator, not the country of ad origin or proof of local demand.
 */
export function metaSignalsForResearch(rows:readonly Evidence[],destination:string):ResearchObservation[]{
 const target=destination.trim().toUpperCase();
 if(!/^[A-Z]{2}$/.test(target))throw new Error('Invalid destination');
 const latest=new Map<string,ResearchObservation>();
 for(const r of rows){
  if(r.source!=='META_AD_LIBRARY'||!/^\d{1,32}$/.test(r.adId)||!Number.isFinite(Date.parse(r.observedAt)))continue;
  const id='meta:'+r.country+':'+r.adId+':'+target;
  const row=normalizeResearchObservation({
   id, origin:r.country,destination:target,source:'META',
   query:'Anúncio Meta '+r.adId,url:'https://www.facebook.com/ads/library/?id='+r.adId,
   observedAt:r.observedAt,outcome:'AD_SIGNAL',title:r.title||undefined,
   note:'Mercado consultado: '+r.country+'. Destino de venda '+target+' é uma hipótese. Anúncio público observado; alcance UE '+(r.euReach??'indisponível')+' não comprova vendas, demanda local ou lucro. Identidade da oferta e preço ainda exigem verificação humana.'
  });
  if(!latest.has(id)||Date.parse(row.observedAt)>Date.parse(latest.get(id)!.observedAt))latest.set(id,row);
 }
 return [...latest.values()];
}
