import {it,expect} from 'vitest';
import {modelAds,type DiscoveryAd} from '../../packages/radar/modeling';
import {PUBLIC_LISTINGS} from '../../packages/radar/discovery-samples';
const now=Date.parse('2026-12-18');
const ad:DiscoveryAd={country:'ES',advertiser:'A',adId:'1',title:'Tu menú semanal listo para imprimir',body:'Lista de compras',start:"2026-11-20",observedAt:'2026-12-17',reach:2000};
it('prioritizes transferable examples over reach and repeated copies',()=>{
 const other={...ad,title:'Recetas',body:'',reach:99999,adId:'2'};
 const results=modelAds([other,{...other,adId:'3'},ad],[ad,other],PUBLIC_LISTINGS,now);
 expect(results.map(r=>r.count)).toEqual([1,2]);
 expect(results[0]?.target?.country).toBe('PT');
 expect(results[0]?.eligible).toBe(true);
 expect(results[1]?.eligible).toBe(false);
});
it('does not treat a syndicated ad, stale data or an empty market as independent validation',()=>{
 expect(modelAds([ad],[ad,{...ad,country:'PT'}],[],now)[0]?.target).toBeUndefined();
 expect(modelAds([ad],[ad],PUBLIC_LISTINGS,now+32*86400000)[0]?.eligible).toBe(false);
 expect(modelAds([],[ad],PUBLIC_LISTINGS,now)).toEqual([]);
});
it('ranks only the current batch and uses other markets for comparison',()=>{
 const history=[ad,{...ad,adId:'4',country:'IT',advertiser:'B'}];
 const rows=modelAds([ad],history,[],now);
 expect(rows).toHaveLength(1);
 expect(rows[0]?.target?.country).toBe('IT');
});
it('never recommends tiny, unknown, stale or immature signals',()=>{
 for(const patch of [{reach:4,start:null},{reach:3},{reach:10},{reach:999},{reach:null},{start:null},{start:'2026-12-10'},{start:'2026-12-03'},{start:'2026-12-19'},{observedAt:'2026-12-09'}]){
  const row={...ad,...patch};
  expect(modelAds([row],[row],PUBLIC_LISTINGS,now)[0]?.eligible).toBe(false);
 }
});
it('promotes 20 days over 15 then compares reach at equal context',()=>{
 const rows=['02','27','27'].map((day,i)=>({...ad,adId:String(i),title:ad.title+i,reach:[90000,1000,4500][i]!,start:(i?'2026-11-':'2026-12-')+day}));
 const result=modelAds(rows,rows,PUBLIC_LISTINGS,now);
 expect(result.map(x=>x.a.adId)).toEqual(['2','1','0']);
 expect(result.every(x=>x.eligible)).toBe(true);
});
