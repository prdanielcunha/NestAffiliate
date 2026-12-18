import {cashScreen} from './cash-screen';
import type {PublicListing} from './discovery-samples';
export const concepts=[
 ['Educação',/pré.?escolar|preescolar|cuadern|atividades|actividades|exercícios|maternelle|infanzia|prescolar|educativ/i,'Kit de atividades sem telas','Teste três jogos de 10 minutos com famílias locais. Meça quantas pedem o kit completo.','atividades pré-escolar','actividades infantiles','activités maternelle','attività bambini'],
 ['Ementas',/receita|receta|ricett|recette|menu|menú|refeiç|ementa|ensalada|saladas|alimentación|repas|pasti/i,'Cardápio semanal com lista de compras','Ofereça uma semana para duas pessoas. Verifique se o comprador pagaria pela versão mensal.','ementa semanal','menú semanal','menu semaine','menu settimanale'],
 ['Croché',/croch|uncinetto|ganchillo/i,'Bolsa de crochê passo a passo','Teste um molde próprio com iniciantes. Meça a conclusão antes de produzir uma coleção.','mala de croché','bolso crochet','sac crochet','borsa uncinetto'],
 ['Orçamento',/orçamento|presupuesto|bilancio|budget/i,'Planilha de gastos familiares','Teste uma semana com despesas locais e confira se a família volta a usar.','orçamento familiar','presupuesto familiar','budget familial','bilancio familiare'],
 ['Organização',/planner|planeador|planificador|agenda semanal|agenda à imprimer/i,'Planejador semanal editável','Compare a versão digital e a impressa com usuários locais.','planeador semanal','planificador semanal','agenda semaine','planner settimanale']
] as const;
type Ad={start?:string|null;reach?:number|null;country:string;advertiser:string;adId:string;title:string;body:string;observedAt:string};
export function priorities<T extends Ad>(ads:readonly T[],refs:readonly PublicListing[],now:number){
 const recent=(date:string)=>{const age=now-Date.parse(date);return age>=0&&age<=30*86400000};
 return [...new Set([...refs,...ads].map(a=>a.country))].flatMap(country=>concepts.flatMap(([category,re,title,test,...terms])=>{
 const offers=refs.filter(r=>r.category===category&&r.country===country);
 const matches=ads.filter(a=>a.country===country&&re.test(a.title+' '+a.body));
 if(!offers.length&&!matches.length)return [];
 const fresh=matches.filter(a=>cashScreen(a,now).pass);
 const names=new Set(fresh.map(a=>a.advertiser.trim().toLowerCase()).filter(n=>n&&n!=='anunciante não informado'));
 const local=offers.some(r=>recent(r.observedOn));
 const points=(local?2:0)+(fresh.length?2:0)+Math.min(2,names.size);
 return [{country,category,title,test,offers,matches,qualified:fresh,points,local,count:names.size,fresh:fresh.length,term:terms[['PT','ES','FR','IT'].indexOf(country)]??category}];
 })).sort((a,b)=>Number(b.fresh>0)-Number(a.fresh>0)||b.points-a.points||a.title.localeCompare(b.title,'pt')||a.country.localeCompare(b.country));
}
