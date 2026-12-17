import type {ResearchObservation} from './manual-mining';
import {summarizeResearch} from './manual-mining';
export type OfferDNA = {
 concept:string; destination:string; adultBuyer:string; problem:string; format:string;
 differentiationHypothesis:string; freeAlternatives:readonly string[];
 productionRisks:readonly string[]; evidenceIds:readonly string[];
};
export type SaturationStatus = 'EMERGING'|'ACCELERATING'|'COMPETITIVE'|'RISK'|'DECLINE'|'INSUFFICIENT_DATA';
export function buildOfferDossier(dna:OfferDNA, observations:readonly ResearchObservation[]){
 const destination=dna.destination.trim().toUpperCase();
 if(!/^[A-Z]{2}$/.test(destination)||!dna.concept.trim()||!dna.adultBuyer.trim()||!dna.problem.trim()||!dna.format.trim())throw new Error('Incomplete concept');
 const requested=new Set(dna.evidenceIds);
 const linked=observations.filter(o=>requested.has(o.id)&&o.destination.toUpperCase()===destination);
 const summary=summarizeResearch(linked,destination);
 const gaps:string[]=[];
 if(summary.distinctOffers<3)gaps.push('COMPARE_DISTINCT_OFFERS');
 if(summary.sourceFamilies.length<2)gaps.push('INDEPENDENT_SOURCE_FAMILIES');
 if(!dna.freeAlternatives.length)gaps.push('FREE_ALTERNATIVES');
 if(!dna.differentiationHypothesis.trim())gaps.push('DIFFERENTIATION_HYPOTHESIS');
 gaps.push('REVIEW_DEMAND_AND_TRENDS_30_90_365','VERIFY_CONSERVATIVE_MARGIN','VERIFY_ELIGIBILITY','REVIEW_PRODUCT_QUALITY');
 return {schema:'nestaffiliate.offer-dossier.v1',dna:{...dna,destination},evidence:linked,summary,gaps,saturation:'INSUFFICIENT_DATA' as SaturationStatus,stage:'RESEARCHING' as const,paidLaunchAllowed:false as const};
}
