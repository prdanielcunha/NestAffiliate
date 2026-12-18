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

export function GlobalHome(){
  const {locale}=useI18n();
  const tr=(pt:string,en:string,es:string)=>locale==='pt-BR'?pt:locale==='es'?es:en;
  const tools: Array<[string,string,string]> = [
    ['/global/research',tr('Mineração global','Global research','Investigación global'),tr('Pesquise ofertas por país e reúna fontes, demanda e concorrência.','Research offers by country and gather sources, demand and competition.','Investiga ofertas por país, demanda y competencia.')],
    ['/global/evidence',tr('Evidências e validação','Evidence & validation','Evidencias y validación'),tr('Consulte sinais Meta e registre avaliações, cenários financeiros e rascunhos. O piloto histórico usa Portugal.','Review Meta signals, assessments, financial scenarios and drafts. The historical pilot uses Portugal.','Consulta señales Meta y registra evaluaciones, escenarios y borradores. El piloto histórico usa Portugal.')],
    ['/global/calendar',tr('Calendário comercial','Commercial calendar','Calendario comercial'),tr('Planeje pesquisas sazonais e encontre janelas de oportunidade.','Plan seasonal research and find opportunity windows.','Planifica investigaciones estacionales y ventanas de oportunidad.')],
  ];
  return <section className="commerce-home global-home"><header className="commerce-intro"><div className="commerce-mode">Cash-first</div><h1>Radar Global</h1><p>{tr('Primeiro caixa. Depois escala. Investigue mercados com evidências antes de investir.','Cash first. Scale later. Investigate markets with evidence before investing.','Primero caja. Después escala. Investiga mercados con evidencia antes de invertir.')}</p></header><div className="commerce-gate"><strong>{tr('Não investir sem validação','Do not invest without validation','No invertir sin validación')}</strong><p>{tr('Anúncios não comprovam vendas. Priorize pesquisa gratuita, produto original, margem conservadora e aprovação humana.','Ads do not prove sales. Prioritize free research, original products, conservative margins and human approval.','Los anuncios no prueban ventas. Prioriza la investigación gratuita, el producto original, el margen conservador y la aprobación humana.')}</p></div><div className="commerce-global-tools">{tools.map(([to,title,body])=><NavLink to={to} key={to}><h2>{title}</h2><p>{body}</p><span aria-hidden="true">↗</span></NavLink>)}</div></section>;
}
