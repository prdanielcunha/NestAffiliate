// Radar Europa: independent from the affiliate NestScore.
export const COUNTRIES = ['ES','FR','IT','PT'] as const;
export type Country = typeof COUNTRIES[number];
export const DICTIONARY = {
  meals: {ES:['recetario digital','menú semanal','recetas económicas'],FR:['ebook recettes','menus de la semaine','recettes économiques'],IT:['ricettario digitale','menu settimanale','ricette economiche'],PT:['livro digital de receitas','ementa semanal','receitas económicas']},
  education: {ES:['cuaderno de actividades','material imprimible'],FR:['cahier d’activités','modèles à imprimer'],IT:['quaderno attività','modelli stampabili'],PT:['fichas de atividades','materiais para imprimir']},
  planning: {ES:['plantillas editables','presupuesto familiar'],FR:['modèles à imprimer','budget familial'],IT:['modelli stampabili','bilancio familiare'],PT:['modelos editáveis','orçamento familiar']},
  crafts: {ES:['patrones de crochet'],FR:['patrons de crochet'],IT:['schemi uncinetto'],PT:['moldes de croché']},
  general: {ES:['guía paso a paso','descarga inmediata','pago único'],FR:['guide pratique','téléchargement immédiat','paiement unique'],IT:['guida pratica','download immediato','pagamento unico'],PT:['guia prático','acesso imediato','pagamento único']},
} as const;
export const WEIGHTS = {foreignDemand:20,persistence:15,creativeVariety:10,portugalDemand:20,portugalGap:15,economics:10,execution:10} as const;
export type Criterion = keyof typeof WEIGHTS;
export type Assessment = {grade:number; justification:string; evidenceIds:string[]} | null;
export type Assessments = Partial<Record<Criterion,Assessment>>;
export function calculateEuropeScore(input:Assessments, weights:Record<Criterion,number>=WEIGHTS, blockers:string[]=[]){
  const keys=Object.keys(WEIGHTS) as Criterion[];
  if(keys.some(k=>!Number.isFinite(weights[k])||weights[k]<0)||Math.abs(keys.reduce((s,k)=>s+weights[k],0)-100)>1e-8)throw new Error('INVALID_WEIGHTS');
  let score=0,coverage=0;
  const details=keys.map(criterion=>{
    const a=input[criterion];
    if(a && (!Number.isFinite(a.grade)||a.grade<0||a.grade>5))throw new Error('INVALID_GRADE');
    const evaluated=Boolean(a && a.justification.trim() && a.evidenceIds.some(id=>id.trim()));
    const points=evaluated&&a?a.grade/5*weights[criterion]:null;
    if(points!==null){score+=points;coverage+=weights[criterion];}
    return {criterion,weight:weights[criterion],points,assessment:evaluated?a:null};
  });
  const demand=details.find(d=>d.criterion==='portugalDemand')?.assessment?.grade;
  const economics=details.find(d=>d.criterion==='economics')?.assessment?.grade;
  return {version:'europa-1.0',score,coverage,details,eligible:score>=70&&coverage>=80&&(demand??0)>0&&(economics??0)>0&&blockers.length===0,blockers};
}
export function normalizeTitle(text:string){return text.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();}
export function publicAdUrl(id:string){if(!/^\d{1,32}$/.test(id))throw new Error('INVALID_AD_ID');return 'https://www.facebook.com/ads/library/?id='+id;}
export function manualSearchUrl(country:Country,term:string,status:'active'|'inactive'|'all'='all'){
  if(!COUNTRIES.includes(country)||!term.trim()||term.trim().length>100)throw new Error('INVALID_SEARCH');
  const p=new URLSearchParams({active_status:status,ad_type:'all',country,q:term.trim(),search_type:'keyword_unordered'});
  return 'https://www.facebook.com/ads/library/?'+p.toString();
}
export function safeSourceUrl(value:string){
  const u=new URL(value);
  if(u.protocol!=='https:'||u.username||u.password)throw new Error('INVALID_SOURCE');
  // Evidence links retain only origin/path; Meta links are canonicalized by ID separately.
  u.search='';u.hash='';return u.toString();
}
export interface Evidence {
  id:string; country:Country; adId:string; advertiser:string; title:string; domain:string|null;
  sourceUrl:string; observedAt:string; euReach:number|null; price:number|null; currency:string|null;
  note:string; source:'MANUAL'|'META_AD_LIBRARY'; actorId:string;
}
export function makeEvidence(input:Omit<Evidence,'sourceUrl'|'source'|'domain'> & {offerUrl:string}):Evidence{
  const {offerUrl,...data}=input;
  if(!COUNTRIES.includes(data.country)||!data.id||!data.actorId||!data.title.trim()||data.title.length>200||!data.advertiser.trim()||data.advertiser.length>200||data.note.length>2000||!Number.isFinite(Date.parse(data.observedAt)))throw new Error('INVALID_EVIDENCE');
  for(const n of [data.euReach,data.price])if(n!==null&&(!Number.isFinite(n)||n<0))throw new Error('INVALID_NUMBER');
  if(data.euReach!==null&&!Number.isSafeInteger(data.euReach))throw new Error('INVALID_REACH');
  if(data.price!==null&&!/^[A-Z]{3}$/.test(data.currency??''))throw new Error('INVALID_CURRENCY');
  return {...data,source:'MANUAL',sourceUrl:publicAdUrl(data.adId),domain:offerUrl?new URL(safeSourceUrl(offerUrl)).hostname:null};
}
export function groupOffers(rows:Evidence[]){
  const groups=new Map<string,Evidence[]>();
  const verifiedKeys=new Map<string,Set<string>>();
  const domainKey=(row:Evidence)=>JSON.stringify([normalizeTitle(row.advertiser),row.domain,normalizeTitle(row.title)]);
  for(const row of rows)if(row.domain&&row.source==='MANUAL'){const keys=verifiedKeys.get(row.adId)??new Set<string>();keys.add(domainKey(row));verifiedKeys.set(row.adId,keys);}
  for(const row of rows){
    // Join by exact ad ID only when the manual association is unambiguous.
    const candidates=verifiedKeys.get(row.adId);
    const key=candidates?.size===1?[...candidates][0]!:row.domain?domainKey(row):JSON.stringify(['ad',row.adId]);
    const current=groups.get(key)??[];current.push(row);groups.set(key,current);
  }
  return [...groups.entries()].map(([key,observations])=>({key,title:(observations.find(r=>r.source==='MANUAL')??observations[0]!).title,advertiser:(observations.find(r=>r.source==='MANUAL')??observations[0]!).advertiser,adIds:[...new Set(observations.map(x=>x.adId))],countries:[...new Set(observations.map(x=>x.country))],observations}));
}
export type FinancialInput={priceEUR:number;fx:number;vatPercent:number;feePercent:number;feeFixedEUR:number;refundPercent:number;variableBRL:number;productionBRL:number;mediaBRL:number;sales:number;vatAlreadyDeducted:boolean};
export function simulateEurope(i:FinancialInput){
  const values=[i.priceEUR,i.fx,i.vatPercent,i.feePercent,i.feeFixedEUR,i.refundPercent,i.variableBRL,i.productionBRL,i.mediaBRL,i.sales];
  if(values.some(n=>!Number.isFinite(n)||n<0)||i.fx<=0||!Number.isSafeInteger(i.sales)||[i.vatPercent,i.feePercent,i.refundPercent].some(n=>n>100))throw new Error('INVALID_FINANCE');
  const grossUnit=i.priceEUR*i.fx;
  const vat=i.vatAlreadyDeducted?0:i.priceEUR-i.priceEUR/(1+i.vatPercent/100);
  const netUnit=(i.priceEUR-vat-i.priceEUR*(i.feePercent+i.refundPercent)/100-i.feeFixedEUR)*i.fx;
  const contribution=netUnit-i.variableBRL;
  const fixed=i.mediaBRL+i.productionBRL;
  return {grossEUR:i.priceEUR*i.sales,grossBRL:grossUnit*i.sales,repasseBRL:netUnit*i.sales,contribution,margin: grossUnit>0?contribution/grossUnit:null,cpaMax:contribution>0?contribution:null,cpaTarget:contribution>0?contribution*.7:null,roasBreakEven:contribution>0?grossUnit/contribution:null,result:contribution*i.sales-fixed,zeroSales:-fixed,breakEvenSales:contribution>0?Math.ceil(fixed/contribution):null};
}

