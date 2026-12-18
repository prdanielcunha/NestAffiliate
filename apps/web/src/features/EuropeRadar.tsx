import {useEffect,useMemo,useRef,useState} from 'react';
import {NavLink} from 'react-router-dom';
import {collection,doc,getDocs,limit,orderBy,query,setDoc,serverTimestamp} from 'firebase/firestore';
import {COUNTRIES,DICTIONARY,WEIGHTS,calculateEuropeScore,groupOffers,makeEvidence,manualSearchUrl,simulateEurope,europeEvidenceCsv,buildEuropeBrief,PRODUCTION_STEPS,metaObservationEvidence,assessmentForEvidence,type Country,type Evidence,type Assessments,type Criterion,type FinancialInput} from '@nestaffiliate/radar';
import {db} from '../lib/firebase';
import {DiscoveryFeed} from './DiscoveryFeed';
import {useAuth} from '../lib/auth';
import './europe-radar.css';

const LABELS:Record<Criterion,string>={foreignDemand:'Demanda exterior',persistence:'Persistência publicitária',creativeVariety:'Variedade de criativos',portugalDemand:'Procura em Portugal',portugalGap:'Lacuna competitiva PT',economics:'Economia unitária',execution:'Execução e qualidade'};
const categories={meals:'Receitas e ementas',education:'Atividades educativas',planning:'Organização e planeamento',crafts:'Artesanato',general:'Produtos digitais'};
const initialFinancial:FinancialInput={priceEUR:14.9,fx:6.1,vatPercent:0,feePercent:35,feeFixedEUR:0,refundPercent:0,variableBRL:0,productionBRL:0,mediaBRL:42,sales:0,vatAlreadyDeducted:false};
const money=(v:number|null)=>v===null?'Indisponível':v.toLocaleString('pt-BR',{style:'currency',currency:'BRL'});
function downloadFile(content:string,name:string,type:string){
 const u=URL.createObjectURL(new Blob([content],{type}));
 const a=document.createElement('a');a.href=u;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(u),1000);
}
function downloadJson(value:unknown){downloadFile(JSON.stringify(value,null,2),'radar-europa.json','application/json')}
export function EuropeRadar({organizationId,actorId,editable}:{organizationId:string;actorId:string;editable:boolean}){
 const {user,role}=useAuth();
 const [apiState,setApiState]=useState('Não testada');
 const [apiBusy,setApiBusy]=useState(false);
 const abortRef=useRef<AbortController|null>(null);
 const [metaEvidence,setMetaEvidence]=useState<Evidence[]>([]);
 const [reviewSaving,setReviewSaving]=useState(false);
 const [draftSaving,setDraftSaving]=useState(false);
 const [savedProjects,setSavedProjects]=useState<Array<{id:string;title:string}>>([]);
 const [apiRows,setApiRows]=useState<Array<{adId:string;sourceUrl:string;advertiser:string|null;queriedCountry:string;euReach:number|null}>>([]);
 const [country,setCountry]=useState<Country>('ES');
 const [category,setCategory]=useState<keyof typeof DICTIONARY>('meals');
 const [term,setTerm]=useState('');
 const [rows,setRows]=useState<Evidence[]>([]);
 const [notice,setNotice]=useState('');
 const [saving,setSaving]=useState(false);
 const [ready,setReady]=useState(false);
 const [selected,setSelected]=useState('');
 const [assessments,setAssessments]=useState<Record<string,Assessments>>({});
 const [finance,setFinance]=useState(initialFinancial);
 const [brief,setBrief]=useState({title:'',buyer:'',problem:'',differential:'',format:'Guia digital',priceEUR:14.9});
 const [checklist,setChecklist]=useState<string[]>([]);
 const [apiHistory,setApiHistory]=useState<Array<{id:string;country:string;term:string;state:string;ads?:number;createdAt:string}>>([]);
 const [historyState,setHistoryState]=useState('Histórico ainda não consultado.');
 async function refreshHistory(){
  if(!user)return;
  try{
   const res=await fetch('/api/v1/nestaffiliate/radar/history?organizationId='+encodeURIComponent(organizationId),{headers:{Authorization:'Bearer '+await user.getIdToken()},signal:AbortSignal.timeout(15000)});
   const body=await res.json();
   if(!res.ok||!Array.isArray(body.queries))throw new Error('HISTORY_UNAVAILABLE');
   setApiHistory(body.queries);setHistoryState('Até 30 consultas recentes.');
  }catch{setHistoryState('Histórico indisponível no backend.');}
 }
 function exportBrief(){try{downloadFile(buildEuropeBrief(brief),'briefing-produto-pt.md','text/markdown')}catch{setNotice('Preencha os campos do briefing e um preço válido.')}}
 const allEvidence=useMemo(()=>[...rows,...metaEvidence],[rows,metaEvidence]);
 const offers=useMemo(()=>groupOffers(allEvidence).map(o=>({...o,ranking:calculateEuropeScore(assessmentForEvidence(assessments[o.key]??{},o.observations))})).sort((a,b)=>Number(b.ranking.coverage>=80)-Number(a.ranking.coverage>=80)||b.ranking.score-a.ranking.score||b.ranking.coverage-a.ranking.coverage),[allEvidence,assessments]);
 const offer=offers.find(o=>o.key===selected);
 const score=calculateEuropeScore(assessmentForEvidence(assessments[selected]??{},offer?.observations??[]),WEIGHTS,['Revisão de riscos, procura local e economia conservadora ainda não certificada']);
 const result=useMemo(()=>{try{return simulateEurope(finance)}catch{return null}},[finance]);
 useEffect(()=>{
   let active=true;
   setRows([]);setMetaEvidence([]);setSelected('');setAssessments({});setReady(false);
   if(!db){setNotice('Firestore não configurado. Use a pesquisa assistida e exporte as evidências desta sessão.');return;}
   void getDocs(query(collection(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeEvidence'),orderBy('observedAt','desc'),limit(500))).then(s=>{
    if(!active)return;
    setRows(s.docs.map(x=>x.data() as Evidence & {organizationId:string}).filter(x=>x.organizationId===organizationId&&x.source==='MANUAL'));
    setReady(true);setNotice('');
   }).catch(()=>{if(active)setNotice('Armazenamento em nuvem indisponível. Evidências novas ficarão apenas nesta sessão até serem exportadas.');});
   const base=['organizations',organizationId,'products','nestaffiliate'] as const;
   void getDocs(query(collection(db,...base,'radarEuropeMetaObservations'),orderBy('observedAt','desc'),limit(500))).then(s=>{if(active)setMetaEvidence(s.docs.map(d=>metaObservationEvidence(d.data(),d.id)).filter((v):v is Evidence=>v!==null));}).catch(()=>{if(active)setNotice('Histórico de evidências Meta indisponível.');});
   void getDocs(query(collection(db,...base,'radarEuropeReviews'),orderBy('createdAt','desc'),limit(100))).then(s=>{if(!active)return;const next:Record<string,Assessments>=Object.create(null);for(const d of s.docs){const v=d.data();if(v.organizationId!==organizationId||v.source!=='HUMAN_DRAFT'||typeof v.offerKey!=='string'||Object.hasOwn(next,v.offerKey))continue;try{const parsed=JSON.parse(v.assessmentJson);if(parsed&&typeof parsed==='object'&&!Array.isArray(parsed))next[v.offerKey]=parsed;}catch{/* ignore malformed historical draft */}}setAssessments(next);}).catch(()=>{if(active)setNotice('Avaliações anteriores indisponíveis.');});
   void getDocs(query(collection(db,...base,'radarEuropeProjects'),orderBy('createdAt','desc'),limit(30))).then(s=>{if(!active)return;setSavedProjects(s.docs.flatMap(d=>{try{const v=d.data();const draft=JSON.parse(v.draftJson);return v.organizationId===organizationId&&v.source==='HUMAN_DRAFT'&&typeof draft.brief?.title==='string'?[{id:d.id,title:draft.brief.title}]:[];}catch{return [];}}));}).catch(()=>undefined);
   return ()=>{active=false;abortRef.current?.abort()};
 },[organizationId]);
 async function add(e:React.FormEvent<HTMLFormElement>){
  e.preventDefault();if(!editable||saving)return;
  const form=e.currentTarget;const f=new FormData(form);
  const value=(k:string)=>String(f.get(k)??'').trim();
  const number=(k:string)=>value(k)===''?null:Number(value(k));
  let row:Evidence;
  try{row=makeEvidence({id:crypto.randomUUID(),actorId,country,adId:value('adId'),title:value('title'),advertiser:value('advertiser'),offerUrl:value('offerUrl'),euReach:number('reach'),price:number('price'),currency:value('currency')||null,note:value('note'),observedAt:new Date().toISOString()});}
  catch{setNotice('Confira ID numérico, título, anunciante, URL HTTPS, alcance e preço.');return;}
  setSaving(true);
  try{
   if(ready&&db){
    await setDoc(doc(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeEvidence',row.id),{...row,organizationId});
    setNotice('Evidência salva na organização.');
   }else setNotice('Evidência adicionada à sessão, não salva na nuvem. Exporte antes de sair.');
   setRows(old=>[row,...old]);form.reset();
  }catch{setNotice('Falha ao salvar. Evidência mantida nesta sessão; exporte antes de sair.');setRows(old=>[row,...old]);}
  finally{setSaving(false)}
 }
 async function saveReview(){
  if(!editable||!db||!offer||reviewSaving)return;
  setReviewSaving(true);
  try{const id=crypto.randomUUID();const assessmentJson=JSON.stringify(assessmentForEvidence(assessments[selected]??{},offer.observations));
   if(assessmentJson.length>40000)throw new Error('REVIEW_TOO_LARGE');
   await setDoc(doc(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeReviews',id),{id,organizationId,actorId,createdAt:serverTimestamp(),offerKey:selected,assessmentJson,version:'europa-1.0',source:'HUMAN_DRAFT'});
   setNotice('Revisão humana registrada no histórico da organização.');
  }catch{setNotice('Não foi possível salvar a revisão; exporte o JSON para preservar os dados.');}finally{setReviewSaving(false)}
 }
 async function saveProject(){
  if(!editable||!db||draftSaving)return;
  setDraftSaving(true);
  try{buildEuropeBrief(brief);const id=crypto.randomUUID();const draftJson=JSON.stringify({brief,checklist,finance,offerKey:selected||null,status:'HYPOTHESIS'});
   await setDoc(doc(db,'organizations',organizationId,'products','nestaffiliate','radarEuropeProjects',id),{id,organizationId,actorId,createdAt:serverTimestamp(),draftJson,source:'HUMAN_DRAFT'});
   setSavedProjects(old=>[{id,title:brief.title},...old]);setNotice('Rascunho de produto salvo. Não representa aprovação comercial.');
  }catch{setNotice('Não foi possível salvar o projeto. Confira o briefing e exporte os dados.');}finally{setDraftSaving(false)}
 }
 function setAssessment(k:Criterion,grade:number|null,justification:string){
  if(!offer||!editable)return;
  setAssessments(old=>({...old,[selected]:{...old[selected],[k]:grade===null?null:{grade,justification,evidenceIds:(k==='portugalDemand'||k==='portugalGap'?offer.observations.filter(x=>x.country==='PT'):offer.observations).map(x=>x.id)}}}));
 }
 const searchTerm=term.trim()||DICTIONARY[category][country][0];
 const link=searchTerm.length<=100?manualSearchUrl(country,searchTerm):null;
 async function queryMeta(test:boolean){
   if(!user||apiBusy||!link)return;
   const controller=new AbortController();abortRef.current=controller;
   setApiBusy(true);setApiState('Consultando…');
   try{
     const response=await fetch('/api/v1/nestaffiliate/radar/'+(test?'integration/test':'search'),{method:'POST',headers:{Authorization:'Bearer '+await user.getIdToken(),'Content-Type':'application/json'},body:JSON.stringify({organizationId,country,term:searchTerm,status:'ALL'}),signal:AbortSignal.any([controller.signal,AbortSignal.timeout(60000)])});
     const payload=await response.json();
     if(!response.ok||payload.status!=='QUERY_SUCCEEDED'){
       const labels:Record<string,string>={META_NOT_CONFIGURED:'Não configurada',META_TOKEN_INVALID_OR_EXPIRED:'Token inválido ou expirado',META_PERMISSION_REQUIRED:'Permissão insuficiente',META_RATE_LIMITED:'Limite Meta atingido',RADAR_DAILY_LIMIT:'Limite diário atingido',OPERATOR_REQUIRED:'Somente operador global autorizado',META_QUERY_OR_FIELD_UNSUPPORTED:'Parâmetro ou campo não suportado'};
       setApiState(labels[String(payload.error)]??'Consulta indisponível');return;
     }
     if(!Array.isArray(payload.rows))throw new Error('INVALID_RESPONSE');
     setApiRows(payload.rows);
     const incoming=payload.rows.map((v:unknown)=>metaObservationEvidence(v,String(payload.id)+'_'+String((v as {adId?:unknown})?.adId))).filter((v:Evidence|null):v is Evidence=>v!==null);
     setMetaEvidence(old=>[...new Map([...old,...incoming].map(v=>[v.id,v])).values()]);
     setApiState('Consulta real bem-sucedida em '+country+' · '+payload.ads+' anúncios · '+(payload.truncated?'parcial':'completa')+(payload.ads===0?' · ausência de resultados não comprova ausência de mercado':' · revisão comercial necessária'));
   }catch{setApiState(controller.signal.aborted?'Consulta cancelada no navegador; confira o histórico para dados já gravados.':'Backend indisponível ou consulta interrompida. Use o modo manual.');}
   finally{abortRef.current=null;setApiBusy(false)}
 }
 return <section className="europe-radar">
  <header className="eu-heading"><div><span className="eu-kicker">INTELIGÊNCIA COMERCIAL · PILOTO EUROPA</span><h1>Evidências e validação</h1><p>Pesquisa internacional e validação histórica do piloto em Portugal. Para outros destinos, use a Mineração Global.</p></div><button className="button secondary" onClick={()=>downloadJson({schemaVersion:1,source:'MIXED',evidence:allEvidence,assessments,financialScenario:finance,productDraft:brief,productionChecklist:checklist,limitations:['Avaliações humanas; não representam vendas nem lucro comprovado.','Rascunhos podem ser salvos explicitamente; dados não salvos ficam na sessão.']})}>Exportar JSON</button><button className="button secondary" onClick={()=>downloadFile(europeEvidenceCsv(allEvidence),'radar-europa.csv','text/csv;charset=utf-8')}>Exportar CSV</button></header>
  <DiscoveryFeed organizationId={organizationId}/>
  <details className="advanced-research" open={import.meta.env.VITE_E2E_MOCK_AUTH==='true'}><summary>Pesquisa e análise detalhada (opcional)</summary>
  <div className="eu-status" role="status"><strong>Pesquisa assistida</strong><span>Meta: {apiState} · {ready?'Nuvem disponível':'Nuvem não confirmada'}</span></div>
  <div className="eu-metrics"><div><span>Ofertas agrupadas</span><strong>{offers.length}</strong></div><div><span>Anúncios distintos</span><strong>{new Set(allEvidence.map(r=>r.adId)).size}</strong></div><div><span>Observações em PT</span><strong>{allEvidence.filter(r=>r.country==='PT').length}</strong></div></div>
  {notice&&<p role="status" className="eu-notice">{notice}</p>}
  <section className="eu-panel"><h2>1. Minerar</h2><p>Abra a Biblioteca oficial. O país indica entrega, não origem do anunciante.</p>
   <div className="eu-fields"><label>Mercado<select aria-label="Mercado" value={country} onChange={e=>{setCountry(e.target.value as Country);setTerm('')}}>{COUNTRIES.map(c=><option key={c} value={c}>{c==='PT'?'Portugal · validação':c==='ES'?'Espanha · descoberta':c==='FR'?'França · descoberta':'Itália · descoberta'}</option>)}</select></label><label>Categoria<select aria-label="Categoria" value={category} onChange={e=>{setCategory(e.target.value as keyof typeof DICTIONARY);setTerm('')}}>{Object.entries(categories).map(([k,v])=><option key={k} value={k}>{v}</option>)}</select></label><label>Palavra-chave<input maxLength={100} value={term} placeholder={DICTIONARY[category][country][0]} onChange={e=>setTerm(e.target.value)}/></label></div>
   <div className="eu-terms">{DICTIONARY[category][country].map(t=><button key={t} className="button secondary" onClick={()=>setTerm(t)}>{t}</button>)}</div>
   {link&&<a className="button primary" href={link} target="_blank" rel="noopener noreferrer">Pesquisar na Meta</a>}
   <a className="button secondary" href={manualSearchUrl('PT',DICTIONARY[category].PT[0])} target="_blank" rel="noopener noreferrer">Investigar Portugal</a><a className="button secondary" href={'https://trends.google.com/trends/explore?geo=PT&q='+encodeURIComponent(DICTIONARY[category].PT[0])} target="_blank" rel="noopener noreferrer">Google Trends PT</a><a className="button secondary" href={'https://www.google.com/search?q='+encodeURIComponent(DICTIONARY[category].PT[0]+' Portugal')} target="_blank" rel="noopener noreferrer">Concorrência externa PT</a>
   {(role==='owner'||role==='admin')&&<button className="button secondary" disabled={!link||apiBusy} onClick={()=>void queryMeta(false)}>Consultar API oficial</button>}
   {apiBusy&&<button className="button secondary" onClick={()=>abortRef.current?.abort()}>Cancelar consulta</button>}
   <p role="status">{apiState}</p>
   {apiRows.length>0&&<ul>{apiRows.map(a=><li key={a.adId}><a href={'https://www.facebook.com/ads/library/?id='+encodeURIComponent(a.adId)} target="_blank" rel="noopener noreferrer">{a.advertiser??'Anunciante não informado'} · {a.adId}</a> · {a.queriedCountry} · alcance UE {a.euReach??'indisponível'}</li>)}</ul>}
  </section>
  <section className="eu-panel"><h2>2. Registrar evidência</h2><p>Somente informações observadas. Deixe campos desconhecidos em branco.</p>
   <form onSubmit={add}><fieldset disabled={!editable||saving}><div className="eu-fields">
    <label>ID do anúncio<input name="adId" required pattern="[0-9]{1,32}"/></label><label>Nome da oferta<input name="title" required maxLength={200}/></label><label>Anunciante<input name="advertiser" required maxLength={200}/></label>
    <label>Página comercial (opcional)<input name="offerUrl" type="url" maxLength={1000}/></label><label>Alcance UE (não vendas)<input name="reach" type="number" min={0} step={1}/></label><label>Preço observado<input name="price" type="number" min={0} step="0.01"/></label>
    <label>Moeda<select aria-label="Moeda" name="currency"><option value="">Não informada</option><option>EUR</option><option>GBP</option><option>USD</option><option>BRL</option></select></label><label>Observações e fontes (sem dados privados)<textarea name="note" maxLength={2000}/></label>
   </div><button className="button primary" type="submit">{saving?'Salvando…':'Registrar observação em '+country}</button></fieldset></form>
  </section>
  <section className="eu-panel"><h2>3. Ofertas e classificação</h2>{offers.length===0?<p>Nenhuma oferta registrada. Inicie uma pesquisa real para preencher o Radar.</p>:<><div className="eu-offers">{offers.map(o=><button key={o.key} className="eu-offer" aria-pressed={selected===o.key} onClick={()=>setSelected(o.key)}><strong>{o.title}</strong><span>{o.advertiser} · {o.countries.join(', ')} · {o.adIds.length} anúncios · {o.ranking.score.toFixed(1)}/100 · cobertura {o.ranking.coverage}%</span></button>)}</div>{offer&&<><h3>{offer.title}</h3><p>{score.score.toFixed(1)}/100 · Cobertura ponderada {score.coverage}% · {score.eligible?'Triagem atingida; revisão obrigatória':'Requer investigação'}</p><p>Notas humanas, com opção de salvar revisão. Critérios de Portugal exigem observações PT associadas; revisão de riscos e cenário conservador ainda não certificados. A seleção automática permanece bloqueada.</p>
    <ul>{offer.observations.map(r=><li key={r.id}><a href={r.sourceUrl} target="_blank" rel="noopener noreferrer">{r.country} · anúncio {r.adId}</a> · {r.source==='MANUAL'?'Manual':'API Meta'} · alcance UE {r.euReach??'indisponível'} · {r.observedAt.slice(0,10)} · {r.note}</li>)}</ul>
    {score.details.map(d=>{const a=assessmentForEvidence(assessments[selected]??{},offer.observations)[d.criterion];return <div className="eu-grade" key={d.criterion}><label>{LABELS[d.criterion]} · {WEIGHTS[d.criterion]}%<select disabled={!editable} value={a?.grade??''} onChange={e=>setAssessment(d.criterion,e.target.value===''?null:Number(e.target.value),a?.justification??'')}><option value="">Não avaliado</option>{[0,1,2,3,4,5].map(n=><option key={n}>{n}</option>)}</select></label><label>Justificativa<textarea disabled={!editable||!a} value={a?.justification??''} onChange={e=>setAssessment(d.criterion,a?.grade??null,e.target.value)}/></label></div>})}
    <button className="button primary" disabled={!editable||!db||reviewSaving} onClick={()=>void saveReview()}>{reviewSaving?'Salvando…':'Salvar revisão'}</button>
   </>}</>}</section>
  <section className="eu-panel"><h2>4. Simular economia unitária</h2><p>Hipóteses editáveis; câmbio de exemplo, não cotação atual. Taxas agregadas de 35% são apenas a premissa do manual. Não duplique IVA já considerado nas taxas.</p><div className="eu-fields">
   {([['priceEUR','Preço EUR'],['fx','Câmbio BRL/EUR'],['vatPercent','IVA %'],['feePercent','Taxas %'],['feeFixedEUR','Taxa fixa EUR'],['refundPercent','Reserva de reembolso %'],['variableBRL','Custo variável por venda BRL'],['productionBRL','Produção BRL'],['mediaBRL','Mídia BRL'],['sales','Vendas']] as const).map(([k,label])=><label key={k}>{label}<input type="number" min={0} step={k==='sales'?1:'0.01'} value={finance[k]} onChange={e=>setFinance(old=>({...old,[k]:e.target.valueAsNumber}))}/></label>)}
   <label className="eu-checkbox"><input type="checkbox" checked={finance.vatAlreadyDeducted} onChange={e=>setFinance(old=>({...old,vatAlreadyDeducted:e.target.checked}))}/> IVA já considerado nas taxas</label></div>
   {result?<div className="eu-metrics"><div><span>Contribuição unitária</span><strong>{money(result.contribution)}</strong></div><div><span>CPA máximo</span><strong>{money(result.cpaMax)}</strong></div><div><span>Resultado estimado</span><strong>{money(result.result)}</strong></div><div><span>Zero vendas</span><strong>{money(result.zeroSales)}</strong></div></div>:<p>Preencha todos os valores válidos.</p>}
  </section>
  <section className="eu-panel"><h2>5. Histórico de pesquisas</h2><p>{historyState}</p><button className="button secondary" onClick={()=>void refreshHistory()}>Atualizar histórico</button>
  {apiHistory.length>0&&<ul>{apiHistory.map(q=><li key={q.id}>{q.createdAt.slice(0,10)} · {q.country} · {q.term} · {q.state} · {q.ads??'indisponível'} anúncios</li>)}</ul>}</section>
  <section className="eu-panel"><h2>6. Laboratório de produtos · rascunho</h2><p>Prepare uma hipótese original, sem declarar produto selecionado. Salve explicitamente um rascunho na organização ou exporte JSON.</p>
  <div className="eu-fields">{([['title','Título provisório'],['buyer','Comprador adulto'],['problem','Problema'],['differential','Diferencial original'],['format','Formato']] as const).map(([key,label])=><label key={key}>{label}<input disabled={!editable} value={brief[key]} maxLength={500} onChange={e=>setBrief(old=>({...old,[key]:e.target.value}))}/></label>)}<label>Preço experimental EUR<input disabled={!editable} type="number" min={0.01} step={0.01} value={brief.priceEUR} onChange={e=>setBrief(old=>({...old,priceEUR:e.target.valueAsNumber}))}/></label></div>
  <p>Checklist de revisão humana ({checklist.length}/{PRODUCTION_STEPS.length})</p><div className="eu-fields">{PRODUCTION_STEPS.map(step=><label className="eu-checkbox" key={step}><input type="checkbox" disabled={!editable} checked={checklist.includes(step)} onChange={e=>setChecklist(old=>e.target.checked?[...old,step]:old.filter(x=>x!==step))}/>{step}</label>)}</div>
  <button className="button primary" disabled={!editable||!db||draftSaving} onClick={()=>void saveProject()}>{draftSaving?'Salvando…':'Salvar rascunho'}</button>{savedProjects.length>0&&<ul>{savedProjects.map(p=><li key={p.id}>{p.title} · hipótese salva</li>)}</ul>}<button className="button secondary" onClick={exportBrief}>Exportar briefing e plano de campanha</button><p>Não publica campanhas nem configura checkout; a conformidade e o rastreamento precisam ser testados antes de vender.</p></section>
  <section className="eu-panel"><h2>7. Conectar a Meta</h2><NavLink className="button secondary" to="/global/research">Continuar na Mineração Global · Cash First</NavLink><p>Os sinais oficiais armazenados podem ser importados na Mineração Global por destino. Um anúncio nunca conta automaticamente como oferta ou venda.</p><p>A conexão só é validada após uma consulta real. Nenhum token deve ser colado no navegador.</p><ol><li><a href="https://www.facebook.com/id" target="_blank" rel="noopener noreferrer">Confirmar identidade e localização</a></li><li><a href="https://www.facebook.com/ads/library/api" target="_blank" rel="noopener noreferrer">Solicitar acesso oficial</a></li><li><a href="https://developers.facebook.com/apps/" target="_blank" rel="noopener noreferrer">Criar aplicativo dedicado</a></li><li><a href="https://developers.facebook.com/tools/debug/" target="_blank" rel="noopener noreferrer">Verificar token no painel oficial</a></li><li>Configurar Secret Manager no backend e validar consultas ES/PT antes de ativar.</li></ol>{(role==='owner'||role==='admin')&&<button className="button primary" disabled={apiBusy||!link} onClick={()=>void queryMeta(true)}>Testar API no mercado selecionado</button>}<p role="status">{apiState}</p></section>
 </details>
 </section>
}
