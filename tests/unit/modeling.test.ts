import {it,expect} from 'vitest';
import {modelAds,type DiscoveryAd} from '../../packages/radar/modeling';
import {PUBLIC_LISTINGS} from '../../packages/radar/discovery-samples';
const now=Date.parse('2026-12-18');
const ad:DiscoveryAd={country:'ES',advertiser:'A',adId:'1',title:'Tu menú semanal listo para imprimir',body:'Lista de compras',start:null,observedAt:'2026-12-17',reach:4};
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
