import { useState } from 'react';
import { seasonalEvents, seasonalWindows } from '../../../../packages/radar/seasonal-intelligence';
import './seasonal-calendar.css';

const markets = [...new Set(seasonalEvents.flatMap(event => event.markets))].sort();
const flag = (code: string) => [...code].map(c => String.fromCodePoint(127397 + c.charCodeAt(0))).join('');
const iso = (date: Date) => date.toISOString().slice(0,10);
const monthAt = (base: string, offset: number) => new Date(Date.UTC(Number(base.slice(0,4)), Number(base.slice(5,7))-1+offset,1));
const todayLocal = () => new Intl.DateTimeFormat('sv-SE',{year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
export function SeasonalCalendar() {
 const today = todayLocal();
 const [start,setStart] = useState(today.slice(0,7));
 const [period,setPeriod] = useState(3);
 const [compact,setCompact] = useState(false);
 const [readinessDays,setReadinessDays] = useState(7);
 const [view,setView] = useState<'calendar'|'list'>('calendar');
 const [market,setMarket] = useState('all');
 const [selected,setSelected] = useState<string|null>(null);
 const names = new Intl.DisplayNames(['pt-BR'],{type:'region'});
 const events = seasonalEvents.filter(e=>market==='all'||e.markets.includes(market));
 const windows = events.map(event=>seasonalWindows(today,event.markets[0]??'',readinessDays,[event])[0]).filter(w=>w!==undefined).sort((a,b)=>a.daysRemaining-b.daysRemaining);
 const next = windows.find(w=>w.daysRemaining>=0);
 const end = iso(monthAt(start,period));
 const visible = windows.filter(w=>w.event.date>=start+'-01'&&w.event.date<end);
 const details = selected ? events.filter(e=>e.date===selected) : [];
 return <section className="seasonal-workspace">
 <header><p className="seasonal-eyebrow">GLOBAL RADAR / CASH-FIRST</p><h1>Calendário comercial</h1><p>Antecipe datas e investigue oportunidades internacionais. Datas não comprovam procura.</p></header>
 {next ? <div className="seasonal-next"><div><small>Próxima data comercial</small><h2>{next.event.name}</h2><p>{(market==='all'?next.event.markets:[market]).map(m=>flag(m)).join(' ')} · {new Intl.DateTimeFormat('pt-BR',{dateStyle:'long',timeZone:'UTC'}).format(new Date(next.event.date+'T00:00:00Z'))}</p></div><strong>{next.daysRemaining} <small>dias</small></strong></div> : <p>Não há próximas datas cadastradas para este filtro.</p>}
 <div className="seasonal-controls">
 <div role="group" aria-label="Visualização">{(['calendar','list'] as const).map(v=><button key={v} aria-pressed={view===v} onClick={()=>{setView(v);setSelected(null)}}>{v==='calendar'?'Calendário':'Por país / lista'}</button>)}</div>
 <div role="group" aria-label="Período">{[1,3,6,12].map(p=><button key={p} aria-pressed={period===p} onClick={()=>{setPeriod(p);setSelected(null)}}>{p===12?'Anual':p===1?'1 mês':p+' meses'}</button>)}</div>
 <button aria-pressed={compact} onClick={()=>setCompact(v=>!v)}>{compact?"Visão confortável":"Visão compacta · 2 colunas"}</button>
 <label>Mercado <select value={market} onChange={e=>{setMarket(e.target.value);setSelected(null)}}><option value="all">Todos os mercados</option>{markets.map(m=><option key={m} value={m}>{flag(m)} {names.of(m)}</option>)}</select></label>
 <label>Prazo de preparação (dias) <input type="number" min={0} max={365} value={readinessDays} onChange={e=>{const n=Number(e.target.value);if(Number.isSafeInteger(n)&&n>=0&&n<=365)setReadinessDays(n)}}/></label>
 <label>Início <input type="month" value={start} onChange={e=>{if(e.target.value){setStart(e.target.value);setSelected(null)}}}/></label>
 <button onClick={()=>{setStart(iso(monthAt(start,-period)).slice(0,7));setSelected(null)}} aria-label="Período anterior">‹</button><button onClick={()=>{setStart(iso(monthAt(start,period)).slice(0,7));setSelected(null)}} aria-label="Próximo período">›</button>
 </div>
 <p className="seasonal-legend">Contorno azul: data comercial · Contorno âmbar: janela de pesquisa (estimativa) · Vermelho: prazo insuficiente · Contorno pontilhado: hoje. Dados iniciais, não ranking de vendas.</p>
 {view==='calendar'?<div className="seasonal-months" data-period={period} data-compact={compact}>{Array.from({length:period},(_,i)=>{
 const month=monthAt(start,i), prefix=iso(month).slice(0,7), offset=(month.getUTCDay()+6)%7, count=new Date(Date.UTC(month.getUTCFullYear(),month.getUTCMonth()+1,0)).getUTCDate();
 return <article className="seasonal-month" key={prefix}><h2>{new Intl.DateTimeFormat('pt-BR',{month:'long',year:'numeric',timeZone:'UTC'}).format(month)}</h2><div className="seasonal-grid">{['S','T','Q','Q','S','S','D'].map((d,j)=><span key={'weekday'+j} className="seasonal-weekday">{d}</span>)}{Array.from({length:offset},(_,j)=><span key={'blank'+j}/>)}{Array.from({length:count},(_,j)=>{
 const date=prefix+'-'+String(j+1).padStart(2,'0'), matches=visible.filter(w=>w.event.date===date), codes=[...new Set(matches.flatMap(w=>market==='all'?w.event.markets:[market]))];
 return matches.length?<button key={date} className={'seasonal-day event '+(matches.some(w=>w.stage==='TOO_LATE')?'late':matches.some(w=>w.stage==='RESEARCH_NOW')?'research':'')+(date===today?' is-today':'')} aria-pressed={selected===date} aria-label={date+': '+matches.map(w=>w.event.name).join(', ')+': '+codes.map(c=>names.of(c)).join(', ')} onClick={()=>setSelected(date)}><span>{j+1}</span><small aria-hidden="true">{codes.slice(0,2).map(flag).join('')}{codes.length>2?'+'+(codes.length-2):''}</small></button>:<span key={date} className={'seasonal-day'+(date===today?' is-today':'')}>{j+1}</span>;
 })}</div></article>})}</div>:<div className="seasonal-list">{visible.length===0?<p>Nenhuma data cadastrada neste período.</p>:visible.map(w=><button key={w.event.id} onClick={()=>setSelected(w.event.date)} aria-pressed={selected===w.event.date}><span>{w.event.date} · {w.event.name}<small>{(market==='all'?w.event.markets:[market]).map(flag).join(' ')}</small></span><strong>{w.daysRemaining<0?'Passou':w.daysRemaining+' dias'}</strong></button>)}</div>}
 {selected&&<aside className="seasonal-detail" aria-live="polite"><h2>{selected.split('-').reverse().join('/')}</h2>{details.map(event=><article key={event.id}><h3>{event.name}</h3><p>{(market==='all'?event.markets:[market]).map(m=>flag(m)+' '+names.of(m)).join(' · ')}</p><p>Hipóteses: {event.concepts.join(' · ')}</p><p>Antecedência inicial: {event.leadDays} dias. Demanda não verificada. Data de referência ainda sujeita a revisão local.</p><a href={event.source} target="_blank" rel="noreferrer">Consultar referência</a><p><a href={'https://www.facebook.com/ads/library/?active_status=active&ad_type=all&country='+encodeURIComponent(market==='all'?(event.markets[0]??'ES'):market)} target="_blank" rel="noreferrer">Abrir Biblioteca de Anúncios</a></p></article>)}</aside>}
 <p className="seasonal-legend">Base parcial 2026–2027; ausência de marcação não significa ausência de oportunidade. Nenhuma automação ou verba é ativada.</p>
 </section>;
}
