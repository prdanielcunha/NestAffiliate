import {useState,type FormEvent} from 'react';
import {collection,getDocs,limit,orderBy,query as firestoreQuery} from 'firebase/firestore';
import {metaObservationEvidence,type Evidence} from '@nestaffiliate/radar';
import {metaSignalsForResearch} from '../../../../packages/radar/meta-research-bridge';
import {db} from '../lib/firebase';
import {normalizeResearchObservation,summarizeResearch,parseResearchExport,SOURCE_FAMILIES,type ResearchObservation,type SourceFamily} from '../../../../packages/radar/manual-mining';
import './seasonal-calendar.css';
import {OfferDossierPanel} from './OfferDossierPanel';
import {ConservativeMarginPanel} from './ConservativeMarginPanel';
const markets=['PT','ES','IT','GR','FR','IE','HR','PL','RO','CZ','MX','BR','US','GB','CA','AU','DE','NL'];
const names=new Intl.DisplayNames(['pt-BR'],{type:'region'});
export function ManualGlobalResearch({organizationId}:{organizationId:string}){
 const [rows,setRows]=useState<ResearchObservation[]>([]);
 const [destination,setDestination]=useState('ES');
 const [outcome,setOutcome]=useState<ResearchObservation['outcome']>('OFFER');
 const [error,setError]=useState('');
 const [query,setQuery]=useState('');
 const [importingMeta,setImportingMeta]=useState(false);
 const [metaNotice,setMetaNotice]=useState('');
 const summary=summarizeResearch(rows,destination);
 function add(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');
  const f=new FormData(e.currentTarget),get=(k:string)=>String(f.get(k)??'');
  try{
   const amount=get('price');
   const row=normalizeResearchObservation({id:crypto.randomUUID(),origin:get('origin'),destination,query,source:get('source') as SourceFamily,url:get('url'),observedAt:new Date().toISOString(),outcome,offerKey:get('key'),seller:get('seller'),title:get('title'),priceMinor:amount?Number(amount):undefined,currency:get('currency')||undefined,note:get('note')});
   setRows(old=>[...old,row]);e.currentTarget.reset();
  }catch{setError('Revise os campos, a identidade da oferta, o preço em unidades menores e o endereço HTTPS.');}
 }
 async function importFile(file:File){
  setError('');
  try{
   if(file.size>2_000_000)throw new Error('Too large');
   const incoming=parseResearchExport(await file.text());
   setRows(old=>{const ids=new Set(old.map(r=>r.id));return [...old,...incoming.filter(r=>{if(ids.has(r.id))return false;ids.add(r.id);return true;})]});
  }catch{setError('Arquivo de pesquisa inválido ou maior que o limite permitido.');}
 }
 async function importMetaSignals(){
  if(!db||!organizationId||importingMeta)return;
  const target=destination;setImportingMeta(true);setError('');setMetaNotice('');
  try{
   const result=await getDocs(firestoreQuery(collection(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeMetaObservations'),orderBy('observedAt','desc'),limit(200)));
   const evidence=result.docs.flatMap(d=>{const value=d.data();if(value.organizationId!==organizationId)return [];const row=metaObservationEvidence(value,d.id);return row?[row]:[];});
   const incoming=metaSignalsForResearch(evidence as Evidence[],target);
   setRows(old=>{const ids=new Set(old.map(r=>r.id));return [...old,...incoming.filter(r=>!ids.has(r.id))]});
   setMetaNotice(incoming.length+' sinais Meta disponíveis para '+target+'; não são ofertas ou vendas comprovadas.');
  }catch{setError('Histórico Meta indisponível. Verifique a conexão e as permissões do Radar Global.');}
  finally{setImportingMeta(false);}
 }
 function download(){
  const url=URL.createObjectURL(new Blob([JSON.stringify({schema:'nestaffiliate.manual-research.v1',observations:rows},null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='nestaffiliate-research.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <section className="seasonal-workspace">
 <header><p className="seasonal-eyebrow">GLOBAL RADAR / CASH-FIRST</p><h1>Mineração manual</h1><p>Pesquise ofertas públicas e registre observações. Reúna fontes manuais e sinais da API oficial consultados no Radar Global. Sem orçamento automático. Dados desta sessão: exporte antes de sair.</p></header>
 <div className="seasonal-controls"><label>Destino<select value={destination} onChange={e=>setDestination(e.target.value)}>{markets.map(m=><option key={m} value={m}>{names.of(m)}</option>)}</select></label><label>Termo nativo<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="ej. juegos de Reyes Magos"/></label><a target="_blank" rel="noreferrer" href={'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country='+destination+'&q='+encodeURIComponent(query)+'&search_type=keyword_unordered'}>Biblioteca Meta</a><a target="_blank" rel="noreferrer" href={'https://trends.google.com/trends/explore?geo='+destination+'&q='+encodeURIComponent(query)}>Google Trends</a></div>
 <div className="seasonal-next"><div><small>Progresso no destino</small><h2>{summary.distinctOffers} ofertas distintas</h2><p>{summary.observations} observações · {summary.adSignals} sinais publicitários · {summary.sourceFamilies.length} famílias de fontes de ofertas observadas · {summary.negativeQueries} buscas negativas · {summary.incompleteQueries} incompletas</p><p>Meta de investigação: 100 ofertas distintas no ciclo global, não uma obrigação por país. Demanda não comprovada.</p></div></div>
 <div className="seasonal-controls"><button disabled={!db||!organizationId||importingMeta} onClick={()=>void importMetaSignals()}>{importingMeta?'Carregando…':'Importar sinais do Radar Global'}</button>{metaNotice&&<span role="status">{metaNotice}</span>}</div>
 <form className="manual-research-form" onSubmit={add}>
 <label>Origem<select name="origin" required defaultValue="ES">{markets.map(m=><option key={m} value={m}>{names.of(m)}</option>)}</select></label>
 <label>Fonte<select name="source" required>{SOURCE_FAMILIES.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Resultado<select value={outcome} onChange={e=>setOutcome(e.target.value as ResearchObservation['outcome'])}><option value="OFFER">Oferta observada</option><option value="NO_RESULTS">Sem resultados</option><option value="ERROR">Erro</option><option value="TRUNCATED">Pesquisa truncada</option></select></label>
 <label>URL pública<input name="url" type="url" required placeholder="https://"/></label>
 {outcome==='OFFER'&&<><label>Título<input name="title" required/></label><label>Vendedor / domínio<input name="seller" required/></label><label>Identificador estável da oferta<input name="key" required/></label><label>Preço observado em unidades menores (990 = €9,90)<input name="price" type="number" min="0" step="1"/></label><label>Moeda ISO<input name="currency" maxLength={3} placeholder="EUR"/></label></>}
 <label className="research-note">Observação factual, limitações e contexto<textarea name="note" required rows={3}/></label>
 {error&&<p role="alert">{error}</p>}<button type="submit" disabled={!query.trim()}>Registrar evidência</button>
 </form>
 <div className="seasonal-controls"><button onClick={download} disabled={!rows.length}>Exportar pesquisa JSON</button><label>Importar pesquisa JSON<input type="file" accept=".json,application/json" onChange={e=>{const file=e.target.files?.[0];if(file)void importFile(file);e.target.value=''}}/></label><span>{rows.length} registros nesta sessão</span></div>
 <div className="seasonal-list">{rows.filter(r=>r.destination===destination).map(r=><article className="seasonal-detail" key={r.id}><h3>{r.title||r.query}</h3><p>{r.origin} → {r.destination} · {r.source} · {r.outcome}</p><p>{r.note}</p><a href={r.url} target="_blank" rel="noreferrer">Fonte observada</a><button onClick={()=>setRows(old=>old.filter(x=>x.id!==r.id))}>Remover registro</button></article>)}</div>
 <OfferDossierPanel key={destination} destination={destination} rows={rows}/>
 <ConservativeMarginPanel key={'margin-'+destination}/>
 </section>;
}
