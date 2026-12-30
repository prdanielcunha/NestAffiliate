/* Aventura em Casa — combo completo standalone, sem build. Estado em localStorage. */
const KEY='aventura-em-casa-v1';
const padrao=()=>({profile:{childName:'',age:8,minutes:45,materials:[],hideouts:[]},
 progress:{adventureStatus:'not_started',adventureStep:0,adventureFinishedAt:null,
  adventure2Status:'not_started',adventure2Step:0,adventure2FinishedAt:null,
  completedMissions:[],stamps:[],storiesRead:[],plans:{},storyPositions:{},missionSteps:{},favorites:[],materialChecks:{},lastExperience:null,earnedDates:{}}});
let S;try{S=JSON.parse(localStorage.getItem(KEY))||padrao()}catch(e){S=padrao()}
if(!S.profile||!S.progress)S=padrao();
/* migração compatível: preserva progresso existente e completa campos novos */
S.profile={...padrao().profile,...S.profile};
S.progress={...padrao().progress,...S.progress};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));return true}catch(e){return false}};
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const nome=()=>S.profile.childName.trim()||'Explorador';
const comNome=t=>String(t??'').replaceAll('{nome}',nome());
const missao=id=>TODAS.find(m=>m.id===id);
const feita=id=>S.progress.completedMissions.includes(id);
let storyId='lume',storyIdx=S.progress.storyPositions.lume||0;
let filtros={q:'',idade:'',tempo:'',material:'',local:'',energia:'',cat:''};
function toast(msg){const t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600)}
function carimbar(id){if(!S.progress.stamps.includes(id)){S.progress.stamps.push(id);S.progress.earnedDates[id]=new Date().toISOString();}
 if(!['aventura','aventura2'].includes(id)&&!S.progress.completedMissions.includes(id))S.progress.completedMissions.push(id);save()}