/** Exports only allowlisted evidence fields; spreadsheet formula injection is neutralized. */
export function europeEvidenceCsv(rows:Evidence[]){
 const header=['id','country','adId','advertiser','title','domain','sourceUrl','observedAt','euReach','price','currency','note','source'] as const;
 const cell=(value:unknown)=>{
   let text=value===null||value===undefined?'':String(value);
   if(/^[\s\uFEFF]*[=+\-@]/u.test(text))text="'"+text;
   return '"'+text.replace(/"/g,'""')+'"';
 };
 return '\uFEFF'+header.join(',')+'\r\n'+rows.map(row=>header.map(k=>cell(row[k])).join(',')).join('\r\n');
}
export const PRODUCTION_STEPS=['Público e problema','Proposta de valor e diferencial original','Pesquisa de marca','Estrutura e formato','Produção original','Localização PT-PT','Revisão factual e cultural','Licenças e direitos','Revisão visual e acessibilidade','Amostra e entrega','Checkout e fiscalidade','Rastreamento e consentimento'] as const;
export function buildEuropeBrief(input:{title:string;buyer:string;problem:string;differential:string;format:string;priceEUR:number}){
 if([input.title,input.buyer,input.problem,input.differential,input.format].some(v=>!v.trim())||!Number.isFinite(input.priceEUR)||input.priceEUR<=0)throw new Error('INCOMPLETE_BRIEF');
 return [
 '# Briefing de produto original · Portugal',
 'Hipótese para revisão humana; não comprova procura nem autoriza vendas.',
 'Título provisório: '+input.title,'Comprador adulto: '+input.buyer,'Problema: '+input.problem,
 'Diferencial: '+input.differential,'Formato: '+input.format,'Preço experimental: € '+input.priceEUR.toFixed(2),
 '', 'Crie conteúdo próprio em português europeu, com contexto, euros e unidades locais. Não copie produtos ou anúncios de terceiros. Verifique fontes, direitos, factos, cálculos e utilidade. Não invente testemunhos, escassez ou promessas.',
 '', '## Checklist de produção',...PRODUCTION_STEPS.map(x=>'- [ ] '+x),
 '', '## Validação comercial', 'Planeie uma campanha de vendas para Portugal, público adulto, um conjunto e até dois criativos demonstrativos. Teto pretendido R$ 42 em 7 dias, condicionado ao mínimo da Meta e aprovação específica. Não publique automaticamente. Confirme compra, IVA, meios de pagamento, consentimento, valor EUR e deduplicação de Purchase antes de gastar.'
 ].join('\n');
}

export function metaObservationEvidence(value:unknown,id:string):Evidence|null{
 if(!value||typeof value!=='object')return null;
 const x=value as Record<string,unknown>;
 if(x.source!=='META_AD_LIBRARY'||typeof x.adId!=='string'||!/^\d{1,32}$/.test(x.adId)||!COUNTRIES.includes(x.queriedCountry as Country)||typeof x.observedAt!=='string'||!Number.isFinite(Date.parse(x.observedAt)))return null;
 const title=Array.isArray(x.creativeTitles)?x.creativeTitles.find(v=>typeof v==='string'&&v.trim()):null;
 return {id,adId:x.adId,country:x.queriedCountry as Country,advertiser:typeof x.advertiser==='string'&&x.advertiser.trim()?x.advertiser.slice(0,200):'Anunciante não informado',title:typeof title==='string'?title.slice(0,200):'Oferta ainda não identificada',domain:null,sourceUrl:publicAdUrl(x.adId),observedAt:x.observedAt,euReach:typeof x.euReach==='number'&&Number.isSafeInteger(x.euReach)&&x.euReach>=0?x.euReach:null,price:null,currency:null,note:'Anúncio retornado pela API; produto, preço e procura exigem verificação humana.',source:'META_AD_LIBRARY',actorId:'provider'};
}
export const RISK_CHECKS=['Direitos e originalidade verificados','Produto legal e promessa responsável','Suporte e produção viáveis','Procura portuguesa documentada','Margem conservadora positiva'] as const;
export function assessmentForEvidence(input:Assessments,rows:Evidence[]):Assessments{
 const out:Assessments={};
 for(const k of Object.keys(WEIGHTS) as Criterion[]){
  const a=input[k];if(!a)continue;
  if(!Number.isFinite(a.grade)||a.grade<0||a.grade>5||typeof a.justification!=='string'||!Array.isArray(a.evidenceIds))continue;
  const allowed=new Set(rows.filter(r=>(k==='portugalDemand'||k==='portugalGap')?r.country==='PT':true).map(r=>r.id));
  out[k]={grade:a.grade,justification:a.justification.slice(0,2000),evidenceIds:a.evidenceIds.filter(id=>allowed.has(id))};
 }
 return out;
}
