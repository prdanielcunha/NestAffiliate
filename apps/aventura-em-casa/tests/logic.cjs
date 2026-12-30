const vm=require('vm'),fs=require('fs'),assert=require('node:assert/strict');
const fake={querySelector:()=>null,querySelectorAll:()=>[],addEventListener:()=>{}};
const c=vm.createContext({document:fake,window:{addEventListener(){}},localStorage:{getItem(){return null},setItem(){}},location:{hash:''},console});
vm.runInContext(fs.readFileSync(__dirname+'/../js/data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/../js/guide-v31-data.js','utf8')+'\n'+fs.readFileSync(__dirname+'/../js/app.js','utf8').replace(/\nrender\(\);\s*$/,'')+';globalThis.api={makePlan,viewInicio,viewAgora,viewAventura,preparoHTML,adventureClues,viewMissao,viewHistoria,storyVisual,storyScene,viewExplorar,quickResults,S,pistas,rotaTexto,LOCAIS,AVS,TODAS,HISTORIAS,MISSION_DETAIL,viewCertificado,STEP_ART,STEP_SHEETS,STEP_BOUNDS,STEP_ROW_X,stepSource,stepArt,missionPrint,activityArt,examplePlan,adventureOpening,adventureScene,ADVENTURE_ART,PDF31,viewDesafios,challengeBank,bankPrint};',c);
const a=c.api;
for(const id of ['aventura','aventura2'])for(const age of [6,7,8,9,10])for(const mins of [20,45,60])for(const hides of [[],['Sofá'],a.LOCAIS.map(x=>x[0])]){
const plan=a.makePlan(id,{age,minutes:mins,hideouts:hides,materials:[]});assert.equal(plan.pistas.length,mins===20?3:mins===45?6:8);assert(plan.hideouts.every(x=>hides.includes(x)));assert.equal(new Set(plan.pistas.map(x=>x.titulo)).size,plan.pistas.length);assert.match(plan.rota,/Tesouro com o adulto/);assert(plan.pistas.every(p=>p.texto&&p.resposta&&p.dicas.length));
a.S.progress.plans[id]=plan;a.S.progress[a.AVS[id].status]='preparing';assert(a.preparoHTML(id).includes(plan.rota));assert(a.preparoHTML(id).includes(plan.hideouts.length?'Mapa de preparo dos cartões':'Todos os desafios'));assert(!a.adventureClues(id).includes(plan.rota));assert(a.adventureClues(id).includes('Pista '+plan.pistas.length));a.S.progress[a.AVS[id].status]='playing';a.S.progress[a.AVS[id].step]=plan.pistas.length-1;assert(a.viewAventura(id).includes('Pista '+plan.pistas.length+' de '+plan.pistas.length));}
assert(a.viewInicio().includes('Mais tempo juntos'));assert(a.viewAgora().includes('Encontrar opções'));assert(a.viewMissao('robo').includes('Próxima etapa'));assert(a.viewMissao('robo').includes('data-material-id="robo"'));assert(a.viewHistoria('lume').includes('Parte 1'));assert(a.viewExplorar().includes('Buscar atividades'));assert(a.quickResults().includes('Caça às Cores'));
console.log('PASS: 90 combinações de aventura; tamanho, esconderijos, pistas únicas, dicas, preparo/print coerentes, tela de jogo; renderização inicial, busca, atividade, história e catálogo.');

assert.equal(a.TODAS.length,20);
for(const m of a.TODAS){
 const html=a.viewMissao(m.id);
 assert.match(html,/<img src=/);
 assert.match(html,/Antes de começar/);
 assert.match(html,/preparo estimado/);
 assert.match(html,/Habilidades exploradas/);
 assert.match(html,/Se faltar algo/);
 assert.equal((html.match(/data-material-id=/g)||[]).length,a.MISSION_DETAIL[m.id][0].length);
}
assert.match(a.viewCertificado('aventura'),/Seu certificado espera/);
assert.match(a.viewCertificado('invalido'),/Seu certificado espera/);
assert.match(a.quickResults(),/data-action="quick-adventure"/);
console.log('PASS: 20 fichas, imagem ou ilustração temática, checklists, segurança antes de começar, certificados condicionados e atalho de aventura.');

