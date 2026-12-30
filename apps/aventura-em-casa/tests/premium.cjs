const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path');
const read=f=>fs.readFileSync(path.join(__dirname,'..',f),'utf8');
const document={querySelector:()=>null,querySelectorAll:()=>[],addEventListener(){}};
const c=vm.createContext({document,window:{addEventListener(){}},location:{hash:''},localStorage:{getItem(){return null},setItem(){}},console});
vm.runInContext(['js/data.js','js/guide-v31-data.js','js/app.js'].map(read).join('\n').replace(/\nrender\(\);\s*$/,'')+';globalThis.api={viewInicio,viewExplorar,viewCategoria,viewMissao,viewHistoria,viewPais,viewDesafios,viewAventura,quickResults,TODAS,HISTORIAS,S,PDF31,setPart:(id,i)=>{storyId=id;storyIdx=i}};',c);
const a=c.api;
let count=0,parts=0;
for(const m of a.TODAS)for(let i=0;i<m.passos.length;i++){
 a.S.progress.missionSteps[m.id]=i;
 const html=a.viewMissao(m.id);
 for(const id of ['mission-prep','mission-guide','mission-extras'])assert.equal((html.match(new RegExp('id="'+id+'"','g'))||[]).length,1);
 assert(html.includes('guided-spread'));assert(html.includes('Etapa '+(i+1)+' de '+m.passos.length));
 assert(html.includes('role="progressbar"'));assert(html.includes('data-pdf-page='));
 for(const label of ['Antes de começar','Materiais','Habilidades exploradas','Se faltar algo'])assert(html.includes(label),m.id+' '+label);
 count++;
}
for(const h of a.HISTORIAS)for(let i=0;i<h.partes.length;i++){
 a.setPart(h.id,i);const html=a.viewHistoria(h.id);
 assert(html.includes('Parte '+(i+1)+' de '+h.partes.length));
 assert(html.includes('reader-spread'));assert(html.includes('data-action="story-size"'));
 assert(html.includes('data-pdf-page='));
 assert(html.includes(i===h.partes.length-1?'Concluir leitura':'Continuar →'));
 if(typeof h.partes[i]!=='string')assert(html.includes('Pausa para conversar'));
 parts++;
}
a.S.profile.largeReading=true;assert(a.viewHistoria('lume').includes('aria-pressed="true"'));assert(a.viewHistoria('lume').includes('large-reading'));
assert(a.viewExplorar().includes('catalog-grid'));assert(a.viewExplorar().includes('filter-details'));assert(a.viewCategoria('historias').includes('story-library'));
assert.equal((a.viewPais().match(/<details class="card adult-answers">/g)||[]).length,2);
assert(a.viewPais().includes('guia.html'));assert(a.viewPais().includes('16 cartões'));
assert(a.quickResults().includes('anos · até'));
assert(read('guia.html').includes('id="guide-search"'));assert(read('js/guide-v31-ui.js').includes('el.hidden=!match'));
for(const f of ['index.html','guia.html'])assert(read(f).includes('css/premium.css?v=3-premium31'));
assert.equal(count,100);assert.equal(parts,86);
console.log('PASS: premium guided UI, '+count+' activity steps, '+parts+' narrative/pause views; reading size, filters, adult-only disclosures and guide search.');