const TOTAL_CARIMBOS=CARIMBOS.length;
const earned=id=>S.progress.stamps.includes(id)||S.progress[AVS[id]?.status]==='finished';
const dateLabel=id=>{const d=S.progress.earnedDates[id]||S.progress[AVS[id]?.fim];return d?new Date(d).toLocaleDateString('pt-BR'):''};
const artwork=m=>m.img||categoryArt[m.cat]||'assets/casa.webp';
const ART_TILES={cores:[0,0],restaurante:[1,0],teatro:[2,0],ponte:[0,1],sons:[1,1],correio:[2,1],torre:[0,2],quintal:[1,2],'espetinho-frutas':[2,2]};
const hasArt=m=>!!PDF31.activities[m.id]?.cover;
const activityArt=(m,lazy=true)=>{const precise=preciseCover(m,lazy);if(precise)return precise;const tile=ART_TILES[m.id],alt=hasArt(m)?'Ilustração de '+m.titulo:'Ilustração temática da categoria';if(!tile)return '<img src="'+artwork(m)+'" alt="'+esc(alt)+'" loading="'+(lazy?'lazy':'eager')+'">';return '<span class="atlas-art" role="img" aria-label="'+esc(alt)+'" style="--tile-x:'+tile[0]+';--tile-y:'+tile[1]+'"><span class="atlas-square"><img src="assets/atividades-ilustradas.png" alt="" loading="'+(lazy?'lazy':'eager')+'"></span></span>'};
// Per-step instructional art: each entry is sheet:row:column|accurate alt text. Missing cells are deliberately omitted.
const STEP_SHEETS={"museu-casa-v3":[4,2],"espetinho-frutas-v3":[4,2],"gelo-sal-v3":[4,2],"ima-v3":[4,2],"planta-colorida-v3":[4,2],"arcoiris-copo-v3":[4,2],"vulcao-v3":[4,2],"cidade-caixas-v3":[4,2],"catapulta-v3":[4,2],"braco-robotico-v3":[3,3],"robo-v3":[3,3],"quintal-v3":[3,2],"torre-v3":[3,2],"correio-v3":[3,2],"sons-v3":[2,2],"ponte-v3":[2,2],"teatro-v3":[2,2],"restaurante-v3":[3,2],"cores-v3":[2,2],"forte-v3":[4,2],"familia-quatro":[4,4],"ciencia-quatro":[4,4],"atividades-capas":[4,2],"casa-tres":[3,5],"ciencia-tres":[3,5],"criatividade-tres":[3,5],"familia-novas":[3,5],"engenharia-etapas":[3,3],"construcao-ciencia-etapas":[3,3],"experimentos-etapas":[3,3]};
const STEP_ART={
 "forte": [
  "forte-v3:0:1|Menina inicia cronômetro de 10 minutos enquanto a mãe posiciona duas cadeiras",
  "forte-v3:0:2|Mãe e menina estendem o lençol de estrelas sobre as cadeiras firmes",
  "forte-v3:0:3|Mãe lê a história de Lume com a menina dentro do forte iluminado pela lanterna",
  "forte-v3:1:0|Mãe retira o lençol e a menina recolhe as almofadas"
 ],
 "cores": [
  "cores-v3:0:0|Três objetos de cada cor: vermelha, azul, verde e amarela",
  "cores-v3:0:1|A mãe procura objetos azuis enquanto a menina aponta um livro",
  "cores-v3:1:0|A menina encontra estrela dourada e bloco turquesa"
 ],
 "restaurante": [
  "restaurante-v3:0:0|Menina escreve Sopa de Nuvem no papel",
  "restaurante-v3:0:1|Menina desenha os cinco pratos de faz de conta no cardápio",
  "restaurante-v3:0:2|Menina serve a mãe com cardápio e sopa de nuvem de brincadeira",
  "restaurante-v3:1:0|Mãe elogia com cinco dedos levantados e dá abraço"
 ],
 "teatro": [
  "teatro-v3:0:0|Lanterna voltada para a parede e ensaio de sombras de pássaro, coelho e estrela",
  "teatro-v3:0:1|Mãe cruza as mãos como pássaro Piu e menina levanta dois dedos como coelho Tito",
  "teatro-v3:1:0|Papéis trocados: menina faz pássaro e mãe faz coelho"
 ],
 "ponte": [
  "ponte-v3:0:0|Menina atravessa o rio de tecido com cinco almofadas e mãe ao lado",
  "ponte-v3:0:1|Mãe retira almofada vermelha, deixando quatro na ponte",
  "ponte-v3:1:0|Menina atravessa com ursinho, usando as quatro almofadas restantes"
 ],
 "sons": [
  "sons-v3:0:0|Mãe agita chaves enquanto menina fecha os olhos; colher, copo, papel e mesa estão à vista",
  "sons-v3:0:1|Cinco acertos celebrados com os cinco dedos e distintivo no passaporte",
  "sons-v3:1:0|Menina amassa papel e a mãe tenta adivinhar com olhos fechados"
 ],
 "correio": [
  "correio-v3:0:0|Mãe e menina decoram caixa de correio verde-azulada perto da porta do quarto",
  "correio-v3:0:1|Menina e mãe escrevem seus bilhetes em folhas separadas",
  "correio-v3:0:2|Menina coloca bilhete sob o travesseiro e bate na parede",
  "correio-v3:1:0|Elas leem seus bilhetes na sala e agradecem"
 ],
 "torre": [
  "torre-v3:0:0|Torre vertical com cinco copos de papel",
  "torre-v3:0:1|Pirâmide de seis copos: três embaixo, dois no meio, um em cima e bolinha",
  "torre-v3:0:2|Torre mista alternando livros, caixas e copos",
  "torre-v3:1:0|A torre caiu e a família recolhe os objetos para recomeçar"
 ],
 "quintal": [
  "quintal-v3:0:0|Menina recolhe apenas folhas caídas seguras com autorização da mãe",
  "quintal-v3:0:1|Menina aponta sombra da árvore e pedra sem tocar",
  "quintal-v3:0:2|Menina apresenta folhas e desenhos dos tesouros observados na bandeja",
  "quintal-v3:1:0|Menina devolve folhas à natureza e mostra desenho no passaporte"
 ],
 "robo": [
  "robo-v3:0:0|Menina desenha estrela amarela na caixa grande; cabeça ainda separada",
  "robo-v3:0:1|Mãe recorta a portinha da caixa grande; menina observa",
  "robo-v3:0:2|Cabeça colada e menina desenha olhos e sorriso; sem braços",
  "robo-v3:1:0|Mãe e menina colam dois rolos, um de cada lado",
  "robo-v3:1:1|Menina cola três tampinhas vermelha, azul e amarela",
  "robo-v3:1:2|Menina saúda o robô completo e escolhe a missão",
  "robo-v3:2:0|Menina coloca desenho, pedra e bilhete na portinha do robô"
 ],
 "cidade-caixas": [
  "cidade-caixas-v3:0:0|Mãe e menina desenham duas ruas cruzadas no lençol",
  "cidade-caixas-v3:0:1|Construção de seis prédios de papelão com seus símbolos",
  "cidade-caixas-v3:0:2|Seis prédios posicionados ao redor da Torre da Lume",
  "cidade-caixas-v3:0:3|Árvores de papel, carrinhos, rio azul e ponte acrescentados",
  "cidade-caixas-v3:1:0|Menina guia apresenta a cidade à mãe visitante",
  "cidade-caixas-v3:1:1|Mãe ilumina a estrela da torre com lanterna e menina celebra"
 ],
 "arcoiris-copo": [
  "arcoiris-copo-v3:0:0|Quatro copos meio cheios de água colorida: roxo, azul, verde e amarelo",
  "arcoiris-copo-v3:0:1|Roxo 4, azul 3, verde 2, amarelo 1 colher de açúcar",
  "arcoiris-copo-v3:0:2|Solução roxa no primeiro quarto do copo alto",
  "arcoiris-copo-v3:0:3|Azul escorre pela colher voltada para cima e parede interna do copo",
  "arcoiris-copo-v3:1:0|Quatro camadas na ordem roxa, azul, verde e amarela contra a luz da janela",
  "arcoiris-copo-v3:1:1|Mãe mostra a camada mais densa no fundo e a menos densa em cima"
 ],
 "planta-colorida": [
  "planta-colorida-v3:0:0|Mãe corta o caule do cravo em diagonal enquanto menina segura copo",
  "planta-colorida-v3:0:1|Menina coloca corante azul na água com supervisão",
  "planta-colorida-v3:0:2|Menina mergulha o cravo branco no copo de água azul",
  "planta-colorida-v3:0:3|Menina desenha previsão da mudança no caderno enquanto cravo ainda está branco",
  "planta-colorida-v3:1:0|Três desenhos de observação: 1h, 3h, 24h; cor azul gradual nas pétalas",
  "planta-colorida-v3:1:1|Mãe indica o caule e as bordas azuladas do cravo"
 ],
 "ima": [
  "ima-v3:0:0|Menina aproxima ímã grande dos objetos de teste em fila",
  "ima-v3:0:1|Mãe segura tesoura fechada enquanto menina separa os dois grupos",
  "ima-v3:0:2|Clipe atraído pelo ímã e mola metálica do pregador mostrada pela mãe",
  "ima-v3:0:3|Clipe suspenso abaixo do ímã sem contato, barbante esticado e preso à mesa",
  "ima-v3:1:0|Ímã abaixo do papel atrai clipe por cima da folha",
  "ima-v3:1:1|Mãe explica o magnetismo e compara com bússola"
 ],
 "gelo-sal": [
  "gelo-sal-v3:0:0|Barbante seco não levanta o cubo de gelo",
  "gelo-sal-v3:0:1|Menina posiciona barbante sobre o cubo com pontas para fora do copo",
  "gelo-sal-v3:0:2|Menina polvilha sal em cima do barbante",
  "gelo-sal-v3:0:3|Aguardam 30 segundos sem tocar no gelo",
  "gelo-sal-v3:1:0|Cubo de gelo sobe preso ao barbante, sem nó",
  "gelo-sal-v3:1:1|Mãe aponta barbante preso ao topo do gelo e explica o fenômeno"
 ],
 "espetinho-frutas": [
  "espetinho-frutas-v3:0:0|Mãe e menina enxáguam frutas com água depois de lavar as mãos",
  "espetinho-frutas-v3:0:1|Mãe corta frutas em pedaços pequenos enquanto menina observa",
  "espetinho-frutas-v3:0:2|Três tigelas de morango, banana e kiwi cortados",
  "espetinho-frutas-v3:0:3|Menina organiza três arcos de fruta no prato branco, sem espetos",
  "espetinho-frutas-v3:1:0|Mãe e menina sentadas apreciando pedaços de fruta",
  "espetinho-frutas-v3:1:1|Mãe guarda tábua e faca e menina organiza tigelas e limpa mesa"
 ],
 "museu-casa": [
  "museu-casa-v3:0:0|Mãe e menina escolhem colher, sapato, foto, livro, caneca, ursinho e chave",
  "museu-casa-v3:0:1|Sete objetos dispostos na mesa com toalha clara, em fila",
  "museu-casa-v3:0:2|Menina prepara cartões com símbolos, mãe auxilia",
  "museu-casa-v3:0:3|Menina abre museu e a mãe ilumina mesa com lanterna",
  "museu-casa-v3:1:0|Menina apresenta os mesmos sete objetos à visitante",
  "museu-casa-v3:1:1|Mãe aplaude enquanto menina recolhe ursinho e livro e começa a desmontar exposição"
 ],
 "braco-robotico": [
  "braco-robotico-v3:0:0|Adulto recorta o desenho de mão de papelão com cinco dedos",
  "braco-robotico-v3:0:1|Menina marca os vincos dos dedos e palma com a régua",
  "braco-robotico-v3:0:2|Cinco anéis de papelão, um em cada dedo",
  "braco-robotico-v3:1:0|Cinco barbantes presos nas pontas passando pelos anéis até o pulso",
  "braco-robotico-v3:1:1|Menina puxa os barbantes e os dedos de papelão se fecham",
  "braco-robotico-v3:1:2|Garra segura bolinha de papel; tampinha e pelúcia estão ao lado para próximos testes",
  "braco-robotico-v3:2:0|Menina curva os dedos da própria mão enquanto mãe mostra os barbantes"
 ],
 "catapulta": [
  "catapulta-v3:0:0|Adulto prende cinco palitos com dois elásticos nas pontas",
  "catapulta-v3:0:1|Adulto acrescenta colher e terceiro elástico",
  "catapulta-v3:0:2|Adulto coloca bolinha de papel e testa com menina atrás",
  "catapulta-v3:0:3|Tigela da Lume a um metro, distância marcada na trena",
  "catapulta-v3:1:0|Adulto opera e menina conta tentativas numa folha",
  "catapulta-v3:1:1|Adulto demonstra flexão da colher e menina lança bolinha de papel manualmente"
 ],
 "vulcao": [
  "vulcao-v3:0:0|Mãe e menina moldam argila sobre o copo aberto na bandeja azul",
  "vulcao-v3:0:1|Três colheres de bicarbonato (uma na mão, duas na bandeja), corante e uma colher de detergente",
  "vulcao-v3:0:2|Adulto segura copo de vinagre enquanto contam",
  "vulcao-v3:0:3|Adulto despeja vinagre e espuma vermelha escorre na bandeja",
  "vulcao-v3:1:0|Adulto repete com bicarbonato e menina observa",
  "vulcao-v3:1:1|Mãe aponta as bolhas de gás na espuma"
 ]
};
// Sheet-specific grid boundaries preserve panel proportions and avoid visible gutters.
const STEP_BOUNDS={"museu-casa-v3":[[0,443,887,1330,1774],[0,443,887]],"espetinho-frutas-v3":[[0,443,887,1330,1774],[0,443,887]],"gelo-sal-v3":[[0,443,887,1330,1774],[0,443,887]],"ima-v3":[[0,443,887,1330,1774],[0,443,887]],"planta-colorida-v3":[[0,443,887,1330,1774],[0,443,887]],"arcoiris-copo-v3":[[0,443,887,1330,1774],[0,443,887]],"vulcao-v3":[[0,443,887,1330,1774],[0,443,887]],"cidade-caixas-v3":[[0,443,887,1330,1774],[0,443,887]],"catapulta-v3":[[0,443,887,1330,1774],[0,443,887]],"braco-robotico-v3":[[0,418,836,1254],[0,418,836,1254]],"robo-v3":[[0,418,836,1254],[0,418,836,1254]],"quintal-v3":[[0,512,1024,1536],[0,512,1024]],"torre-v3":[[0,512,1024,1536],[0,512,1024]],"correio-v3":[[0,512,1024,1536],[0,512,1024]],"sons-v3":[[0,627,1254],[0,627,1254]],"ponte-v3":[[0,627,1254],[0,627,1254]],"teatro-v3":[[0,627,1254],[0,627,1254]],"restaurante-v3":[[0,512,1024,1536],[0,512,1024]],"cores-v3":[[0,627,1254],[0,627,1254]],"forte-v3":[[0,443,887,1330,1774],[0,443,887]],"familia-quatro":[[0,306,625,917,1249],[0,315,629,943,1259]],"ciencia-quatro":[[0,316,632,947,1262],[0,313,603,901,1246]],"atividades-capas":[[0,384,768,1152,1536],[0,384,768]],"casa-tres":[[0,307,614,921],[0,307,614,921,1228,1536]],"ciencia-tres":[[0,307,614,921],[0,307,614,921,1228,1536]],"criatividade-tres":[[0,307,614,921],[0,307,614,921,1228,1536]],"familia-novas":[[0,316,638,971],[0,325,649,972,1296,1620]],"engenharia-etapas":[[0,420,840,1260],[0,416,818,1248]],"construcao-ciencia-etapas":[[0,392,810,1249],[0,420,778,1259]],"experimentos-etapas":[[0,394,804,1250],[0,418,829,1258]]};
const STEP_ROW_X={"construcao-ciencia-etapas":[[0,391,783,1249],[0,391,810,1249],[0,392,810,1249]]};
const STEP_SOURCES={"museu-casa-v3":"assets/etapas/museu-casa-v3.png","espetinho-frutas-v3":"assets/etapas/espetinho-frutas-v3.png","gelo-sal-v3":"assets/etapas/gelo-sal-v3.png","ima-v3":"assets/etapas/ima-v3.png","planta-colorida-v3":"assets/etapas/planta-colorida-v3.png","arcoiris-copo-v3":"assets/etapas/arcoiris-copo-v3.png","vulcao-v3":"assets/etapas/vulcao-v3.png","cidade-caixas-v3":"assets/etapas/cidade-caixas-v3.png","catapulta-v3":"assets/etapas/catapulta-v3.png","braco-robotico-v3":"assets/etapas/braco-robotico-v3.png","robo-v3":"assets/etapas/robo-v3.png","quintal-v3":"assets/etapas/quintal-v3.png","torre-v3":"assets/etapas/torre-v3.png","correio-v3":"assets/etapas/correio-v3.png","sons-v3":"assets/etapas/sons-v3.png","ponte-v3":"assets/etapas/ponte-v3.png","teatro-v3":"assets/etapas/teatro-v3.png","restaurante-v3":"assets/etapas/restaurante-v3.png","cores-v3":"assets/etapas/cores-v3.png","forte-v3":"assets/etapas/forte-v3.png"};
const stepSource=sheet=>STEP_SOURCES[sheet]||"assets/etapas/"+sheet+".webp";
const ACTIVITY_VISUALS={"museu-casa":{"cover":"museu-casa-v3:1:2|Mãe e menina ao lado da exposição dos sete objetos","materials":"museu-casa-v3:1:3|Sete objetos, toalha, cartões, lápis, fita e lanterna"},"espetinho-frutas":{"cover":"espetinho-frutas-v3:1:2|Prato de frutas com três arcos de morango, banana e kiwi","materials":"espetinho-frutas-v3:1:3|Morango, banana, kiwi, três tigelas, prato, tábua, faca de uso adulto e guardanapo"},"gelo-sal":{"cover":"gelo-sal-v3:1:2|Menina levanta cubo de gelo com barbante e mãe observa","materials":"gelo-sal-v3:1:3|Gelo, copo com água, sal, barbante, colher e pano"},"ima":{"cover":"ima-v3:1:2|Menina com ímã grande com alça e mãe segurando clipe","materials":"ima-v3:1:3|Ímã grande, clipe, colher, tesoura fechada, chave, objetos seguros, barbante, fita e papel"},"planta-colorida":{"cover":"planta-colorida-v3:1:2|Mãe e menina observam cravo branco com bordas azuladas","materials":"planta-colorida-v3:1:3|Cravo branco, copo, água, corante azul, tesoura, papel e lápis"},"arcoiris-copo":{"cover":"arcoiris-copo-v3:1:2|Copo de quatro faixas roxa, azul, verde e amarela","materials":"arcoiris-copo-v3:1:3|Quatro copinhos, copo alto, açúcar, quatro corantes, colheres, conta-gotas e água"},"vulcao":{"cover":"vulcao-v3:1:2|Vulcão de argila com espuma vermelha em bandeja e supervisão"},"cidade-caixas":{"cover":"cidade-caixas-v3:1:2|Cidade de seis prédios, torre no cruzamento, árvores, veículos e ponte","materials":"cidade-caixas-v3:1:3|Caixas, rolos de papel, tampinhas, papel colorido, cola, fita, lápis e tesoura"},"catapulta":{"cover":"catapulta-v3:1:2|Catapulta de colher e tigela amarela de estrela, com supervisão"},"braco-robotico":{"cover":"braco-robotico-v3:2:1|Mão robótica de cinco dedos com anéis e barbantes","materials":"braco-robotico-v3:2:2|Papelão, cinco anéis, cinco barbantes, tesoura, régua, fita, lápis e objetos leves"},"robo":{"cover":"robo-v3:2:1|Robô de papelão completo com a menina e a mãe","materials":"robo-v3:2:2|Duas caixas, dois rolos de papelão, três tampinhas, papel, cola, fita, lápis e tesoura"},"quintal":{"cover":"quintal-v3:1:1|Mãe e menina no jardim com a cesta e duas folhas","materials":"quintal-v3:1:2|Cesta, folha de papel e lápis coloridos"},"torre":{"cover":"torre-v3:1:1|Pirâmide de seis copos 3-2-1 com bolinha amarela","materials":"torre-v3:1:2|Exemplos de copos de papel, livros, caixinha e bolinha leve"},"correio":{"cover":"correio-v3:1:1|Menina entrega carta na caixa decorada com a mãe","materials":"correio-v3:1:2|Caixa, papéis coloridos, lápis de cor e fitas"},"sons":{"cover":"sons-v3:1:1|Menina detetive e mãe com chaves, colher, copo e papel"},"ponte":{"cover":"ponte-v3:1:1|Mãe e menina com ursinho junto ao rio de tecido e quatro almofadas"},"teatro":{"cover":"teatro-v3:0:1|Mãe faz a sombra de pássaro e menina a sombra de coelho"},"restaurante":{"cover":"restaurante-v3:1:1|Menina de chapéu de cozinheira com o cardápio e a mãe cliente","materials":"restaurante-v3:1:2|Papel, lápis, pratos, copos, almofadas e livro"},"cores":{"cover":"cores-v3:1:1|Mãe e menina comemoram as cores encontradas"},forte:{cover:"forte-v3:1:1|Mãe e menina no forte pronto",materials:"forte-v3:0:0|Quatro cadeiras, dois lençóis, almofadas e lanterna",safety:"forte-v3:1:2|Cadeira firme apoiada no chão e lanterna sem chama"}};
function activityDetailArt(id,kind){const entry=ACTIVITY_VISUALS[id]?.[kind],q=PDF31.activities[id]?.[kind];if(q)return '<figure class="step-art">'+pdf31Panel(q,entry?.split("|")[1]||("Ilustração de "+(kind==="materials"?"materiais":"segurança")+" do guia V3.1"))+'</figure>';return entry?'<figure class="step-art">'+panelArt(entry)+'</figure>':'';}
function panelArt(entry,lazy=false,decorative=false){
 if(!entry)return '';
 const [coords,alt]=entry.split('|'),[sheet,row,col]=coords.split(':'),grid=STEP_BOUNDS[sheet];if(!grid)return '';
 const [defaultX,ys]=grid,xs=STEP_ROW_X[sheet]?.[+row]||defaultX,x=xs[+col]+3,y=ys[+row]+3,w=xs[+col+1]-x-3,h=ys[+row+1]-y-3;
 if(!(w>0&&h>0))return '';
 const fullW=xs[xs.length-1],fullH=ys[ys.length-1];
 const style='--cell-ratio:'+w+'/'+h+';--sheet-w:'+100*fullW/w+'%;--sheet-h:'+100*fullH/h+'%;--sheet-left:'+(-100*x/w)+'%;--sheet-top:'+(-100*y/h)+'%';
 return '<span class="step-art-cell" style="'+style+'"><img src="'+stepSource(sheet)+'" alt="'+(decorative?'':esc(alt))+'" loading="'+(lazy?'lazy':'eager')+'" decoding="async"></span>';
}
function pdf31Panel(q,alt,lazy=false,extra=''){if(!q)return '';const style='--cell-ratio:'+q.w+'/'+q.h+';--sheet-w:'+100*q.fullW/q.w+'%;--sheet-h:'+100*q.fullH/q.h+'%;--sheet-left:'+(-100*q.x/q.w)+'%;--sheet-top:'+(-100*q.y/q.h)+'%';return '<span class="step-art-cell '+extra+'" data-pdf-page="'+q.page+'" style="'+style+'"><img src="'+q.src+'" alt="'+esc(alt)+'" loading="'+(lazy?'lazy':'eager')+'" decoding="async"></span>'; }
function stepArt(id,i,lazy=false){const entry=STEP_ART[id]?.[i],q=PDF31.activities[id]?.steps[i];return entry&&q?'<figure class="step-art">'+pdf31Panel(q,entry.split('|')[1],lazy)+'</figure>':'';}
const EXACT_COVER={"arcoiris-copo":4,"ima":0,"braco-robotico":4,"catapulta":2};
function preciseCover(m,lazy){const q=PDF31.activities[m.id]?.cover;if(!q)return '';return '<span class="atlas-art exact-cover pdf31-cover" role="img" aria-label="'+esc('Ilustração de '+m.titulo)+'"><span class="exact-cover-square">'+pdf31Panel(q,'',lazy)+'</span></span>';}
const achievementVisual=id=>AVS[id]?'<img src="'+AVS[id].img+'" alt="" loading="eager">':activityArt(missao(id),false);
const resumeExperience=()=>{const r=S.progress.lastExperience;if(!r)return null;if(r.type==='mission'){const m=missao(r.id);return m&&!feita(m.id)?{href:'#/missao/'+m.id,title:m.titulo,img:artwork(m),missionId:m.id,label:'Etapa '+((S.progress.missionSteps[m.id]||0)+1)+' de '+m.passos.length}:null}
if(r.type==='story'){const h=HISTORIAS.find(x=>x.id===r.id);return h&&!S.progress.storiesRead.includes(h.id)?{href:'#/historia/'+h.id,title:h.titulo,img:h.img,storyId:h.id,storyIndex:S.progress.storyPositions[h.id]||0,label:'Parte '+((S.progress.storyPositions[h.id]||0)+1)+' de '+h.partes.length}:null}return null};
const stampHref=id=>AVS[id]?'#/'+id:'#/missao/'+id;
const passportStamp=(c,physical=false)=>{const done=S.progress.stamps.includes(c.id),tag=physical?'div':'a',href=physical?'':' href="'+stampHref(c.id)+'"';return '<'+tag+href+' class="passport-seal '+(done?'earned':'unearned')+'"><span class="seal-art">'+achievementVisual(c.id)+'<span class="seal-emblem">'+(done?c.icon:'☆')+'</span></span><strong>'+esc(c.nome)+'</strong><span class="seal-status">'+(done?'Conquistado'+(dateLabel(c.id)?' · '+dateLabel(c.id):''):(physical?'Para carimbar':'Por descobrir'))+'</span></'+tag+'>'};

