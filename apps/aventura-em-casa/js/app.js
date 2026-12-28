/* Aventura em Casa — standalone, sem build. Estado em localStorage. */
const KEY='aventura-em-casa-v1';
const padrao=()=>({profile:{childName:'',age:8,minutes:45,materials:[],hideouts:[]},
 progress:{adventureStatus:'not_started',adventureStep:0,adventureFinishedAt:null,completedMissions:[],stamps:[]}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||padrao()}catch(e){S=padrao()}
if(!S.profile||!S.progress)S=padrao();
const save=()=>localStorage.setItem(KEY,JSON.stringify(S));
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nome=()=>S.profile.childName.trim()||'Explorador';
const missao=id=>TODAS.find(m=>m.id===id);
const feita=id=>S.progress.completedMissions.includes(id);
let storyIdx=0;
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function carimbar(id){if(!S.progress.stamps.includes(id))S.progress.stamps.push(id);
 if(id!=='aventura'&&!S.progress.completedMissions.includes(id))S.progress.completedMissions.push(id);save()}
const chips=m=>`<div class="meta"><span class="chip">⏱ ${m.min} min</span><span class="chip">${m.idade}</span><span class="chip coral">${esc(m.clima)}</span><span class="chip gold">${esc(m.bagunca)}</span>${m.bonus?'<span class="badge">Bônus do app</span>':''}${feita(m.id)?'<span class="chip">★ Carimbada</span>':''}</div>`;
const cardMissao=m=>`<a class="card mission-card" href="#/missao/${m.id}">${m.img?`<img src="${m.img}" alt="Ilustração de ${esc(m.titulo)}" loading="lazy">`:''}<div class="mission-body"><h3>${esc(m.titulo)}</h3>${chips(m)}<p>${esc(m.fala)}</p></div></a>`;
const lume=txt=>`<div class="lume"><div class="star" aria-hidden="true">⭐</div><p style="margin:0"><strong>Lume:</strong> ${txt}</p></div>`;

function viewInicio(){
 const emAndamento=S.progress.adventureStatus==='playing'||S.progress.adventureStatus==='preparing';
 return `<section class="hero"><img src="assets/casa.webp" alt="Família seguindo pistas pela sala de casa, com baú do tesouro">
 <div class="hero-body"><div class="eyebrow">Criança fora da tela · você conduz</div>
 <h1>Uma tarde resolvida, sem inventar nada.</h1>
 <p class="lead">Você prepara em 15 minutos. ${esc(nome())} brinca por 45 minutos longe da tela, seguindo pistas pela própria casa.</p>
 ${lume('Oi! Eu sou a Lume, irmã da Estrela Perdida. Escolha uma missão e eu te entrego as falas prontas.')}
 <a class="cta" href="#/agora">★ O que fazemos agora?</a>
 ${emAndamento?`<p><a class="cta secondary" href="#/aventura">Continuar a aventura · pista ${Math.min(S.progress.adventureStep+1,6)} de 6</a></p>`:''}
 </div></section>
 <h2>Como está o dia aí?</h2><div class="grid">${ATALHOS.map(a=>`<a class="card" href="#/atalho/${a.id}"><div class="icon">${a.icon}</div><h3>${a.nome}</h3><p>${a.desc}</p></a>`).join('')}</div>
 <h2>A aventura completa</h2>
 <a class="card mission-card" href="#/aventura"><img src="assets/mapa.webp" alt="Mapa ilustrado da casa com o caminho das pistas"><div class="mission-body">
 <span class="badge">45 minutos · 6 pistas</span><h3 style="margin-top:8px">A Chave da Estrela Perdida</h3>
 <p>Sofá → livro → cozinha → cama → planta → baú. Preparo, falas, dicas e respostas só suas.</p></div></a>
 <h2>Explorar por categoria</h2><div class="grid">
 ${CATEGORIAS.map(c=>`<a class="card" href="#/categoria/${c.id}"><div class="icon">${c.icon}</div><h3>${c.nome}</h3><p>${c.desc}</p></a>`).join('')}
 <a class="card" href="#/passaporte"><div class="icon">🎖️</div><h3>Passaporte</h3><p>${S.progress.stamps.length} de 11 carimbos</p></a></div>
 <h2>Destaque de construir</h2>${cardMissao(ROBO)}
 <h2>História para ler juntinhos</h2>
 <a class="card mission-card" href="#/historia"><img src="assets/forte.webp" alt="Família dentro do forte de lençóis"><div class="mission-body">
 <h3>A noite em que a Estrela Lume pediu abrigo</h3><p>Letra grande, pausas destacadas. Você só lê.</p></div></a>
 <h2>Feito para ser seguro</h2><div class="card">
 <p>✅ Nada de esconder em fogão, tomada, produto de limpeza ou lugar alto.</p>
 <p>✅ Tesoura e recortes sempre com o adulto.</p>
 <p>✅ A criança não precisa de celular: a tela fica na sua mão.</p>
 <p><a href="#/pais"><strong>Ver a área dos pais →</strong></a></p></div>`;
}
function viewAgora(){
 return `<a class="back" href="#/inicio">← Voltar</a><h1>O que fazemos agora?</h1>
 <p class="lead">Escolha pela situação real. Eu mostro só o que cabe no seu dia.</p>
 <div class="grid">${ATALHOS.map(a=>`<a class="card" href="#/atalho/${a.id}"><div class="icon">${a.icon}</div><h3>${a.nome}</h3><p>${a.desc}</p></a>`).join('')}</div>
 <p style="margin-top:18px"><a class="cta ghost" href="#/explorar">Ver tudo em Explorar</a></p>`;
}
function listaAtalho(id){
 if(id==='10min')return TODAS.filter(m=>m.min<=10);
 if(id==='historia')return [missao('forte'),missao('teatro')];
 if(id==='construir')return [ROBO,missao('torre'),missao('forte'),missao('ponte')];
 return TODAS.filter(m=>m.tags.includes(id));
}
function viewAtalho(id){
 const a=ATALHOS.find(x=>x.id===id)||ATALHOS[0];const lista=listaAtalho(id);
 return `<a class="back" href="#/agora">← Voltar</a><h1>${a.icon} ${a.nome}</h1>
 ${id==='historia'?`<a class="card mission-card" href="#/historia"><img src="assets/forte.webp" alt="Forte de lençóis"><div class="mission-body"><h3>A noite em que a Estrela Lume pediu abrigo</h3><p>História completa, pronta para ler.</p></div></a><h2>Missões com história e roteiro</h2>`:''}
 <div style="display:grid;gap:14px">${lista.map(cardMissao).join('')||'<p>Nada aqui ainda.</p>'}</div>`;
}
function viewExplorar(){
 return `<h1>Explorar</h1><p class="lead">Missões principais do Guia dos Pais, bônus do app e o robô exemplar.</p>
 <div class="grid">${CATEGORIAS.map(c=>`<a class="card" href="#/categoria/${c.id}"><div class="icon">${c.icon}</div><h3>${c.nome}</h3><p>${c.desc}</p></a>`).join('')}</div>
 <h2>Missões principais</h2><div style="display:grid;gap:14px">${MISSOES.map(cardMissao).join('')}</div>
 <h2>Bônus do app</h2><div style="display:grid;gap:14px">${BONUS.map(cardMissao).join('')}</div>
 <h2>Construir</h2>${cardMissao(ROBO)}`;
}
function viewCategoria(id){
 const c=CATEGORIAS.find(x=>x.id===id)||CATEGORIAS[0];let lista=[];
 if(id==='aventuras')return `<a class="back" href="#/explorar">← Explorar</a><h1>🗺️ Aventuras</h1>
  <a class="card mission-card" href="#/aventura"><img src="assets/mapa.webp" alt="Mapa da casa"><div class="mission-body"><h3>A Chave da Estrela Perdida</h3><p>45 minutos · 6 pistas · tesouro no final</p></div></a>
  <h2>Missões rápidas</h2><div style="display:grid;gap:14px">${MISSOES.map(cardMissao).join('')}</div>`;
 if(id==='ciencia')return `<a class="back" href="#/explorar">← Explorar</a><h1>🔭 Ciência</h1>
  ${lume('Estou preparando experimentos seguros para fazer em casa. Ainda não está pronto — prefiro te contar a verdade.')}
  <div class="card"><h3>Enquanto isso, que tal escutar como cientista?</h3><p>O Detetive dos Sons treina observação igualzinho.</p></div>
  <p>${cardMissao(missao('sons'))}</p>`;
 if(id==='historias')lista=[missao('forte'),missao('teatro')];
 else if(id==='construir')lista=[ROBO,missao('torre'),missao('ponte'),missao('forte')];
 else if(id==='arte')lista=[missao('correio'),missao('restaurante'),ROBO,missao('teatro')];
 else if(id==='movimento')lista=[missao('ponte'),missao('cores'),missao('quintal')];
 else if(id==='familia')lista=[missao('restaurante'),missao('correio'),missao('quintal'),missao('sons')];
 return `<a class="back" href="#/explorar">← Explorar</a><h1>${c.icon} ${c.nome}</h1><p class="lead">${c.desc}</p>
 ${id==='historias'?`<a class="card mission-card" href="#/historia"><img src="assets/forte.webp" alt="Forte de lençóis"><div class="mission-body"><h3>A noite em que a Estrela Lume pediu abrigo</h3><p>História completa pronta para ler.</p></div></a><h2>Missões com texto pronto</h2>`:''}
 <div style="display:grid;gap:14px">${lista.map(cardMissao).join('')}</div>`;
}
function extraHTML(m){
 if(!m.extra)return '';
 if(m.extra.tipo==='historia')return `<h2>${m.extra.titulo}</h2><div class="card"><p>“${HISTORIA_LUME.titulo}” — história completa com pausas e perguntas prontas.</p><a class="cta secondary" href="#/historia">Ler a história agora</a></div>`;
 if(m.extra.tipo==='menu')return `<h2>${m.extra.titulo}</h2><table><tr><th>Prato</th><th>Como “cozinhar” na sala</th></tr>${m.extra.linhas.map(l=>`<tr><td><strong>${l[0]}</strong></td><td>${l[1]}</td></tr>`).join('')}</table>
  <h2>Falas prontas</h2>${m.extra.falas.map(f=>`<div class="fala">${esc(f)}</div>`).join('')}`;
 return `<h2>${m.extra.titulo}</h2><div class="card">${m.extra.itens.map(i=>`<p>${esc(i)}</p>`).join('')}</div>`;
}
function viewMissao(id){
 const m=missao(id);if(!m)return viewExplorar();
 const carimbo=CARIMBOS.find(c=>c.id===m.id);
 return `<a class="back" href="#/explorar">← Explorar</a>
 ${m.img?`<section class="hero"><img src="${m.img}" alt="Ilustração de ${esc(m.titulo)}"></section>`:''}
 <h1>${esc(m.titulo)}</h1>${chips(m)}
 <div class="card"><h3>🧺 Materiais</h3><p>${esc(m.materiais)}</p></div>
 <h2>Fale assim para começar</h2><div class="fala">“${esc(m.fala)}”</div>
 <h2>Como conduzir</h2><ol class="steps">${m.passos.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>
 ${extraHTML(m)}
 <h2>Se travar</h2><div class="card"><p>${esc(m.dica)}</p></div>
 <h2>Segurança</h2><div class="card"><p>🛡️ ${esc(m.seguranca)}</p><p><strong>Variação:</strong> ${esc(m.variacao)}</p></div>
 <h2>Para encerrar</h2><div class="fala">${esc(m.fim)}</div>
 <button class="cta" data-action="carimbar" data-id="${m.id}">${feita(m.id)?'★ Carimbo já conquistado':'🎖 Carimbar passaporte'}${carimbo?' · '+esc(carimbo.nome):''}</button>`;
}
function viewHistoria(){
 const total=HISTORIA_LUME.partes.length;const parte=HISTORIA_LUME.partes[Math.min(storyIdx,total-1)];
 const fim=storyIdx>=total-1;
 return `<a class="back" href="#/inicio">← Voltar</a><div class="eyebrow">História pronta · você só lê</div>
 <h1>${HISTORIA_LUME.titulo}</h1>
 <p class="small">Parte ${Math.min(storyIdx+1,total)} de ${total}</p>
 <div class="progress" aria-hidden="true"><i style="width:${((storyIdx+1)/total)*100}%"></i></div>
 <div class="story" style="margin-top:16px">${typeof parte==='string'?`<p>${esc(parte)}</p>`:`<div class="pause">⏸️ <strong>Pausa:</strong> ${esc(parte.pausa)}</div>`}
 ${fim?'<p style="text-align:center;font-size:28px">⭐ toc, toc ⭐</p>':''}</div>
 <div class="row" style="margin-top:16px">
 <button class="cta ghost" data-action="story-prev" ${storyIdx===0?'disabled':''}>← Anterior</button>
 ${fim?`<button class="cta" data-action="story-restart">Ler de novo</button>`:`<button class="cta" data-action="story-next">Continuar →</button>`}
 </div>
 ${fim?`<p><a class="cta secondary" href="#/missao/forte">Fazer o Forte Relâmpago</a></p>`:''}`;
}
function viewAventura(){
 const st=S.progress.adventureStatus;
 if(st==='finished')return viewCertificado();
 if(st==='playing'){
  const i=Math.min(S.progress.adventureStep,5);const p=AVENTURA.pistas[i];
  return `<a class="back" href="#/inicio">← Pausar e voltar</a>
  <div class="eyebrow">A Chave da Estrela Perdida</div><h1>Pista ${i+1} de 6 · ${esc(p.titulo)}</h1>
  <div class="progress"><i style="width:${((i+1)/6)*100}%"></i></div>
  <p class="small">Rota: sofá → livro → cozinha → cama → planta → baú</p>
  <div class="card"><p>${esc(p.entrega)}</p></div>
  <div class="pista">“${esc(p.texto)}”</div>
  ${p.extra?`<div class="card"><p>${esc(p.extra)}</p></div>`:''}
  <div id="dicas"></div><div id="resposta"></div>
  <p><button class="cta ghost" data-action="dica" data-i="${i}">💡 Preciso de uma dica</button></p>
  <p><button class="cta ghost" data-action="resposta" data-i="${i}">🔒 Ver resposta (só adulto)</button></p>
  ${p.fala?`<div class="fala">Fale assim: “${esc(p.fala)}”</div>`:''}
  <button class="cta" data-action="achou">${i<5?'Achou! Próxima pista →':'Abriu o baú! 🎉'}</button>`;
 }
 const p=S.profile;
 return `<a class="back" href="#/inicio">← Voltar</a>
 <section class="hero"><img src="assets/mapa.webp" alt="Mapa ilustrado da casa com o caminho das pistas">
 <div class="hero-body"><span class="badge">Preparo 15 min · brincadeira 45 min</span>
 <h1>A Chave da Estrela Perdida</h1><p class="lead">${AVENTURA.abertura}</p></div></section>
 <h2>Personalize para a sua casa</h2>
 <form id="perfil">
 <label for="nome">Nome da criança (opcional)</label>
 <input id="nome" maxlength="40" value="${esc(p.childName)}" placeholder="Ex.: Miguel" autocomplete="off">
 <label for="idade">Idade</label>
 <select id="idade">${[6,7,8,9,10].map(a=>`<option ${p.age===a?'selected':''}>${a}</option>`).join('')}</select>
 <label for="tempo">Tempo da aventura</label>
 <select id="tempo"><option value="20" ${p.minutes===20?'selected':''}>20 min · Rapidinha</option>
 <option value="45" ${p.minutes===45?'selected':''}>45 min · Completa</option>
 <option value="60" ${p.minutes===60?'selected':''}>60 min · Sem pressa</option></select>
 <label>O que você tem em casa</label>
 <div class="checks">${['Papel e lápis','Almofadas','Copos','Caixa de papelão','Lanterna','Fita adesiva','Bolinha'].map(m=>
  `<label><input type="checkbox" name="material" value="${m}" ${p.materials.includes(m)?'checked':''}>${m}</label>`).join('')}</div>
 <label>Confira os 6 esconderijos</label>
 <div class="checks">${['Sofá · atrás da almofada','Livro · entre as páginas','Cozinha · fruteira ou mesa','Cama · debaixo do travesseiro','Planta · pertinho do vaso','Baú · debaixo da mesa'].map(m=>
  `<label><input type="checkbox" name="hideout" value="${m}" ${p.hideouts.includes(m)?'checked':''}>${m}</label>`).join('')}</div>
 <p class="small">Sem planta? Use a janela e troque “floresta verde” por “onde o sol entra”. Sem estante? Pilha de livros sobre a mesa. Dois filhos: um lê, o outro procura, trocando a cada pista.</p>
 <button class="cta" type="submit">Salvar e ver o preparo →</button></form>
 <div id="preparo"></div>`;
}
function preparoHTML(){
 return `<h2>Preparo · 15 minutos</h2><ol class="steps">${AVENTURA.preparo.map(p=>`<li>${esc(p)}</li>`).join('')}</ol>
 <div class="card"><h3>🎁 Escolha o tesouro</h3><p>O tesouro não precisa custar nada: escolher o jantar, ficar 15 minutos a mais acordada, um vale-passeio ou conduzir a próxima aventura.</p>
 <div class="fala">${esc(AVENTURA.vale)}</div></div>
 <h2>História de abertura</h2><div class="card"><p>${AVENTURA.abertura}</p></div>
 <h2>Fala de abertura</h2><div class="fala">“${AVENTURA.falaInicial}”</div>
 <p>Espere o “sim”. Entregue a Pista 1 dobrada, com solenidade. As 3 regras do guardião: nunca entregue a resposta; comemore cada pista; ande atrás, não na frente.</p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir as pistas</a></p>
 <button class="cta" data-action="comecar">Começar a aventura ★</button>`;
}
function viewCertificado(){
 const data=S.progress.adventureFinishedAt?new Date(S.progress.adventureFinishedAt).toLocaleDateString('pt-BR'):'';
 return `<div class="eyebrow" style="text-align:center">Chave da Estrela encontrada</div>
 <h1 style="text-align:center">Parabéns, ${esc(nome())}! 🎉</h1>
 <div class="cert"><div style="font-size:44px">⭐⭐⭐</div>
 <div class="eyebrow">Certificado oficial</div><h2 style="margin:8px 0">Explorador da Estrela Perdida</h2>
 <p>Este certificado prova que</p><div class="name">${esc(nome())}</div>
 <p>seguiu todas as pistas, atravessou a casa inteira e encontrou a Chave da Estrela.</p>
 ${data?`<p class="small">Data da aventura: ${data}</p>`:''}
 <p class="small">Assinatura do guardião da aventura: ______________________</p></div>
 <h2>Celebração</h2><div class="card">${AVENTURA.celebracao.map(c=>`<p>${esc(c)}</p>`).join('')}</div>
 <p><a class="cta" href="#/passaporte">Ver passaporte 🎖</a></p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir certificado e folhas</a></p>
 <p><button class="cta ghost" data-action="rejogar">Jogar de novo</button></p>`;
}
function viewPassaporte(){
 const n=S.progress.stamps.length;
 return `<h1>🎖 Passaporte do Explorador</h1>
 <section class="hero"><img src="assets/casa.webp" alt="Família com o baú do tesouro"><div class="hero-body">
 <h3>${esc(nome())} · ${S.profile.age} anos</h3><p>${n} de 11 carimbos conquistados</p>
 <div class="progress"><i style="width:${(n/11)*100}%"></i></div></div></section>
 <h2>Carimbos</h2><div class="stamps">${CARIMBOS.map(c=>{
  const done=S.progress.stamps.includes(c.id);
  return `<div class="stamp ${done?'done':''}"><div class="big">${done?c.icon:'☆'}</div><strong>${esc(c.nome)}</strong><p class="small">${done?'Conquistado ★':'Ainda não'}</p></div>`}).join('')}</div>
 <p style="margin-top:18px"><a class="cta secondary" href="#/certificado">Ver certificado</a></p>
 <p><a class="cta ghost" href="#/imprimir">🖨️ Imprimir passaporte e folhas</a></p>`;
}
function viewPais(){
 const n=S.progress.stamps.length;
 const estado={not_started:'Ainda não começou',preparing:'Em preparo',playing:`Em andamento · pista ${Math.min(S.progress.adventureStep+1,6)} de 6`,finished:'Concluída ★'}[S.progress.adventureStatus];
 return `<h1>Área dos pais</h1><p class="lead">Você conduz, a criança brinca longe da tela. Progresso: <strong>${n} de 11 carimbos</strong> · Aventura: ${estado}.</p>
 <div class="grid">
 <a class="card" href="#/aventura"><div class="icon">🗺️</div><h3>Preparar aventura</h3><p>Personalizar, esconder pistas e começar</p></a>
 <a class="card" href="#/imprimir"><div class="icon">🖨️</div><h3>Imprimir folhas</h3><p>Pistas, mapa, passaporte e certificado</p></a>
 <a class="card" href="assets/guia-dos-pais.pdf" download><div class="icon">📕</div><h3>Guia dos Pais em PDF</h3><p>19 páginas · baixe para ler no celular</p></a>
 <a class="card" href="#/passaporte"><div class="icon">🎖️</div><h3>Passaporte</h3><p>Carimbos e certificado</p></a></div>
 <h2>Respostas da aventura (só adulto)</h2>
 <div class="secret">${AVENTURA.pistas.map((p,i)=>`<p><strong>Pista ${i+1} · ${esc(p.titulo)}:</strong> ${esc(p.resposta)}</p>`).join('')}</div>
 <h2>Como funciona</h2><div class="card">
 <p>1. Abra a aventura e toque em começar. 2. Siga um passo de cada vez. 3. Use as dicas só se a criança travar. 4. No final, carimbe o passaporte.</p>
 <p>Não imprima o guia inteiro: só as folhas da criança. Sem impressora, copie cada pista à mão num papel dobrado.</p>
 <p class="small">O progresso fica salvo neste aparelho, no navegador. Sem conta, sem senha.</p></div>
 <h2>Recomeçar</h2><div id="resetArea"><button class="cta ghost" data-action="reset1">Recomeçar do zero</button></div>`;
}
function viewImprimir(){
 return `<a class="back no-print" href="#/pais">← Área dos pais</a>
 <h1 class="no-print">Folhas para imprimir</h1>
 <p class="lead no-print">Imprima só o que precisar. Também dá para baixar o Guia dos Pais completo em PDF.</p>
 <p class="no-print"><button class="cta" data-action="print">🖨️ Imprimir estas folhas</button></p>
 <p class="no-print"><a class="cta secondary" href="assets/guia-dos-pais.pdf" download>⬇ Baixar Guia dos Pais (PDF)</a></p>
 <section class="print-sheet"><h2>Pistas para recortar</h2>
 <p>Recorte, dobre cada pista ao meio e esconda na ordem do guia. A Pista 1 você entrega na mão. Desenhe uma estrela no verso de cada uma.</p>
 <div class="clue-grid">${AVENTURA.pistas.map((p,i)=>`<div class="clue"><strong>Pista ${i+1}</strong><br>“${esc(p.texto)}”</div>`).join('')}</div></section>
 <section class="print-sheet"><h2>Meu mapa de explorador</h2>
 <p>Desenhe a sua casa: o sofá, a cama, a mesa, a planta. Depois trace o caminho até o baú. X = o tesouro.</p>
 <div style="border:2px dashed #cbb27f;border-radius:16px;height:280px;display:grid;place-items:center;color:#999">Desenhe aqui</div>
 <h3 style="margin-top:16px">Checklist do explorador</h3>
 <p>☐ Achei a pista do sofá &nbsp; ☐ Achei a pista do livro<br>☐ Achei a pista da cozinha &nbsp; ☐ Achei a pista da cama<br>☐ Achei a pista da planta &nbsp; ☐ Abri o baú do céu</p>
 <p>Nome do explorador: ${esc(nome())}</p></section>
 <section class="print-sheet"><h2>Passaporte do Explorador</h2>
 <p>Nome: ${esc(nome())} · Idade: ${S.profile.age} · Casa-base (cidade): ____________</p>
 <div class="stamps">${CARIMBOS.map(c=>`<div class="stamp ${S.progress.stamps.includes(c.id)?'done':''}"><div class="big">${S.progress.stamps.includes(c.id)?c.icon:'☆'}</div><strong>${esc(c.nome)}</strong></div>`).join('')}</div></section>
 <section class="print-sheet"><div class="cert"><div style="font-size:40px">⭐⭐⭐</div>
 <div class="eyebrow">Certificado oficial</div><h2>Explorador da Estrela Perdida</h2>
 <p>Este certificado prova que</p><div class="name">${esc(nome())}</div>
 <p>seguiu todas as pistas, atravessou a casa inteira e encontrou a Chave da Estrela.</p>
 <p class="small">Data: ____________ &nbsp; Assinatura do guardião: ____________</p></div></section>
 <section class="print-sheet"><h2>Missões rápidas · resumo</h2>
 ${TODAS.map(m=>`<p><strong>${esc(m.titulo)}</strong> · ${m.min} min · ${esc(m.materiais)}<br>Fale assim: “${esc(m.fala)}”</p>`).join('')}</section>`;
}
function render(){
 const hash=location.hash.replace(/^#\//,'')||'inicio';
 const [rota,param]=hash.split('/');
 let html='',nav=rota;
 if(rota==='inicio'||rota==='')html=viewInicio();
 else if(rota==='agora'){html=viewAgora();nav='explorar'}
 else if(rota==='atalho'){html=viewAtalho(param);nav='explorar'}
 else if(rota==='explorar')html=viewExplorar();
 else if(rota==='categoria'){html=viewCategoria(param);nav='explorar'}
 else if(rota==='missao'){html=viewMissao(param);nav='explorar'}
 else if(rota==='historia')html=viewHistoria();
 else if(rota==='aventura'){html=viewAventura();nav='inicio'}
 else if(rota==='certificado'){html=viewCertificado();nav='passaporte'}
 else if(rota==='passaporte')html=viewPassaporte();
 else if(rota==='pais')html=viewPais();
 else if(rota==='imprimir'){html=viewImprimir();nav='pais'}
 else html=viewInicio();
 $('#app').innerHTML=html;
 document.querySelectorAll('[data-nav]').forEach(a=>a.classList.toggle('active',a.dataset.nav===nav));
 $('#topPass').textContent=`★ ${S.progress.stamps.length}/11`;
 window.scrollTo(0,0);
 const form=$('#perfil');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();
  S.profile.childName=$('#nome').value.trim().slice(0,40);
  S.profile.age=+$('#idade').value;S.profile.minutes=+$('#tempo').value;
  S.profile.materials=[...form.querySelectorAll('[name=material]:checked')].map(x=>x.value);
  S.profile.hideouts=[...form.querySelectorAll('[name=hideout]:checked')].map(x=>x.value);
  if(S.progress.adventureStatus==='not_started')S.progress.adventureStatus='preparing';
  save();$('#preparo').innerHTML=preparoHTML();
  $('#preparo').scrollIntoView({behavior:'smooth'});toast('Personalização salva neste aparelho ★')});
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action;
 if(a==='carimbar'){carimbar(b.dataset.id);toast('Carimbo conquistado! 🎖');location.hash='#/passaporte'}
 if(a==='story-next'){storyIdx++;render()}
 if(a==='story-prev'){storyIdx=Math.max(0,storyIdx-1);render()}
 if(a==='story-restart'){storyIdx=0;render()}
 if(a==='comecar'){S.progress.adventureStatus='playing';S.progress.adventureStep=0;save();render();toast('Missão aceita, explorador! ★')}
 if(a==='achou'){const i=S.progress.adventureStep;
  if(i>=5){S.progress.adventureStatus='finished';S.progress.adventureFinishedAt=new Date().toISOString();carimbar('aventura');save();location.hash='#/certificado'}
  else{S.progress.adventureStep=i+1;save();render();toast('Pista encontrada! ⭐')}}
 if(a==='rejogar'){S.progress.adventureStatus='not_started';S.progress.adventureStep=0;save();location.hash='#/aventura'}
 if(a==='dica'){const p=AVENTURA.pistas[+b.dataset.i];const box=$('#dicas');
  const n=box.children.length;
  if(n<p.dicas.length)box.innerHTML+=`<div class="lume"><div class="star">💡</div><p style="margin:0">${esc(p.dicas[n])}</p></div>`;
  else toast('Sem mais dicas: aponte com o olhar 😉')}
 if(a==='resposta'){const p=AVENTURA.pistas[+b.dataset.i];
  $('#resposta').innerHTML=`<div class="secret"><strong>Resposta só sua:</strong> ${esc(p.resposta)}</div>`}
 if(a==='print')window.print();
 if(a==='reset1'){$('#resetArea').innerHTML=`<div class="card"><p><strong>Tem certeza?</strong> Apaga nome, progresso e carimbos deste aparelho.</p>
  <div class="row"><button class="cta ghost" data-action="reset-cancel">Cancelar</button>
  <button class="cta" data-action="reset2">Apagar tudo</button></div></div>`}
 if(a==='reset-cancel')render();
 if(a==='reset2'){S=padrao();save();storyIdx=0;location.hash='#/inicio';render();toast('Tudo recomeçado ★')}
});
window.addEventListener('hashchange',render);
render();
