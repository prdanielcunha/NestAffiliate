export const SOURCE_FAMILIES = ['META','SEARCH','TRENDS','MARKETPLACE','REVIEWS','OFFICIAL','OWN_TEST'] as const;
export type SourceFamily = typeof SOURCE_FAMILIES[number];
export type ResearchObservation = { id:string; origin:string; destination:string; query:string; source:SourceFamily; url:string; observedAt:string; outcome:'OFFER'|'AD_SIGNAL'|'NO_RESULTS'|'ERROR'|'TRUNCATED'; offerKey?:string; seller?:string; title?:string; priceMinor?:number; currency?:string; note:string };
export function normalizeResearchObservation(input:ResearchObservation):ResearchObservation {
 const origin=input.origin.trim().toUpperCase(),destination=input.destination.trim().toUpperCase();
 if(!/^[A-Z]{2}$/.test(origin)||! /^[A-Z]{2}$/.test(destination))throw new Error('Invalid market code');
 if(!/^[A-Za-z0-9._:-]{1,200}$/.test(input.id)||!input.query.trim()||!input.note.trim()||!Number.isFinite(Date.parse(input.observedAt)))throw new Error('Missing research context');
 if(input.query.length>250||input.note.length>4000||input.url.length>2048||(input.offerKey?.length??0)>250||(input.seller?.length??0)>250||(input.title?.length??0)>300)throw new Error('Research fields exceed limits');
 if(!SOURCE_FAMILIES.includes(input.source)||!['OFFER','AD_SIGNAL','NO_RESULTS','ERROR','TRUNCATED'].includes(input.outcome))throw new Error('Invalid source or outcome');
 const url=new URL(input.url);
 if(url.protocol!=='https:'||url.username||url.password)throw new Error('Public HTTPS source required');
 url.hash=''; for(const k of [...url.searchParams.keys()])if(/^utm_|^(fbclid|gclid|access_token|token|api_key|key|signature|sig)$/i.test(k))url.searchParams.delete(k);
 if(input.outcome==='AD_SIGNAL'&&input.source!=='META')throw new Error('Meta source required for ad signals');
 if(input.outcome==='OFFER'&&(!input.offerKey?.trim()||!input.seller?.trim()||!input.title?.trim()))throw new Error('Offer identity required');
 if(input.priceMinor!==undefined&&(!Number.isSafeInteger(input.priceMinor)||input.priceMinor<0||! /^[A-Z]{3}$/.test(input.currency??'')))throw new Error('Invalid observed price');
 return {id:input.id,origin,destination,query:input.query.trim(),source:input.source,url:url.toString(),observedAt:new Date(input.observedAt).toISOString(),outcome:input.outcome,note:input.note.trim(),offerKey:input.offerKey?.trim().toLowerCase(),seller:input.seller?.trim().toLowerCase(),title:input.title?.trim(),priceMinor:input.priceMinor,currency:input.currency};
}
export function summarizeResearch(rows:readonly ResearchObservation[],destination:string){
 const items=rows.map(normalizeResearchObservation).filter(r=>r.destination===destination.toUpperCase());
 const offers=items.filter(r=>r.outcome==='OFFER');
 const distinct=new Set(offers.map(r=>JSON.stringify([r.seller,r.offerKey])));
 return {observations:items.length,distinctOffers:distinct.size,adSignals:items.filter(r=>r.outcome==='AD_SIGNAL').length,sourceFamilies:[...new Set(offers.map(r=>r.source))],negativeQueries:items.filter(r=>r.outcome==='NO_RESULTS').length,incompleteQueries:items.filter(r=>r.outcome==='ERROR'||r.outcome==='TRUNCATED').length,commercialDemand:'UNVERIFIED' as const,paidLaunchAllowed:false as const};
}

export function parseResearchExport(raw:string):ResearchObservation[]{
 if(raw.length>2_000_000)throw new Error('Import exceeds size limit');
 const parsed:unknown=JSON.parse(raw);
 if(!parsed||typeof parsed!=='object'||!('schema' in parsed)||parsed.schema!=='nestaffiliate.manual-research.v1'||!('observations' in parsed)||!Array.isArray(parsed.observations)||parsed.observations.length>1000)throw new Error('Invalid research export');
 return parsed.observations.map((value:unknown)=>{
  if(!value||typeof value!=='object')throw new Error('Invalid observation');
  const v=value as Record<string,unknown>;
  const get=(key:string)=>{if(typeof v[key]!=='string')throw new Error('Missing '+key);return v[key] as string;};
  const optional=(key:string)=>typeof v[key]==='string'?v[key] as string:undefined;
  if(v.priceMinor!==undefined&&typeof v.priceMinor!=='number')throw new Error('Invalid price');
  return normalizeResearchObservation({id:get('id'),origin:get('origin'),destination:get('destination'),query:get('query'),source:get('source') as SourceFamily,url:get('url'),observedAt:get('observedAt'),outcome:get('outcome') as ResearchObservation['outcome'],offerKey:optional('offerKey'),seller:optional('seller'),title:optional('title'),priceMinor:v.priceMinor as number|undefined,currency:optional('currency'),note:get('note')});
 });
}
