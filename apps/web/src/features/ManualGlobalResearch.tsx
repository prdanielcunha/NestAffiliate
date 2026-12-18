import {NavLink} from 'react-router-dom';
import {useState,type FormEvent} from 'react';
import {collection,getDocs,limit,orderBy,query as firestoreQuery} from 'firebase/firestore';
import {metaObservationEvidence,type Evidence} from '@nestaffiliate/radar';
import {metaSignalsForResearch} from '../../../../packages/radar/meta-research-bridge';
import {db} from '../lib/firebase';
import {useGlobalResearchWorkspace} from '../lib/globalResearchWorkspace';
import {normalizeResearchObservation,summarizeResearch,parseResearchExport,SOURCE_FAMILIES,type ResearchObservation,type SourceFamily} from '../../../../packages/radar/manual-mining';
import {observationDraft,summarizeGlobalResearch,type StoredResearchDraft} from '../../../../packages/radar/research-workspace';
import './seasonal-calendar.css';
import {DiscoveryFeed} from './DiscoveryFeed';
import {PUBLIC_LISTINGS} from '../../../../packages/radar/discovery-samples';
import {OfferDossierPanel} from './OfferDossierPanel';
import {ConservativeMarginPanel} from './ConservativeMarginPanel';
const markets=['PT','ES','IT','GR','FR','IE','HR','PL','RO','CZ','MX','BR','US','GB','CA','AU','DE','NL','CO','CL','PE'];
const names=new Intl.DisplayNames(['pt-BR'],{type:'region'});
const cloudLabels={loading:'Carregando espaço de pesquisa…',ready:'Pesquisa sincronizada com a organização',offline:'Sem confirmação da nuvem. Leitura do cache; alterações bloqueadas.',unavailable:'Espaço indisponível. As alterações estão bloqueadas; tente atualizar a página.',mock:'Ambiente de demonstração — registros apenas nesta sessão.'};
export function ManualGlobalResearch({organizationId,actorId,editable,admin}:{organizationId:string;actorId:string;editable:boolean;admin:boolean}){
 const workspace=useGlobalResearchWorkspace(organizationId,actorId,editable);
 const [destination,setDestination]=useState('ES');
 const [outcome,setOutcome]=useState<ResearchObservation['outcome']>('OFFER');
 const [error,setError]=useState('');
 const [notice,setNotice]=useState('');
 const [query,setQuery]=useState('');
 const [importingMeta,setImportingMeta]=useState(false);
 const [page,setPage]=useState(0);
 const [archiveId,setArchiveId]=useState('');
 const observations=workspace.drafts.flatMap(d=>d.kind==='OBSERVATION'?[d]:[]);
 const rows=observations.map(d=>d.payload);
 const concepts=workspace.drafts.flatMap(d=>d.kind==='CONCEPT'?[d.payload]:[]);
 const summary=summarizeResearch(rows,destination);
 const global=summarizeGlobalResearch(rows,concepts);
 const visible=observations.filter(r=>r.destination===destination).sort((a,b)=>b.payload.observedAt.localeCompare(a.payload.observedAt));
 const pageCount=Math.max(1,Math.ceil(visible.length/12));
 const actualPage=Math.min(page,pageCount-1);
 const canEdit=workspace.canEdit&&!importingMeta;
 async function add(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('');setNotice('');
  const form=e.currentTarget,f=new FormData(form),get=(k:string)=>String(f.get(k)??'');
  try{
   const amount=get('price');
   const row=normalizeResearchObservation({id:crypto.randomUUID(),origin:get('origin'),destination,query,source:get('source') as SourceFamily,url:get('url'),observedAt:new Date().toISOString(),outcome,offerKey:get('key'),seller:get('seller'),title:get('title'),priceMinor:amount?Number(amount):undefined,currency:get('currency')||undefined,note:get('note')});
   const count=await workspace.save([observationDraft(row)]);if(count){form.reset();setPage(0);setNotice('Evidência registrada.')}else setNotice('O registro já existe.');
  }catch{setError('Não foi possível registrar. Revise os campos, as permissões e a conexão. Nenhuma gravação é presumida.')}
 }
 async function importFile(file:File){
  setError('');setNotice('');
  try{
   if(file.size>2_000_000)throw new Error('Too large');
   const incoming=parseResearchExport(await file.text());
   const count=await workspace.save(incoming.map(observationDraft));
   setNotice(count+' observações novas; '+(incoming.length-count)+' registros já existentes ou repetidos.');setPage(0);
  }catch{setError('Importação inválida ou interrompida. Confira sua pesquisa e reimporte o mesmo arquivo: registros existentes não serão duplicados.')}
 }
 async function importMetaSignals(){
  if(!db||!canEdit)return;
  const target=destination;setImportingMeta(true);setError('');setNotice('');
  try{
   const result=await getDocs(firestoreQuery(collection(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeMetaObservations'),orderBy('observedAt','desc'),limit(200)));
   const evidence=result.docs.flatMap(d=>{const value=d.data();if(value.organizationId!==organizationId)return [];const row=metaObservationEvidence(value,d.id);return row?[row]:[];});
   const incoming=metaSignalsForResearch(evidence as Evidence[],target);
   const count=await workspace.save(incoming.map(observationDraft));
   setNotice(count+' novos sinais Meta para '+target+'; não são ofertas ou vendas comprovadas.');setPage(0);
  }catch{setError('Importação Meta indisponível ou incompleta. Confira as permissões e a conexão; reimportar não duplica registros.')}
  finally{setImportingMeta(false)}
 }
 async function archive(record:StoredResearchDraft){
  setError('');setNotice('');
  try{await workspace.archive(record);setArchiveId('');setNotice('Registro arquivado; histórico preservado.')}catch{setError('Não foi possível arquivar este registro.')}
 }
 async function importPublicReferences(){
  setError('');setNotice('');
  try{
   const incoming=PUBLIC_LISTINGS.map((l,i)=>observationDraft({id:'public-20261217-'+String(i+1),origin:l.country,destination:l.country,query:l.category,source:'SEARCH',url:l.url,observedAt:l.observedOn,outcome:'OFFER',offerKey:new URL(l.url).pathname,seller:new URL(l.url).hostname,title:l.title,note:'Referência pública observada em '+l.observedOn+'. Domínio da vitrine, não identificação do vendedor. Compras e disponibilidade atuais não verificadas. '+(l.observedPrice??'Preço não confirmado.')}));
   const count=await workspace.save(incoming);setNotice(count+' referências públicas adicionadas ao espaço de pesquisa. Não representam vendas verificadas.');
  }catch{setError('Não foi possível adicionar as referências. Verifique a nuvem e as permissões.')}
 }
 function download(){
  const url=URL.createObjectURL(new Blob([JSON.stringify({schema:'nestaffiliate.manual-research.v1',observations:rows},null,2)],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='nestaffiliate-research.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
 }
 return <section className="seasonal-workspace global-workspace">
 <header><p className="seasonal-eyebrow">Global Revenue Radar · Cash First</p><h1>Mineração global</h1><p>Investigue fontes públicas, compare soluções e selecione um produto original. Sem gasto ou publicação automática.</p><NavLink className="button secondary" to="/global/complaints">Minerar reclamações</NavLink></header>
 <DiscoveryFeed organizationId={organizationId}/>
 <div className="research-cloud" role="status">{cloudLabels[workspace.cloud]} {workspace.busy?' · Salvando…':''}</div>
 {(workspace.invalid>0||workspace.overflow)&&<p role="alert">Visualização parcial: alguns registros são inválidos ou excedem o limite de {1500} registros ativos. Exporte a pesquisa e revise antes de continuar.</p>}
 <section className="cash-progress" aria-label="Progresso da pesquisa global">
 <article><small>Ofertas distintas</small><strong>{global.distinctOffers}<span>/ 100</span></strong><progress max={100} value={Math.min(100,global.distinctOffers)}/></article>
 <article><small>Conceitos registrados</small><strong>{global.concepts}<span>/ 10</span></strong><progress max={10} value={Math.min(10,global.concepts)}/></article>
 <article><small>Dossiês para revisão</small><strong>{global.dossiersForReview}<span>/ 3</span></strong><progress max={3} value={Math.min(3,global.dossiersForReview)}/></article>
 <article><small>Venda autorizada</small><strong>Não</strong><p>Gates de produto, checkout e elegibilidade pendentes.</p></article>
 </section>
 <div className="seasonal-controls"><button disabled={!canEdit} className="button primary" onClick={()=>void importPublicReferences()}>Adicionar {PUBLIC_LISTINGS.length} referências públicas à pesquisa</button></div>
 <details className="advanced-research" open={import.meta.env.VITE_E2E_MOCK_AUTH==='true'}><summary>Pesquisa detalhada, dossiês e revisão manual (opcional)</summary>
 <div className="seasonal-controls"><label>Destino<select value={destination} onChange={e=>{setDestination(e.target.value);setPage(0);setArchiveId('')}}>{[...new Set([...markets,...global.markets.map(x=>x.destination)])].map(m=><option key={m} value={m}>{names.of(m)||m}</option>)}</select></label><label>Termo nativo<input value={query} onChange={e=>setQuery(e.target.value)} maxLength={250} placeholder="ej. plantillas de presupuesto"/></label><a target="_blank" rel="noreferrer" href={'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country='+destination+'&q='+encodeURIComponent(query)+'&search_type=keyword_unordered'}>Biblioteca Meta</a><a target="_blank" rel="noreferrer" href={'https://trends.google.com/trends/explore?geo='+destination+'&q='+encodeURIComponent(query)}>Google Trends</a></div>
 <div className="seasonal-next"><div><small>Progresso em {names.of(destination)||destination}</small><h2>{summary.distinctOffers} ofertas distintas</h2><p>{summary.observations} observações · {summary.adSignals} sinais publicitários · {summary.sourceFamilies.length} famílias de fontes · {summary.negativeQueries} buscas negativas · {summary.incompleteQueries} incompletas</p><p>Demanda não comprovada: anúncios e preços publicados não confirmam compras.</p></div></div>
 {global.markets.length>0&&<details className="seasonal-detail"><summary>Comparar mercados pesquisados (volume de evidência, não ranking de potencial)</summary><ul>{global.markets.map(m=><li key={m.destination}>{names.of(m.destination)||m.destination}: {m.distinctOffers} ofertas · {m.adSignals} anúncios · {m.sourceFamilies.length} famílias</li>)}</ul></details>}
 <div className="seasonal-controls"><button disabled={!db||!canEdit} onClick={()=>void importMetaSignals()}>{importingMeta?'Carregando…':'Importar sinais do Radar Global'}</button><button onClick={download} disabled={!rows.length}>Exportar pesquisa JSON</button><label>Importar pesquisa JSON<input type="file" accept=".json,application/json" disabled={!canEdit} onChange={e=>{const file=e.target.files?.[0];if(file)void importFile(file);e.target.value=''}}/></label></div>
 {notice&&<p role="status">{notice}</p>}{error&&<p role="alert">{error}</p>}
 <form className="manual-research-form" onSubmit={e=>void add(e)}>
 <label>Origem<select name="origin" required defaultValue="ES" disabled={!canEdit}>{markets.map(m=><option key={m} value={m}>{names.of(m)}</option>)}</select></label>
 <label>Fonte<select aria-label="Fonte" name="source" required disabled={!canEdit}>{SOURCE_FAMILIES.map(s=><option key={s}>{s}</option>)}</select></label>
 <label>Resultado<select value={outcome} disabled={!canEdit} onChange={e=>setOutcome(e.target.value as ResearchObservation['outcome'])}><option value="OFFER">Oferta observada</option><option value="NO_RESULTS">Sem resultados</option><option value="ERROR">Erro</option><option value="TRUNCATED">Pesquisa truncada</option></select></label>
 <label>URL pública<input name="url" type="url" maxLength={2048} required disabled={!canEdit} placeholder="https://"/></label>
 {outcome==='OFFER'&&<><label>Título<input name="title" maxLength={300} required disabled={!canEdit}/></label><label>Vendedor / domínio<input name="seller" maxLength={250} required disabled={!canEdit}/></label><label>Identificador estável da oferta<input name="key" maxLength={250} required disabled={!canEdit}/></label><label>Preço observado em unidades menores (990 = €9,90)<input name="price" type="number" min="0" step="1" disabled={!canEdit}/></label><label>Moeda ISO<input name="currency" maxLength={3} placeholder="EUR" disabled={!canEdit}/></label></>}
 <label className="research-note">Observação factual, limitações e contexto<textarea name="note" required maxLength={4000} rows={3} disabled={!canEdit}/></label>
 <p className="research-note">Use somente informações públicas. Não inclua credenciais, dados pessoais ou tokens.</p><button type="submit" disabled={!query.trim()||!canEdit}>Registrar evidência</button>
 </form>
 <div className="seasonal-list"><h2>Observações · {visible.length}</h2>{visible.length===0&&<p>Nenhum registro para este destino.</p>}{visible.slice(actualPage*12,(actualPage+1)*12).map(record=>{const r=record.payload;return <article className="seasonal-detail" key={r.id}><h3>{r.title||r.query}</h3><p>{r.origin} → {r.destination} · {r.source} · {r.outcome} · {r.observedAt.slice(0,10)}</p><p>{r.note}</p><a href={r.url} target="_blank" rel="noreferrer">Fonte observada</a>{editable&&(record.actorId===actorId||admin)&&(archiveId===record.id?<div className="seasonal-controls"><button disabled={!canEdit} onClick={()=>void archive(record)}>Confirmar arquivamento</button><button onClick={()=>setArchiveId('')}>Cancelar</button></div>:<button disabled={!canEdit} onClick={()=>setArchiveId(record.id)}>Arquivar registro</button>)}</article>})}</div>
 {visible.length>12&&<div className="seasonal-controls"><button disabled={actualPage===0} onClick={()=>setPage(actualPage-1)}>Anterior</button><span>Página {actualPage+1} de {pageCount}</span><button disabled={actualPage>=pageCount-1} onClick={()=>setPage(actualPage+1)}>Próxima</button></div>}
 <OfferDossierPanel key={destination} destination={destination} rows={rows} drafts={workspace.drafts} save={workspace.save} editable={canEdit}/>
 <ConservativeMarginPanel key={'margin-'+destination}/>
 </details>
 </section>;
}
