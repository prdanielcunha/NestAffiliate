import {cashScreen} from './cash-screen';
import {concepts,priorities} from './priority';
import type {PublicListing} from './discovery-samples';

export type DiscoveryAd={adId:string;country:string;advertiser:string;title:string;body:string;start:string|null;observedAt:string;reach:number|null};
export const countries:Record<string,string>={PT:'Portugal',ES:'Espanha',FR:'França',IT:'Itália'};
const adaptations:Record<string,string>={
 'Ementas':'Monte cinco jantares com ingredientes do supermercado local e uma lista de compras para duas pessoas. Teste uma semana antes de criar um mês.',
 'Educação':'Crie três atividades originais por idade, com vocabulário escolar local e impressão econômica. Teste com famílias.',
 'Croché':'Desenhe um molde próprio com fios disponíveis no país, medidas locais e fotos das etapas. Observe uma iniciante seguindo o molde.',
 'Orçamento':'Adapte as despesas e a moeda a uma família local. Teste se ela volta a preencher a planilha na semana seguinte.',
 'Organização':'Monte uma semana com feriados e rotinas locais. Compare o uso em papel e no celular.'
};
const key=(a:DiscoveryAd)=>[a.country,a.advertiser.trim().toLowerCase(),a.title.toLowerCase().replace(/\s+/g,' ')].join('|');
const known=(a:DiscoveryAd)=>a.advertiser.trim()&&a.advertiser!=='Anunciante não informado';
export function modelAds(rows:DiscoveryAd[],history:DiscoveryAd[],refs:readonly PublicListing[],now:number){
 const markets=priorities(history,refs,now);
 const groups=new Map<string,DiscoveryAd[]>();
 const ranked=[];
 for(const a of rows){
  const text=a.title+' '+a.body;
  const category=concepts.find(([,re])=>re.test(text))?.[0];
  const local=markets.find(r=>r.category===category&&r.country===a.country);
  const others=new Set(local?.qualified.filter(b=>known(b)&&known(a)&&b.advertiser.trim().toLowerCase()!==a.advertiser.trim().toLowerCase()&&b.adId!==a.adId&&now-Date.parse(b.observedAt)<=30*86400000&&Date.parse(b.observedAt)<=now).map(b=>b.advertiser.trim().toLowerCase()));
  const targets=markets.filter(r=>r.country!==a.country&&r.category===category).map(r=>{
   const independent=new Set(r.qualified.filter(b=>known(a)&&known(b)&&b.adId!==a.adId&&b.advertiser.trim().toLowerCase()!==a.advertiser.trim().toLowerCase()&&now-Date.parse(b.observedAt)<=30*86400000&&Date.parse(b.observedAt)<=now).map(b=>b.advertiser.trim().toLowerCase())).size;
   return {...r,independent,strength:Number(r.local)+Number(independent>0)};
  }).filter(r=>r.strength).sort((x,y)=>y.strength-x.strength||x.country.localeCompare(y.country));
  const target=targets[0];
  const age=(now-Date.parse(a.observedAt))/86400000;
  const fresh=age>=0&&age<=30;
  const format=/\b(pdf|imprim\w*|kit|planilha|planner|plantilla|excel|ebook|gu[ií]a|lista de compras|patron|schem[ai]|ficheiro|descargable|passo a passo)\b/i.test(text);
  const practical=/lista de compras|paso a paso|passo a passo|minutos|imprim|semana|settimana|semaine|débutant|principiant|iniciant|idade|años|anos/i.test(text);
  const reasons=[fresh&&'observado nos últimos 30 dias',format&&'formato identificável',practical&&'uso concreto',others.size>0&&'outro anunciante na categoria',target?.local&&'oferta no destino',target?.independent&&'anunciante independente no destino'].filter(Boolean);
  const score=reasons.length;
  const screen=cashScreen(a,now);
  const blockers=[...screen.blockers,...(!known(a)?['anunciante desconhecido']:[]),...(!format||!practical?['formato ou uso pouco claro']:[]),...(!target?['sem evidência em outro mercado']:[])];
  const item={a,screen,blockers,category,target,targets,score,reasons,fresh,format,practical,adapt:category?adaptations[category]:undefined,eligible:blockers.length===0};
  const k=key(a);
  groups.set(k,[...(groups.get(k)??[]),a]);
  ranked.push(item);
 }
 return ranked.sort((x,y)=>Number(y.eligible)-Number(x.eligible)||y.screen.stage-x.screen.stage||y.score-x.score||(y.a.reach??-1)-(x.a.reach??-1)||y.a.observedAt.localeCompare(x.a.observedAt)||x.a.adId.localeCompare(y.a.adId)).filter((r,i,all)=>all.findIndex(v=>key(v.a)===key(r.a))===i).map(r=>({...r,count:groups.get(key(r.a))!.length}));
}
