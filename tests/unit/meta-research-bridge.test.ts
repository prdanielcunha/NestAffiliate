import {describe,it,expect} from 'vitest';
import {metaSignalsForResearch} from '../../packages/radar/meta-research-bridge';
import {summarizeResearch,parseResearchExport} from '../../packages/radar/manual-mining';
import type {Evidence} from '../../packages/radar/src/europe';
const ad:Evidence={id:'q_123',country:'ES',adId:'123',advertiser:'Example',title:'Example',domain:null,sourceUrl:'https://example.com/?access_token=fixture',observedAt:'2026-12-17T00:00:00Z',euReach:10,price:null,currency:null,note:'',source:'META_AD_LIBRARY',actorId:'provider'};
describe('Meta signal bridge',()=>{
 it('deduplicates ad observations without counting ads as offers or implying destination demand',()=>{
  const result=metaSignalsForResearch([ad,{...ad,id:'second',observedAt:'2026-12-18T00:00:00Z'},{...ad,source:'MANUAL'}],'PT');
  expect(result).toHaveLength(1);expect(result[0]).toMatchObject({origin:'ES',destination:'PT',outcome:'AD_SIGNAL',url:'https://www.facebook.com/ads/library/?id=123',observedAt:'2026-12-18T00:00:00.000Z'});
  expect(JSON.stringify(result)).not.toContain('access_token');expect(summarizeResearch(result,'PT')).toMatchObject({adSignals:1,distinctOffers:0,sourceFamilies:[],commercialDemand:'UNVERIFIED',paidLaunchAllowed:false});
  expect(parseResearchExport(JSON.stringify({schema:'nestaffiliate.manual-research.v1',observations:result}))).toEqual(result);
 });
});
