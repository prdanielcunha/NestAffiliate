import {useEffect,useRef,useState} from 'react';
import {collection,getDocs,limit,orderBy,query} from 'firebase/firestore';
import {useAuth} from '../lib/auth';
import {db} from '../lib/firebase';
import {PUBLIC_LISTINGS} from '../../../../packages/radar/discovery-samples';
import './discovery-feed.css';
import {priorities} from '../../../../packages/radar/priority';
type DiscoveryAd={adId:string;country:string;advertiser:string;title:string;body:string;start:string|null;observedAt:string;reach:number|null};
const seeds=[
 {country:'ES',term:'plantillas descargables'},{country:'PT',term:'ficheiros digitais'},
 {country:'FR',term:'modèles à imprimer'},{country:'IT',term:'modelli da stampare'}
];
const scans:Record<string,Array<{country:string;term:string}>>={
 digital:seeds,
 education:[{country:'ES',term:'cuaderno actividades imprimible'},{country:'PT',term:'fichas atividades pré-escolar'},{country:'FR',term:'activités enfants à imprimer'},{country:'IT',term:'attività bambini da stampare'}],
 meals:[{country:'ES',term:'menú semanal imprimible'},{country:'PT',term:'planeador refeições'},{country:'FR',term:'menus semaine à imprimer'},{country:'IT',term:'menù settimanale stampabile'}],
 budget:[{country:'ES',term:'plantilla presupuesto familiar'},{country:'PT',term:'orçamento familiar excel'},{country:'FR',term:'budget familial à imprimer'},{country:'IT',term:'bilancio familiare excel'}],
 planning:[{country:'ES',term:'planificador semanal'},{country:'PT',term:'planeador semanal'},{country:'FR',term:'agenda à imprimer'},{country:'IT',term:'planner stampabile'}],
 craft:[{country:'ES',term:'moldes imprimibles'},{country:'PT',term:'moldes para imprimir'},{country:'FR',term:'patrons PDF'},{country:'IT',term:'cartamodelli PDF'}],
 business:[{country:'ES',term:'plantillas para negocios'},{country:'PT',term:'modelos para pequenos negócios'},{country:'FR',term:'modèles gestion entreprise'},{country:'IT',term:'modelli gestione attività'}]
};
const errLabels:Record<string,string>={META_TOKEN_INVALID_OR_EXPIRED:'Token da Meta expirado ou inválido. As referências já coletadas continuam disponíveis.',META_NOT_CONFIGURED:'Integração Meta não configurada nesta organização.',META_PERMISSION_REQUIRED:'Meta recusou a permissão de pesquisa.',OPERATOR_REQUIRED:'A consulta oficial exige operador global autorizado.',RADAR_DAILY_LIMIT:'Limite diário de consultas atingido. Resultados anteriores preservados.',META_RATE_LIMITED:'Limite temporário da Meta atingido. Tente novamente mais tarde.'};
const first=(v:unknown)=>Array.isArray(v)?v.find(x=>typeof x==='string'&&x.trim()) as string|undefined:undefined;
function parseAd(x:unknown):DiscoveryAd|null{
 if(!x||typeof x!=='object')return null;const a=x as Record<string,unknown>;
 if(typeof a.adId!=='string'||!/^\d{1,32}$/.test(a.adId)||typeof a.queriedCountry!=='string'||!['ES','PT','FR','IT'].includes(a.queriedCountry)||typeof a.observedAt!=='string'||!Number.isFinite(Date.parse(a.observedAt)))return null;
 const body=first(a.creativeBodies)||first(a.creativeDescriptions)||'';
 return {adId:a.adId,country:a.queriedCountry,advertiser:typeof a.advertiser==='string'?a.advertiser.slice(0,180):'Anunciante não informado',title:(first(a.creativeTitles)||body||'Anúncio sem título divulgado').slice(0,200),body:body.slice(0,320),start:typeof a.deliveryStart==='string'&&Number.isFinite(Date.parse(a.deliveryStart))?a.deliveryStart:null,observedAt:a.observedAt,reach:typeof a.euReach==='number'&&Number.isSafeInteger(a.euReach)&&a.euReach>=0?a.euReach:null};
}
function mergeAds(old:readonly DiscoveryAd[],incoming:readonly DiscoveryAd[]){
 const map=new Map<string,DiscoveryAd>();for(const r of [...old,...incoming]){const key=r.country+':'+r.adId;const current=map.get(key);if(!current||r.observedAt>=current.observedAt)map.set(key,r)}return [...map.values()];
}
function groups(ads:readonly DiscoveryAd[]){
 const map=new Map<string,DiscoveryAd[]>();for(const a of ads){const key=[a.country,a.advertiser.toLowerCase(),a.title.toLowerCase().replace(/\s+/g,' ')].join('|');const list=map.get(key)||[];list.push(a);map.set(key,list)}
 return [...map.values()].map(list=>({lead:list.slice().sort((a,b)=>b.observedAt.localeCompare(a.observedAt))[0]!,ads:list.length,oldest:list.map(a=>a.start).filter((x):x is string=>!!x).sort()[0]??null})).sort((a,b)=>b.ads-a.ads||(a.oldest??'9999').localeCompare(b.oldest??'9999')||b.lead.observedAt.localeCompare(a.lead.observedAt));
}
export function DiscoveryFeed({organizationId,compact=false}:{organizationId:string;compact?:boolean}){
 const {user,role}=useAuth();
 const [ads,setAds]=useState<DiscoveryAd[]>([]),[mode,setMode]=useState('digital'),[market,setMarket]=useState('ALL'),[busy,setBusy]=useState(false),[status,setStatus]=useState('Referências públicas disponíveis. Carregando o histórico Meta…'),[shown,setShown]=useState(12);
 const controller=useRef<AbortController|null>(null);
 useEffect(()=>{
  let active=true;
  if(!db){setStatus('Referências públicas disponíveis. Histórico Meta não conectado neste ambiente.');return}
  void getDocs(query(collection(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeMetaObservations'),orderBy('observedAt','desc'),limit(500))).then(s=>{
   if(!active)return;const incoming=s.docs.flatMap(d=>{const v=d.data();if(v.organizationId!==organizationId)return [];const a=parseAd(v);return a?[a]:[]});
   setAds(old=>mergeAds(old,incoming));setStatus(incoming.length?'Histórico Meta carregado. Atualize para pesquisar dados novos.':'Nenhuma consulta Meta armazenada; as referências públicas abaixo já estão disponíveis.');
  }).catch(()=>{if(active)setStatus('Histórico Meta indisponível. As referências públicas anteriores continuam disponíveis.');});
  return()=>{active=false;controller.current?.abort()};
 },[organizationId]);
 const [keyword,setKeyword]=useState('');
 async function scan(theme=mode,term=''){
  if(!user||busy)return;const presets=scans[theme]??seeds;
  const planned=(term?seeds.map(s=>({...s,term})):presets).filter(q=>market==='ALL'||q.country===market);
  if(!planned.length)return;
  const c=new AbortController();controller.current=c;setBusy(true);setShown(12);
  let success=0,total=0;
  try{
   const token=await user.getIdToken();
   for(const q of planned){
    setStatus('Pesquisando '+q.country+' · '+q.term+' ('+(success+1)+'/'+planned.length+')…');
    const response=await fetch('/api/v1/nestaffiliate/radar/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({organizationId,country:q.country,term:q.term,status:'ACTIVE'}),signal:AbortSignal.any([c.signal,AbortSignal.timeout(60000)])});
    const payload=await response.json();
    if(!response.ok||payload.status!=='QUERY_SUCCEEDED'||!Array.isArray(payload.rows)){setStatus((errLabels[String(payload.error)]??'Pesquisa interrompida pela fonte.')+' '+success+'/'+planned.length+' consultas concluídas.');return}
    const incoming=payload.rows.flatMap((v:unknown)=>{const a=parseAd(v);return a?[a]:[]});
    setAds(old=>mergeAds(old,incoming));success++;total+=incoming.length;
   }
   setStatus(success+' consultas concluídas · '+total+' anúncios retornados antes da deduplicação. Resultados podem ser parciais pela quota da fonte. Não são vendas confirmadas.');
  }catch{setStatus(c.signal.aborted?'Pesquisa cancelada; resultados já recebidos preservados.':'Falha de conexão. Resultados anteriores preservados.')}
  finally{controller.current=null;setBusy(false)}
 }
 const [filter,setFilter]=useState('');
 const selected=groups(ads.filter(a=>market==='ALL'||a.country===market));
 const listings=PUBLIC_LISTINGS.filter(l=>market==='ALL'||l.country===market);
 const ranked=priorities(ads.filter(a=>market==='ALL'||a.country===market),listings,Date.now());
 const results=ranked.filter(r=>!filter||r.category===filter);
 const board=<section className="priority">
 <h2>Prioridade de pesquisa</h2>
 <div className="rank-tabs">{['',...new Set(ranked.map(r=>r.category))].map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c||'Todas'}</button>)}</div>
 {!results.length&&<p>Sem categoria correspondente. Selecione Todas ou consulte os anúncios brutos.</p>}
 {results.slice(0,compact?3:results.length).map((r,i)=><details className="rank" key={r.country+r.category} open={i===0}>
 <summary><span>{r.country}</span><strong>{r.title}</strong><b>{r.points}/6</b></summary>
 <div><meter min="0" max="6" value={r.points}/>
 <p>{r.local?'Oferta local recente':'Sem oferta local recente'} · {r.fresh} anúncios recentes · {r.count} anunciantes identificados</p>
 <strong>{!r.points?'Atualizar fontes':results.filter(x=>x.points===r.points).length>1?'Empate técnico':i===0?'Minha primeira investigação':'Alternativa'}</strong>
 <p>{!r.local||!r.fresh?'Confirme a oferta e a procura no país antes de testar. ':''}{r.test}</p>
 <a target="_blank" rel="noreferrer" href={'https://trends.google.com/trends/explore?geo='+r.country+'&q='+encodeURIComponent(r.term)}>Pesquisar “{r.term}” ↗</a>
 {!compact&&<button type="button" className="button secondary" disabled={busy} onClick={()=>{setMarket(r.country);setKeyword(r.term);document.querySelector<HTMLInputElement>('.discovery-controls input')?.focus()}}>Usar termo na mineração · {r.country}</button>}
 <details><summary>Fontes da categoria ({r.offers.length+r.matches.length})</summary>
 {r.offers.map(o=><a key={o.url} target="_blank" rel="noreferrer" href={o.url}>{o.observedOn} · {o.title} ↗</a>)}
 {r.matches.map(a=><a key={a.adId} target="_blank" rel="noreferrer" href={'https://www.facebook.com/ads/library/?id='+a.adId}>{a.observedAt.slice(0,10)} · {a.advertiser} · {a.title} ↗</a>)}</details></div></details>)}
 <details><summary>Como calculamos a nota?</summary><p>Últimos 30 dias por país e categoria. Oferta pública vale 2 pontos, presença na Meta vale 2 e cada anunciante identificado vale 1, até 2. Repetir anúncios não soma pontos. Empates em ordem alfabética. A correspondência por palavras pode errar. Confira as fontes e compare buscas e listagens no Etsy Marketplace Insights.</p></details>
 <p>Hipóteses de produto. Vendas e margem ainda não verificadas.</p></section>;
 if(compact)return <><small role="status">{status||'Consultando histórico Meta…'}</small>{board}</>;
 return <section className="discovery-feed" aria-label="Radar de oportunidades">
 <header><h2>Descobrir oportunidades</h2><p>Resultados primeiro. Selecione um tema e deixe o Radar consultar a Meta; os formulários manuais são opcionais.</p></header>
 <div className="discovery-controls"><label>Termo local opcional<input maxLength={60} disabled={busy} placeholder="Ex. borsa uncinetto" value={keyword} onChange={e=>setKeyword(e.target.value)}/></label><label>Tema<select value={mode} disabled={busy||!!keyword.trim()} onChange={e=>setMode(e.target.value)}><option value="digital">Produtos digitais</option><option value="education">Atividades educativas</option><option value="meals">Planejamento de refeições</option><option value="budget">Orçamento familiar</option><option value="planning">Organização e planejamento</option><option value="craft">Moldes e artesanato</option><option value="business">Ferramentas para negócios</option></select></label><label>Mercado de pesquisa<select value={market} disabled={busy} onChange={e=>{setFilter('');setMarket(e.target.value);setShown(12)}}><option value="ALL">Europa · 4 mercados</option><option value="ES">Espanha</option><option value="PT">Portugal</option><option value="FR">França</option><option value="IT">Itália</option></select></label><button className="button primary" disabled={busy||!user||!['owner','admin'].includes(role??'')} onClick={()=>void scan(mode,keyword.trim())}>{busy?'Pesquisando…':'Pesquisar oportunidades automaticamente'}</button>{busy&&<button className="button secondary" onClick={()=>controller.current?.abort()}>Cancelar pesquisa</button>}</div>
 <p role="status" className="discovery-status">{status}</p>
 {board}
 <div className="discovery-kpis"><div><strong>{selected.length}</strong><span>Grupos de anúncios observados</span></div><div><strong>{listings.length}</strong><span>Referências públicas pesquisadas</span></div><div><strong>Não confirmado</strong><span>Vendas próprias</span></div></div>
 {selected.length>0&&<><h3>Sinais Meta · priorizados por anúncios distintos e data inicial</h3><p>São pistas de pesquisa, não um ranking de vendas. Alcance europeu não é receita, nem quantidade de compradores.</p><div className="discovery-grid">{selected.slice(0,shown).map(({lead:a,ads:count,oldest})=><article key={a.country+':'+a.adId}><small>API OFICIAL · {a.country}</small><h4>{a.title}</h4><p>{a.advertiser}</p>{a.body&&a.body!==a.title&&<p className="discovery-excerpt">{a.body}</p>}<dl><dt>Anúncios distintos</dt><dd>{count}</dd><dt>Data inicial observada</dt><dd>{oldest?.slice(0,10)||'Não informada'}</dd><dt>Alcance UE deste anúncio</dt><dd>{a.reach?.toLocaleString('pt-BR')??'Não informado'}</dd></dl><a href={'https://www.facebook.com/ads/library/?id='+a.adId} target="_blank" rel="noopener noreferrer">Ver anúncio oficial</a><small>Consultado em {a.observedAt.slice(0,10)}</small></article>)}</div>{selected.length>shown&&<button className="button secondary" onClick={()=>setShown(n=>n+12)}>Mostrar mais anúncios</button>}</>}
 <h3>Três linhas para aprofundar agora</h3><p>Hipóteses de produto próprio baseadas na pesquisa anterior. Ainda não são vencedoras: há concorrência e demanda por comprovar.</p>
 <div className="discovery-grid">{[
  {key:'education',title:'Kit original de atividades sem ecrãs',description:'Há referências de cadernos digitais na Espanha e um pack local em Portugal anunciado por €6,99 na pesquisa anterior. Diferencial e revisão pedagógica necessários.',source:'https://aventuradosaber.pt/packs/pre-escolar'},
  {key:'meals',title:'Planejamento prático de refeições',description:'Diversas ofertas espanholas e soluções portuguesas. Investigar utilidade offline, lista de compras e alternativas gratuitas, sem prometer vendas.',source:'https://nortea.pt/produtos/planeador-de-refeicoes/'},
  {key:'budget',title:'Organizador de orçamento familiar',description:'Referências de planners franceses e opções localizadas em Portugal. Investigar diferenciação, fórmulas e facilidade de uso; não é consultoria financeira.',source:'https://nortea.pt/produtos/orcamento-familiar/'}
 ].map(c=><article key={c.key}><small>HIPÓTESE · PRODUTO ORIGINAL</small><h4>{c.title}</h4><p>{c.description}</p><a href={c.source} target="_blank" rel="noopener noreferrer">Ver referência de mercado</a><button className="button secondary" disabled={busy||!user||!['owner','admin'].includes(role??'')} onClick={()=>{setMode(c.key);void scan(c.key)}}>Investigar este conceito na Meta</button></article>)}</div>
 <h3>Ofertas públicas para investigar</h3><p>Pesquisa pública de 17/12/2026, independente da Meta. Preços e disponibilidade precisam ser reconfirmados; nenhuma oferta é uma recomendação de compra ou prova de demanda.</p>
 <div className="discovery-grid">{listings.map(l=><article key={l.url}><small>{l.country} · {l.category}</small><h4>{l.title}</h4><p>{l.observedPrice??'Preço e vendas não verificados'}</p><a href={l.url} target="_blank" rel="noopener noreferrer">Abrir oferta original</a><small>Observada em {l.observedOn.slice(8,10)}/{l.observedOn.slice(5,7)}/{l.observedOn.slice(0,4)}</small></article>)}</div>
 </section>;
}
