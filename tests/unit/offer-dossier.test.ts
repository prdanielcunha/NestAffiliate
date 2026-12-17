import {describe,it,expect} from 'vitest';
import {buildOfferDossier,type OfferDNA} from '../../packages/radar/offer-dossier';
import type {ResearchObservation} from '../../packages/radar/manual-mining';
const dna:OfferDNA={concept:'Kit original',destination:'ES',adultBuyer:'Pais',problem:'Pouco tempo',format:'PDF',differentiationHypothesis:'Montagem em 10 minutos',freeAlternatives:[],productionRisks:[],evidenceIds:['a','b']};
const a:ResearchObservation={id:'a',origin:'ES',destination:'ES',query:'kit',source:'MARKETPLACE',url:'https://example.com/kit',observedAt:'2026-12-17T00:00:00Z',outcome:'OFFER',offerKey:'kit',seller:'shop',title:'Kit',note:'Oferta publicada'};
describe('Offer DNA dossier',()=>{
 it('links only selected destination observations and preserves uncertainty',()=>{
  const result=buildOfferDossier(dna,[a,{...a,id:'b',destination:'PT'},{...a,id:'c'}]);
  expect(result.evidence.map(x=>x.id)).toEqual(['a']);
  expect(result.summary.distinctOffers).toBe(1);
  expect(result.gaps).toContain('FREE_ALTERNATIVES');
  expect(result.saturation).toBe('INSUFFICIENT_DATA');
  expect(result.paidLaunchAllowed).toBe(false);
 });
 it('rejects missing adult audience or problem',()=>{
  expect(()=>buildOfferDossier({...dna,adultBuyer:''},[])).toThrow();
  expect(()=>buildOfferDossier({...dna,problem:''},[])).toThrow();
 });
});