const chips=m=>`<div class="meta"><span class="chip">⏱ ${m.min} min</span><span class="chip">${m.idade}</span><span class="chip coral">${esc(m.clima)}</span><span class="chip gold">${esc(m.bagunca)}</span>${m.bonus?'<span class="badge">Bônus</span>':''}${feita(m.id)?'<span class="chip">★ Carimbada</span>':''}</div>`;
const categoryArt={aventuras:"assets/mapa.webp",historias:"assets/forte.webp",construir:"assets/cidade-caixas.webp",ciencia:"assets/vulcao.webp",arte:"assets/museu-casa.webp",movimento:"assets/casa.webp",familia:"assets/historia-familia.webp",cozinha:"assets/casa.webp"};
const cardMissao=m=>`<a class="card mission-card" href="#/missao/${m.id}">${activityArt(m)}<div class="mission-body"><h3>${esc(m.titulo)}</h3>${chips(m)}<p>${esc(m.objetivo||m.fala)}</p>${hasArt(m)?'':'<p class="small">Imagem temática</p>'}</div></a>`;
function storyVisual(h,index,lazy=false){const scene=storyScene(h.id,index),q=index==='cover'?PDF31.stories[h.id]?.cover:PDF31.stories[h.id]?.parts[index];if(!q||!scene)return '';return pdf31Panel(q,scene.alt,lazy,'story-scene').replace('data-pdf-page=', 'data-story-scene="'+scene.number+'" data-pdf-page=');}
const cardHistoria=h=>`<a class="card mission-card" href="#/historia/${h.id}">${storyVisual(h,"cover",true)}<div class="mission-body"><span class="badge">${esc(h.tema)} · ${h.min} min</span><h3 style="margin-top:8px">${esc(h.titulo)}</h3><p>${esc(h.resumo)}</p>${S.progress.storiesRead.includes(h.id)?'<p class="small">★ Já lida juntinhos</p>':''}</div></a>`;
const lume=txt=>`<div class="lume"><div class="star" aria-hidden="true">⭐</div><p style="margin:0"><strong>Lume:</strong> ${txt}</p></div>`;
const AVS={
 aventura:{dados:AVENTURA,img:'assets/aventuras/chave-capa.webp',rota:'Sofá → livro → cozinha → cama → planta → baú',
  esconderijos:['Sofá · atrás da almofada','Livro · entre as páginas','Cozinha · fruteira ou mesa','Cama · debaixo do travesseiro','Planta · pertinho do vaso','Baú · debaixo da mesa'],
  certTitulo:'Explorador da Estrela Perdida',certTexto:'seguiu todas as pistas da sua aventura e encontrou a Chave da Estrela.',
  status:'adventureStatus',step:'adventureStep',fim:'adventureFinishedAt',stamp:'aventura'},
 aventura2:{dados:AVENTURA2,img:'assets/aventuras/mapa-capa.webp',rota:'Porta → janela → espelho → guarda-roupa → mesa de estudo → cortina → baú',
  esconderijos:['Porta de entrada · lado de dentro','Janela · pertinho do vidro','Banheiro · só no espelho','Guarda-roupa · lado de fora','Cadeira ou mesa de estudo','Cortina ou varanda · com adulto'],
  certTitulo:AVENTURA2.certificado?.titulo||'Guardião das Sete Portas',
  certTexto:'concluiu os desafios do mapa e encontrou o Baú das Sete Luzes.',
  status:'adventure2Status',step:'adventure2Step',fim:'adventure2FinishedAt',stamp:'aventura2'}
};
// Each route is a saved snapshot: preparation, gameplay and print share it.
const LOCAIS=[
 ['Sofá','atrás de uma almofada acessível','Sou macio e acolho quem se senta.','Onde a família se senta para descansar?'],
 ['Livro','ao lado de um livro ao alcance','Tenho páginas e guardo muitas histórias.','Procure ao lado de um livro ao alcance, sem subir em nada.'],
 ['Mesa','sobre uma mesa baixa e livre','Tenho pernas, mas não caminho.','Onde vocês desenham ou brincam?'],
 ['Cama','sobre o travesseiro','É aqui que a cabeça descansa quando chega a noite.','Onde você dorme?'],
 ['Cadeira','sobre o assento de uma cadeira firme','Tenho encosto e sirvo para sentar.','Procure um assento vazio.'],
 ['Caixa de brinquedos','ao lado da caixa, sem entrar nela','Guardo brinquedos até a hora de brincar.','Onde os brinquedos descansam?'],
 ['Tapete','na borda do tapete, sem ficar por baixo','Fico no chão e deixo o cantinho confortável.','Olhe para o tapete.'],
 ['Almofada','ao lado de uma almofada no chão','Sou fofa e posso abraçar o seu descanso.','Procure uma almofada no chão.'],
 ['Estante baixa','sobre uma prateleira ao alcance','Guardo objetos lado a lado, sem precisar subir.','Olhe somente a prateleira baixa indicada.']
];
const ADVENTURE_BOUNDS={jovens:[[0,420,840,1261],[0,414,829,1247]],maiores:[[0,418,836,1254],[0,418,836,1254]]};
// Every live clue, including a previously saved route, resolves to a spoiler-free action illustration.
const ADVENTURE_ART={
 'As três cores':['jovens',1,'A exploradora observa ao redor com Lume'],
 'O código das cores':['jovens',1,'A exploradora procura as cores indicadas somente com os olhos'],
 'O eco':['jovens',2,'A exploradora imita palmas enquanto Lume escuta'],
 'O nome secreto':['jovens',3,'A exploradora imita um som, sem mostrar o animal'],
 'A estátua':['jovens',4,'A exploradora faz uma pose firme no chão'],
 'O barco imaginário':['jovens',5,'A exploradora imagina uma viagem sem revelar objetos'],
 'O dia feliz':['jovens',6,'A exploradora conta algo feliz a Lume'],
 'O detetive de formas':['jovens',7,'A exploradora olha ao redor, sem mostrar as formas procuradas'],
 'O último segredo':['jovens',8,'A exploradora e Lume celebram juntas'],
 'O enigma dos números':['maiores',0,'A exploradora pensa no próximo número, sem revelar a resposta'],
 'A memória do guardião':['maiores',1,'A exploradora ouve atentamente Lume, sem mostrar as palavras'],
 'A palavra secreta':['maiores',2,'A exploradora fala e Lume escuta'],
 'O enigma da luz':['maiores',3,'A exploradora segura uma lanterna desligada e pensa'],
 'O mapa mental':['maiores',4,'A exploradora imagina lugares sem mostrar mapa ou respostas'],
 'O guardião gentil':['maiores',5,'A exploradora oferece ajuda a Lume']
};
const CERTIFICATE_ART='assets/aventuras/certificado.webp';
function adventureScene(p){
 const [set,i,alt]=ADVENTURE_ART[p.titulo]||['jovens',0,'A exploradora lê uma pista em branco junto de Lume, sem revelar o esconderijo'];
 const [xs,ys]=ADVENTURE_BOUNDS[set],col=i%3,row=Math.floor(i/3),x=xs[col]+3,y=ys[row]+3,w=xs[col+1]-x-3,h=ys[row+1]-y-3;
 return {src:'assets/aventuras/'+set+'.webp',fullW:xs[3],fullH:ys[3],x,y,w,h,alt,set,i};
}
function adventureVisual(p){
 const q=adventureScene(p),style='--cell-ratio:'+q.w+'/'+q.h+';--sheet-w:'+100*q.fullW/q.w+'%;--sheet-h:'+100*q.fullH/q.h+'%;--sheet-left:'+(-100*q.x/q.w)+'%;--sheet-top:'+(-100*q.y/q.h)+'%';
 return '<span class="step-art-cell adventure-cell" data-adventure-art="'+q.set+'-'+q.i+'" style="'+style+'"><img src="'+q.src+'" alt="'+esc(q.alt)+'" decoding="async"></span>';
}
function challengeColors(p){return p.titulo==='O código das cores'?'<div class="challenge-colors" aria-label="Azul, verde e vermelho"><span style="background:#3876be"></span><span style="background:#46a05d"></span><span style="background:#d44d48"></span></div>':'';}
const challengeBank=age=>makePlan('aventura',{age,minutes:60,hideouts:[],materials:[]}).pistas;
function bankCards(age,print=false){const cards=challengeBank(age);return '<div class="challenge-bank '+(print?'print-bank':'')+'">'+cards.map((p,i)=>'<article class="card bank-card">'+adventureVisual(p)+'<div><h3>Desafio '+(i+1)+'</h3><p>'+esc(p.texto)+'</p></div></article>').join('')+'</div>';}
function bankPrint(age){return '<section class="print-sheet"><header class="print-brand"><div><p>Aventura em Casa</p><h2>Desafios com Lume · '+(age===6?'6–7 anos':'8–10 anos')+'</h2></div></header><p>Escolha cartões extras. O guardião lê ou entrega um por vez.</p>'+bankCards(age,true)+'</section>';}
function viewDesafios(age){age=Number(age)===8?8:6;return '<a class="back" href="#/pais">← Área dos pais</a><h1>Desafios com Lume</h1><p class="lead">Escolha cartões extras. O guardião lê ou entrega um por vez.</p><div class="row bank-tabs"><a class="cta '+(age===6?'':'ghost')+'" href="#/desafios/6">6–7 anos</a><a class="cta '+(age===8?'':'ghost')+'" href="#/desafios/8">8–10 anos</a></div><p><button class="cta ghost" data-action="print-bank" data-age="'+age+'">Imprimir os 8 cartões</button></p>'+bankCards(age);}
const activePlan=id=>S.progress.plans[id];
// Before personalization, print and adult answers use the same safe example.
const examplePlan=id=>makePlan(id,{age:8,minutes:45,hideouts:['Sofá','Livro','Mesa'],materials:[]});
const pistas=id=>(activePlan(id)||examplePlan(id)).pistas;
const rotaTexto=id=>(activePlan(id)||examplePlan(id)).rota;
const makePlan=(id,p)=>{
 const total=p.minutes===20?3:p.minutes===60?8:6, selected=LOCAIS.filter(l=>p.hideouts.includes(l[0]));
 const youngest=p.age<=7, themed=id==='aventura2';
 const challenges=youngest?[
 ['As três cores','Diga três cores que você vê daqui.','Vale olhar ao redor, sem tocar em nada.'],
 ['O eco','Repita três sons que o guardião fizer.','Peça ao guardião para bater palmas devagar.'],
 ['O nome secreto','Diga o nome de um animal e imite seu som.','Pense em um animal de que você gosta.'],
 ['A estátua','Faça uma pose de explorador e conte até cinco.','Não precisa pular nem correr.'],['O barco imaginário','Diga três coisas que levaria numa viagem imaginária.','Pense no que cabe numa mochila.'],['O dia feliz','Conte uma coisa que deixou você feliz hoje.','Pode ser algo bem pequeno.'],['O detetive de formas','Ache com os olhos um círculo e um quadrado.','Olhe os objetos perto do guardião.']
 ]:[
 ['O código das cores','Encontre com os olhos um objeto de cada uma destas cores: azul, verde e vermelho.','Pode trocar uma cor que não exista aqui.'],
 ['O enigma dos números','Qual número vem depois de dois, quatro, seis e oito?','A sequência aumenta de dois em dois.','Dez.'],
 ['A memória do guardião','Ouça: estrela, folha, livro, lua. Repita na ordem inversa.','Comece pela última palavra.','Lua, livro, folha, estrela.'],
 ['A palavra secreta','Pense em três coisas que começam com a mesma letra do seu nome.','O guardião pode sugerir uma letra mais fácil.'],['O enigma da luz','O que aparece numa superfície quando um objeto bloqueia a luz?','Pense na forma escura atrás do objeto.','A sombra.'],['O mapa mental','Descreva três lugares da casa como se fossem ilhas imaginárias.','Dê um nome criativo para cada ilha.'],['O guardião gentil','Imagine um modo de ajudar alguém da família hoje.','Pode ser ajudar a guardar brinquedos.']
 ];
 const n=Math.min(selected.length,total-1), out=[];
 for(let i=0;i<total;i++){
  const last=i===total-1, l=i<n?selected[i]:null;
  const c=challenges[(i-n+challenges.length*10+(themed?1:0))%challenges.length];
  const title=last?'O último segredo':l?l[0]:c[0];
  const texto=last?(themed?'Para abrir a última porta imaginária, conte uma coisa que aprendeu hoje. O guardião tem o tesouro!':'A estrela voltou a brilhar! Diga o que mais gostou da missão. O guardião tem o tesouro!'):l?(youngest?l[3]:l[2]):c[1];
  const resposta=last?'O guardião entrega o tesouro escolhido.':l?l[0]+': '+l[1]+'. Se usar cartões, a próxima pista fica aqui.':(c[3]||'Aceite uma resposta criativa e adequada.');
  out.push({titulo:title,texto,resposta,dicas:[last?'O tesouro está com o adulto.':l?l[3]:c[2]],entrega:i===0?'Leia a primeira pista ou entregue o primeiro cartão.':i<=n?'Se escondeu cartões, esta pista está no local encontrado na etapa anterior. Sem papel, leia em voz alta.':'Entregue o cartão seguinte ou leia a pista em voz alta.',fala:last?'Você conseguiu!':'Muito bem, explorador!'});
 }
 return {pistas:out,rota:[...selected.slice(0,n).map(l=>l[0]),...(total-n-1?['Desafios com o guardião']:[]),'Tesouro com o adulto'].join(' → '),age:p.age,minutes:p.minutes,materials:[...p.materials],hideouts:selected.slice(0,n).map(l=>l[0])};
};
const adventureOpening=(id,plan)=>id==='aventura2'?'Lume deixou um mapa de portas imaginárias. Vamos desvendar '+plan.pistas.length+' pistas juntos? As portas são de faz de conta: não abra portas ou janelas reais.':comNome(AVENTURA.falaInicial);
const cardAventura=id=>{const a=AVS[id];const st=S.progress[a.status];
 return `<a class="card mission-card" href="#/${id}"><img src="${a.img}" alt="Ilustração de ${esc(a.dados.titulo)}" loading="lazy"><div class="mission-body">
 <span class="badge">20–60 min · rota adaptável${st==='finished'?' · concluída ★':st==='playing'?' · em andamento':''}</span>
 <h3 style="margin-top:8px">${esc(a.dados.titulo)}</h3><p>Escolha o tempo e os lugares disponíveis. Receba pistas, dicas e respostas.</p></div></a>`};

