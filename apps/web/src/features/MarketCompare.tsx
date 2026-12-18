import {useEffect,useRef,useState} from 'react';
import {countries,type DiscoveryAd} from '../../../../packages/radar/modeling';
import {localTerm,compareAds,promptFor} from '../../../../packages/radar/adaptation';

type Props={ad:DiscoveryAd;history:DiscoveryAd[];suggested?:string;enabled:boolean;search:(country:string,term:string,signal:AbortSignal)=>Promise<DiscoveryAd[]>};
export function MarketCompare({ad,history,suggested,enabled,search}:Props){
 const options=Object.keys(countries).filter(c=>c!==ad.country);
 const [market,setMarket]=useState(suggested??options[0]!);
 const [term,setTerm]=useState(localTerm(ad.title+' '+ad.body,market));
 const [custom,setCustom]=useState('');
 const manual=market==='other';
 const destination=manual?custom.trim():countries[market]!;
 const [batch,setBatch]=useState<DiscoveryAd[]|null>(null);
 const [message,setMessage]=useState('');
 const [copyOnly,setCopyOnly]=useState(false);
 const [copy,setCopy]=useState('');
 const [loading,setLoading]=useState(false);
 const controller=useRef<AbortController|null>(null);
 const area=useRef<HTMLTextAreaElement>(null);
 useEffect(()=>()=>controller.current?.abort(),[]);
 const matches=compareAds(ad,batch??history,market,term,Date.now());
 const prompt=promptFor(ad,manual?destination:market,term,matches,batch!==null,manual,copyOnly);
 function reset(value:string){setTerm(value);setBatch(null);setMessage('');setCopy('')}
 async function run(){
  const c=new AbortController();controller.current=c;setLoading(true);setMessage('');setCopy('');setBatch(null);
  try{setBatch(await search(market,term.trim(),c.signal))}
  catch(e){setMessage(e instanceof Error&&e.name==='Error'?e.message:'Consulta interrompida. Histórico preservado.')}
  finally{setLoading(false)}
 }
 async function copyPrompt(){
  try{await navigator.clipboard.writeText(prompt);setCopy('Prompt copiado. Cole no ChatGPT.')}
  catch{area.current?.focus();area.current?.select();setCopy('Copie o texto selecionado manualmente.')}
 }
 return <details className="compare-market">
 <summary>Comparar países e criar prompt</summary>
 <label>Destino para {countries[ad.country]}<select value={market} disabled={loading} onChange={e=>{setMarket(e.target.value);reset(localTerm(ad.title+' '+ad.body,e.target.value))}}>
 {options.map(c=><option key={c} value={c}>{countries[c]}</option>)}<option value="other">Outro país · pesquisa manual</option></select></label>
 {manual&&<label>País de destino<input value={custom} maxLength={55} placeholder="Ex. México" onChange={e=>{setCustom(e.target.value);setCopy('')}}/></label>}
 <label>Termo no destino<input value={term} maxLength={60} disabled={loading} placeholder="Descreva o produto no idioma local" onChange={e=>reset(e.target.value)}/></label>
 {manual?<p>Sem consulta automática da Meta neste destino. {destination&&term.trim()&&<a href={'https://www.google.com/search?q='+encodeURIComponent(term+' '+destination)} target="_blank" rel="noreferrer">Pesquisar na web ↗</a>}</p>:<>
 <button type="button" className="button secondary" disabled={!enabled||term.trim().length<3||loading} onClick={()=>void run()}>{loading?'Consultando…':'Buscar similares em '+countries[market]}</button>
 {message&&<p role="status">{message}</p>}
 <p>{batch===null?'Histórico local':'Consulta Meta'} · {matches.length} possíveis similares por palavras. Confira a finalidade. Ausência de resultados não indica mercado livre.</p>
 {matches.slice(0,5).map(({a,screen,hits,same})=><div key={a.adId}>
 <a href={'https://www.facebook.com/ads/library/?id='+a.adId} target="_blank" rel="noreferrer">{a.title} ↗</a>
 <p>{a.advertiser}{same?' · mesmo anunciante':''} · {hits.join(', ')}</p>
 <small>{screen.days??'—'} dias até a consulta · alcance UE {a.reach?.toLocaleString('pt-BR')??'—'} · {screen.pass?'passou em prazo e alcance':screen.blockers.join(', ')}</small></div>)}
 </>}
 <label>O que gerar no ChatGPT<select value={copyOnly?'copy':'all'} onChange={e=>{setCopyOnly(e.target.value==='copy');setCopy('')}}>
 <option value="all">Produto + campanha</option><option value="copy">Só anúncio e página de venda</option></select></label>
 <small>Três versões de anúncio, uma recomendação e a página completa com chamadas para ação.</small>
 <label>Prompt para {destination||"o destino"}<textarea ref={area} readOnly rows={5} value={prompt}/></label>
 <button type="button" className="button primary" disabled={loading||!destination} onClick={()=>void copyPrompt()}>Copiar prompt para ChatGPT</button>
 <small role="status">{copy}</small>
 </details>;
}
