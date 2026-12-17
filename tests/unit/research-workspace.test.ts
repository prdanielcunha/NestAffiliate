import {describe,it,expect} from 'vitest';
import {observationDraft,conceptDraft,reviewDraft,decodeDraft,evaluateDraftReview,summarizeGlobalResearch,uniqueDrafts} from '../../packages/radar/research-workspace';
import type {ResearchObservation} from '../../packages/radar/manual-mining';
import type {OfferDNA} from '../../packages/radar/offer-dossier';
const row:ResearchObservation={id:'a',origin:'ES',destination:'ES',query:'kit',source:'MARKETPLACE',url:'https://example.com/kit?utm_source=a&access_token=hidden',observedAt:'2026-12-15',outcome:'OFFER',offerKey:'kit1',seller:'Shop',title:'Kit',priceMinor:990,currency:'EUR',note:'Published price, no sales evidence'};
const dna:OfferDNA={concept:'Kit original',destination:'ES',adultBuyer:'Pais adultos',problem:'Organização',format:'PDF',differentiationHypothesis:'Guia testável',freeAlternatives:['Alternativa'],productionRisks:[],evidenceIds:['a','b','c']};
const now='2026-12-17T00:00:00Z';
describe('durable Global Cash First workspace',()=>{
 it('dedupes seller/offer globally without counting ads or repeated destinations',()=>{
  const result=summarizeGlobalResearch([row,{...row,id:'x',destination:'PT'},{...row,id:'b',outcome:'AD_SIGNAL',source:'META'},{...row,id:'c',offerKey:'kit2'}],[dna,{...dna,concept:' KIT ORIGINAL '}]);
  expect(result).toMatchObject({distinctOffers:2,concepts:1,adSignals:1,dossiersForReview:0});
 });
 it('rejects forbidden ids and cross-tenant or archived drafts',()=>{
  expect(()=>observationDraft({...row,id:'../secret'})).toThrow();
  const d=observationDraft(row);const v={id:d.id,organizationId:'org-a',actorId:'actor',source:'HUMAN_RESEARCH',archived:false,kind:d.kind,destination:d.destination,payloadJson:JSON.stringify(d.payload)};
  expect(decodeDraft(v,d.id,'org-a')).toMatchObject({id:'obs:a',payload:{url:'https://example.com/kit'}});
  expect(decodeDraft(v,d.id,'org-b')).toBeNull();
  expect(decodeDraft({...v,archived:true},d.id,'org-a')).toBeNull();
  expect(decodeDraft({...v,source:'PROVIDER'},d.id,'org-a')).toBeNull();
  expect(decodeDraft({...v,destination:'PT'},d.id,'org-a')).toBeNull();
  expect(decodeDraft({...v,payloadJson:'{}'},d.id,'org-a')).toBeNull();
  expect(uniqueDrafts([d,d])).toHaveLength(1);
 });
 it('requires current linked observations, excludes ad signals and cross-market origin for local demand',()=>{
  const review=reviewDraft('review:1','ES',{conceptId:'concept:1',reviewedAt:now,dimensions:{destinationDemand:{rating:5,evidenceId:'a',justification:'Human interpretation'},conservativeMargin:{rating:4,evidenceId:'b',justification:'Observed price only'},competitiveGap:{rating:4,evidenceId:'c',justification:'Only a public ad'}},gates:{positiveMargin:{status:'PASS',evidenceId:'a',justification:'Manual assertion'}}});
  if(review.kind!=='REVIEW')throw new Error('Wrong kind');
  const result=evaluateDraftReview(review.payload,dna,[{...row,origin:'PT'},{...row,id:'b',observedAt:'2026-10-01'},{...row,id:'c',source:'META',outcome:'AD_SIGNAL'}],now);
  expect(result).toMatchObject({score:0,coverage:0,potential:'INVESTIGATE',paidLaunchAllowed:false});
  expect(result.pending).toContain('positiveMargin');
  const local=evaluateDraftReview(review.payload,dna,[row],now);
  expect(local).toMatchObject({score:25,coverage:25,potential:'INVESTIGATE',paidLaunchAllowed:false});
 });
 it('keeps downstream operational gates locked even with manual approval attempts',()=>{
  const concept=conceptDraft('concept:1',dna);expect(concept.kind).toBe('CONCEPT');
  const review=reviewDraft('review:1','ES',{conceptId:'concept:1',reviewedAt:now,dimensions:{},gates:{eligibility:{status:'PASS',evidenceId:'a',justification:'Unverified'},budgetAndDemo:{status:'PASS',evidenceId:'a',justification:'Unverified'},productViability:{status:'PASS',evidenceId:'a',justification:'Unverified'}}});
  if(review.kind!=='REVIEW')throw new Error('Wrong kind');
  const result=evaluateDraftReview(review.payload,dna,[row],now);
  expect(result.pending).toEqual(expect.arrayContaining(['eligibility','budgetAndDemo','productViability']));
  expect(result.paidLaunchAllowed).toBe(false);
 });
});
