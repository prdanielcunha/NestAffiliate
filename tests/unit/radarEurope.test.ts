import {describe,it,expect} from 'vitest';
import {calculateEuropeScore,WEIGHTS,makeEvidence,groupOffers,manualSearchUrl,simulateEurope,europeEvidenceCsv,buildEuropeBrief,metaObservationEvidence,assessmentForEvidence,type Assessments} from '../../packages/radar/src/europe';
const base={id:'test1',country:'ES' as const,adId:'12345',advertiser:'Example',title:'Guía práctica',offerUrl:'https://example.com/kit?access_token=secret',observedAt:'2026-12-17T09:00:00Z',euReach:null,price:null,currency:null,note:'Fixture only',actorId:'test'};
describe('Radar Europe',()=>{
 it('keeps missing evidence ungraded',()=>expect(calculateEuropeScore({})).toMatchObject({score:0,coverage:0,eligible:false}));
 it('does not reward unjustified grades',()=>expect(calculateEuropeScore({foreignDemand:{grade:5,justification:'',evidenceIds:[]}}).coverage).toBe(0));
 it('applies weights, demand and blocker gates',()=>{
  const all=Object.fromEntries(Object.keys(WEIGHTS).map(k=>[k,{grade:5,justification:'fixture',evidenceIds:['e1']}])) as Assessments;
  expect(calculateEuropeScore(all)).toMatchObject({score:100,coverage:100,eligible:true});
  expect(calculateEuropeScore({...all,portugalDemand:null}).eligible).toBe(false);
  expect(calculateEuropeScore(all,WEIGHTS,['IP'] ).eligible).toBe(false);
 });
 it('rejects invalid grades and weights',()=>{
  expect(()=>calculateEuropeScore({foreignDemand:{grade:6,justification:'x',evidenceIds:['e1']}})).toThrow();
  expect(()=>calculateEuropeScore({}, {...WEIGHTS,execution:99})).toThrow();
 });
 it('retains null, strips tokens and deduplicates ad IDs within offers',()=>{
  const a=makeEvidence(base);const b=makeEvidence({...base,id:'test2',country:'PT'});
  expect(a.euReach).toBeNull();expect(a.sourceUrl).not.toContain('secret');
  expect(a.domain).toBe('example.com');expect(groupOffers([a,b])[0]?.adIds).toEqual(['12345']);
 });
 it('rejects invalid IDs, reach and URLs',()=>{
  expect(()=>makeEvidence({...base,adId:'bad'})).toThrow();
  expect(()=>makeEvidence({...base,euReach:-1})).toThrow();
  expect(()=>makeEvidence({...base,offerUrl:'javascript:alert(1)'})).toThrow();
 });
 it('uses distinct search country and encoded term',()=>{
  const u=new URL(manualSearchUrl('PT','ementa semanal'));expect(u.searchParams.get('country')).toBe('PT');expect(u.searchParams.get('q')).toBe('ementa semanal');
 });
 it('shows zero-sales loss and positive contribution',()=>{
  const x=simulateEurope({priceEUR:14.9,fx:6.1,vatPercent:0,feePercent:35,feeFixedEUR:0,refundPercent:0,variableBRL:0,productionBRL:0,mediaBRL:42,sales:1,vatAlreadyDeducted:false});
  expect(x.contribution).toBeCloseTo(59.0785);expect(x.zeroSales).toBe(-42);expect(x.breakEvenSales).toBe(1);
 });
 it('does not count VAT twice and handles negative margin',()=>{
  const x=simulateEurope({priceEUR:10,fx:6,vatPercent:23,feePercent:0,feeFixedEUR:0,refundPercent:0,variableBRL:100,productionBRL:0,mediaBRL:42,sales:0,vatAlreadyDeducted:true});
  expect(x.contribution).toBe(-40);expect(x.cpaMax).toBeNull();expect(x.breakEvenSales).toBeNull();
 });
});

describe('Europe exports',()=>{
 it('neutralizes spreadsheet formulas and quotes CSV fields',()=>{
  const row=makeEvidence({...base,title:'=1+1',note:'Example "quote"'});
  const csv=europeEvidenceCsv([row]);
  expect(csv).toContain('"\'=1+1"');
  expect(csv).toContain('"Example ""quote"""');
  expect(csv).not.toContain('access_token');
 });
 it('generates an original-product brief without authorizing spend',()=>{
  const brief=buildEuropeBrief({title:'Own title',buyer:'Adult',problem:'Planning',differential:'Original format',format:'PDF',priceEUR:14.9});
  expect(brief).toContain('Não publique automaticamente');
  expect(brief).toContain('€ 14.90');
  expect(()=>buildEuropeBrief({title:'',buyer:'Adult',problem:'Planning',differential:'Original format',format:'PDF',priceEUR:14.9})).toThrow();
 });
});

describe('Unified evidence',()=>{
 it('does not invent a product or price from Meta data',()=>{
  const r=metaObservationEvidence({source:'META_AD_LIBRARY',adId:'12345',queriedCountry:'ES',observedAt:'2026-12-17T00:00:00Z',euReach:0},'q1_12345');
  expect(r).toMatchObject({price:null,euReach:0,source:'META_AD_LIBRARY',title:'Oferta ainda não identificada'});
  expect(metaObservationEvidence({source:'MANUAL'},'invalid')).toBeNull();
 });
 it('does not accept foreign evidence as local demand',()=>{
  const r=makeEvidence({...base,country:'ES'});
  const a=assessmentForEvidence({portugalDemand:{grade:5,justification:'test',evidenceIds:[r.id]}},[r]);
  expect(calculateEuropeScore(a).coverage).toBe(0);
 });
});

it('joins verified manual and provider observations for the same ad without claiming a price',()=>{
 const manual=makeEvidence(base);
 const meta=metaObservationEvidence({source:'META_AD_LIBRARY',adId:manual.adId,queriedCountry:'PT',observedAt:'2026-12-17T00:00:00Z'},'q_12345')!;
 const groups=groupOffers([meta,manual]);
 expect(groups).toHaveLength(1);expect(groups[0]?.title).toBe(manual.title);expect(groups[0]?.adIds).toHaveLength(1);
 expect(groups[0]?.countries).toContain('PT');expect(meta.price).toBeNull();
});
