import {normalizeResearchObservation,parseResearchExport,summarizeResearch,type ResearchObservation} from './manual-mining';
import {buildOfferDossier,type OfferDNA} from './offer-dossier';
import {assessCashFirst,CASH_GATES,GLOBAL_WEIGHTS,type Dimension,type Gate,type GateStatus} from './cash-first';

export const RESEARCH_LIMIT=1500;
export type EvidenceRating={rating:number;evidenceId:string;justification:string};
export type GateReview={status:GateStatus;evidenceId:string;justification:string};
export type CashReview={conceptId:string;reviewedAt:string;dimensions:Partial<Record<Dimension,EvidenceRating>>;gates:Partial<Record<Gate,GateReview>>};
export type ResearchDraft=
 |{id:string;destination:string;kind:'OBSERVATION';payload:ResearchObservation}
 |{id:string;destination:string;kind:'CONCEPT';payload:OfferDNA}
 |{id:string;destination:string;kind:'REVIEW';payload:CashReview};
export type StoredResearchDraft=ResearchDraft&{actorId:string;createdAt:string};
const validId=(value:unknown):value is string=>typeof value==='string'&&/^[A-Za-z0-9._:-]{1,220}$/.test(value);
const obj=(v:unknown):Record<string,unknown>=>{if(!v||typeof v!=='object'||Array.isArray(v))throw new Error('Invalid research record');return v as Record<string,unknown>};
const str=(v:unknown,max=2000):string=>{if(typeof v!=='string'||v.length>max)throw new Error('Invalid research text');return v.trim()};
const list=(v:unknown,max:number,itemMax:number)=>{if(!Array.isArray(v)||v.length>max)throw new Error('Invalid research list');return v.map(x=>str(x,itemMax)).filter(Boolean)};
export function observationDraft(input:ResearchObservation):ResearchDraft{
 const row=normalizeResearchObservation(input);
 return {id:'obs:'+row.id,destination:row.destination,kind:'OBSERVATION',payload:row};
}
export function conceptDraft(id:string,input:OfferDNA):ResearchDraft{
 if(!validId(id)||!id.startsWith('concept:'))throw new Error('Invalid concept id');
 const dna={concept:str(input.concept,150),destination:str(input.destination,2),adultBuyer:str(input.adultBuyer,200),problem:str(input.problem),format:str(input.format),differentiationHypothesis:str(input.differentiationHypothesis),freeAlternatives:list(input.freeAlternatives,30,500),productionRisks:list(input.productionRisks,30,500),evidenceIds:[...new Set(list(input.evidenceIds,200,200))]};
 const normalized=buildOfferDossier(dna,[]).dna;
 return {id,destination:normalized.destination,kind:'CONCEPT',payload:normalized};
}
export function reviewDraft(id:string,destination:string,input:CashReview):ResearchDraft{
 if(!validId(id)||!id.startsWith('review:')||!validId(input.conceptId)||!input.conceptId.startsWith('concept:')||!Number.isFinite(Date.parse(input.reviewedAt))||!/^[A-Z]{2}$/.test(destination))throw new Error('Invalid review identity');
 const dimensions:CashReview['dimensions']={},gates:CashReview['gates']={};
 for(const key of Object.keys(GLOBAL_WEIGHTS) as Dimension[]){
  const x=input.dimensions[key];if(!x)continue;
  if(!Number.isInteger(x.rating)||x.rating<0||x.rating>5||!validId(x.evidenceId)||!str(x.justification,500))throw new Error('Invalid dimension');
  dimensions[key]={rating:x.rating,evidenceId:x.evidenceId,justification:str(x.justification,500)};
 }
 for(const key of CASH_GATES){
  const x=input.gates[key];if(!x)continue;
  if(!['PASS','PENDING','FAIL'].includes(x.status)||!validId(x.evidenceId)||!str(x.justification,500))throw new Error('Invalid gate');
  gates[key]={status:x.status,evidenceId:x.evidenceId,justification:str(x.justification,500)};
 }
 return {id,destination,kind:'REVIEW',payload:{conceptId:input.conceptId,reviewedAt:new Date(input.reviewedAt).toISOString(),dimensions,gates}};
}
export function decodeDraft(value:unknown,id:string,org:string):StoredResearchDraft|null{
 try{
  const v=obj(value); if(v.id!==id||v.organizationId!==org||v.source!=='HUMAN_RESEARCH'||v.archived!==false||!validId(id)||typeof v.actorId!=='string'||!v.actorId||typeof v.payloadJson!=='string'||v.payloadJson.length>50000)return null;
  const d=str(v.destination,2);if(!/^[A-Z]{2}$/.test(d))return null;
  const p:unknown=JSON.parse(v.payloadJson);let draft:ResearchDraft;
  if(v.kind==='OBSERVATION')draft=observationDraft(parseResearchExport(JSON.stringify({schema:'nestaffiliate.manual-research.v1',observations:[p]}))[0]!);
  else if(v.kind==='CONCEPT'){const x=obj(p);draft=conceptDraft(id,{concept:str(x.concept,150),destination:str(x.destination,2),adultBuyer:str(x.adultBuyer,200),problem:str(x.problem),format:str(x.format),differentiationHypothesis:str(x.differentiationHypothesis),freeAlternatives:list(x.freeAlternatives,30,500),productionRisks:list(x.productionRisks,30,500),evidenceIds:list(x.evidenceIds,200,200)})}
  else if(v.kind==='REVIEW'){const x=obj(p);draft=reviewDraft(id,d,{conceptId:str(x.conceptId,220),reviewedAt:str(x.reviewedAt,40),dimensions:obj(x.dimensions) as CashReview['dimensions'],gates:obj(x.gates) as CashReview['gates']})}
  else return null;
  if(draft.id!==id||draft.destination!==d)return null;
  const stamp=v.createdAt as {toDate?:()=>Date}|undefined;
  const createdAt=typeof stamp?.toDate==='function'?stamp.toDate().toISOString():'';
  return {...draft,actorId:v.actorId,createdAt};
 }catch{return null}
}
export function uniqueDrafts(records:readonly ResearchDraft[]):ResearchDraft[]{
 const seen=new Set<string>();return records.filter(r=>{if(seen.has(r.id))return false;seen.add(r.id);return true});
}
export function summarizeGlobalResearch(rows:readonly ResearchObservation[],concepts:readonly OfferDNA[]){
 const offers=new Set(rows.filter(r=>r.outcome==='OFFER').map(r=>JSON.stringify([r.seller,r.offerKey])));
 const uniqueConcepts=new Set(concepts.map(c=>JSON.stringify([c.destination,c.concept.trim().toLocaleLowerCase('pt-BR')])));
 const markets=[...new Set(rows.map(r=>r.destination))].map(destination=>({destination,...summarizeResearch(rows,destination)})).sort((a,b)=>b.distinctOffers-a.distinctOffers||a.destination.localeCompare(b.destination));
 const dossierCandidates=new Set(concepts.filter(c=>{const d=buildOfferDossier(c,rows);return d.summary.distinctOffers>=3&&d.summary.sourceFamilies.length>=2&&!!c.differentiationHypothesis&&c.freeAlternatives.length>0}).map(c=>JSON.stringify([c.destination,c.concept.trim().toLocaleLowerCase('pt-BR')])));
 return {distinctOffers:offers.size,concepts:uniqueConcepts.size,dossiersForReview:dossierCandidates.size,markets,adSignals:rows.filter(r=>r.outcome==='AD_SIGNAL').length};
}
/** Conservative research assessment: only linked, current listing observations;
 * ads, absence, stale rows or another destination cannot establish a gate.
 * Evidence identifiers and explanations are human assertions, not verification of sale.
 */