function viewInicio(){
 const current=['aventura','aventura2'].find(id=>['playing','preparing'].includes(S.progress[AVS[id].status]));const resume=resumeExperience();
 return `<section class="welcome"><div class="welcome-copy"><p class="eyebrow">Brincadeiras longe da tela</p><h1>Mais tempo juntos.<br>Menos tempo nas telas.</h1><p class="lead">Encontre uma atividade para hoje, com o tempo e o espaço que você tem.</p><a class="cta" href="#/agora">Encontrar uma brincadeira <span aria-hidden="true">→</span></a><p class="small">Para famílias com crianças de 6 a 10 anos.</p></div><img src="assets/casa.webp" alt="Família explorando a casa com um baú de tesouro"></section>
 <nav class="home-counts" aria-label="Acesso rápido"><a href="#/categoria/aventuras"><b>2</b> aventuras <span aria-hidden="true">↗</span></a><a href="#/explorar"><b>${TODAS.length}</b> atividades <span aria-hidden="true">↗</span></a><a href="#/categoria/historias"><b>${HISTORIAS.length}</b> histórias <span aria-hidden="true">↗</span></a></nav>
 ${current?`<a class="resume card" href="#/${current}"><div><strong>Continuar sua aventura</strong><p>${esc(AVS[current].dados.titulo)} · ${S.progress[AVS[current].status]==='playing'?'pista '+(S.progress[AVS[current].step]+1)+' de '+pistas(current).length:'preparo'}</p></div><span>→</span></a>`:''}
 ${resume?'<a class="resume experience-resume card" href="'+resume.href+'">'+(resume.missionId?activityArt(missao(resume.missionId)):resume.storyId?storyVisual(HISTORIAS.find(h=>h.id===resume.storyId),resume.storyIndex,true):'<img src="'+resume.img+'" alt="">')+'<div><strong>Continuem de onde pararam</strong><p>'+esc(resume.title)+' · '+esc(resume.label)+'</p></div><span>→</span></a>':''}
 <div class="section-head"><h2>O que vocês querem fazer?</h2></div>
 <div class="world-grid">${CATEGORIAS.map(c=>{const img=categoryArt[c.id];return `<a class="world card" href="#/categoria/${c.id}">${img?`<img src="${img}" alt="" loading="lazy">`:`<div class="world-symbol" aria-hidden="true">${c.icon}</div>`}<div><h3>${esc(c.nome)}</h3><p>${esc(c.desc)}</p></div></a>`}).join('')}</div>
 <div class="section-head"><h2>Grandes aventuras</h2><a href="#/categoria/aventuras">Ver todas →</a></div><div class="feature-grid">${cardAventura('aventura')}${cardAventura('aventura2')}</div>
 <div class="section-head"><h2>Um momento de leitura</h2><a href="#/categoria/historias">Ver histórias →</a></div><div class="feature-grid">${HISTORIAS.slice(0,2).map(cardHistoria).join('')}</div>
 <div class="home-tools"><a class="card tool-tile" href="#/desafios"><img src="assets/aventuras/chave-capa.webp" alt="" loading="lazy"><div><h3>Desafios com Lume</h3><p>16 cartões prontos para brincar</p></div><span aria-hidden="true">→</span></a><a class="card tool-tile" href="guia.html"><div class="tool-symbol" aria-hidden="true">▤</div><div><h3>Guia dos Pais V3.1</h3><p>251 páginas para consultar ou imprimir</p></div><span aria-hidden="true">→</span></a></div><a class="resume card" href="#/passaporte"><div><strong>Seu passaporte</strong><p>${S.progress.stamps.length} de ${TOTAL_CARIMBOS} conquistas</p></div><span>→</span></a>
 <p class="small">A tela fica com o adulto. A brincadeira acontece no mundo real. <a href="#/pais"><strong>Orientações aos pais →</strong></a></p>`;
}
let quick={age:S.profile.age,minutes:20,local:'dentro',materials:'none'};
function viewAgora(){
 const opts=(values,sel)=>values.map(([v,t])=>`<option value="${v}" ${String(v)===String(sel)?'selected':''}>${t}</option>`).join('');
 return `<a class="back" href="#/inicio">← Início</a><h1>Uma brincadeira para agora</h1><p class="lead">Diga o que cabe no seu dia. Encontre opções sem ficar procurando.</p>
 <form id="quick" class="card quick"><label for="qage">Idade da criança</label><select id="qage">${opts([6,7,8,9,10].map(x=>[x,x+' anos']),quick.age)}</select>
 <label for="qtime">Tempo disponível</label><select id="qtime">${opts([[10,'10 minutos'],[20,'20 minutos'],[45,'45 minutos'],[60,'1 hora']],quick.minutes)}</select>
 <label for="qloc">Onde vocês vão brincar?</label><select id="qloc">${opts([['dentro','Dentro de casa'],['fora','Ao ar livre']],quick.local)}</select>
 <label for="qmat">Materiais disponíveis</label><select id="qmat">${opts([['none','Sem materiais'],['paper','Papel e lápis'],['house','Materiais variados de casa'],['sucata','Papelão e sucata'],['cozinha','Ingredientes de cozinha']],quick.materials)}</select>
 <button class="cta" type="submit">Encontrar opções →</button></form><div id="quick-result" aria-live="polite"></div>
 <h2>Outras formas de explorar</h2><div class="grid">${ATALHOS.map(a=>`<a class="card" href="#/atalho/${a.id}"><div class="tool-symbol" aria-hidden="true">✦</div><h3>${a.nome}</h3><p>${a.desc}</p></a>`).join('')}</div><p><a class="cta ghost" href="#/explorar">Buscar no catálogo completo</a></p>`;
}
function quickResults(){
 const q=quick;
 const score=m=>(S.progress.completedMissions.includes(m.id)?100:0)-(S.progress.favorites.includes(m.id)?20:0)+Math.abs(q.minutes-m.min);
 const list=TODAS.filter(m=>q.age>=m.idadeMin&&q.age<=m.idadeMax&&m.min<=q.minutes&&(m.local===q.local||m.local==='ambos')&&
 (['none','paper'].includes(q.materials)?['cores','quintal'].includes(m.id):['cores','quintal'].includes(m.id)||m.materialTipo===(q.materials==='house'?'casa':q.materials))).sort((a,b)=>score(a)-score(b));
 return `<h2>${list.length?list.length+' '+(list.length===1?'ideia':'ideias')+' para vocês':'Outras opções para hoje'}</h2><p class="small">${q.age} anos · até ${q.minutes} min · ${q.local==='dentro'?'dentro de casa':'ao ar livre'}</p><p class="small">${['none','paper'].includes(q.materials)?'Opções sem materiais obrigatórios.':'Confira a lista completa de materiais antes de começar.'}</p><div class="feature-grid">${list.map(cardMissao).join('')}</div>
 ${q.local==='dentro'&&q.minutes>=20?`<button class="resume card quick-adventure" data-action="quick-adventure"><div><strong>Uma caça ao tesouro adaptada</strong><p>Partindo de 20 minutos; pode ser só com as falas do adulto.</p></div><span>→</span></button>`:''}
 ${q.local==='dentro'?`<a class="resume card" href="#/categoria/historias"><div><strong>Um momento de história</strong><p>Leia em voz alta, sem preparar materiais.</p></div><span>→</span></a>`:''}
 <p><a class="cta ghost" href="#/explorar">Ver todas as atividades</a></p>`;
}
function listaAtalho(id){
 if(id==='10min')return TODAS.filter(m=>m.min<=10);
 if(id==='historia')return TODAS.filter(m=>m.tags.includes('historia'));
 if(id==='construir')return TODAS.filter(m=>m.cat==='construir');
 if(id==='sem-material')return TODAS.filter(m=>['cores','quintal'].includes(m.id));
 if(id==='energia')return TODAS.filter(m=>m.energia==='gastar'||m.tags.includes('energia'));
 if(id==='acalmar')return TODAS.filter(m=>m.energia==='acalmar'||m.tags.includes('acalmar'));
 return TODAS.filter(m=>m.tags.includes(id));
}
function viewAtalho(id){
 const a=ATALHOS.find(x=>x.id===id)||ATALHOS[0];const lista=listaAtalho(id);
 return `<a class="back" href="#/agora">← Voltar</a><h1>${esc(a.nome)}</h1>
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
  (!filtros.material||(filtros.material==='sem-material'?['cores','quintal'].includes(m.id):m.materialTipo===filtros.material))&&
  (!filtros.local||m.local===filtros.local||m.local==='ambos')&&
  (!filtros.energia||m.energia===filtros.energia)&&
  (!filtros.cat||m.cat===filtros.cat));
}
const sel=(id,label,opts)=>`<div><label for="f-${id}">${label}</label>
 <select id="f-${id}" data-filtro="${id}"><option value="">Todas</option>
 ${opts.map(([v,t])=>`<option value="${v}" ${filtros[id]===String(v)?'selected':''}>${t}</option>`).join('')}</select></div>`;
function viewExplorar(){
 const lista=aplicarFiltros(),active=Object.values(filtros).filter(Boolean).length;
 return `<header class="page-head"><h1>Explorar</h1><p class="lead">Escolha uma experiência que combine com seu dia.</p></header>
 <div class="explore-fast"><a class="cta" href="#/agora">Encontrar uma brincadeira →</a><a class="cta ghost" href="#/categoria/aventuras">Aventuras</a><a class="cta ghost" href="#/categoria/historias">Histórias</a></div>
 <section class="search-panel card"><h2>Buscar atividades</h2><label for="busca">Nome, material ou tema</label><input id="busca" type="search" placeholder="Ex.: robô, vulcão, almofada…" value="${esc(filtros.q)}" autocomplete="off">
 <details class="filter-details" ${active?'open':''}><summary>Filtros <span id="filter-count">${active?active+' ativos':'Escolher'}</span></summary><div class="filtros">
 ${sel('cat','Categoria',CATEGORIAS.filter(c=>!['aventuras','historias'].includes(c.id)).map(c=>[c.id,c.nome]))}
 ${sel('idade','Idade da criança',[6,7,8,9,10].map(a=>[a,a+' anos']))}
 ${sel('tempo','Tempo que tenho',[[10,'Até 10 min'],[15,'Até 15 min'],[20,'Até 20 min'],[45,'Até 45 min'],[60,'Até 60 min']])}
 ${sel('material','Material',[['sem-material','Sem material'],['casa','Coisas de casa'],['sucata','Sucata e papelão'],['cozinha','Cozinha']])}
 ${sel('local','Onde',[['dentro','Dentro de casa'],['fora','Fora de casa']])}
 ${sel('energia','Energia',[['gastar','Gastar energia'],['acalmar','Acalmar'],['neutra','Neutro']])}
 </div><button class="cta ghost mini" data-action="limpar-filtros">Limpar busca e filtros</button></details></section>
 <div class="category-links" aria-label="Categorias de atividades">${CATEGORIAS.filter(c=>!['aventuras','historias'].includes(c.id)).map(c=>`<a href="#/categoria/${c.id}">${esc(c.nome)}</a>`).join('')}</div>
 ${S.progress.favorites.length?`<h2>Favoritos</h2><div class="catalog-grid">${TODAS.filter(m=>S.progress.favorites.includes(m.id)).map(cardMissao).join('')}</div>`:''}
 <h2 class="catalog-heading">Atividades</h2><p class="small" id="resultado" role="status">${lista.length} ${lista.length===1?'atividade encontrada':'atividades encontradas'}</p>
 <div class="catalog-grid" id="listaAtividades">${lista.map(cardMissao).join('')||'<div class="card"><p>Nada com esses filtros. Tire um filtro e tente de novo.</p><button class="cta ghost mini" data-action="limpar-filtros">Limpar filtros</button></div>'}</div>`;
}
function viewCategoria(id){
 const c=CATEGORIAS.find(x=>x.id===id)||CATEGORIAS[0];
 if(id==='aventuras')return `<a class="back" href="#/explorar">← Explorar</a><header class="page-head"><h1>Grandes aventuras</h1><p class="lead">Monte uma rota de acordo com sua casa. Lume acompanha cada pista.</p></header><div class="catalog-grid adventures-grid">${cardAventura('aventura')}${cardAventura('aventura2')}</div><a class="card tool-tile" href="#/desafios"><img src="assets/aventuras/certificado.webp" alt=""><div><h3>Desafios com Lume</h3><p>16 cartões para brincar a qualquer hora</p></div><span aria-hidden="true">→</span></a>`;
 if(id==='historias')return `<a class="back" href="#/explorar">← Explorar</a><header class="page-head"><h1>Biblioteca de histórias</h1><p class="lead">7 histórias completas, com pausas e perguntas prontas. Escolha a próxima leitura.</p></header><div class="catalog-grid story-library">${HISTORIAS.map(cardHistoria).join('')}</div>`;
 const lista=TODAS.filter(m=>m.cat===id);
 return `<a class="back" href="#/explorar">← Explorar</a><header class="page-head"><h1>${esc(c.nome)}</h1><p class="lead">${esc(c.desc)} · ${lista.length} ${lista.length===1?'atividade':'atividades'}</p></header><div class="catalog-grid">${lista.map(cardMissao).join('')}</div>`;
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
 const detail=MISSION_DETAIL[m.id],items=detail[0],checked=S.progress.materialChecks[m.id]||[];
 const [_,prep,learning,sub,adult]=detail;
 const step=Math.max(0,Math.min(m.passos.length-1,Number(S.progress.missionSteps[m.id])||0));
 const adultLabel={junto:'Adulto participa',preparo:'Adulto prepara e acompanha',supervisão:'Supervisão próxima'}[adult];


 return `<a class="back" href="#/explorar">← Explorar</a>
 <div class="mission-intro"><section class="hero mission-visual">${activityArt(m,false)}${hasArt(m)?'':'<p class="small image-note">Ilustração temática da categoria</p>'}</section>
 <div class="mission-intro-copy"><h1>${esc(m.titulo)}</h1>${chips(m)}<p class="lead">${esc(m.objetivo)}</p><div class="row"><button class="cta ghost mini" data-action="favorite" data-id="${m.id}">${S.progress.favorites.includes(m.id)?'♥ Salvo':'♡ Favoritar'}</button><button class="cta ghost mini" data-action="print-mission" data-id="${m.id}">Imprimir ficha</button></div><button class="cta mission-start" data-action="jump-section" data-target="mission-prep">${step>0?'Rever preparo':'Preparar a atividade'} →</button>${step>0?'<button class="cta ghost mini" data-action="jump-section" data-target="mission-guide">Retomar etapa '+(step+1)+' </button>':''}</div></div>
 <nav class="section-nav" aria-label="Etapas da atividade"><button data-action="jump-section" data-target="mission-prep">Preparar</button><button data-action="jump-section" data-target="mission-guide">Brincar</button><button data-action="jump-section" data-target="mission-extras">Dicas e fichas</button></nav>
 <section id="mission-prep" class="guided-section"><h2>Prepare o momento</h2><div class="activity-facts"><div><strong>${prep} min</strong><span>preparo estimado</span></div><div><strong>${m.min} min</strong><span>atividade estimada</span></div><div><strong>${esc(adultLabel)}</strong><span>participação</span></div></div><div class="card learning-card"><h3>O que vamos descobrir</h3><p><strong>Habilidades exploradas:</strong> ${esc(learning)}.</p></div><div class="safety-first"><strong>Antes de começar</strong>${activityDetailArt(m.id,"safety")}<p>${esc(m.seguranca)}</p></div>
 <div class="card" style="margin-top:12px"><h3>Materiais</h3>${activityDetailArt(m.id,"materials")}<p>${esc(m.materiais)}</p>${items.length?`<p class="small" id="material-status" role="status">${items.filter((_,i)=>checked.includes(i)).length} de ${items.length} materiais conferidos. Marque os que separou.</p><div class="material-list">${items.map((item,i)=>`<label><input type="checkbox" data-material-id="${m.id}" data-index="${i}" ${checked.includes(i)?'checked':''}>${esc(item)}</label>`).join('')}</div>`:'<p>Nenhum material obrigatório.</p>'}<p><strong>Se faltar algo:</strong> ${esc(sub)}</p></div>
 <h2>Fale assim para começar</h2><div class="fala">“${esc(comNome(m.fala))}”</div><button class="cta" data-action="jump-section" data-target="mission-guide">${step>0?'Retomar etapa '+(step+1):'Vamos brincar'} →</button></section>
 <section class="guided-section" id="mission-guide"><div class="section-head"><h2>Como conduzir</h2><span class="step-counter">Etapa ${step+1} de ${m.passos.length}</span></div><div class="card guided"><div class="progress" role="progressbar" aria-label="Etapas da atividade" aria-valuenow="${step+1}" aria-valuemin="0" aria-valuemax="${m.passos.length}"><i style="width:${(step+1)/m.passos.length*100}%"></i></div><div class="guided-spread">${stepArt(m.id,step)}<div class="guide-content"><p class="guide-text">${esc(comNome(m.passos[step]))}</p><div class="row guide-controls"><button class="cta ghost mini" data-action="mission-step" data-id="${m.id}" data-delta="-1" ${step===0?'disabled':''}>← Anterior</button>${step===m.passos.length-1?`<button class="cta mini" data-action="jump-section" data-target="mission-extras">Encerrar →</button>`:`<button class="cta mini" data-action="mission-step" data-id="${m.id}" data-delta="1">Próxima etapa →</button>`}</div></div></div><details class="all-steps"><summary>Ver todas as etapas</summary><ol class="steps">${m.passos.map((p,i)=>`<li class="illustrated-step">${stepArt(m.id,i,true)}<div>${esc(comNome(p))}</div></li>`).join('')}</ol></details></div></section>
 <section id="mission-extras" class="guided-section">
 ${extraHTML(m)}
 <h2>Se travar</h2><div class="card"><p>${esc(comNome(m.dica))}</p></div>
 <h2>Segurança</h2><div class="card"><p>${esc(m.seguranca)}</p><p><strong>Variação:</strong> ${esc(m.variacao)}</p></div>
 ${m.imprimivel?`<h2>Folha para imprimir</h2><div class="card"><p class="worksheet-text">${esc(comNome(m.imprimivel))}</p><p><button class="cta ghost mini" data-action="print-mission" data-id="${m.id}">Imprimir somente esta ficha</button></p></div>`:''}
 <h2>Para encerrar</h2><div class="fala">${esc(comNome(m.fim))}</div>
 <button class="cta" data-action="carimbar" data-id="${m.id}">${feita(m.id)?'★ Carimbo já conquistado':'Carimbar passaporte'}${carimbo?' · '+esc(carimbo.nome):''}</button></section>`;
}
function viewHistoria(id){
 const h=HISTORIAS.find(x=>x.id===id)||HISTORIAS[0];
 if(storyId!==h.id){storyId=h.id;storyIdx=S.progress.storyPositions[h.id]||0}
 const total=h.partes.length;storyIdx=Math.max(0,Math.min(storyIdx,total-1));const parte=h.partes[storyIdx];
 const fim=storyIdx>=total-1,large=!!S.profile.largeReading;
 return `<a class="back" href="#/categoria/historias">← Biblioteca</a><header class="reader-head"><div><p class="eyebrow">${esc(h.tema)} · ${h.min} min</p><h1>${esc(h.titulo)}</h1></div><button class="text-size" data-action="story-size" aria-pressed="${large}" aria-label="Alternar texto maior">Aa ${large?'−':'+'}</button></header>
 <div class="reader-progress"><span>Parte ${storyIdx+1} de ${total}</span><div class="progress" role="progressbar" aria-label="Progresso da leitura" aria-valuemin="0" aria-valuemax="${total}" aria-valuenow="${storyIdx+1}"><i style="width:${(storyIdx+1)/total*100}%"></i></div></div>
 <div class="reader-spread"><section class="hero story-hero">${storyVisual(h,storyIdx)}</section><div class="reader-content"><div class="story ${large?'large-reading':''}" aria-live="polite">${typeof parte==='string'?`<p>${esc(comNome(parte))}</p>`:`<div class="pause"><strong>Pausa para conversar</strong><p>${esc(comNome(parte.pausa))}</p></div>`}${fim?'<p class="reader-end">Fim</p>':''}</div>
 <div class="row reader-controls"><button class="cta ghost" data-action="story-prev" ${storyIdx===0?'disabled':''}>← Anterior</button>${fim?`<button class="cta" data-action="story-done" data-id="${h.id}">Concluir leitura</button>`:`<button class="cta" data-action="story-next">Continuar →</button>`}</div>${fim?`<div class="row"><button class="cta ghost mini" data-action="story-restart">Ler de novo</button><a class="cta ghost mini" href="#/categoria/historias">Outra história</a></div>`:''}</div></div>`;
}
function viewAventura(id){
 const a=AVS[id],d=a.dados,st=S.progress[a.status];
 if(st==='finished')return viewCertificado(id);
 if(st==='playing'){
  const list=pistas(id),total=list.length,i=Math.min(S.progress[a.step],total-1);const p=list[i];
  return `<a class="back" href="#/inicio">← Pausar e voltar</a>
  <header class="page-head game-heading"><p class="eyebrow">${esc(d.titulo)}</p><h1>Pista ${i+1} de ${total}</h1></header>
  <div class="progress"><i style="width:${((i+1)/total)*100}%"></i></div>
  <p class="small guardian-instruction">${esc(comNome(p.entrega))}</p><div class="game-spread"><figure class="adventure-illustration">${adventureVisual(p)}</figure><div class="game-copy"><div class="pista">“${esc(comNome(p.texto))}”${challengeColors(p)}</div>
  ${p.extra?`<div class="card"><p>${esc(comNome(p.extra))}</p></div>`:''}
  <div class="help-actions"><button class="cta ghost mini" data-action="dica" data-av="${id}" data-i="${i}">Preciso de uma dica</button><button class="cta ghost mini" data-action="resposta" data-av="${id}" data-i="${i}">Resposta só do adulto</button></div><div id="dicas" aria-live="polite"></div><div id="resposta" aria-live="polite"></div>
  ${p.fala?`<div class="fala">Fale assim: “${esc(comNome(p.fala))}”</div>`:''}
  <button class="cta" data-action="achou" data-av="${id}">${i<total-1?'Conseguiu! Próxima pista →':'Abriu o baú!'}</button></div></div>`;
 }
 const p=S.profile;
 return `<a class="back" href="#/inicio">← Voltar</a>
 <section class="hero adventure-intro"><img src="${a.img}" alt="Ilustração de ${esc(d.titulo)}">
 <div class="hero-body"><span class="badge">3, 6 ou 8 pistas · 20 a 60 min estimados</span>
 <h1>${esc(d.titulo)}</h1><p class="lead">${esc(id==='aventura2'?'Lume deixou um mapa de portas imaginárias. Cada desafio abre uma parte do mapa. As portas são de faz de conta; não abra portas ou janelas reais.':comNome(d.abertura))}</p></div></section>
 <nav class="adventure-stages" aria-label="Etapas da aventura"><span class="${st==='preparing'?'':'current'}">1. Personalizar</span><span class="${st==='preparing'?'current':''}">2. Preparar</span><span>3. Brincar</span></nav><details class="card adventure-config" ${st==='preparing'&&activePlan(id)?'':'open'}><summary>${st==='preparing'?'Alterar opções da aventura':'Personalize para a sua casa'}</summary>
 <form id="perfil" data-av="${id}">
 <label for="nome">Nome da criança (opcional)</label>
 <input id="nome" maxlength="40" value="${esc(p.childName)}" placeholder="Ex.: Miguel" autocomplete="off">
 <div class="form-columns"><div><label for="idade">Idade</label>
 <select id="idade">${[6,7,8,9,10].map(x=>`<option ${p.age===x?'selected':''}>${x}</option>`).join('')}</select>
 </div><div><label for="tempo">Tempo da aventura</label>
 <select id="tempo"><option value="20" ${p.minutes===20?'selected':''}>20 min · Rapidinha</option>
 <option value="45" ${p.minutes===45?'selected':''}>45 min · Completa</option>
 <option value="60" ${p.minutes===60?'selected':''}>60 min · Sem pressa</option></select>
 </div></div><fieldset><legend>O que você tem em casa</legend>
 <div class="checks">${['Papel e lápis','Almofadas','Copos','Caixa de papelão','Lanterna','Fita adesiva','Bolinha'].map(m=>
  `<label><input type="checkbox" name="material" value="${m}" ${p.materials.includes(m)?'checked':''}>${m}</label>`).join('')}</div>
 </fieldset><fieldset><legend>Quais lugares seguros estão disponíveis?</legend>
 <div class="checks">${LOCAIS.map(l=>l[0]).map(m=>
  `<label><input type="checkbox" name="hideout" value="${esc(m)}" ${p.hideouts.includes(m)?'checked':''}>${esc(m)}</label>`).join('')}</div>
 <p class="small">Marque apenas locais ao alcance da criança, sem subir ou abrir portas. Na aventura da Lume, as portas são imaginárias. Se marcar poucos ou nenhum, completamos a rota com desafios ao lado do adulto.</p>
 </fieldset><button class="cta" type="submit">Montar minha aventura →</button></form></details>
 <div id="preparo">${st==='preparing'&&activePlan(id)?preparoHTML(id):''}</div>`;
}
function preparoHTML(id){
 const a=AVS[id],d=a.dados,plan=activePlan(id);if(!plan)return '';
 return `<h2>Sua aventura está pronta!</h2><div class="card"><div class="meta"><span class="chip">${plan.minutes} min estimados</span><span class="chip">${plan.pistas.length} pistas</span><span class="chip">${plan.age} anos</span></div><p><strong>Rota:</strong> ${esc(plan.rota)}</p><p>${plan.materials.includes('Papel e lápis')?'Se quiser, copie ou imprima as pistas.':'Sem papel? Leia cada pista na tela em voz alta; não precisa esconder cartões.'}</p></div>
 <h2>Preparo do guardião</h2><details class="card"><summary>Guia visual de esconderijos seguros (só adulto)</summary><p class="small">Exemplos de lugares acessíveis, não uma rota. Não mostre à criança durante a busca.</p><img src="assets/esconderijos-seguros-v3.webp" alt="Nove exemplos de cartões em pontos seguros, sem subir ou entrar em móveis" loading="lazy" style="display:block;width:100%;height:auto;border-radius:12px"></details><ol class="steps"><li>Escolha um tesouro simbólico, como escolher a próxima brincadeira. Mantenha-o com você.</li><li>Confira os lugares da rota, todos no chão ou ao alcance. Não use portas de saída, janelas, tomadas, locais altos ou produtos perigosos.</li><li>Escolha o modo: no digital, leia as pistas e procurem o local; com papel, entregue a Pista 1 na mão e esconda as próximas conforme o mapa abaixo.</li></ol>${plan.hideouts.length?`<div class="card"><h3>Mapa de preparo dos cartões</h3><ol class="steps">${plan.hideouts.map((loc,i)=>`<li>Esconda a Pista ${i+2} ${esc(LOCAIS.find(l=>l[0]===loc)[1])}. A resposta da Pista ${i+1} leva até ela.</li>`).join('')}</ol><p>Guarde com você os cartões de desafios restantes e o tesouro final.</p></div>`:'<div class="card"><p>Todos os desafios acontecerão junto de você. Não precisa esconder nada.</p></div>'}
 <div class="fala">“${esc(adventureOpening(id,plan))}”</div><p><button class="cta ghost" data-action="print-route" data-av="${id}">Imprimir somente minhas pistas</button></p>
 <button class="cta" data-action="comecar" data-av="${id}">Começar a aventura →</button>`;
}
function viewCertificado(id){
 id=AVS[id]?id:'aventura';const a=AVS[id],d=a.dados;
 if(!earned(id))return `<a class="back" href="#/passaporte">← Passaporte</a><h1>Seu certificado espera por você</h1><p class="lead">Concluam a aventura para celebrar esta conquista.</p><a class="cta" href="#/${a.stamp}">Ir à aventura</a>`;
 const data=dateLabel(id);
 return `<div class="eyebrow" style="text-align:center">${esc(d.titulo)} · concluída</div>
 <h1 style="text-align:center">Parabéns, ${esc(nome())}!</h1>
 <div class="cert"><img class="certificate-art" src="${CERTIFICATE_ART}" alt="Lume e a exploradora celebram a conquista">
 <div class="eyebrow">Certificado oficial</div><h2 style="margin:8px 0">${esc(comNome(a.certTitulo))}</h2>
 ${/^Certificamos/.test(a.certTexto)?`<div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto).replace('Certificamos que '+nome(),'').trim().replace(/\s*Data:.*$/,''))}</p>`:`<p>Este certificado prova que</p><div class="name">${esc(nome())}</div><p>${esc(comNome(a.certTexto))}</p>`}
 ${data?`<p class="small">Data da aventura: ${data}</p>`:''}
 <p class="small">Assinatura do guardião da aventura: ______________________</p></div>
 <h2>Celebração</h2><div class="card">${(activePlan(id)?['Entregue o tesouro simbólico e o certificado.','Pergunte qual desafio foi o mais divertido e o que a criança aprendeu.','Celebrem juntos e escolham uma próxima experiência.']:d.celebracao).map(c=>`<p>${esc(comNome(c))}</p>`).join('')}</div>
 <p><a class="cta" href="#/passaporte">Ver passaporte 🎖</a></p>
 <p><button class="cta ghost" data-action="print-cert" data-av="${id}">Imprimir este certificado</button></p>
 <p><button class="cta ghost" data-action="rejogar" data-av="${id||'aventura'}">Jogar de novo</button></p>`;
}
function viewPassaporte(){
 const n=S.progress.stamps.length,read=S.progress.storiesRead.length,last=CARIMBOS.find(c=>c.id===S.progress.stamps[S.progress.stamps.length-1]);
 const groups=CATEGORIAS.filter(c=>c.id!=='historias').map(c=>({c,stamps:CARIMBOS.filter(s=>c.id==='aventuras'?!!AVS[s.id]:missao(s.id)?.cat===c.id)})).filter(g=>g.stamps.length);
 return `<section class="passport-cover"><div class="passport-cover-image"><img src="assets/casa.webp" alt="Família encontrando um tesouro em casa"></div><div class="passport-cover-content"><div class="passport-brand">Aventura em Casa</div><h1>Passaporte<br>do Explorador</h1><div class="passport-name">${esc(nome())} · ${S.profile.age} anos</div><p>Uma coleção de momentos que vocês viveram juntos.</p><div class="passport-counts"><div><b>${n}</b> de ${TOTAL_CARIMBOS} conquistas</div><div><b>${read}</b> de ${HISTORIAS.length} histórias</div></div><div class="progress" role="progressbar" aria-label="Conquistas do passaporte" aria-valuenow="${n}" aria-valuemin="0" aria-valuemax="${TOTAL_CARIMBOS}"><i style="width:${n/TOTAL_CARIMBOS*100}%"></i></div></div></section>
 <div class="passport-actions"><button class="cta ghost" data-action="print-passport">Imprimir meu passaporte</button><a class="cta" href="#/agora">Escolher próxima experiência →</a></div><details class="card passport-profile"><summary>Personalizar nome e idade do explorador</summary><form id="passport-profile"><label for="pass-name">Nome ou apelido (opcional)</label><input id="pass-name" name="pass-name" maxlength="40" autocomplete="off" value="${esc(S.profile.childName)}" placeholder="Explorador"><label for="pass-age">Idade</label><select id="pass-age">${[6,7,8,9,10].map(age=>'<option value="'+age+'" '+(age===S.profile.age?'selected':'')+'>'+age+' anos</option>').join('')}</select><button class="cta" type="submit">Salvar neste aparelho</button><p class="small">A informação fica somente neste navegador. Não precisa informar o nome completo.</p></form></details>
 ${last?`<section class="latest-achievement card">${achievementVisual(last.id)}<div><span class="eyebrow">Conquistas vividas</span><h3>${n===TOTAL_CARIMBOS?'Todas as conquistas!':esc(last.nome)}</h3><p>Guardem uma lembrança do momento: o que foi mais divertido?</p></div></section>`:''}
 <h2>Seus mundos</h2><div class="world-progress">${groups.map(({c,stamps})=>{const k=stamps.filter(s=>S.progress.stamps.includes(s.id)).length;return `<a class="world-progress-card" href="#/categoria/${c.id}"><img src="${categoryArt[c.id]}" alt=""><div><strong>${esc(c.nome)}</strong><span>${k} de ${stamps.length}</span><div class="progress"><i style="width:${k/stamps.length*100}%"></i></div></div></a>`}).join('')}</div>
 ${groups.map(({c,stamps})=>`<section class="stamp-world"><h2>${esc(c.nome)}</h2><div class="passport-seals">${stamps.map(s=>passportStamp(s)).join('')}</div></section>`).join('')}
 <h2>Certificados das grandes aventuras</h2><div class="feature-grid">${Object.entries(AVS).map(([id,v])=>`<a class="card certificate-link" href="#/certificado/${id}"><img src="${v.img}" alt=""><div><h3>${esc(v.certTitulo)}</h3><p>${earned(id)?'Conquistado · abrir certificado':'Conclua a aventura para liberar'}</p></div></a>`).join('')}</div>`;
}
function passportPrint(){return `<section class="print-sheet explorer-print"><header class="print-brand"><img src="assets/casa.webp" alt=""><div><p>Aventura em Casa</p><h2>Meu Passaporte de Explorador</h2><p>Nome: ${esc(nome())} · Idade: ${S.profile.age}</p></div></header><p>Em cada conquista, pinte a estrela, desenhe o seu símbolo ou peça ao guardião para assinar.</p><div class="passport-seals">${CARIMBOS.map(c=>passportStamp(c,true)).join('')}</div><div class="memory-line"><strong>Minha lembrança favorita:</strong> ________________________________________</div></section>`}
function certificatePrint(id){if(!earned(id))return '';const v=AVS[id];return `<section class="print-sheet"><article class="certificate-paper"><img src="${CERTIFICATE_ART}" alt="Lume e a exploradora celebram a conquista"><div class="certificate-inner"><p class="eyebrow">Aventura em Casa · Certificado de conquista</p><h2>${esc(comNome(v.certTitulo))}</h2><p>Com alegria, celebramos</p><div class="certificate-name">${esc(nome())}</div><p>${esc(comNome(v.certTexto))}</p><p>${dateLabel(id)?'Data: '+dateLabel(id):'Data: __________________'}</p><div class="signature">________________________________<br>Guardião da aventura</div></div></article></section>`}

function viewPais(){
 const n=S.progress.stamps.length;
 const estado=id=>({not_started:'Ainda não começou',preparing:'Em preparo',playing:`Em andamento · pista ${Math.min(S.progress[AVS[id].step]+1,pistas(id).length)} de ${pistas(id).length}`,finished:'Concluída'}[S.progress[AVS[id].status]]||'Ainda não começou');
 return `<header class="page-head"><h1>Área dos pais</h1><p class="lead">Tudo o que você precisa para conduzir a brincadeira, imprimir e acompanhar as conquistas.</p></header>
 <a class="parent-guide card" href="guia.html"><img src="assets/casa.webp" alt="Família explorando a casa"><div><p class="eyebrow">Guia dos Pais V3.1</p><h2>O guia completo</h2><p>251 páginas · histórias, atividades e cartões ilustrados</p><span class="text-link">Abrir guia →</span></div></a>
 <div class="parent-tools"><a class="card tool-tile" href="#/imprimir"><div class="tool-symbol" aria-hidden="true">▤</div><div><h3>Imprimir folhas</h3><p>Pistas, mapas, fichas e certificados</p></div><span aria-hidden="true">→</span></a><a class="card tool-tile" href="#/desafios"><img src="assets/aventuras/certificado.webp" alt=""><div><h3>Desafios com Lume</h3><p>16 cartões por faixa etária</p></div><span aria-hidden="true">→</span></a><a class="card tool-tile" href="#/passaporte"><div class="tool-symbol" aria-hidden="true">✦</div><div><h3>Passaporte</h3><p>${n} de ${TOTAL_CARIMBOS} carimbos · ${S.progress.storiesRead.length} de ${HISTORIAS.length} histórias lidas</p></div><span aria-hidden="true">→</span></a><a class="card tool-tile" href="#/explorar"><div class="tool-symbol" aria-hidden="true">⌕</div><div><h3>Buscar atividades</h3><p>Por idade, tempo, material e energia</p></div><span aria-hidden="true">→</span></a></div>
 <h2>Preparar aventuras</h2><div class="parent-tools">${Object.entries(AVS).map(([id,v])=>`<a class="card tool-tile" href="#/${id}"><img src="${v.img}" alt=""><div><h3>${esc(v.dados.titulo)}</h3><p>${estado(id)}</p></div><span aria-hidden="true">→</span></a>`).join('')}</div>
 <h2>Respostas reservadas ao adulto</h2>${['aventura','aventura2'].map(id=>`<details class="card adult-answers"><summary>${esc(AVS[id].dados.titulo)}</summary><div class="secret">${activePlan(id)?'':'<p>Roteiro de exemplo. Personalize a aventura para obter suas respostas.</p>'}${pistas(id).map((p,i)=>`<p><strong>Pista ${i+1} · ${esc(p.titulo)}:</strong> ${esc(comNome(p.resposta))}</p>`).join('')}</div></details>`).join('')}
 <h2>Como funciona</h2><div class="card"><ol class="adult-how"><li>Escolha aventura, história ou atividade.</li><li>Siga um passo de cada vez.</li><li>Use as dicas só se a criança travar.</li><li>No final, carimbe o passaporte.</li></ol><p>Não imprima o guia inteiro: só as folhas da criança. Sem impressora, copie cada pista à mão num papel dobrado.</p><p class="small">O progresso fica salvo neste aparelho, no navegador. Sem conta, sem senha.</p></div><details class="card reset-details"><summary>Gerenciar progresso</summary><div id="resetArea"><button class="cta ghost" data-action="reset1">Recomeçar do zero</button></div></details>`;
}
function adventureClues(id){const v=AVS[id];return `<section class="print-sheet"><header class="print-brand"><div><p>Aventura em Casa</p><h2>${esc(v.dados.titulo)}</h2><p>Cartões de pistas para recortar. ${activePlan(id)?'Roteiro personalizado.':'Roteiro de exemplo: prepare os locais ou crie sua própria rota antes de jogar.'}</p></div></header><div class="clue-grid">${pistas(id).map((p,i)=>`<div class="clue treasure-clue">${adventureVisual(p)}<span class="clue-number">${i+1}</span><strong>Pista ${i+1}</strong><p>${esc(comNome(p.texto))}</p>${challengeColors(p)}<small>Recorte na linha pontilhada.</small></div>`).join('')}</div></section>`}
function adventureMap(id){const v=AVS[id];return `<section class="print-sheet"><header class="print-brand"><img src="${v.img}" alt=""><div><p>Aventura em Casa</p><h2>Meu mapa de explorador</h2><p>${esc(v.dados.titulo)} · ${esc(nome())}${activePlan(id)?'':' · Roteiro de exemplo'}</p></div></header><p>Desenhe os lugares que você encontrou, trace seu caminho e marque o tesouro com um X.</p><div class="map-drawing"><span>★</span><span>✦</span><span>✦</span><span>Desenhe aqui o caminho da sua aventura</span></div><h3>Meu registro de pistas</h3><div class="map-checks">${pistas(id).map((p,i)=>`<span>☐ Pista ${i+1}</span>`).join('')}</div><p>O que mais gostei: __________________________________________________</p></section>`}
function missionPrint(id){const m=missao(id);if(!m)return '';const [items,prep,learning,sub]=MISSION_DETAIL[id];return `<section class="print-sheet"><header class="print-brand">${activityArt(m,false)}<div><p>Aventura em Casa · Guia do adulto</p><h2>${esc(m.titulo)}</h2><p>${prep} min de preparo · ${m.min} min de atividade</p></div></header><p><strong>Objetivo:</strong> ${esc(m.objetivo)} · ${esc(learning)}</p><h3>Separe os materiais</h3>${activityDetailArt(m.id,"materials")}<p>${items.length?items.map(x=>'☐ '+esc(x)).join(' · '):'Nenhum obrigatório'}</p><p>${esc(m.materiais)}</p><p>Alternativa: ${esc(sub)}</p><h3>Como conduzir</h3><p>“${esc(comNome(m.fala))}”</p><ol>${m.passos.map((x,i)=>'<li class="illustrated-step">'+stepArt(m.id,i,true)+'<div>'+esc(comNome(x))+'</div></li>').join('')}</ol>${extraHTML(m)}<p><strong>Se a criança travar:</strong> ${esc(comNome(m.dica))}</p>${activityDetailArt(m.id,"safety")}<p><strong>Segurança:</strong> ${esc(m.seguranca)}</p><p><strong>Variação:</strong> ${esc(m.variacao)}</p><p><strong>Encerramento:</strong> ${esc(comNome(m.fim))}</p>${m.imprimivel?'<h3>Folha da criança</h3><p class="worksheet-text">'+esc(comNome(m.imprimivel))+'</p>':''}</section>`}
function viewImprimir(){
 return `<a class="back" href="#/pais">← Área dos pais</a><h1>Kit de exploração para imprimir</h1><p class="lead">Escolha uma folha de cada vez. Tudo funciona também sem impressora.</p><section class="card print-kit-card"><img src="assets/casa.webp" alt=""><div><h2>Passaporte do Explorador</h2><p>Carimbos para preencher no papel e guardar as conquistas.</p><button class="cta" data-action="print-passport">Imprimir passaporte</button></div></section>
 <h2>Grandes aventuras</h2><div class="feature-grid">${Object.entries(AVS).map(([id,v])=>`<article class="card print-kit-card"><img src="${v.img}" alt=""><div><h3>${esc(v.dados.titulo)}</h3><button class="cta ghost" data-action="print-route" data-av="${id}">Cartões de pistas</button><button class="cta ghost" data-action="print-map" data-av="${id}">Mapa para desenhar</button>${earned(id)?`<button class="cta ghost" data-action="print-cert" data-av="${id}">Certificado conquistado</button>`:'<p class="small">Certificado disponível após a conclusão.</p>'}</div></article>`).join('')}</div>
 <h2>Banco de desafios ilustrados</h2><div class="row"><button class="cta ghost" data-action="print-bank" data-age="6">6–7 anos</button><button class="cta ghost" data-action="print-bank" data-age="8">8–10 anos</button></div><h2>Fichas individuais das atividades</h2><div class="print-mission-list">${TODAS.map(m=>`<button class="card print-mission-item" data-action="print-mission" data-id="${m.id}">${activityArt(m)}<span><strong>${esc(m.titulo)}</strong><small>${m.min} min · materiais e etapas</small></span><span aria-hidden="true">↓</span></button>`).join('')}</div><h2>Guia para os pais</h2><a class="cta ghost" href="guia.html">Baixar Guia dos Pais (PDF)</a>`;
}

function render(manterScroll){
 const hash=location.hash.replace(/^#\//,'')||'inicio';
 const [rota,param]=hash.split('/');
 let html='',nav=rota;
 if(rota==='inicio'||rota==='')html=viewInicio();
 else if(rota==='agora'){html=viewAgora();nav='explorar'}
 else if(rota==='atalho'){html=viewAtalho(param);nav='explorar'}
 else if(rota==='explorar')html=viewExplorar();
 else if(rota==='categoria'){html=viewCategoria(param);nav=param==='historias'?'historia':'explorar'}
 else if(rota==='missao'){html=viewMissao(param);nav='explorar'}
 else if(rota==='historia'){html=viewHistoria(param);nav='historia'}
 else if(rota==='aventura'||rota==='aventura2'){html=viewAventura(rota);nav='inicio'}
 else if(rota==='certificado'){html=viewCertificado(param);nav='passaporte'}
 else if(rota==='passaporte')html=viewPassaporte();
 else if(rota==='pais')html=viewPais();
 else if(rota==='imprimir'){html=viewImprimir();nav='pais'}
 else if(rota==='desafios'){html=viewDesafios(param);nav='pais'}
 else html=viewInicio();
 $('#app').innerHTML=html;
 document.querySelectorAll('[data-nav]').forEach(a=>{const active=a.dataset.nav===nav;a.classList.toggle('active',active);if(active)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 $('#topPass').textContent=`★ ${S.progress.stamps.length}/${TOTAL_CARIMBOS}`;
 if(!manterScroll)window.scrollTo(0,0);
 const passportForm=$('#passport-profile');if(passportForm)passportForm.addEventListener('submit',e=>{e.preventDefault();S.profile.childName=$('#pass-name').value.trim().slice(0,40);S.profile.age=+$('#pass-age').value;const ok=save();render(true);toast(ok?'Passaporte personalizado!':'Não foi possível salvar neste navegador.');});
 const form=$('#perfil');
 if(form)form.addEventListener('submit',e=>{e.preventDefault();const id=form.dataset.av;
  S.profile.childName=$('#nome').value.trim().slice(0,40);
  S.profile.age=+$('#idade').value;S.profile.minutes=+$('#tempo').value;
  S.profile.materials=[...form.querySelectorAll('[name=material]:checked')].map(x=>x.value);
  S.profile.hideouts=[...form.querySelectorAll('[name=hideout]:checked')].map(x=>x.value);
  S.progress.plans[id]=makePlan(id,S.profile);S.progress[AVS[id].status]='preparing';S.progress[AVS[id].step]=0;
  save();render(true);
  $('#preparo').scrollIntoView({behavior:'smooth',block:'start'});toast('Personalização salva neste aparelho ★')});
 const qform=$('#quick');if(qform)qform.addEventListener('submit',e=>{e.preventDefault();quick={age:+$('#qage').value,minutes:+$('#qtime').value,local:$('#qloc').value,materials:$('#qmat').value};$('#quick-result').innerHTML=quickResults();$('#quick-result').scrollIntoView({behavior:'smooth',block:'start'});});
 const busca=$('#busca');
 if(busca)busca.addEventListener('input',()=>{filtros.q=busca.value;atualizarLista()});
 document.querySelectorAll('[data-filtro]').forEach(s=>s.addEventListener('change',()=>{
  filtros[s.dataset.filtro]=s.value;atualizarLista()}));
}
function printOnly(html){if(!html)return;document.getElementById('print-only')?.remove();const box=document.createElement('div');box.id='print-only';box.innerHTML=html;document.body.append(box);document.body.classList.add('printing-only');const clean=()=>{box.remove();document.body.classList.remove('printing-only')};const ready=[...box.querySelectorAll('img')].map(img=>{img.loading='eager';return img.decode?img.decode().catch(()=>{}):Promise.resolve()});Promise.race([Promise.allSettled(ready),new Promise(resolve=>setTimeout(resolve,1200))]).then(()=>{window.addEventListener('afterprint',clean,{once:true});try{window.print()}catch(e){toast('Não foi possível abrir a impressão neste navegador.');clean()}});}
function atualizarLista(){
 const lista=aplicarFiltros();const box=$('#listaAtividades');if(!box)return;
 box.innerHTML=lista.map(cardMissao).join('')||'<div class="card"><p>Nada com esses filtros. Tire um filtro e tente de novo.</p></div>';
 $('#resultado').textContent=`${lista.length} ${lista.length===1?'atividade encontrada':'atividades encontradas'}`;const count=$('#filter-count');if(count){const n=Object.values(filtros).filter(Boolean).length;count.textContent=n?n+' ativos':'Escolher';}
}
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-action]');if(!b)return;
 const a=b.dataset.action,av=b.dataset.av;
 if(a==='carimbar'){if(!missao(b.dataset.id))return;carimbar(b.dataset.id);toast('Carimbo conquistado! 🎖');location.hash='#/passaporte'}
 if(a==='quick-adventure'){const id='aventura';if(!['playing','preparing'].includes(S.progress[AVS[id].status])){S.profile.age=quick.age;S.profile.minutes=quick.minutes>=60?60:quick.minutes>=45?45:20;S.profile.materials=quick.materials==='paper'?['Papel e lápis']:[];S.profile.hideouts=[];save()}location.hash='#/aventura'}
 if(a==='limpar-filtros'){filtros={q:'',idade:'',tempo:'',material:'',local:'',energia:'',cat:''};render(true)}
 if(a==='jump-section'){const target=document.getElementById(b.dataset.target);if(target){target.scrollIntoView({behavior:'smooth',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}}
 if(a==='story-size'){S.profile.largeReading=!S.profile.largeReading;save();render(true);document.querySelector('[data-action=story-size]')?.focus();}
 if(a==='story-next'){S.progress.lastExperience={type:'story',id:storyId};storyIdx++;S.progress.storyPositions[storyId]=storyIdx;save();render()}
 if(a==='story-prev'){S.progress.lastExperience={type:'story',id:storyId};storyIdx=Math.max(0,storyIdx-1);S.progress.storyPositions[storyId]=storyIdx;save();render()}
 if(a==='story-restart'){S.progress.lastExperience={type:'story',id:storyId};storyIdx=0;S.progress.storyPositions[storyId]=0;save();render()}
 if(a==='story-done'){if(!S.progress.storiesRead.includes(b.dataset.id))S.progress.storiesRead.push(b.dataset.id);save();toast('História lida juntinhos ★');location.hash='#/categoria/historias'}
 if(a==='comecar'){S.progress[AVS[av].status]='playing';S.progress[AVS[av].step]=0;save();render();toast('Missão aceita, explorador! ★')}
 if(a==='achou'){const i=S.progress[AVS[av].step];
  if(i>=pistas(av).length-1){S.progress[AVS[av].status]='finished';S.progress[AVS[av].fim]=new Date().toISOString();carimbar(AVS[av].stamp);save();location.hash='#/certificado/'+av}
  else{S.progress[AVS[av].step]=i+1;save();render();toast('Pista encontrada! ⭐')}}
 if(a==='rejogar'){delete S.progress.plans[av];S.progress[AVS[av].status]='not_started';S.progress[AVS[av].step]=0;save();location.hash='#/'+av;render()}
 if(a==='dica'){const p=pistas(av)[+b.dataset.i];const box=$('#dicas');
  const n=box.children.length;
  if(n<p.dicas.length)box.innerHTML+=`<div class="lume"><div class="star">💡</div><p style="margin:0">${esc(comNome(p.dicas[n]))}</p></div>`;
  else toast('Sem mais dicas: aponte com o olhar 😉')}
 if(a==='resposta'){const p=pistas(av)[+b.dataset.i];
  $('#resposta').innerHTML=`<div class="secret"><strong>Resposta só sua:</strong> ${esc(comNome(p.resposta))}</div>`}
 if(a==='print')window.print();
 if(a==='print-passport')printOnly(passportPrint());
 if(a==='print-bank')printOnly(bankPrint(Number(b.dataset.age)===8?8:6));
 if(a==='print-route'&&AVS[av])printOnly(adventureClues(av));
 if(a==='print-map'&&AVS[av])printOnly(adventureMap(av));
 if(a==='print-cert'&&AVS[av]&&earned(av))printOnly(certificatePrint(av));
 if(a==='print-mission'&&missao(b.dataset.id))printOnly(missionPrint(b.dataset.id));
 if(a==='favorite'){const id=b.dataset.id;S.progress.favorites=S.progress.favorites.includes(id)?S.progress.favorites.filter(x=>x!==id):[...S.progress.favorites,id];save();render(true);}
 if(a==='mission-step'){const id=b.dataset.id,m=missao(id);if(!m)return;S.progress.lastExperience={type:'mission',id};S.progress.missionSteps[id]=Math.max(0,Math.min(m.passos.length-1,(S.progress.missionSteps[id]||0)+Number(b.dataset.delta)));save();render(true);$('#mission-guide')?.scrollIntoView({block:'start'});}
 if(a==='reset1'){$('#resetArea').innerHTML=`<div class="card"><p><strong>Tem certeza?</strong> Apaga nome, progresso e carimbos deste aparelho.</p>
  <div class="row"><button class="cta ghost" data-action="reset-cancel">Cancelar</button>
  <button class="cta" data-action="reset2">Apagar tudo</button></div></div>`}
 if(a==='reset-cancel')render();
 if(a==='reset2'){S=padrao();save();storyIdx=0;location.hash='#/inicio';render();toast('Tudo recomeçado ★')}
});
document.addEventListener('change',e=>{const box=e.target;if(!box.matches('[data-material-id]'))return;const id=box.dataset.materialId,i=+box.dataset.index,old=S.progress.materialChecks[id]||[];S.progress.materialChecks[id]=box.checked?[...new Set([...old,i])]:old.filter(x=>x!==i);S.progress.lastExperience={type:'mission',id};save();const status=$('#material-status'),m=MISSION_DETAIL[id];if(status&&m)status.textContent=m[0].filter((_,n)=>S.progress.materialChecks[id].includes(n)).length+' de '+m[0].length+' materiais conferidos. Marque os que separou.'});
window.addEventListener('hashchange' ,()=>render());
render();
