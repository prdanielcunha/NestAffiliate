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
it('keeps creative, click and page coherent in both modes',()=>{
 for(const mode of [true,false]){
  const text=promptFor(ad,'PT','receitas',[],false,false,mode);
  for(const item of ['3 a 7 palavras','até 8 palavras','até 2 frases','Página de venda','cinco objeções','sem cobrar','id=1'])expect(text).toContain(item);
  expect(text.includes('teste de cozinha')).toBe(!mode);
 }
});
it('uses only declared quantities for the headline in either mode',()=>{
 for(const mode of [false,true]){
  const ref={...ad,title:'500 recetas'};
  const draft=promptFor(ref,'PT','receitas',[],false,false,mode);
  expect(draft).toContain('Quantidade própria ainda não confirmada');
  const ready=promptFor(ref,'PT','receitas',[],false,false,mode,{count:'300',unit:'receitas',benefit:'uma panela'});
  expect(ready).toContain('responsável: 300 receitas');
  expect(ready).toContain('Abra as três imagens com o numeral');
  expect(ready).not.toContain('responsável: 500');
 }
});