const used=new Set();
for(const m of a.TODAS){const entries=a.STEP_ART[m.id]||[];assert.equal(entries.length,m.passos.length);for(let i=0;i<m.passos.length;i++){const entry=entries[i],art=a.stepArt(m.id,i);assert(entry,'missing scene '+m.id+':'+(i+1));const [coordinates,alt]=entry.split('|'),[sheet,row,col]=coordinates.split(':'),[cols,rows]=a.STEP_SHEETS[sheet];assert(alt&&+row>=0&&+row<rows&&+col>=0&&+col<cols);assert.match(art,/assets\/etapas\//);assert(art.includes(a.stepSource(sheet)));assert(art.includes('alt="'));assert(a.missionPrint(m.id).includes(a.stepSource(sheet)));assert(!used.has(coordinates),'duplicate scene '+coordinates);used.add(coordinates);a.S.progress.missionSteps[m.id]=i;assert(a.viewMissao(m.id).includes(art),'active step illustration '+m.id+':'+(i+1));}}
console.log('PASS: '+used.size+' unique instructional panels mapped and validated; missing scenes never show a substitute.');

assert.equal(used.size,100,'expected current verified art coverage');
for(const coord of used){const [sheet,row,col]=coord.split(':'),[defaultX,ys]=a.STEP_BOUNDS[sheet],xs=a.STEP_ROW_X[sheet]?.[+row]||defaultX;assert(xs[+col+1]-xs[+col]>6&&ys[+row+1]-ys[+row]>6,'panel bounds');}
for(const id of ["arcoiris-copo","ima","braco-robotico","catapulta"])assert.match(a.activityArt(a.TODAS.find(m=>m.id===id)),/exact-cover/);
console.log('PASS: precise image bounds and accurate science covers.');

assert.equal(a.TODAS.reduce((sum,m)=>sum+m.passos.length,0),100);
assert.equal(Object.keys(a.STEP_SHEETS).length,30);
console.log('PASS: all 20 activities, all 100 active steps, distinct panels, and print artwork references; zero missing.');

const lumeBook=a.HISTORIAS.find(h=>h.id==='lume');const narrative=new Set();for(let i=0;i<lumeBook.partes.length;i++){const q=a.storyScene('lume',i);assert(q.alt&&q.w>0&&q.h>0);if(typeof lumeBook.partes[i]==='string'){assert(!narrative.has(q.number));narrative.add(q.number)}else assert.equal(q.number,a.storyScene('lume',i-1).number);assert.match(a.storyVisual(lumeBook,i),new RegExp('data-story-scene="'+q.number+'"'));}assert.equal(narrative.size,11);assert.equal(a.storyScene('lume','cover').number,11);console.log('PASS: Lume 11 narrative scenes, 3 contextual pauses, distinct cover.');

const theo=a.HISTORIAS.find(h=>h.id==='coragem');const theoPanels=new Set();for(let i=0;i<theo.partes.length;i++){const q=a.storyScene(theo.id,i);assert.match(a.storyVisual(theo,i),new RegExp('data-story-scene="'+q.number+'"'));if(typeof theo.partes[i]==='string'){assert(!theoPanels.has(q.number));theoPanels.add(q.number)}else assert.equal(q.number,a.storyScene(theo.id,i-1).number);}assert.equal(theoPanels.size,9);assert.equal(a.storyScene('coragem','cover').number,9);

const rosa=a.HISTORIAS.find(h=>h.id==='gentileza');const rosaPanels=new Set();for(let i=0;i<rosa.partes.length;i++){const q=a.storyScene(rosa.id,i);assert.match(a.storyVisual(rosa,i),new RegExp('data-story-scene="'+q.number+'"'));if(typeof rosa.partes[i]==='string'){assert(!rosaPanels.has(q.number));rosaPanels.add(q.number)}else assert.equal(q.number,a.storyScene(rosa.id,i-1).number);}assert.equal(rosaPanels.size,9);assert.equal(a.storyScene('gentileza','cover').number,9);

const miguel=a.HISTORIAS.find(h=>h.id==='dormir');const miguelPanels=new Set();for(let i=0;i<miguel.partes.length;i++){const q=a.storyScene(miguel.id,i);assert.match(a.storyVisual(miguel,i),new RegExp('data-story-scene="'+q.number+'"'));assert.notEqual(q.number,2,'rejected duplicate character panel');if(typeof miguel.partes[i]==='string'){assert(!miguelPanels.has(q.number));miguelPanels.add(q.number)}else assert.equal(q.number,a.storyScene(miguel.id,i-1).number);}assert.equal(miguelPanels.size,9);assert.equal(a.storyScene('dormir','cover').number,9);

const sofia=a.HISTORIAS.find(h=>h.id==='aniversario');const sofiaPanels=new Set();for(let i=0;i<sofia.partes.length;i++){const q=a.storyScene(sofia.id,i);assert.match(a.storyVisual(sofia,i),new RegExp('data-story-scene="'+q.number+'"'));assert.notEqual(q.number,6,'rejected six candles');if(typeof sofia.partes[i]==='string'){assert(!sofiaPanels.has(q.number));sofiaPanels.add(q.number)}else assert.equal(q.number,a.storyScene(sofia.id,i-1).number);}assert.equal(sofiaPanels.size,9);assert.equal(a.storyScene('aniversario',7).src,'assets/historias/sofia-sete-velas-v3.png');

const davi=a.HISTORIAS.find(h=>h.id==='familia');const daviPanels=new Set();for(let i=0;i<davi.partes.length;i++){const q=a.storyScene(davi.id,i);assert.match(a.storyVisual(davi,i),new RegExp('data-story-scene="'+q.number+'"'));if(typeof davi.partes[i]==='string'){assert(!daviPanels.has(q.number));daviPanels.add(q.number)}else assert.equal(q.number,a.storyScene(davi.id,i-1).number);}assert.equal(daviPanels.size,9);assert.equal(a.storyScene('familia',1).h,286);

const luca=a.HISTORIAS.find(h=>h.id==='natureza');const lucaPanels=new Set();for(let i=0;i<luca.partes.length;i++){const q=a.storyScene(luca.id,i);assert.match(a.storyVisual(luca,i),new RegExp('data-story-scene="'+q.number+'"'));if(typeof luca.partes[i]==='string'){assert(!lucaPanels.has(q.number));lucaPanels.add(q.number)}else assert.equal(q.number,a.storyScene(luca.id,i-1).number);}assert.equal(lucaPanels.size,9);assert.equal(a.storyScene('natureza','cover').number,9);

assert.match(a.viewMissao('forte'),/Quatro cadeiras, dois lençóis, almofadas e lanterna/);assert.match(a.viewMissao('forte'),/Cadeira firme apoiada no chão/);assert.match(a.missionPrint('forte'),/Quatro cadeiras, dois lençóis/);

// V3 adventure: printed clues cannot expose routes; child-facing heading cannot disclose the answer.
for(const id of ['aventura','aventura2']){
 delete a.S.progress.plans[id];assert.equal(a.pistas(id).length,6);assert.equal(a.rotaTexto(id),a.examplePlan(id).rota);
 for(const age of [6,7,8,9,10])for(const minutes of [20,45,60])for(const hideouts of [[],['Sofá'],a.LOCAIS.map(l=>l[0])]){
  const plan=a.makePlan(id,{age,minutes,hideouts,materials:[]});a.S.progress.plans[id]=plan;a.S.progress[a.AVS[id].status]='playing';
  for(let i=0;i<plan.pistas.length;i++){a.S.progress[a.AVS[id].step]=i;const html=a.viewAventura(id);assert(!html.includes(plan.rota));assert(!html.includes('· '+plan.pistas[i].titulo+'</h1>'));assert(!html.includes(plan.pistas[i].resposta));}
  assert(!a.adventureClues(id).includes(plan.rota));
 }
}
console.log('PASS: 90 plans, every clue screen, no route/title/answer leak, safe default example and printable cards.');

for(const id of ["aventura","aventura2"]){a.S.progress.plans[id]=a.examplePlan(id);a.S.progress[a.AVS[id].status]="preparing";assert(a.preparoHTML(id).includes("esconderijos-seguros-v3.webp"));a.S.progress[a.AVS[id].status]="playing";assert(!a.viewAventura(id).includes("esconderijos-seguros-v3.webp"));assert(!a.adventureClues(id).includes("esconderijos-seguros-v3.webp"));}
console.log("PASS: hiding guide only in adult preparation; not in gameplay or child cards.");

const layers=a.TODAS.find(x=>x.id==='arcoiris-copo');
assert.deepEqual(Array.from(layers.extra.itens.slice(0,4),x=>x.match(/água (\w+) \+ (\d)/).slice(1).join(':')),['roxa:4','azul:3','verde:2','amarela:1']);
const volcano=a.TODAS.find(x=>x.id==='vulcao');assert.match(volcano.variacao,/adulto monta e despeja/);assert.doesNotMatch(volcano.dica,/morno/);
assert.doesNotMatch(a.TODAS.find(x=>x.id==='ponte').variacao,/de costas/);
assert.match(a.TODAS.find(x=>x.id==='gelo-sal').imprimivel,/em certas condições/);
console.log('PASS: additional illustrated recipe and safety guidance synchronized.');

const visualKeys=new Set();
for(const id of ['aventura','aventura2'])for(const age of [6,8])for(const hides of [[],a.LOCAIS.map(l=>l[0])]){
 const plan=a.makePlan(id,{age,minutes:60,hideouts:hides,materials:[]});
 a.S.progress.plans[id]=plan;a.S.progress[a.AVS[id].status]='playing';
 for(const [i,p] of plan.pistas.entries()){
  a.S.progress[a.AVS[id].step]=i;
  const v=a.adventureScene(p);assert(v.w>0&&v.h>0&&v.x+v.w<=v.fullW&&v.y+v.h<=v.fullH);
  assert(fs.existsSync(__dirname+'/../'+v.src));
  assert(a.viewAventura(id).includes('data-adventure-art="'+v.set+'-'+v.i+'"'));
  assert(a.adventureClues(id).includes('data-adventure-art="'+v.set+'-'+v.i+'"'));
  if(hides.includes(p.titulo)){assert.equal(v.i,0);assert.equal(v.set,'jovens');assert(!v.alt.includes(p.titulo));}
  else visualKeys.add(v.set+'-'+v.i);
 }
}
assert.equal(visualKeys.size,14);
assert.match(a.HISTORIAS.find(h=>h.id==='aniversario').partes[7],/velinhas/);
assert.match(a.HISTORIAS.find(h=>h.id==='aniversario').partes[9],/comeu/);
console.log('PASS: all 14 non-spoiler action panels, all nine location riddles use neutral art, print and live scene parity; cake sequence corrected.');

for(const m of a.TODAS){const q=a.PDF31.activities[m.id];assert.equal(q.steps.length,m.passos.length);assert(a.activityArt(m).includes('data-pdf-page="'+q.cover.page+'"'));for(let i=0;i<m.passos.length;i++)assert(a.stepArt(m.id,i).includes('data-pdf-page="'+q.steps[i].page+'"'));}
for(const h of a.HISTORIAS){const q=a.PDF31.stories[h.id];assert.equal(q.parts.length,h.partes.length);for(let i=0;i<h.partes.length;i++)assert(a.storyVisual(h,i).includes('data-pdf-page="'+q.parts[i].page+'"'));}
for(const age of [6,8]){const ui=a.viewDesafios(age),print=a.bankPrint(age);assert.equal(a.challengeBank(age).length,8);assert.equal((ui.match(/data-adventure-art=/g)||[]).length,8);assert.equal((print.match(/data-adventure-art=/g)||[]).length,8);for(const p of a.challengeBank(age)){assert(ui.includes(p.texto));assert(print.includes(p.texto));}}
console.log('PASS: PDF V3.1 artwork coordinates for all 20 activity covers, 100 steps, 7 stories and the 16-card bank.');

for(const m of a.TODAS.filter(x=>x.imprimivel)){assert(a.viewMissao(m.id).includes('class="worksheet-text"'));assert(a.missionPrint(m.id).includes('class="worksheet-text"'));for(const line of m.imprimivel.split('\n'))if(line)assert(a.missionPrint(m.id).includes(line.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;')));}
console.log('PASS: printable worksheets retain line breaks and all fields.');
