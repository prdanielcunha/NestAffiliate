import {NavLink} from 'react-router-dom';
import {useI18n} from '../lib/i18n-context';

export function CommerceBrand(){
  return <span className="commerce-brand"><span className="commerce-mark" aria-hidden="true">N</span><span>nestcommerce<span className="commerce-brand-dot">.</span><small>by MillionsNest</small></span></span>;
}

export function CommerceHome(){
  const {locale}=useI18n();
  const tr=(pt:string,en:string,es:string)=>locale==='pt-BR'?pt:locale==='es'?es:en;
  return <section className="commerce-home">
    <header className="commerce-intro"><h1>{tr('Qual negócio vamos desenvolver hoje?','Which business will we develop today?','¿Qué negocio vamos a desarrollar hoy?')}</h1><p>{tr('Escolha sua operação para continuar. Cada uma tem suas próprias ferramentas e resultados.','Choose your operation to continue. Each has its own tools and results.','Elige tu operación para continuar. Cada una tiene sus propias herramientas y resultados.')}</p></header>
    <div className="commerce-operations">
      <NavLink className="commerce-operation commerce-global" to="/global">
        <div className="commerce-art commerce-orbit" aria-hidden="true"><div className="commerce-planet"/><i/><i/><i/></div>
        <div className="commerce-operation-copy"><span className="commerce-operation-type">{tr('Produtos próprios','Own products','Productos propios')}</span><h2>Radar Global</h2><p>{tr('Descubra necessidades em diferentes mercados, valide oportunidades e prepare produtos digitais originais.','Discover needs across markets, validate opportunities and prepare original digital products.','Descubre necesidades en distintos mercados, valida oportunidades y prepara productos digitales originales.')}</p><span className="commerce-cta">{tr('Explorar mercados','Explore markets','Explorar mercados')} <span aria-hidden="true">↗</span></span></div>
      </NavLink>
      <NavLink className="commerce-operation commerce-affiliate" to="/affiliate">
        <div className="commerce-art commerce-stack" aria-hidden="true"><i/><i/><i/></div>
        <div className="commerce-operation-copy"><span className="commerce-operation-type">{tr('Produtos de terceiros','Third-party products','Productos de terceros')}</span><h2>NestAffiliate</h2><p>{tr('Encontre produtos de afiliados, prepare criativos, organize campanhas e acompanhe comissões.','Discover affiliate products, prepare creative materials, manage campaigns and track commissions.','Encuentra productos de afiliación, prepara creatividades, organiza campañas y sigue comisiones.')}</p><span className="commerce-cta">{tr('Acessar afiliados','Open affiliates','Acceder a afiliados')} <span aria-hidden="true">↗</span></span></div>
      </NavLink>
    </div>
    <nav className="commerce-utilities" aria-label={tr('Gerenciamento','Management','Gestión')}><NavLink to="/settings">{tr('Configurações','Settings','Configuración')} <span aria-hidden="true">↗</span></NavLink><NavLink to="/workspace">{tr('Minha organização','My organization','Mi organización')} <span aria-hidden="true">↗</span></NavLink><NavLink to="/help">{tr('Ajuda','Help','Ayuda')} <span aria-hidden="true">↗</span></NavLink></nav>
  </section>;
}

import {DiscoveryFeed} from './DiscoveryFeed';
import {seasonalEvents} from '../../../../packages/radar/seasonal-intelligence';
export function GlobalHome({organizationId}:{organizationId:string}){
 const {locale}=useI18n();
 const today=new Intl.DateTimeFormat('sv-SE').format(new Date());
 const events=seasonalEvents.filter(e=>e.date>=today).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
 return <section className="noir"><header><h1>Radar Global</h1><small>META + WEB</small></header>
 <div className="commerce-global-tools quick"><NavLink to="/global/research">Mineração global ↗</NavLink><NavLink to="/global/evidence">Análise ↗</NavLink></div>
 <NavLink className="timeline" to="/global/calendar"><strong>{locale==='en'?'Seasonal calendar':locale==='es'?'Calendario estacional':'Calendário sazonal'} ↗</strong>
 <div>{events.map(e=><span key={e.id}><b>{e.date.slice(8)}/{e.date.slice(5,7)}</b>{e.name}</span>)}</div></NavLink>
 <DiscoveryFeed organizationId={organizationId} compact/>
 </section>;
}
