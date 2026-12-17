import {describe,it,expect} from 'vitest';
import {calculateConservativeMargin,type MarginScenario} from '../../packages/radar/conservative-margin';
const scenario:MarginScenario={priceMajor:19.9,fxBrlPerUnit:6.1,indirectTaxRate:.21,paymentFeeRate:.0599,paymentFixedBrl:.39,refundReserveRate:.1,otherCostBrl:0,acquisitionBrl:25};
describe('conservative margin',()=>{
 it('matches the illustrative VAT-inclusive scenario',()=>{
 const result=calculateConservativeMargin(scenario);
 expect(result.gross).toBeCloseTo(121.39,2);
 expect(result.tax).toBeCloseTo(21.07,2);
 expect(result.contribution).toBeCloseTo(55.52,1);
 expect(result.paidLaunchAllowed).toBe(false);
 });
 it('rejects missing or invalid numbers',()=>{
 expect(()=>calculateConservativeMargin({...scenario,priceMajor:NaN})).toThrow();
 expect(()=>calculateConservativeMargin({...scenario,refundReserveRate:1.1})).toThrow();
 expect(()=>calculateConservativeMargin({...scenario,fxBrlPerUnit:0})).toThrow();
 });
 it('does not give negative break-even CPA',()=>expect(calculateConservativeMargin({...scenario,otherCostBrl:200}).maxBreakEvenCPA).toBe(0));
});