import {useState,useMemo} from 'react';
import {NavLink} from 'react-router-dom';
import {analyze,searchLinks,sources} from './complaints';
import {normalizeResearchObservation} from '../../../../packages/radar/manual-mining';
import {observationDraft} from '../../../../packages/radar/research-workspace';
import {useGlobalResearchWorkspace} from '../lib/globalResearchWorkspace';
import './complaints.css';

const terms=['PDF','ebook','apostila','material digital','planilha','planner','checklist','alfabetização','atividades infantis','BNCC','plano de aula','precificação','receitas','cardápio','marmitas','devocional','esboço','ministério infantil','moldes','crochê','amigurumi','costura','templates','Canva','contratos','certificados','convites digitais','arquivos para imprimir','concursos','simulados','mapas mentais','cifras','partituras','Outros'];
const platforms='Hotmart Kiwify Cakto Kirvano Eduzz Monetizze PerfectPay Braip Ticto Lastlink Pepper Cartpanda'.replace('PerfectPay','Perfect_Pay').split(' ').map(x=>x.replace('_',' '));
const signals=['comprei','paguei via Pix','não recebi','não recebi o acesso','material incompleto','diferente do anunciado','não consigo baixar','reembolso','arquivo desatualizado','não consigo editar','Instagram','Facebook','TikTok','no recibí','compré','paid','never received','refund','pas reçu','acheté'];
const tickets=['4,90','7,90','9,90','12,90','14,90','17,90','19,90','27,00','29,90','37,00','47,00','67,00','97,00'].map(x=>'R$ '+x);
const checks:[string,number][]=[['Compra intencional relatada',20],['Anúncios recorrentes verificados',25],['Demanda de busca confirmada',15],['Vendedores distintos verificados',10],['Melhoria original demonstrável',15],['Margem e produção viáveis',15]];
function Pick({name,items,value,set}:{name:string;items:string[];value:string;set:(v:string)=>void}){
 return <label>{name}<select value={value} onChange={e=>set(e.target.value)}><option value="">Todos</option>{items.map(x=><option key={x}>{x}</option>)}</select></label>;
}
export function Complaints({organizationId,actorId,editable}:{organizationId:string;actorId:string;editable:boolean}){
 const ws=useGlobalResearchWorkspace(organizationId,actorId,editable);
 const [kind,K]=useState('PDF'),[topic,T]=useState(''),[signal,S]=useState(''),[platform,P]=useState(''),[ticket,C]=useState(''),[days,D]=useState('30');
 const [low,L]=useState(true),[cap,B]=useState('99'),[raw,R]=useState(''),[msg,M]=useState(''),[busy,W]=useState(false);
 const [product,N]=useState(''),[seller,V]=useState(''),[market,G]=useState('BR'),[criteria,A]=useState<number[]>([]);
 const term=[kind==='Outros'?'':kind,topic.trim()].filter(Boolean).join(' ');
 const results=useMemo(()=>analyze(raw),[raw]);
 const q=encodeURIComponent(product.trim()||term);
 function allowed(r:typeof results[number]){return !r.reason&&!!r.price&&(!low||(Number(cap)>0&&r.price.minor<=Math.round(Number(cap)*100)));}
 async function save(r:typeof results[number]){
  if(!ws.canEdit||busy||!allowed(r)||!r.price||!product.trim()||!seller.trim())return;
  W(true);M('');
  try{
   const row=normalizeResearchObservation({id:crypto.randomUUID(),source:'REVIEWS',origin:market,destination:market,url:r.url,query:term||product,observedAt:new Date().toISOString(),outcome:'OFFER',offerKey:(seller.trim()+':'+product.trim()).toLowerCase(),title:product,seller,priceMinor:r.price.minor,currency:r.price.currency,note:'Reclamação pública · '+r.issue+'. Preço relatado, sem comprovação de vendas ou preço atual.'});
   M(await ws.save([observationDraft(row)])?'Referência salva em Mineração global · '+market:'Referência já registrada.');
  }catch{M('Falha ao registrar. Confira os campos e a conexão.');}finally{W(false);}
 }
 return <section className="seasonal-workspace global-workspace cmine">
 <header><p className="seasonal-eyebrow">Radar Global / Pesquisa de produtos</p><h1>Minerar reclamações</h1><p>Descubra o que foi comprado e onde a entrega falhou. O número de queixas não mede vendas.</p><NavLink to="/global/research">Ver mineração global</NavLink></header>
 <section className="eu-panel"><h2>1. Encontrar relatos</h2>
 <div className="cm-grid"><Pick name="Produto ou formato" items={terms} value={kind} set={v=>{K(v);A([]);}}/>
 <label>Termo livre<input maxLength={100} placeholder="Ex. alfabetização" value={topic} onChange={e=>{T(e.target.value);A([]);}}/></label>
 <Pick name="Sinal de compra ou problema" items={signals} value={signal} set={S}/>
 <Pick name="Plataforma" items={platforms} value={platform} set={P}/>
 <Pick name="Preço exato na busca" items={tickets} value={ticket} set={C}/>
 <label>Período no Google<select value={days} onChange={e=>D(e.target.value)}><option value="0">Qualquer data</option><option value="7">7 dias</option><option value="30">30 dias</option><option value="365">12 meses</option></select></label></div>
 <p>A busca por domínio combina os filtros no Google. A busca nativa usa só o termo. Nos diretórios BBB e Trustpilot, procure pelo vendedor. Para outros idiomas, escolha Outros e digite o termo local.</p>
 <div className="cm-grid">{sources.map(([name,domain,country],i)=>{
 const links=searchLinks(i,term,[signal,platform,ticket],Number(days));
 return <article key={domain}><strong>{name} · {i===5?'Global':country}</strong>
 <a href={links.indexed} target="_blank" rel="noopener noreferrer">Buscar por domínio ↗</a>
 <a href={links.native} target="_blank" rel="noopener noreferrer">{i===0?'Pesquisar no site':i===3||i===5?'Consultar diretório':'Abrir site'} ↗</a></article>;
 })}</div><p>No Reclame AQUI, experimente os filtros Produto não recebido e Livros. Amplie a categoria se procurar planilhas ou cursos.</p></section>
 <section className="eu-panel"><h2>2. Analisar em lote</h2><p>Cole até 100 relatos públicos sem dados pessoais. Separe com uma linha vazia. A análise é local e o texto não é salvo. Os links não são lidos automaticamente.</p>
 <label>URL e trecho de cada relato<textarea rows={5} maxLength={100000} onPaste={e=>{
 const html=e.clipboardData.getData('text/html');
 if(!html||html.length>2000000||raw.trim())return;
 const template=document.createElement('template');
 template.innerHTML=html;
 const snippets=new Map<string,string>();
 for(const a of template.content.querySelectorAll('a[href]')){
  const href=a.getAttribute('href')??'';
  if(!analyze(href)[0]?.url||snippets.has(href))continue;
  const card=a.closest('article,li,[role="listitem"]')??a.parentElement;
  const body=(card?.textContent??'').replace(/\s+/g,' ').trim();
  if(body.length>10&&body.length<=4000)snippets.set(href,href+'\n'+body);
  if(snippets.size===100)break;
 }
 const batch=[...snippets.values()].join('\n\n');
 if(snippets.size>1&&batch.length<=100000){e.preventDefault();R(batch);A([]);M('Links extraídos da seleção. Verifique cada trecho antes de salvar.');}
}} value={raw} placeholder={'https://www.reclameaqui.com.br/empresa/relato/\nComprei uma apostila por R$ 27,00 e não recebi.'} onChange={e=>{R(e.target.value);M('');A([]);}}/></label>
 <div className="cm-grid"><label><span><input type="checkbox" checked={low} onChange={e=>L(e.target.checked)}/> Low ticket</span></label>{low&&<label>Teto na moeda original<input type="number" min="0.01" step="0.01" value={cap} onChange={e=>B(e.target.value)}/></label>}</div>
 <p>{results.filter(allowed).length} de {results.length} relatos para conferir · sem conversão cambial</p>
 <button className="button secondary" onClick={()=>{R('');M('');A([]);N('');V('');}}>Limpar análise</button>
 <p>Para registrar uma oferta identificada, confirme no link o produto, vendedor, país e valor. Use o vendedor real, não o intermediário. Os campos abaixo valem para o relato que você confirmar.</p>
 <div className="cm-grid"><label>Produto<input value={product} maxLength={110} onChange={e=>{N(e.target.value);A([]);}}/></label><label>Vendedor<input value={seller} maxLength={110} onChange={e=>V(e.target.value)}/></label>
 <label>Mercado<select value={market} onChange={e=>{G(e.target.value);A([]);}}>{['BR','PT','ES','US','FR','GB','CA','AU','MX','DE','IT'].map(x=><option key={x}>{x}</option>)}</select></label></div>
 <p role="status">{msg}</p>
 {results.map((r,i)=><article key={i}><strong>#{i+1} · {r.issue} · {r.price?new Intl.NumberFormat('pt-BR',{style:'currency',currency:r.price.currency}).format(r.price.minor/100):'Conferir preço'}</strong>
 {r.url&&<a href={r.url} target="_blank" rel="noopener noreferrer">Conferir em {sources[r.source]?.[0]} ↗</a>}
 {allowed(r)?<button className="button secondary" disabled={!ws.canEdit||busy||!product.trim()||!seller.trim()} onClick={()=>void save(r)}>Confirmar e salvar referência</button>:<span>{r.reason||'Acima do teto ou limite inválido'}</span>}</article>)}</section>
 <section key={q+market} className="eu-panel"><h2>3. Validar a oportunidade</h2>
 <p><a href={'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country='+market+'&q='+q} target="_blank" rel="noopener noreferrer">Anúncios Meta ↗</a> · <a href={'https://trends.google.com/trends/explore?geo='+market+'&q='+q} target="_blank" rel="noopener noreferrer">Google Trends ↗</a> · <a href={'https://www.google.com/search?q='+q+'+comprar'} target="_blank" rel="noopener noreferrer">Ofertas ↗</a></p>
 <p>Marque somente o que verificou para {product||term||'o produto'}. Pontuação manual desta sessão, sem previsão de vendas.</p>
 {checks.map(([label,w],i)=><label key={label}><span><input type="checkbox" checked={criteria.includes(i)} onChange={e=>A(e.target.checked?[...criteria,i]:criteria.filter(j=>j!==i))}/> {label} (+{w})</span></label>)}
 <h3>Prioridade de pesquisa · {criteria.reduce((a,i)=>a+(checks[i]?.[1]??0),0)}/100</h3></section></section>;
}