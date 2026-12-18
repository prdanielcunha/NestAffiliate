import {MarketCompare} from './MarketCompare';
import {useEffect,useRef,useState} from 'react';
import {collection,getDocs,limit,orderBy,query} from 'firebase/firestore';
import {useAuth} from '../lib/auth';
import {db} from '../lib/firebase';
import {PUBLIC_LISTINGS} from '../../../../packages/radar/discovery-samples';
import './discovery-feed.css';
import {concepts,priorities} from '../../../../packages/radar/priority';
import {NavLink} from 'react-router-dom';
import {modelAds,countries,type DiscoveryAd} from '../../../../packages/radar/modeling';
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
export function DiscoveryFeed({organizationId,compact=false}:{organizationId:string;compact?:boolean}){
 const {user,role}=useAuth();
 const params=new URLSearchParams(globalThis.location?.search);
 const origin=params.get('origin')??'';
 const concept=concepts.find(c=>c[0]===params.get('category'));
 const seed=concept&&Object.hasOwn(countries,origin)?{country:origin,category:concept[0],term:concept.slice(4)[['PT','ES','FR','IT'].indexOf(origin)] as string}:undefined;
 const [batch,setBatch]=useState<DiscoveryAd[]|null>(null);
 const [scope,setScope]=useState(seed?.category??'');
 const [queryLabel,setQueryLabel]=useState('');
 function prepare(country:string,term:string,category:string){
  setMarket(country);setKeyword(term);setScope(category);setBatch(null);setShown(12);setFilter('');
  setStatus('Histórico da categoria. Pesquise para atualizar os anúncios.');
  document.querySelector<HTMLInputElement>('.discovery-controls input')?.focus();
 }
 const [ads,setAds]=useState<DiscoveryAd[]>([]),[mode,setMode]=useState('digital'),[market,setMarket]=useState(seed?.country??'ALL'),[busy,setBusy]=useState(false),[status,setStatus]=useState('Referências públicas disponíveis. Carregando o histórico Meta…'),[shown,setShown]=useState(12);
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
 const [keyword,setKeyword]=useState(seed?.term??'');
 const [excludedLimit,setExcludedLimit]=useState(6);
 async function compare(country:string,term:string,signal:AbortSignal){
  if(!user||!['owner','admin'].includes(role??''))throw new Error('Consulta restrita ao administrador.');
  const token=await user.getIdToken();
  const response=await fetch('/api/v1/nestaffiliate/radar/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({organizationId,country,term,status:'ACTIVE'}),signal:AbortSignal.any([signal,AbortSignal.timeout(60000)])});
  const payload=await response.json();
  if(!response.ok||payload.status!=='QUERY_SUCCEEDED'||!Array.isArray(payload.rows))throw new Error(errLabels[String(payload.error)]??'Falha ao consultar a Meta.');
  const incoming:DiscoveryAd[]=payload.rows.flatMap((v:unknown)=>{const a=parseAd(v);return a&&a.country===country?[a]:[]});
  return incoming;
 }
 async function scan(theme=mode,term=''){
  if(!user||busy)return;const presets=scans[theme]??seeds;
  const planned=(term?seeds.map(s=>({...s,term})):presets).filter(q=>market==='ALL'||q.country===market);
  if(!planned.length)return;setExcludedLimit(6);setBatch([]);setScope('');setQueryLabel(planned.map(q=>q.country+' · '+q.term).join(' / '));
  const c=new AbortController();controller.current=c;setBusy(true);setShown(12);
  let success=0,total=0;
  try{
   const token=await user.getIdToken();
   for(const q of planned){
    setStatus('Pesquisando '+q.country+' · '+q.term+' ('+(success+1)+'/'+planned.length+')…');
    const response=await fetch('/api/v1/nestaffiliate/radar/search',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+token},body:JSON.stringify({organizationId,country:q.country,term:q.term,status:'ACTIVE'}),signal:AbortSignal.any([c.signal,AbortSignal.timeout(60000)])});
    const payload=await response.json();
    if(!response.ok||payload.status!=='QUERY_SUCCEEDED'||!Array.isArray(payload.rows)){if(!success)setBatch(null);setStatus((errLabels[String(payload.error)]??'Pesquisa interrompida pela fonte.')+' '+success+'/'+planned.length+' consultas concluídas.');return}
    const incoming=payload.rows.flatMap((v:unknown)=>{const a=parseAd(v);return a?[a]:[]});
    setBatch(old=>mergeAds(old??[],incoming));setAds(old=>mergeAds(old,incoming));success++;total+=incoming.length;
   }
   setStatus(success+' consultas concluídas · '+total+' anúncios retornados antes da deduplicação. Resultados podem ser parciais pela quota da fonte. Não são vendas confirmadas.');
  }catch{if(!success)setBatch(null);setStatus(c.signal.aborted?'Pesquisa cancelada; resultados já recebidos preservados.':'Falha de conexão. Resultados anteriores preservados.')}
  finally{controller.current=null;setBusy(false)}
 }
 const [filter,setFilter]=useState('');

 const listings=PUBLIC_LISTINGS.filter(l=>market==='ALL'||l.country===market);
 const ranked=priorities(ads.filter(a=>market==='ALL'||a.country===market),listings,Date.now());
 const source=batch??(scope?ranked.find(r=>r.category===scope)?.matches??[]:ads.filter(a=>market==='ALL'||a.country===market));
 const selected=modelAds(source,ads,PUBLIC_LISTINGS,Date.now());
 const best=selected.filter(r=>r.eligible);
 const excluded=selected.filter(r=>!r.eligible);
 const cards=(rows:typeof selected)=><div className="discovery-grid">{rows.map(({a,count,eligible,screen,blockers,score,reasons,target,targets,adapt,category},index)=><article key={a.country+':'+a.adId}>
 <small>#{index+1} · {countries[a.country]} · {eligible?score+'/6 sinais de contexto':'Fora do filtro'}</small>
 <strong>{eligible?(index===0?'Estudar primeiro':'Outra referência'):'Não priorizar'}</strong>
 <h4>{a.title}</h4><p>{a.advertiser}</p>
 <a href={'https://www.facebook.com/ads/library/?id='+a.adId} target="_blank" rel="noopener noreferrer">Ver anúncio oficial ↗</a>
 <p>{screen.days===null?'Início desconhecido':screen.days+' dias entre início e consulta'}</p>
 {!eligible&&<p><b>Motivo</b> · {blockers.join(' · ')}</p>}
 {eligible&&<p><b>Por quê?</b> {reasons.join(' · ')||'Sem sinais suficientes'}.</p>}
 {eligible&&target?<><strong>{eligible?'Testar interesse':'Investigar'} em {countries[target.country]}</strong>
 <p>{category} · {target.local?'Oferta pública recente':'Sem oferta pública recente'} · {target.independent} outro(s) anunciante(s) na amostra local. {target.strength===2?'Duas fontes de oferta.':'Uma única fonte de oferta.'} Demanda e margem em aberto.</p>
 {targets.length>1&&<p>Também comparar {targets.slice(1).map(t=>countries[t.country]).join(', ')}.</p>}
 <p><b>O que modelar</b> {adapt}</p>
 <p>Sem gastar, apresente uma amostra original a compradores que você já alcança. Pergunte quem pagaria o preço proposto. Desconte taxas, reembolsos e tempo de produção antes de decidir.</p>
 <button className="button secondary" type="button" disabled={busy} onClick={()=>prepare(target.country,target.term,target.category)}>Preparar busca · {target.term}</button></>:null}
 <dl><dt>Pessoas alcançadas na União Europeia</dt><dd>{a.reach?.toLocaleString('pt-BR')??'Sem dado'}</dd><dt>Vendas deste anúncio</dt><dd>Desconhecidas</dd></dl>
 <small>Alcance do anúncio aberto no link, não a soma do grupo nem apenas o país pesquisado.</small>
 <MarketCompare ad={a} history={ads} suggested={target?.country} enabled={!busy&&!!user&&['owner','admin'].includes(role??'')} search={compare}/>
 <details><summary>Detalhes · {count} anúncio(s) no grupo</summary><p>{a.body}</p><p>Início informado · {a.start?.slice(0,10)??'Sem dado'}<br/>Consulta · {a.observedAt.slice(0,10)}</p>
 {target?.offers.map(o=><a key={o.url} href={o.url} target="_blank" rel="noreferrer">{o.title} ↗ </a>)}</details>
 </article>)}</div>;
 const results=ranked.filter(r=>!filter||r.category===filter);
 const board=<section className="priority">
 <h2>{compact?'Prioridade de pesquisa':'Prioridades por categoria · histórico'}</h2>
 <p>Caixa zero · Sem anúncios pagos. {ranked.some(r=>r.fresh)?'Confira a triagem individual antes de modelar.':'Nenhuma categoria com anúncio no filtro. As ideias abaixo são hipóteses.'}</p>
 <div className="rank-tabs">{['',...new Set(ranked.map(r=>r.category))].map(c=><button type="button" key={c} aria-pressed={filter===c} onClick={()=>setFilter(c)}>{c||'Todas'}</button>)}</div>
 {!results.length&&<p>Sem categoria correspondente. Selecione Todas ou consulte os anúncios brutos.</p>}
 {results.slice(0,compact?3:results.length).map((r,i)=><details className="rank" key={r.country+r.category} open={i===0}>
 <summary><span>{r.country}</span><strong>{r.title}</strong><b>{r.points}/6</b></summary>
 <div><meter min="0" max="6" value={r.points}/>
 <p>{r.local?'Oferta local recente':'Sem oferta local recente'} · {r.fresh} anúncios no filtro · {r.count} anunciantes identificados</p>
 <strong>{!r.fresh?'Só pesquisa · sem anúncio no filtro':results.filter(x=>x.points===r.points).length>1?'Empate técnico':i===0?'Prioridade de pesquisa':'Alternativa'}</strong>
 <p>{!r.local||!r.fresh?'Confirme a oferta e a procura no país antes de testar. ':''}{r.test}</p>
 <a target="_blank" rel="noreferrer" href={'https://trends.google.com/trends/explore?geo='+r.country+'&q='+encodeURIComponent(r.term)}>Pesquisar “{r.term}” ↗</a>
 {compact&&<NavLink to={'/global/research?origin='+r.country+'&category='+encodeURIComponent(r.category)}>Ver anúncios e minerar em {countries[r.country]} →</NavLink>}
 {!compact&&<button type="button" className="button secondary" disabled={busy} onClick={()=>{prepare(r.country,r.term,r.category)}}>Usar termo na mineração · {r.country}</button>}
 <details><summary>Fontes da categoria ({r.offers.length+r.matches.length})</summary>
 {r.offers.map(o=><a key={o.url} target="_blank" rel="noreferrer" href={o.url}>{o.observedOn} · {o.title} ↗</a>)}
 {r.matches.map(a=><a key={a.adId} target="_blank" rel="noreferrer" href={'https://www.facebook.com/ads/library/?id='+a.adId}>{a.observedAt.slice(0,10)} · {a.advertiser} · {a.title} ↗</a>)}</details></div></details>)}
 <details><summary>Como calculamos a nota?</summary><p>Oferta pública nos últimos 30 dias vale 2 pontos. Só entram na nota anúncios consultados nos últimos 7 dias, com pelo menos 15 dias desde o início e alcance de 1.000 pessoas na União Europeia. Presença na Meta vale 2 pontos e cada anunciante identificado vale 1, até 2. Repetir anúncios não soma pontos. Empates em ordem alfabética. A correspondência por palavras pode errar. Confira as fontes e compare buscas e listagens no Etsy Marketplace Insights.</p></details>
 <p>Hipóteses de produto. Vendas e margem ainda não verificadas.</p></section>;
 if(compact)return <><small role="status">{status||'Consultando histórico Meta…'}</small>{board}</>;
 return <section className="discovery-feed" aria-label="Radar de oportunidades">
 <header><h2>Descobrir oportunidades</h2><p>Resultados primeiro. Selecione um tema e deixe o Radar consultar a Meta; os formulários manuais são opcionais.</p></header>
 <div className="discovery-controls"><label>Termo local opcional<input maxLength={60} disabled={busy} placeholder="Ex. borsa uncinetto" value={keyword} onChange={e=>setKeyword(e.target.value)}/></label><label>Tema<select value={mode} disabled={busy||!!keyword.trim()} onChange={e=>setMode(e.target.value)}><option value="digital">Produtos digitais</option><option value="education">Atividades educativas</option><option value="meals">Planejamento de refeições</option><option value="budget">Orçamento familiar</option><option value="planning">Organização e planejamento</option><option value="craft">Moldes e artesanato</option><option value="business">Ferramentas para negócios</option></select></label><label>Mercado de pesquisa<select value={market} disabled={busy} onChange={e=>{setFilter('');setBatch(null);setScope('');setMarket(e.target.value);setShown(12)}}><option value="ALL">Europa · 4 mercados</option><option value="ES">Espanha</option><option value="PT">Portugal</option><option value="FR">França</option><option value="IT">Itália</option></select></label><button className="button primary" disabled={busy||!user||!['owner','admin'].includes(role??'')} onClick={()=>void scan(mode,keyword.trim())}>{busy?'Pesquisando…':'Pesquisar oportunidades automaticamente'}</button>{busy&&<button className="button secondary" onClick={()=>controller.current?.abort()}>Cancelar pesquisa</button>}</div>
 <p role="status" className="discovery-status">{status}</p>
 <h3>{batch?'Anúncios desta pesquisa':'Anúncios do histórico'} · {selected.length} {selected.length===1?'grupo':'grupos'}</h3>
 {batch&&<p>{queryLabel} <button type="button" className="button secondary" disabled={busy} onClick={()=>{setBatch(null);setStatus('Histórico salvo.')}}>Ver histórico</button></p>}
 <details><summary>Como escolhemos os exemplos?</summary><p>Um ponto por sinal listado, até seis. Para entrar primeiro, o anúncio precisa ter anunciante identificado, consulta recente, formato, uso concreto e indício local em outro país. O filtro exige consulta nos últimos 7 dias, pelo menos 15 dias desde o início e alcance de 1.000 pessoas na União Europeia. Entre os aprovados vêm primeiro os de 20 dias ou mais, depois a nota de contexto e o maior alcance. São cortes de pesquisa escolhidos para poupar tempo. Agrupamos títulos iguais do mesmo anunciante por país e mostramos o melhor exemplo. O intervalo entre início e consulta não comprova veiculação contínua. Alcance não mede lucro. A busca por palavras pode errar.</p>
 <p>Comparamos Portugal, Espanha, Itália e França nos registros disponíveis dos últimos 30 dias. Priorizamos destinos com oferta pública e outro anunciante na categoria. Empates em ordem alfabética. Poucos resultados não comprovam baixa concorrência. A nota mede utilidade para estudo, não retorno financeiro.</p></details>
 {!selected.length&&<p>{busy?'Buscando anúncios…':'Nenhum anúncio neste recorte. Confira o estado da consulta acima ou tente outro termo.'}</p>}
 {!!selected.length&&<strong>{selected.some(x=>x.eligible)?'Referências para pesquisa gratuita · vendas não comprovadas':'Nenhum anúncio recomendado. Apenas registros para consulta.'}</strong>}
 {cards(best.slice(0,shown))}
 {best.length>shown&&<button className="button secondary" onClick={()=>setShown(n=>n+12)}>Mostrar mais prioridades</button>}
 {board}
 {excluded.length>0&&<details className="archive-ads" key={queryLabel+market+String(batch!==null)}><summary>Fora dos critérios · {excluded.length} grupos</summary>
 {cards(excluded.slice(0,excludedLimit))}
 {excluded.length>excludedLimit&&<button type="button" className="button secondary" onClick={()=>setExcludedLimit(n=>n+6)}>Mais descartados</button>}</details>}

 <h3>Ideias anteriores · sem validação</h3><p>Hipóteses de produto próprio baseadas na pesquisa anterior. Ainda não são vencedoras: há concorrência e demanda por comprovar.</p>
 <div className="discovery-grid">{[
  {key:'education',title:'Kit original de atividades sem ecrãs',description:'Há referências de cadernos digitais na Espanha e um pack local em Portugal anunciado por €6,99 na pesquisa anterior. Diferencial e revisão pedagógica necessários.',source:'https://aventuradosaber.pt/packs/pre-escolar'},
  {key:'meals',title:'Planejamento prático de refeições',description:'Diversas ofertas espanholas e soluções portuguesas. Investigar utilidade offline, lista de compras e alternativas gratuitas, sem prometer vendas.',source:'https://nortea.pt/produtos/planeador-de-refeicoes/'},
  {key:'budget',title:'Organizador de orçamento familiar',description:'Referências de planners franceses e opções localizadas em Portugal. Investigar diferenciação, fórmulas e facilidade de uso; não é consultoria financeira.',source:'https://nortea.pt/produtos/orcamento-familiar/'}
 ].map(c=><article key={c.key}><small>HIPÓTESE · PRODUTO ORIGINAL</small><h4>{c.title}</h4><p>{c.description}</p><a href={c.source} target="_blank" rel="noopener noreferrer">Ver referência de mercado</a><button className="button secondary" disabled={busy||!user||!['owner','admin'].includes(role??'')} onClick={()=>{setMode(c.key);void scan(c.key)}}>Investigar este conceito na Meta</button></article>)}</div>
 <h3>Ofertas públicas para investigar</h3><p>Pesquisa pública de 17/12/2026, independente da Meta. Preços e disponibilidade precisam ser reconfirmados; nenhuma oferta é uma recomendação de compra ou prova de demanda.</p>
 <div className="discovery-grid">{listings.map(l=><article key={l.url}><small>{l.country} · {l.category}</small><h4>{l.title}</h4><p>{l.observedPrice??'Preço e vendas não verificados'}</p><a href={l.url} target="_blank" rel="noopener noreferrer">Abrir oferta original</a><small>Observada em {l.observedOn.slice(8,10)}/{l.observedOn.slice(5,7)}/{l.observedOn.slice(0,4)}</small></article>)}</div>
 </section>;
}
