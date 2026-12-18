import {expect,it} from 'vitest';
import {compareAds,localTerm,promptFor} from '../../packages/radar/adaptation';
const ad={country:'ES',title:'Recetas low carb',body:'',advertiser:'A',start:'2026-11-01',observedAt:'2026-12-18',reach:3500,adId:'1'};
it('localizes in both directions and keeps unrelated items out',()=>{
 expect(localTerm('Recetas low carb','PT')).toBe('receitas low carb');
 expect(localTerm('receitas low carb','ES')).toBe('recetas low carb');
 const other={...ad,country:'PT',title:'Receitas low carb',adId:'2'};
 const results=compareAds(ad,[other,other,{...other,adId:'3',title:'Receitas de peixe'},{...other,adId:'1'}],'PT','receitas low carb',Date.parse('2026-12-18'));
 expect(results).toHaveLength(1);
 expect(results[0]?.same).toBe(true);
 const prompt=promptFor(ad,'PT','receitas low carb',results,true);
 for(const text of ['Portugal','teste de cozinha','gabarito','duplicatas','id=2'])expect(prompt).toContain(text);
});
