/* Aventura em Casa — combo completo standalone, sem build. Estado em localStorage. */
const KEY='aventura-em-casa-v1';
const padrao=()=>({profile:{childName:'',age:8,minutes:45,materials:[],hideouts:[]},
 progress:{adventureStatus:'not_started',adventureStep:0,adventureFinishedAt:null,
  adventure2Status:'not_started',adventure2Step:0,adventure2FinishedAt:null,
  completedMissions:[],stamps:[],storiesRead:[]}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||padrao()}catch(e){S=padrao()}
if(!S.profile||!S.progress)S=padrao();
/* migração compatível: preserva progresso existente e completa campos novos */
S.profile={...padrao().profile,...S.profile};
S.progress={...padrao().progress,...S.progress};
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nome=()=>S.profile.childName.trim()||'Explorador';
const comNome=t=>String(t??'').replaceAll('{nome}',nome());
const missao=id=>TODAS.find(m=>m.id===id);
const feita=id=>S.progress.completedMissions.includes(id);
let storyIdx=0,storyId='lume';
let filtros={q:'',idade:'',tempo:'',material:'',local:'',energia:'',cat:''};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function carimbar(id){if(!S.progress.stamps.includes(id))S.progress.stamps.push(id);
 if(!['aventura','aventura2'].includes(id)&&!S.progress.completedMissions.includes(id))S.progress.completedMissions.push(id);save()}
const TOTAL_CARIMBOS=CARIMBOS.length;
const chips=m=>`<div class="meta"><span class="chip">⏱ ${m.min} min</span><span class="chip">${m.idade}</span><span class="chip coral">${esc(m.clima)}</span><span class="chip gold">${esc(m.bagunca)}</span>${m.bonus?'<span class="badge">Bônus</span>':''}${feita(m.id)?'<span class="chip">★ Carimbada</span>':''}</div>`;
const cardMissao=m=>`<a class="card mission-card" href="#/missao/${m.id}">${m.img?`<img src="${m.img}" alt="Ilustração de ${esc(m.titulo)}" loading="lazy">`:''}<div class="mission-body"><h3>${esc(m.titulo)}</h3>${chips(m)}<p>${esc(m.objetivo||m.fala)}</p></div></a>`;
const cardHistoria=h=>`<a class="card mission-card" href="#/historia/${h.id}"><img src="${h.img}" alt="Ilustração da história ${esc(h.titulo)}" loading="lazy"><div class="mission-body"><span class="badge">${esc(h.tema)} · ${h.min} min</span><h3 style="margin-top:8px">${esc(h.titulo)}</h3><p>${esc(h.resumo)}</p>${S.progress.storiesRead.includes(h.id)?'<p class="small">★ Já lida juntinhos</p>':''}</div></a>`;
const lume=txt=>`<div class="lume"><div class="star" aria-hidden="true">⭐</div><p style="margin:0"><strong>Lume:</strong> ${txt}</p></div>`;
const AVS={
 aventura:{dados:AVENTURA,img:'assets/mapa.webp',rota:'Sofá → livro → cozinha → cama → planta → baú',
  esconderijos:['Sofá · atrás da almofada','Livro · entre as páginas','Cozinha · fruteira ou mesa','Cama · debaixo do travesseiro','Planta · pertinho do vaso','Baú · debaixo da mesa'],
  certTitulo:'Explorador da Estrela Perdida',certTexto:'seguiu todas as pistas, atravessou a casa inteira e encontrou a Chave da Estrela.',
  status:'adventureStatus',step:'adventureStep',fim:'adventureFinishedAt',stamp:'aventura'},
 aventura2:{dados:AVENTURA2,img:'assets/aventura2.webp',rota:'Porta → janela → espelho → guarda-roupa → mesa de estudo → cortina → baú',
  esconderijos:['Porta de entrada · lado de dentro','Janela · pertinho do vidro','Banheiro · só no espelho','Guarda-roupa · lado de fora','Cadeira ou mesa de estudo','Cortina ou varanda · com adulto'],
  certTitulo:AVENTURA2.certificado?.titulo||'Guardião das Sete Portas',
  certTexto:AVENTURA2.certificado?.texto||'abriu as sete portas da casa e encontrou o Baú das Sete Luzes.',
  status:'adventure2Status',step:'adventure2Step',fim:'adventure2FinishedAt',stamp:'aventura2'}
};
const cardAventura=id=>{const a=AVS[id];const st=S.progress[a.status];
 return `<a class="card mission-card" href="#/${id}"><img src="${a.img}" alt="Ilustração de ${esc(a.dados.titulo)}" loading="lazy"><div class="mission-body">
 <span class="badge">45 minutos · 6 pistas${st==='finished'?' · concluída ★':st==='playing'?' · em andamento':''}</span>
 <h3 style="margin-top:8px">${esc(a.dados.titulo)}</h3><p>${a.rota}. Preparo, falas, dicas e respostas só suas.</p></div></a>`};

function viewInicio(){
 const emAndamento=['aventura','aventura2'].find(id=>['playing','preparing'].includes(S.progress[AVS[id].status]));
 return `<section class="hero"><img src="assets/casa.webp" alt="Família seguindo pistas pela sala de casa, com baú do tesouro">
 <div class="hero-body"><div class="eyebrow">Criança fora da tela · você conduz</div>
 <h1>Uma tarde resolvida, sem inventar nada.</h1>
 <p class="lead">2 aventuras completas, 7 histórias prontas e 20 atividades fora do celular. Você prepara, ${esc(nome())} brinca longe da tela.</p>
 ${lume('Oi! Eu sou a Lume. Escolha uma missão e eu te entrego as falas prontas.')}
 <a class="cta" href="#/agora">★ O que fazemos agora?</a>
 ${emAndamento?`<p><a class="cta secondary" href="#/${emAndamento}">Continuar ${esc(AVS[emAndamento].dados.titulo)} · pista ${Math.min(S.progress[AVS[emAndamento].step]+1,6)} de 6</a></p>`:''}
 </div></section>
 <h2>Como está o dia aí?</h2><div class="grid">${ATALHOS.map(a=>`<a class="card" href="#/atalho/${a.id}"><div class="icon">${a.icon}</div><h3>${a.nome}</h3><p>${a.desc}</p></a>`).join('')}</div>
 <h2>As 2 aventuras completas</h2><div style="display:grid;gap:14px">${cardAventura('aventura')}${cardAventura('aventura2')}</div>
 <h2>Explorar por categoria</h2><div class="grid">
 ${CATEGORIAS.map(c=>`<a class="card" href="#/categoria/${c.id}"><div class="icon">${c.icon}</div><h3>${c.nome}</h3><p>${c.desc}</p></a>`).join('')}
 <a class="card" href="#/passaporte"><div class="icon">🎖️</div><h3>Passaporte</h3><p>${S.progress.stamps.length} de ${TOTAL_CARIMBOS} carimbos</p></a></div>
 <h2>Histórias prontas para ler</h2><div style="display:grid;gap:14px">${HISTORIAS.slice(0,3).map(cardHistoria).join('')}</div>
 <p><a class="cta ghost" href="#/categoria/historias">Ver as 7 histórias</a></p>
 <h2>Feito para ser seguro</h2><div class="card">
 <p>✅ Nada de esconder em fogão, tomada, produto de limpeza ou lugar alto.</p>
 <p>✅ Tesoura, recortes e cozinha sempre com o adulto.</p>
 <p>✅ A criança não precisa de celular: a tela fica na sua mão.</p>
 <p><a href="#/pais"><strong>Ver a área dos pais →</strong></a></p></div>`;
}
function viewAgora(){
 return `<a class="back" href="#/inicio">← Voltar</a><h1>O que fazemos agora?</h1>
 <p class="lead">Escolha pela situação real. Eu mostro só o que cabe no seu dia.</p>
 <div class="grid">${ATALHOS.map(a=>`<a class="card" href="#/atalho/${a.id}"><div class="icon">${a.icon}</div><h3>${a.nome}</h3><p>${a.desc}</p></a>`).join('')}</div>
 <p style="margin-top:18px"><a class="cta ghost" href="#/explorar">Buscar e filtrar as 20 atividades</a></p>`;
}
function listaAtalho(id){
 if(id==='10min')return TODAS.filter(m=>m.min<=10);
 if(id==='historia')return TODAS.filter(m=>m.tags.includes('historia'));
 if(id==='construir')return TODAS.filter(m=>m.cat==='construir');
 if(id==='sem-material')return TODAS.filter(m=>m.materialTipo==='sem-material');
 if(id==='energia')return TODAS.filter(m=>m.energia==='gastar'||m.tags.includes('energia'));
 if(id==='acalmar')return TODAS.filter(m=>m.energia==='acalmar'||m.tags.includes('acalmar'));
 return TODAS.filter(m=>m.tags.includes(id));
}
function viewAtalho(id){
 const a=ATALHOS.find(x=>x.id===id)||ATALHOS[0];const lista=listaAtalho(id);
 return `<a class="back" href="#/agora">← Voltar</a><h1>${a.icon} ${a.nome}</h1>
 ${id==='historia'?`<div style="display:grid;gap:14px">${HISTORIAS.map(cardHistoria).join('')}</div><h2>Missões com história e roteiro</h2>`:''}
 <div style="display:grid;gap:14px">${lista.map(cardMissao).join('')||'<p>Nada aqui ainda.</p>'}</div>`;
}
function aplicarFiltros(){
 const norm=t=>String(t).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 const q=norm(filtros.q.trim());
 return TODAS.filter(m=>
  (!q||norm(m.titulo+' '+m.objetivo+' '+m.materiais+' '+m.clima).includes(q))&&
  (!filtros.idade||(+filtros.idade>=m.idadeMin&&+filtros.idade<=m.idadeMax))&&
  (!filtros.tempo||m.min<=+filtros.tempo)&&
  (!filtros.material||m.materialTipo===filtros.material)&&
  (!filtros.local||m.local===filtros.local||m.local==='ambos')&&
  (!filtros.energia||m.energia===filtros.energia)&&
  (!filtros.cat||m.cat===filtros.cat));
}
const sel=(id,label,opts)=>`<div><label for="f-${id}">${label}</label>
 <select id="f-${id}" data-filtro="${id}"><option value="">Todas</option>
 ${opts.map(([v,t])=>`<option value="${v}" ${filtros[id]===String(v)?'selected':''}>${t}</option>`).join('')}</select></div>`;
function viewExplorar(){
 const lista=aplicarFiltros();
 return `<h1>Explorar</h1><p class="lead">2 aventuras, 7 histórias e 20 atividades. Busque ou filtre pelo seu dia.</p>
 <div class="grid">${CATEGORIAS.map(c=>`<a class="card" href="#/categoria/${c.id}"><div class="icon">${c.icon}</div><h3>${c.nome}</h3><p>${c.desc}</p></a>`).join('')}</div>
 <h2>Buscar atividades</h2>
 <label for="busca">Buscar por nome, material ou clima</label>
 <input id="busca" type="search" placeholder="Ex.: robô, vulcão, almofada…" value="${esc(filtros.q)}" autocomplete="off">
 <div class="filtros">
 ${sel('cat','Categoria',CATEGORIAS.filter(c=>!['aventuras','historias'].includes(c.id)).map(c=>[c.id,c.nome]))}
 ${sel('idade','Idade da criança',[6,7,8,9,10].map(a=>[a,a+' anos']))}
 ${sel('tempo','Tempo que tenho',[[10,'Até 10 min'],[15,'Até 15 min'],[20,'Até 20 min'],[45,'Até 45 min']])}
 ${sel('material','Material',[['sem-material','Sem material'],['casa','Coisas de casa'],['sucata','Sucata e papelão'],['cozinha','Cozinha']])}
 ${sel('local','Onde',[['dentro','Dentro de casa'],['fora','Fora de casa']])}
 ${sel('energia','Energia',[['gastar','Gastar energia'],['acalmar','Acalmar'],['neutra','Neutro']])}
 </div>
 <p class="small" id="resultado">${lista.length} ${lista.length===1?'atividade encontrada':'atividades encontradas'}</p>
 <div style="display:grid;gap:14px" id="listaAtividades">${lista.map(cardMissao).join('')||'<div class="card"><p>Nada com esses filtros. Tire um filtro e tente de novo.</p></div>'}</div>
 <p><button class="cta ghost" data-action="limpar-filtros">Limpar busca e filtros</button></p>`;
}
function viewCategoria(id){
 const c=CATEGORIAS.find(x=>x.id===id)||CATEGORIAS[0];
 if(id==='aventuras')return `<a class="back" href="#/explorar">← Explorar</a><h1>🗺️ Aventuras</h1>
  <div style="display:grid;gap:14px">${cardAventura('aventura')}${cardAventura('aventura2')}</div>`;
 if(id==='historias')return `<a class="back" href="#/explorar">← Explorar</a><h1>📖 Histórias</h1>
  <p class="lead">7 histórias completas, com pausas e perguntas prontas. Você só lê.</p>
  <div style="display:grid;gap:14px">${HISTORIAS.map(cardHistoria).join('')}</div>`;
 const lista=TODAS.filter(m=>m.cat===id);
 return `<a class="back" href="#/explorar">← Explorar</a><h1>${c.icon} ${c.nome}</h1><p class="lead">${c.desc} · ${lista.length} ${lista.length===1?'atividade':'atividades'}</p>
 <div style="display:grid;gap:14px">${lista.map(cardMissao).join('')}</div>`;
}
function extraHTML(m){
 if(!m.extra)return '';
 if(m.extra.tipo==='historia')return `<h2>${m.extra.titulo}</h2><div class="card"><p>“${HISTORIA_LUME.titulo}” — história completa com pausas e perguntas prontas.</p><a class="cta secondary" href="#/historia/lume">Ler a história agora</a></div>`;
 if(m.extra.tipo==='menu')return `<h2>${esc(m.extra.titulo)}</h2><table><tr><th>Prato</th><th>Como fazer</th></tr>${(m.extra.linhas||[]).map(l=>`<tr><td><strong>${esc(l[0])}</strong></td><td>${esc(l[1])}</td></tr>`).join('')}</table>
  ${(m.extra.falas||[]).length?`<h2>Falas prontas</h2>${m.extra.falas.map(f=>`<div class="fala">${esc(f)}</div>`).join('')}`:''}
  ${(m.extra.itens||[]).length?`<div class="card">${m.extra.itens.map(i=>`<p>${esc(comNome(i))}</p>`).join('')}</div>`:''}`;
 return `<h2>${esc(m.extra.titulo)}</h2><div class="card">${(m.extra.itens||[]).map(i=>`<p>${esc(comNome(i))}</p>`).join('')}</div>`;
}
function viewMissao(id){
 const m=missao(id);if(!m)return viewExplorar();
 const carimbo=CARIMBOS.find(c=>c.id===m.id);
 return `<a class="back" href="#/explorar">← Explorar</a>
 ${m.img?`<section class="hero"><img src="${m.img}" alt="Ilustração de ${esc(m.titulo)}"></section>`:''}
 <h1>${esc(m.titulo)}</h1>${chips(m)}
 ${m.objetivo?`<div class="card"><h3>🎯 Objetivo</h3><p>${esc(m.objetivo)}</p></div>`:''}
 <div class="card" style="margin-top:12px"><h3>🧺 Materiais</h3><p>${esc(m.materiais)}</p></div>
 <h2>Fale assim para começar</h2><div class="fala">“${esc(comNome(m.fala))}”</div>
 <h2>Como conduzir</h2><ol class="steps">${m.passos.map(p=>`<li>${esc(comNome(p))}</li>`).join('')}</ol>
 ${extraHTML(m)}
 <h2>Se travar</h2><div class="card"><p>${esc(comNome(m.dica))}</p></div>
 <h2>Segurança</h2><div class="card"><p>🛡️ ${esc(m.seguranca)}</p><p><strong>Variação:</strong> ${esc(m.variacao)}</p></div>
 ${m.imprimivel?`<h2>Folha para imprimir</h2><div class="card"><p>${esc(comNome(m.imprimivel))}</p><p><a href="#/imprimir"><strong>Imprimir folhas →</strong></a></p></div>`:''}
 <h2>Para encerrar</h2><div class="fala">${esc(comNome(m.fim))}</div>
 <button class="cta" data-action="carimbar" data-id="${m.id}">${feita(m.id)?'★ Carimbo já conquistado':'🎖 Carimbar passaporte'}${carimbo?' · '+esc(carimbo.nome):''}</button>`;
}
function viewHistoria(id){
 const h=HISTORIAS.find(x=>x.id===id)||HISTORIAS[0];
 if(storyId!==h.id){storyId=h.id;storyIdx=0}
 const total=h.partes.length;const parte=h.partes[Math.min(storyIdx,total-1)];
 const fim=storyIdx>=total-1;
 return `<a class="back" href="#/categoria/historias">← Histórias</a>
 <section class="hero"><img src="${h.img}" alt="Ilustração da história ${esc(h.titulo)}"></section>
 <div class="eyebrow" style="margin-top:14px">História pronta · ${esc(h.tema)} · você só lê</div>
 <h1>${esc(h.titulo)}</h1>
 <p class="small">Parte ${Math.min(storyIdx+1,total)} de ${total}</p>
 <div class="progress" aria-hidden="true"><i style="width:${((storyIdx+1)/total)*100}%"></i></div>
 <div class="story" style="margin-top:16px">${typeof parte==='string'?`<p>${esc(comNome(parte))}</p>`:`<div class="pause">⏸️ <strong>Pausa:</strong> ${esc(comNome(parte.pausa))}</div>`}
 ${fim?'<p style="text-align:center;font-size:28px">⭐ fim ⭐</p>':''}</div>
 <div class="row" style="margin-top:16px">
 <button class="cta ghost" data-action="story-prev" ${storyIdx===0?'disabled':''}>← Anterior</button>
 ${fim?`<button class="cta" data-action="story-restart">Ler de novo</button>`:`<button class="cta" data-action="story-next">Continuar →</button>`}
 </div>
 ${fim?`<p><button class="cta secondary" data-action="story-done" data-id="${h.id}">★ Marcar como lida juntinhos</button></p>
 <p><a class="cta ghost" href="#/categoria/historias">Escolher outra história</a></p>`:''}`;
}
function viewAventura(id){
 const a=AVS[id],d=a.dados,st=S.progress[a.status];
 if(st==='finished')return viewCertificado(id);
 if(st==='playing'){
  const i=Math.min(S.progress[a.step],5);const p=d.pistas[i];
  return `<a class="back" href="#/inicio">← Pausar e voltar</a>
  <div class="eyebrow">${esc(d.titulo)}</div><h1>Pista ${i+1} de 6 · ${esc(p.titulo)}</h1>
  <div class="progress"><i style="width:${((i+1)/6)*100}%"></i></div>
  <p class="small">Rota: ${a.rota}</p>
  <div class="card"><p>${esc(comNome(p.entrega))}</p></div>
  <div class="pista">“${esc(comNome(p.texto))}”</div>
  ${p.extra?`<div class="card"><p>${esc(comNome(p.extra))}</p></div>`:''}
  <div id="dicas"></div><div id="resposta"></div>
  <p><button class="cta ghost" data-action="dica" data-av="${id}" data-i="${i}">💡 Preciso de uma dica</button></p>
  <p><button class="cta ghost" data-action="resposta" data-av="${id}" data-i="${i}">🔒 Ver resposta (só adulto)</button></p>
  ${p.fala?`<div class="fala">Fale assim: “${esc(comNome(p.fala))}”</div>`:''}
  <button class="cta" data-action="achou" data-av="${id}">${i<5?'Achou! Próxima pista →':'Abriu o baú! 🎉'}</button>`;
 }
 const p=S.profile;
 return `<a class="back" href="#/inicio">← Voltar</a>
 <section class="hero"><img src="${a.img}" alt="Ilustração de ${esc(d.titulo)}">
 <div class="hero-body"><span class="badge">Preparo 15 min · brincadeira 45 min</span>
 <h1>${esc(d.titulo)}</h1><p class="lead">${esc(comNome(d.abertura))}</p></div></section>
 <h2>Personalize para a sua casa</h2>
 <form id="perfil" data-av="${id}">
 <label for="nome">Nome da criança (opcional)</label>
 <input id="nome" maxlength="40" value="${esc(p.childName)}" placeholder="Ex.: Miguel" autocomplete="off">
 <label for="idade">Idade</label>
 <select id="idade">${[6,7,8,9,10].map(x=>`<option ${p.age===x?'selected':''}>${x}</option>`).join('')}</select>
 <label for="tempo">Tempo da aventura</label>
 <select id="tempo"><option value="20" ${p.minutes===20?'selected':''}>20 min · Rapidinha</option>
 <option value="45" ${p.minutes===45?'selected':''}>45 min · Completa</option>
 <option value="60" ${p.minutes===60?'selected':''}>60 min · Sem pressa</option></select>
 <label>O que você tem em casa</label>
 <div class="checks">${['Papel e lápis','Almofadas','Copos','Caixa de papelão','Lanterna','Fita adesiva','Bolinha'].map(m=>
  `<label><input type="checkbox" name="material" value="${m}" ${p.materials.includes(m)?'checked':''}>${m}</label>`).join('')}</div>
 <label>Confira os 6 esconderijos</label>
 <div class="checks">${a.esconderijos.map(m=>
  `<label><input type="checkbox" name="hideout" value="${esc(m)}" ${p.hideouts.includes(m)?'checked':''}>${esc(m)}</label>`).join('')}</div>
 <p class="small">Dois filhos: um lê, o outro procura, trocando a cada pista. Sem um dos lugares? Use o canto mais parecido e ajuste uma palavra da pista ao ler.</p>
 <button class="cta" type="submit">Salvar e ver o preparo →</button></form>
 <div id="preparo"></div>`;
}
function preparoHTML(id){
 const a=AVS[id],d=a.dados;
 return `<h2>Preparo · 15 minutos</h2><ol class="steps">${d.preparo.map(p=>`<li>${esc(comNome(p))}</li>`).join('')}</ol>
 <div class="card"><h3>🎁 Tesouro e vale</h3><p>O tesouro não precisa custar nada: escolher o jantar, ficar 15 minutos a mais acordada, um vale-passeio ou conduzir a próxima aventura.</p>
 <div class="fala">${esc(comNome(d.vale))}</div></div>
 <h2>História de abertura</h2><div class="card"><p>${esc(comNome(d.abertura))}</p></div>
 <h2>Fala de abertura</h2><div class="fala">“${esc(comNome(d.falaInicial))}”</div>
 <p>Espere o “sim”. Entregue a Pista 1 dobrada, com solenidade. As 3 regras do guardião: nunca entregue a resposta; comemore cada pista; ande atrás, não na frente.</p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir as pistas</a></p>
 <button class="cta" data-action="comecar" data-av="${id}">Começar a aventura ★</button>`;
}
function viewCertificado(id){
 const a=AVS[id||'aventura'],d=a.dados;
 const data=S.progress[a.fim]?new Date(S.progress[a.fim]).toLocaleDateString('pt-BR'):'';
 return `<div class="eyebrow" style="text-align:center">${esc(d.titulo)} · concluída</div>
 <h1 style="text-align:center">Parabéns, ${esc(nome())}! 🎉</h1>
 <div class="cert"><div style="font-size:44px">⭐⭐⭐</div>
 <div class="eyebrow">Certificado oficial</div><h2 style="margin:8px 0">${esc(comNome(a.certTitulo))}</h2>
 ${/^Certificamos/.test(a.certTexto)?`<div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto).replace(/^Certificamos que\s+\S+\s*/,'').replace(/\s*Data:.*$/,''))}</p>`:`<p>Este certificado prova que</p><div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto))}</p>`}
 ${data?`<p class="small">Data da aventura: ${data}</p>`:''}
 <p class="small">Assinatura do guardião da aventura: ______________________</p></div>
 <h2>Celebração</h2><div class="card">${d.celebracao.map(c=>`<p>${esc(comNome(c))}</p>`).join('')}</div>
 <p><a class="cta" href="#/passaporte">Ver passaporte 🎖</a></p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir certificado e folhas</a></p>
 <p><button class="cta ghost" data-action="rejogar" data-av="${id||'aventura'}">Jogar de novo</button></p>`;
}
function viewPassaporte(){
 const n=S.progress.stamps.length;
 return `<h1>🎖 Passaporte do Explorador</h1>
 <section class="hero"><img src="assets/casa.webp" alt="Família com o baú do tesouro"><div class="hero-body">
 <h3>${esc(nome())} · ${S.profile.age} anos</h3><p>${n} de ${TOTAL_CARIMBOS} carimbos · ${S.progress.storiesRead.length} de ${HISTORIAS.length} histórias lidas</p>
 <div class="progress"><i style="width:${(n/TOTAL_CARIMBOS)*100}%"></i></div></div></section>
 <h2>Carimbos</h2><div class="stamps">${CARIMBOS.map(c=>{
  const done=S.progress.stamps.includes(c.id);
  return `<div class="stamp ${done?'done':''}"><div class="big">${done?c.icon:'☆'}</div><strong>${esc(c.nome)}</strong><p class="small">${done?'Conquistado ★':'Ainda não'}</p></div>`}).join('')}</div>
 <p style="margin-top:18px"><a class="cta secondary" href="#/certificado/aventura">Certificado da Estrela Perdida</a></p>
 <p><a class="cta secondary" href="#/certificado/aventura2">Certificado das Sete Portas</a></p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir passaporte e folhas</a></p>`;
}
function viewPais(){
 const n=S.progress.stamps.length;
 const estado=id=>({not_started:'ainda não começou',preparing:'em preparo',playing:`em andamento · pista ${Math.min(S.progress[AVS[id].step]+1,6)} de 6`,finished:'concluída ★'}[S.progress[AVS[id].status]]);
 return `<h1>Área dos pais</h1><p class="lead">Você conduz, a criança brinca longe da tela. Progresso: <strong>${n} de ${TOTAL_CARIMBOS} carimbos</strong> · ${S.progress.storiesRead.length} de ${HISTORIAS.length} histórias lidas.</p>
 <div class="grid">
 <a class="card" href="#/aventura"><div class="icon">🗺️</div><h3>A Chave da Estrela Perdida</h3><p>${estado('aventura')}</p></a>
 <a class="card" href="#/aventura2"><div class="icon">🚪</div><h3>O Mapa das Sete Portas</h3><p>${estado('aventura2')}</p></a>
 <a class="card" href="#/imprimir"><div class="icon">🖨️</div><h3>Imprimir folhas</h3><p>Pistas, mapas, passaporte e certificados</p></a>
 <a class="card" href="assets/guia-dos-pais.pdf" download><div class="icon">📕</div><h3>Guia dos Pais em PDF</h3><p>Combo completo · baixe para ler no celular</p></a>
 <a class="card" href="#/passaporte"><div class="icon">🎖️</div><h3>Passaporte</h3><p>Carimbos e certificados</p></a>
 <a class="card" href="#/explorar"><div class="icon">🧭</div><h3>Buscar atividades</h3><p>Idade, tempo, material e energia</p></a></div>
 ${['aventura','aventura2'].map(id=>`<h2>Respostas · ${esc(AVS[id].dados.titulo)} (só adulto)</h2>
 <div class="secret">${AVS[id].dados.pistas.map((p,i)=>`<p><strong>Pista ${i+1} · ${esc(p.titulo)}:</strong> ${esc(comNome(p.resposta))}</p>`).join('')}</div>`).join('')}
 <h2>Como funciona</h2><div class="card">
 <p>1. Escolha aventura, história ou atividade. 2. Siga um passo de cada vez. 3. Use as dicas só se a criança travar. 4. No final, carimbe o passaporte.</p>
 <p>Não imprima o guia inteiro: só as folhas da criança. Sem impressora, copie cada pista à mão num papel dobrado.</p>
 <p class="small">O progresso fica salvo neste aparelho, no navegador. Sem conta, sem senha.</p></div>
 <h2>Recomeçar</h2><div id="resetArea"><button class="cta ghost" data-action="reset1">Recomeçar do zero</button></div>`;
}
function folhasAventura(id){
 const a=AVS[id],d=a.dados;
 return `<section class="print-sheet"><h2>Pistas para recortar · ${esc(d.titulo)}</h2>
 <p>Recorte, dobre cada pista ao meio e esconda na ordem do guia. A Pista 1 você entrega na mão. Desenhe uma estrela no verso de cada uma.</p>
 <div class="clue-grid">${d.pistas.map((p,i)=>`<div class="clue"><strong>Pista ${i+1}</strong><br>“${esc(comNome(p.texto))}”</div>`).join('')}</div></section>
 <section class="print-sheet"><h2>Meu mapa de explorador · ${esc(d.titulo)}</h2>
 <p>Desenhe a sua casa e trace o caminho: ${a.rota}. X = o tesouro.</p>
 <div style="border:2px dashed #cbb27f;border-radius:16px;height:260px;display:grid;place-items:center;color:#999">Desenhe aqui</div>
 <h3 style="margin-top:16px">Checklist do explorador</h3>
 <p>${d.pistas.map((p,i)=>`☐ Achei a pista ${i+1} · ${esc(p.titulo)}`).join('<br>')}</p>
 <p>Nome do explorador: ${esc(nome())}</p></section>
 <section class="print-sheet"><div class="cert"><div style="font-size:40px">⭐⭐⭐</div>
 <div class="eyebrow">Certificado oficial</div><h2>${esc(comNome(a.certTitulo))}</h2>
 ${/^Certificamos/.test(a.certTexto)?`<div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto).replace(/^Certificamos que\s+\S+\s*/,'').replace(/\s*Data:.*$/,''))}</p>`:`<p>Este certificado prova que</p><div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto))}</p>`}
 <p class="small">Data: ____________ &nbsp; Assinatura do guardião: ____________</p></div></section>`;
}
function viewImprimir(){
 return `<a class="back no-print" href="#/pais">← Área dos pais</a>
 <h1 class="no-print">Folhas para imprimir</h1>
 <p class="lead no-print">Imprima só o que precisar: pistas das 2 aventuras, mapas, passaporte, certificados e folhas das atividades.</p>
 <p class="no-print"><button class="cta" data-action="print">🖨️ Imprimir estas folhas</button></p>
 <p class="no-print"><a class="cta secondary" href="assets/guia-dos-pais.pdf" download>⬇ Baixar Guia dos Pais (PDF)</a></p>
 ${folhasAventura('aventura')}${folhasAventura('aventura2')}
 <section class="print-sheet"><h2>Passaporte do Explorador</h2>
 <p>Nome: ${esc(nome())} · Idade: ${S.profile.age} · Casa-base (cidade): ____________</p>
 <div class="stamps">${CARIMBOS.map(c=>`<div class="stamp ${S.progress.stamps.includes(c.id)?'done':''}"><div class="big">${S.progress.stamps.includes(c.id)?c.icon:'☆'}</div><strong>${esc(c.nome)}</strong></div>`).join('')}</div></section>
 <section class="print-sheet"><h2>Folhas das atividades</h2>
 ${TODAS.filter(m=>m.imprimivel).map(m=>`<p><strong>${esc(m.titulo)}</strong><br>${esc(comNome(m.imprimivel))}</p>`).join('')}</section>
 <section class="print-sheet"><h2>Atividades · resumo rápido</h2>
 ${TODAS.map(m=>`<p><strong>${esc(m.titulo)}</strong> · ${m.min} min · ${esc(m.materiais)}<br>Fale assim: “${esc(comNome(m.fala))}”</p>`).join('')}</section>`;
}
function render(manterScroll){
 const hash=location.hash.replace(/^#\//,'')||'inicio';
 const [rota,param]=hash.split('/');
 let html='',nav=rota;
 if(rota==='inicio'||rota==='')html=viewInicio();
 else if(rota==='agora'){html=viewAgora();nav='explorar'}
 else if(rota==='atalho'){html=viewAtalho(param);nav='explorar'}
 else if(rota==='explorar')html=viewExplorar();
 else if(rota==='categoria'){html=viewCategoria(param);nav='explorar'}
 else if(rota==='missao'){html=viewMissao(param);nav='explorar'}
 else if(rota==='historia')html=viewHistoria(param);
 else if(rota==='aventura'||rota==='aventura2'){html=viewAventura(rota);nav='inicio'}
 else if(rota==='certificado'){html=viewCertificado(param);nav='passaporte'}
 else if(rota==='passaporte')html=viewPassaporte();
 else if(rota==='pais')html=viewPais();
 else if(rota==='imprimir'){html=viewImprimir();nav='pais'}
 else html=viewInicio();
 $('#app').innerHTML=html;
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===nav));
 $('#topPass').textContent=`★ ${S.progress.stamps.length}/${TOTAL_CARIMBOS}`;
 if(!manterScroll)window.scrollTo(0,0);
 const form=$('#perfil');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();const id=form.dataset.av;
  S.profile.childName=$('#nome').value.trim().slice(0,40);
  S.profile.age=+$('#idade').value;S.profile.minutes=+$('#tempo').value;
  S.profile.materials=[...form.querySelectorAll('[name=material]:checked')].map(x=>x.value);
  S.profile.hideouts=[...form.querySelectorAll('[name=hideout]:checked')].map(x=>x.value);
  if(S.progress[AVS[id].status]==='not_started')S.progress[AVS[id].status]='preparing';
  save();$('#preparo').innerHTML=preparoHTML(id);
  $('#preparo').scrollIntoView({behavior:'smooth'});toast('Personalização salva neste aparelho ★')});
 const busca=$('#busca');
 if(busca)busca.addEventListener('input',()=>{filtros.q=busca.value;atualizarLista()});
 document.querySelectorAll('[data-filtro]').forEach(s=>s.addEventListener('change',()=>{
  filtros[s.dataset.filtro]=s.value;atualizarLista()}));
}
function atualizarLista(){
 const lista=aplicarFiltros();const box=$('#listaAtividades');if(!box)return;
 box.innerHTML=lista.map(cardMissao).join('')||'<div class="card"><p>Nada com esses filtros. Tire um filtro e tente de novo.</p></div>';
 $('#resultado').textContent=`${lista.length} ${lista.length===1?'atividade encontrada':'atividades encontradas'}`;
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action,av=b.dataset.av;
 if(a==='carimbar'){carimbar(b.dataset.id);toast('Carimbo conquistado! 🎖');location.hash='#/passaporte'}
 if(a==='limpar-filtros'){filtros={q:'',idade:'',tempo:'',material:'',local:'',energia:'',cat:''};render(true)}
 if(a==='story-next'){storyIdx++;render()}
 if(a==='story-prev'){storyIdx=Math.max(0,storyIdx-1);render()}
 if(a==='story-restart'){storyIdx=0;render()}
 if(a==='story-done'){if(!S.progress.storiesRead.includes(b.dataset.id))S.progress.storiesRead.push(b.dataset.id);save();toast('História lida juntinhos ★');location.hash='#/categoria/historias'}
 if(a==='comecar'){S.progress[AVS[av].status]='playing';S.progress[AVS[av].step]=0;save();render();toast('Missão aceita, explorador! ★')}
 if(a==='achou'){const i=S.progress[AVS[av].step];
  if(i>=5){S.progress[AVS[av].status]='finished';S.progress[AVS[av].fim]=new Date().toISOString();carimbar(AVS[av].stamp);save();location.hash='#/certificado/'+av}
  else{S.progress[AVS[av].step]=i+1;save();render();toast('Pista encontrada! ⭐')}}
 if(a==='rejogar'){S.progress[AVS[av].status]='not_started';S.progress[AVS[av].step]=0;save();location.hash='#/'+av;render()}
 if(a==='dica'){const p=AVS[av].dados.pistas[+b.dataset.i];const box=$('#dicas');
  const n=box.children.length;
  if(n<p.dicas.length)box.innerHTML+=`<div class="lume"><div class="star">💡</div><p style="margin:0">${esc(comNome(p.dicas[n]))}</p></div>`;
  else toast('Sem mais dicas: aponte com o olhar 😉')}
 if(a==='resposta'){const p=AVS[av].dados.pistas[+b.dataset.i];
  $('#resposta').innerHTML=`<div class="secret"><strong>Resposta só sua:</strong> ${esc(comNome(p.resposta))}</div>`}
 if(a==='print')window.print();
 if(a==='reset1'){$('#resetArea').innerHTML=`<div class="card"><p><strong>Tem certeza?</strong> Apaga nome, progresso e carimbos deste aparelho.</p>
  <div class="row"><button class="cta ghost" data-action="reset-cancel">Cancelar</button>
  <button class="cta" data-action="reset2">Apagar tudo</button></div></div>`}
 if(a==='reset-cancel')render();
 if(a==='reset2'){S=padrao();save();storyIdx=0;location.hash='#/inicio';render();toast('Tudo recomeçado ★')}
});
window.addEventListener('hashchange',()=>render());
render();
