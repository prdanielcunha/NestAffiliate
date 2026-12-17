// Independent from affiliate scoring. Inputs require human-reviewed evidence.
export const GLOBAL_WEIGHTS = { destinationDemand:25, competitiveGap:20, conservativeMargin:20, originEvidence:15, acquisitionCost:10, production:5, digitalGrowth:5 } as const;
export type Dimension = keyof typeof GLOBAL_WEIGHTS;
export type Assessment = { rating: number; evidenceIds: readonly string[] };
export type Evidence = { id:string; family:string; observed:boolean; validUntil:string };
export const CASH_GATES = ['destinationDemand','competitors','commercialPersistence','demandTrend','pricePressure','differentiation','productViability','positiveMargin','eligibility','budgetAndDemo'] as const;
export type Gate = typeof CASH_GATES[number];
export type GateStatus = 'PASS'|'PENDING'|'FAIL';
export function assessCashFirst(input: { dimensions: Partial<Record<Dimension,Assessment>>; evidence: readonly Evidence[]; gates: Partial<Record<Gate,GateStatus>>; eligibility:'PENDING'|'VERIFIED_FOR_TEST'|'VERIFIED_FOR_SALE'|'BLOCKED'; now:string }) {
 const now=Date.parse(input.now);
 if(!Number.isFinite(now)) throw new Error('Invalid assessment date');
 const evidence=new Map(input.evidence.filter(e=>e.observed&&e.family.trim()&&Date.parse(e.validUntil)>now).map(e=>[e.id,e]));
 let score=0,coverage=0; const families=new Set<string>(); const missing:Dimension[]=[]; const ratings:Partial<Record<Dimension,number>>={};
 for(const key of Object.keys(GLOBAL_WEIGHTS) as Dimension[]){
  const a=input.dimensions[key];
  if(a&&(!Number.isInteger(a.rating)||a.rating<0||a.rating>5))throw new Error('Invalid rating: '+key);
  const supporting=a?.evidenceIds.map(id=>evidence.get(id)).filter(e=>e!==undefined)??[];
  if(!a||supporting.length===0){missing.push(key);continue;}
  ratings[key]=a.rating;score+=GLOBAL_WEIGHTS[key]*a.rating/5;coverage+=GLOBAL_WEIGHTS[key];supporting.forEach(e=>families.add(e.family));
 }
 const pending=CASH_GATES.filter(g=>input.gates[g]!=='PASS');
 const blocked=input.eligibility==='BLOCKED'||CASH_GATES.some(g=>input.gates[g]==='FAIL');
 const extreme=score>=90&&coverage>=95&&families.size>=2&&(ratings.destinationDemand??0)>=4&&(ratings.conservativeMargin??0)>=4&&pending.length===0&&input.eligibility==='VERIFIED_FOR_SALE';
 const potential=blocked?'BLOCKED':coverage<80?'INVESTIGATE':extreme?'EXTREME':score>=75&&families.size>=2?'HIGH':score>=75?'INVESTIGATE':score>=60?'MODERATE':'LOW';
 return {version:'global-v2.1',score,coverage,independentFamilies:families.size,missing,pending,potential,eligibility:input.eligibility,paidLaunchAllowed:false as const};
}