export function evaluateDraftReview(review:CashReview,dna:OfferDNA,rows:readonly ResearchObservation[],now:string){
 const today=Date.parse(now);
 if(!Number.isFinite(today))throw new Error('Invalid review date');
 const linked=new Set(dna.evidenceIds);
 const eligible=rows.filter(r=>linked.has(r.id)&&r.destination===dna.destination&&r.outcome==='OFFER'&&Date.parse(r.observedAt)<=today&&today-Date.parse(r.observedAt)<30*86400000);
 const valid=new Map(eligible.map(r=>[r.id,r]));
 const dimensions:Parameters<typeof assessCashFirst>[0]['dimensions']={},gates:Parameters<typeof assessCashFirst>[0]['gates']={};
 for(const key of Object.keys(GLOBAL_WEIGHTS) as Dimension[]){
  const a=review.dimensions[key];const e=a&&valid.get(a.evidenceId);
  if(!a||!e||!a.justification.trim())continue;
  if(key==='destinationDemand'&&e.origin!==dna.destination)continue;
  if(key==='conservativeMargin'&&(e.priceMinor===undefined||!e.currency))continue;
  dimensions[key]={rating:a.rating,evidenceIds:[a.evidenceId]};
 }
 for(const key of CASH_GATES){
  const a=review.gates[key];const e=a&&valid.get(a.evidenceId);
  if(!a||!e||!a.justification.trim())continue;
  if(a.status==='PASS'&&key==='destinationDemand'&&e.origin!==dna.destination)continue;
  if(a.status==='PASS'&&['eligibility','productViability','positiveMargin','budgetAndDemo'].includes(key))continue; // require distinct verified downstream controls
  gates[key]=a.status;
 }
 return assessCashFirst({now,dimensions,gates,eligibility:'PENDING',evidence:eligible.map(r=>({id:r.id,family:r.source,observed:true,validUntil:new Date(Date.parse(r.observedAt)+30*86400000).toISOString()}))});
}
