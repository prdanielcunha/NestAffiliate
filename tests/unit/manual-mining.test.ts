import {describe,it,expect} from 'vitest';
import {normalizeResearchObservation,summarizeResearch,type ResearchObservation} from '../../packages/radar/manual-mining';
const row:ResearchObservation={id:'a',origin:'ES',destination:'PT',query:'plantillas',source:'MARKETPLACE',url:'https://example.com/item?utm_source=test&token=private',observedAt:'2026-12-17T00:00:00Z',outcome:'OFFER',offerKey:'item-1',seller:'Shop',title:'Kit',priceMinor:990,currency:'EUR',note:'Listed price only'};
describe('manual mining',()=>{
 it('cleans URLs and normalizes seller',()=>expect(normalizeResearchObservation(row)).toMatchObject({url:'https://example.com/item',seller:'shop'}));
 it('deduplicates offers, not observations, and preserves negative searches',()=>{
  expect(summarizeResearch([row,{...row,id:'b',source:'SEARCH'},{...row,id:'c',outcome:'NO_RESULTS'},{...row,id:'d',outcome:'TRUNCATED'},{...row,id:'e',destination:'ES'}],'PT')).toMatchObject({observations:4,distinctOffers:1,negativeQueries:1,incompleteQueries:1,commercialDemand:'UNVERIFIED',paidLaunchAllowed:false});
 });
 it('rejects unsafe links and missing offer identity',()=>{
  expect(()=>normalizeResearchObservation({...row,url:'javascript:alert(1)'})).toThrow();
  expect(()=>normalizeResearchObservation({...row,offerKey:undefined})).toThrow();
  expect(()=>normalizeResearchObservation({...row,priceMinor:-1})).toThrow();
 });
});
