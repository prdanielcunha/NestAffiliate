export type MarginScenario = {
 priceMajor:number; fxBrlPerUnit:number; indirectTaxRate:number; paymentFeeRate:number;
 paymentFixedBrl:number; refundReserveRate:number; otherCostBrl:number; acquisitionBrl:number;
};
/** Planning scenario only. Rates are fractions; tax is assumed included in price.
 * All costs must be supplied explicitly; no provider rates are inferred.
 */
export function calculateConservativeMargin(input:MarginScenario){
 const keys:readonly (keyof MarginScenario)[]=['priceMajor','fxBrlPerUnit','indirectTaxRate','paymentFeeRate','paymentFixedBrl','refundReserveRate','otherCostBrl','acquisitionBrl'];
 for(const key of keys)if(!Number.isFinite(input[key])||input[key]<0)throw new Error('Invalid '+key);
 if(input.priceMajor<=0||input.fxBrlPerUnit<=0)throw new Error('Invalid price or FX');
 for(const rate of [input.indirectTaxRate,input.paymentFeeRate,input.refundReserveRate])if(rate>1)throw new Error('Invalid rate');
 const gross=input.priceMajor*input.fxBrlPerUnit;
 const tax=gross-gross/(1+input.indirectTaxRate);
 const payment=gross*input.paymentFeeRate+input.paymentFixedBrl;
 const reserve=gross*input.refundReserveRate;
 const beforeAcquisition=gross-tax-payment-reserve-input.otherCostBrl;
 const contribution=beforeAcquisition-input.acquisitionBrl;
 return {gross,tax,payment,reserve,beforeAcquisition,maxBreakEvenCPA:Math.max(0,beforeAcquisition),contribution,positive:contribution>0,classification:'HYPOTHETICAL' as const,paidLaunchAllowed:false as const};
}
