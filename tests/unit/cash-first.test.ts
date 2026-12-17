import {describe,it,expect} from 'vitest';
import {assessCashFirst,GLOBAL_WEIGHTS,CASH_GATES,type Assessment,type Dimension,type GateStatus} from '../../packages/radar/cash-first';
const now='2026-12-17T00:00:00Z';
describe('Cash First',()=>{
 it('does not score unsupported hypotheses',()=>{
  const result=assessCashFirst({now,dimensions:{destinationDemand:{rating:5,evidenceIds:['missing']}},evidence:[],gates:{},eligibility:'PENDING'});
  expect(result).toMatchObject({score:0,coverage:0,potential:'INVESTIGATE',paidLaunchAllowed:false});
 });
 it('blocks failed gates',()=>{
  expect(assessCashFirst({now,dimensions:{},evidence:[],gates:{positiveMargin:'FAIL'},eligibility:'PENDING'}).potential).toBe('BLOCKED');
 });
 it('ignores expired evidence',()=>{
  expect(assessCashFirst({now,dimensions:{destinationDemand:{rating:5,evidenceIds:['a']}},evidence:[{id:'a',family:'market',observed:true,validUntil:now}],gates:{},eligibility:'PENDING'}).coverage).toBe(0);
 });
 it('never automatically authorizes ads even with full scores',()=>{
  const dimensions=Object.fromEntries(Object.keys(GLOBAL_WEIGHTS).map(k=>[k,{rating:5,evidenceIds:['a','b']}])) as Record<Dimension,Assessment>;
  const gates=Object.fromEntries(CASH_GATES.map(k=>[k,'PASS'])) as Record<typeof CASH_GATES[number],GateStatus>;
  const result=assessCashFirst({now,dimensions,gates,eligibility:'VERIFIED_FOR_SALE',evidence:[{id:'a',family:'market',observed:true,validUntil:'2027-01-01'},{id:'b',family:'search',observed:true,validUntil:'2027-01-01'}]});
  expect(result).toMatchObject({score:100,coverage:100,potential:'EXTREME',paidLaunchAllowed:false});
 });
});