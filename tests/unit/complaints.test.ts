import {describe,it,expect} from 'vitest';
import {analyze,searchLinks} from '../../apps/web/src/features/complaints';
describe('complaint triage',()=>{
 const url='https://www.reclameaqui.com.br/loja/caso/';
 const row=url+'?utm_source=x Comprei PDF, paguei R$ 37,00 e não recebi';
 it('extracts normalized price, strips tracking and flags duplicates',()=>{
  const rows=analyze(row+'\n\n'+row);
  expect(rows[0]).toMatchObject({url:url.slice(0,-1),reason:'',issue:'Entrega',price:{currency:'BRL',minor:3700}});
  expect(rows[1].reason).toBe('Duplicado');
 });
 it('rejects lookalikes, ambiguity and unwanted products',()=>{
  for(const s of [row.replace('.br/','.br.evil.com/'),row+' R$ 19,90',row+' paguei frete',url+' PDF R$ 10']) expect(analyze(s)[0]?.reason).toBeTruthy();
 });
 it('handles suffix currency and encoded queries',()=>{
  expect(analyze('https://portaldaqueixa.com/brands/a/b paguei 9,90 €')[0]?.price?.minor).toBe(990);
  expect(new URL(searchLinks(0,'a & b',['PDF'],30).indexed).searchParams.get('q')).toBe('site:reclameaqui.com.br a & b "PDF"');
 });
});