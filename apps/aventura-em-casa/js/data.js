/* Aventura em Casa — conteúdo canônico (mesmos textos do Guia dos Pais) */
const CATEGORIAS=[
 {id:'aventuras',icon:'🗺️',nome:'Aventuras',desc:'Caça às pistas pela casa inteira'},
 {id:'historias',icon:'📖',nome:'Histórias',desc:'Prontas para você só ler'},
 {id:'construir',icon:'🤖',nome:'Construir',desc:'Robôs, fortes e torres'},
 {id:'ciencia',icon:'🔭',nome:'Ciência',desc:'Experimentos seguros em casa'},
 {id:'arte',icon:'🎭',nome:'Arte',desc:'Teatro, restaurante e faz de conta'},
 {id:'movimento',icon:'🏃',nome:'Movimento',desc:'Gastar energia e rir'},
 {id:'familia',icon:'💌',nome:'Família',desc:'Gentileza e tempo junto'},
 {id:'cozinha',icon:'🍓',nome:'Cozinha',desc:'Receitas simples com adulto'}
];
const ATALHOS=[
 {id:'10min',icon:'⏱️',nome:'Tenho 10 minutos',desc:'Rápido e sem preparo'},
 {id:'sem-material',icon:'🙌',nome:'Sem material',desc:'Só a casa e a imaginação'},
 {id:'chuva',icon:'🌧️',nome:'Dia de chuva',desc:'Dentro de casa, sem bagunça grande'},
 {id:'energia',icon:'⚡',nome:'Gastar energia',desc:'Correr, pular e procurar'},
 {id:'acalmar',icon:'🌙',nome:'Acalmar',desc:'Para desacelerar e dormir'},
 {id:'construir',icon:'🧱',nome:'Construir',desc:'Mão na massa'},
 {id:'historia',icon:'⭐',nome:'Contar história',desc:'Texto pronto, você só lê'}
];
const HISTORIA_LUME={
 titulo:'A noite em que a Estrela Lume pediu abrigo',
 partes:[
  "Era uma noite de vento forte. Lume, a irmã mais nova da Estrela Perdida, desceu do céu para ver de perto as luzes da cidade.",
  "Mas o vento soprou suas pontinhas, empurrou Lume para longe e uma nuvem escura fechou o caminho de volta. Lume tremia. Estrela também sente frio. Estrela também sente medo.",
  "Então viu uma luzinha quente saindo de um forte de lençóis e almofadas, e bateu na entrada com a pontinha: toc, toc.",
  {
    "pausa": "Pergunte: “Quem você acha que está batendo no nosso forte?” Deixe a criança responder."
  },
  "— Sou a Lume — disse a estrelinha, com a voz bem baixinha. — Posso ficar aqui até o vento passar?",
  "A exploradora abriu a entrada do forte e fez lugar na almofada mais macia. Lume entrou, mas ficou de cabeça baixa.",
  "— Estrela de verdade devia brilhar sozinha — ela sussurrou. — Tenho vergonha de pedir ajuda.",
  "A exploradora respondeu a frase mais importante da noite:",
  {
    "pausa": "Leia devagar e peça para repetir com você: “Aqui dentro, ninguém precisa ser corajoso sozinho.”"
  },
  "Nessa hora, o vento sacudiu os lençóis: vuuu! Lume se encolheu. A exploradora segurou a lanterna bem firme e contou até dez, devagar, junto com ela.",
  {
    "pausa": "Conte de 1 a 10 com a criança, bem devagar."
  },
  "A cada número, o medo de Lume ficou um pouquinho menor. Não porque o vento parou, mas porque ela não estava sozinha.",
  "Quando o vento cansou, a nuvem se abriu e o caminho do céu apareceu de novo. Lume subiu, parou na entrada do forte e deixou uma faísca dourada sobre a almofada. — É para você lembrar — disse ela. — Forte de verdade não é o que ninguém derruba. É o lugar onde a gente pode ter medo e, mesmo assim, ficar.",
  "Naquela noite, a exploradora olhou para o céu antes de dormir. A estrela mais brilhante piscou duas vezes: toc, toc. Era a Lume, dizendo obrigado."
]
};
const AVENTURA={
 titulo:'A Chave da Estrela Perdida',
 abertura:'Ontem à noite, uma estrela caiu bem no meio da sua casa e perdeu a chave que abre o baú do céu. Sem a chave, ela não consegue voltar. Só um explorador de verdade, que conhece cada canto desta casa, pode encontrá-la.',
 falaInicial:'Explorador, tenho uma missão urgente. Uma estrela caiu aqui em casa e perdeu a chave dela. Você é a única pessoa que conhece esta casa o bastante para encontrá-la. Aceita a missão?',
 preparo:[
  'Separe 6 papéis dobrados ou as pistas impressas, uma caixa de sapato ou mochila para ser o baú, um objeto dourado ou amarelo para ser a Chave da Estrela, uma lanterna se tiver e um tesouro: lanche favorito, vale-passeio ou reler a história da Lume.',
  'Minutos 0–3: monte o baú com o tesouro e a chave dentro.',
  'Minutos 3–10: esconda as pistas de trás para a frente — baú, Pista 6, 5, 4, 3, 2. A Pista 1 fica na sua mão.',
  'Minutos 10–13: apague uma luz, feche uma cortina, crie o clima.',
  'Minutos 13–15: confira se nenhum esconderijo exige subir em móvel. Nada de fogão, tomada, produto de limpeza ou lugar alto.'
 ],
 vale:'VALE-PASSEIO — Vale uma volta na praça ou no quarteirão com o guardião da aventura, no dia _______. Assinado: a Estrela Perdida.',
 pistas:[
  {titulo:'A montanha macia',entrega:'Você entrega esta pista na mão da criança.',texto:'Caí do céu sem fazer barulho e rolei para a montanha mais macia da casa. Procure atrás dela, onde ninguém senta direito.',resposta:'Atrás da almofada do sofá, onde está a Pista 2.',dicas:['Montanha macia... onde a gente senta para descansar?','Olhe atrás das almofadas.'],fala:'Você está indo mais rápido que a estrela imaginava. Continue, explorador.'},
  {titulo:'As páginas que guardam segredos',entrega:'Ela encontra esta pista atrás da almofada.',texto:'A chave fugiu para onde as histórias dormem em pé, uma do lado da outra. Abra o livro mais grosso e ela estará lá.',resposta:'Dentro do livro mais grosso da estante, onde está a Pista 3. Marque a página com a pista aparecendo um pouquinho.',dicas:['Onde as histórias dormem em pé?','Aponte com o olhar para a estante, sem falar nada.'],extra:'Desafio extra (9–10 anos): antes de abrir, dizer o título de três livros da estante.'},
  {titulo:'O cheiro da pista',entrega:'Dentro do livro, ela encontra esta pista.',texto:'Segui o cheiro bom que vem do lugar onde a comida nasce. Procure onde as frutas descansam juntas.',resposta:'Na fruteira ou sobre a mesa da cozinha, onde está a Pista 4. Se não tiver fruteira, deixe uma fruta sobre a pista.',dicas:['Feche os olhos. De onde vem o cheiro da comida nesta casa?']},
  {titulo:'O descanso da estrela',entrega:'Na cozinha, ela encontra esta pista.',texto:'Fiquei cansada de tanto brilhar e fui descansar onde você sonha toda noite. Olhe debaixo da sua nuvem.',resposta:'Debaixo do travesseiro da cama dela, onde está a Pista 5.',dicas:['Sua nuvem é macia e fica na sua cama. O que é?'],extra:'Desafio extra: no caminho até o quarto, só andar de costas ou pulando num pé só. Você escolhe.'},
  {titulo:'A floresta da sala',entrega:'Debaixo do travesseiro, ela encontra esta pista.',texto:'A chave se escondeu na floresta verde que mora dentro de casa e bebe água sem copo. Procure entre as folhas.',resposta:'Perto da planta ou da janela, onde está a Pista 6. Não enterre na terra: deixe a pista encostada no vaso.',dicas:['O que é verde, mora aqui dentro e a gente rega?']},
  {titulo:'O baú do céu',entrega:'Perto da planta, ela encontra a última pista.',texto:'Você achou todas as pistas, explorador. Agora rasteje para baixo da grande mesa de madeira: o baú do céu espera por você.',resposta:'O baú debaixo da mesa ou atrás da cortina, com o tesouro e a Chave da Estrela dentro.',dicas:['Grande mesa de madeira... onde a família come junta?'],fala:'Você encontrou a Chave da Estrela. Hoje à noite, quando olhar para o céu, a estrela mais brilhante vai piscar para você. É o jeito dela de dizer obrigado.'}
 ],
 celebracao:[
  'Entregue o certificado com o nome dela e carimbe o passaporte.',
  'Peça para recontar com as perguntas prontas: “Como começou? Qual pista veio primeiro? Qual foi a mais difícil? Como terminou?” Se travar, comece: “Tudo começou quando a estrela...”',
  'Perguntas que rendem conversa: “Qual pista foi a mais difícil?” · “Onde você esconderia a chave?” · “Se a estrela voltasse amanhã, o que você mostraria para ela?”',
  'Tire uma foto dela com a chave e o certificado.',
  'Antes de dormir: olhem o céu por um minuto e procurem a estrela mais brilhante. É o fechamento da história.'
 ]
};
const MISSOES=[
{id:'forte',titulo:'Forte Relâmpago',cat:'construir',min:20,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'acalmar',objetivo:"Construir um abrigo e ler a história da Lume juntinhos.",clima:'Construir juntos',bagunca:'Bagunça média',img:'assets/forte.webp',tags:['chuva','construir','historia','acalmar'],
 materiais:'2 lençóis ou cobertores, 4 cadeiras, almofadas, lanterna.',
 fala:'Engenheira, temos 10 minutos para construir o forte mais seguro da casa. Por onde começamos?',
 passos:['Marque 10 minutos no relógio: o forte precisa ficar pronto antes. Ela é a engenheira-chefe; você segura, amarra e obedece.','Se travar, sugira: “Duas cadeiras de costas, lençol por cima?”','Dentro do forte, acenda a lanterna e leia a história pronta “A noite em que a Estrela Lume pediu abrigo”, do começo ao fim. Você não precisa inventar nada.','Quem desmonta é a equipe inteira, contando até 20.'],
 extra:{tipo:'historia',titulo:'História pronta para ler dentro do forte'},
 dica:'Se o lençol cair, fale: “O vento da história está testando nosso forte. Engenheira, reforço nas cadeiras!”',
 seguranca:'Cadeiras firmes, nada de subir nelas. Lanterna em vez de vela.',
 variacao:'Mais novos: forte de almofadas no chão. Mais velhos: ela desenha a planta do forte antes de construir.',
 fim:'Forte desmontado, equipe vencedora. Carimbe a Missão 1 no passaporte.'},
{id:'cores',titulo:'Caça às Cores',cat:'movimento',min:10,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'sem-material',local:'ambos',energia:'gastar',objetivo:"Treinar olho rápido procurando cores pela casa.",clima:'Correr e procurar',bagunca:'Sem bagunça',tags:['10min','sem-material','energia'],
 materiais:'Nenhum. Se quiser, uma sacola para coletar.',
 fala:'Explorador, traga 3 objetos vermelhos!',
 passos:['Fale assim, nesta ordem: “Explorador, traga 3 objetos vermelhos!” Depois repita com azul, verde e amarelo. Ela traz 3 de cada cor.','Depois ela escolhe uma cor da mesma lista e você procura, fingindo dificuldade: “Azul? Nesta casa? Vou tentar...”','Rodada final: uma cor difícil, dourado ou turquesa. Se não existir na casa, vale o objeto mais parecido.'],
 extra:{tipo:'lista',titulo:'Dicas prontas se ela travar',itens:['Vermelho: “Procure na cozinha: tem fruta dessa cor?”','Azul: “Olhe para os livros e para as roupas.”','Verde: “A planta da sala já conta como um!”','Amarelo: “Pense no sol e na banana.”','Dourado: “Vale a Chave da Estrela, se vocês já jogaram a aventura.”']},
 dica:'Rodada relâmpago: marque 1 minuto e fale “Valendo! Quantos objetos vermelhos você traz antes do apito?” Conte os últimos dez segundos em voz alta.',
 seguranca:'Combinem os cômodos permitidos antes de começar.',
 variacao:'Variação calma: em vez de correr, ela desenha os objetos que encontrou, um de cada cor da lista.',
 fim:'Caça encerrada, explorador. Você encontrou todas as cores do arco-íris desta casa.'},
{id:'restaurante',titulo:'Restaurante Maluco',cat:'arte',min:15,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'neutra',objetivo:"Brincar de restaurante com cardápio e falas prontas.",clima:'Faz de conta',bagunca:'Bagunça leve',tags:['chuva','sem-material'],
 materiais:'Papel e lápis, pratos de brinquedo ou de verdade, almofadas e livros da sala.',
 fala:'Boa noite. Ouvi dizer que aqui servem sopa de nuvem. É verdade?',
 passos:['Ela escolhe o nome (não precisa inventar): Restaurante Sopa de Nuvem, Cantina do Explorador ou Bistrô da Estrela Perdida. Ela escreve o nome escolhido no topo do papel.','Cardápio pronto: ela copia os pratos abaixo no papel, ou você lê e ela desenha ao lado de cada um.','Encenem com as falas prontas abaixo: ela é a garçom, você é o cliente.','Pagamento: pague com o elogio pronto — “Cinco estrelas! O melhor restaurante desta casa.” — e uma gorjeta de abraço.'],
 extra:{tipo:'menu',titulo:'Cardápio pronto',linhas:[['Sopa de nuvem','Almofada branca dentro de uma tigela'],['Pizza da lua cheia','Almofada redonda ou livro redondo num prato'],['Macarrão de fios de estrela','Cadarços ou fitas enrolados num prato'],['Suco de pôr do sol','Copo vazio, servido com solenidade'],['Bolo da Estrela Perdida','Livro grosso com lápis espetados como velinhas']],
 falas:['Garçom (ela): “Boa noite, bem-vindo ao nosso restaurante. Quer ver o cardápio?”','Garçom (ela): “Hoje o prato do dia é sopa de nuvem.”','Garçom (ela): “Vai querer sobremesa?”','Cliente (você): “Boa noite. Ouvi dizer que aqui servem sopa de nuvem. É verdade?”','Cliente (você): “O que você recomenda, chef?”','Cliente (você): “Estava delicioso! A conta, por favor.”']},
 dica:'Se ela quiser continuar, repita a cena trocando os papéis com as mesmas falas. O cardápio continua o mesmo, sem inventar prato novo.',
 seguranca:'Nada de comida de verdade sem adulto na cozinha; aqui tudo é faz de conta.',
 variacao:'Mais velhos: ela escreve os preços em “estrelas” e faz a conta do cliente.',
 fim:'Cinco estrelas! O melhor restaurante desta casa. Carimbe a Missão 3.'},
{id:'teatro',titulo:'Teatro de Sombras',cat:'arte',min:15,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'sem-material',local:'dentro',energia:'acalmar',objetivo:"Encenar o roteiro de sombras pronto, sem inventar nada.",clima:'Calma e imaginação',bagunca:'Sem bagunça',tags:['chuva','acalmar','historia','sem-material'],
 materiais:'Lanterna ou luminária, parede livre, as mãos de vocês.',
 fala:'Numa noite sem lua, o passarinho Piu voava de um lado para o outro, procurando o caminho do ninho.',
 passos:['Apague a luz, aponte a lanterna para a parede e ensaie os personagens: Piu, Tito e a estrela.','Encenem o roteiro pronto abaixo: você narra e faz o passarinho, ela faz o coelho.','Na segunda rodada, troquem os papéis com o mesmo roteiro.'],
 extra:{tipo:'roteiro',titulo:'O passarinho que perdeu a luz',itens:[
  'Personagens — Passarinho Piu: cruze as mãos pelos polegares, palmas viradas para você; abra e feche os dedos, são as asas. Coelho Tito: feche a mão em punho e levante indicador e médio, são as orelhas; mova em pulinhos. A estrela: abra todos os dedos de uma mão, bem esticados, e mexa devagar.',
  'Narrador (você): “Numa noite sem lua, o passarinho Piu voava de um lado para o outro, procurando o caminho do ninho.” [Passarinho voando em círculos na parede.]',
  'Piu (você, voz fininha): “Cadê a luz? Está tudo escuro! Não acho meu ninho!”',
  'Narrador: “Lá embaixo, o coelho Tito ouviu e levantou as orelhas.” [Ela levanta o coelho na parede.]',
  'Tito (ela): “Calma, Piu. Eu conheço o caminho. Vem atrás de mim!” [Coelho dando três pulinhos; o passarinho segue por cima.]',
  'Narrador: “Tito pulou, pulou, pulou... até que, bem no alto da parede, uma estrela piscou.” [Sua outra mão faz a estrela piscar.]',
  'Tito (ela): “Olha, Piu! A estrela está chamando você!”',
  'Piu (você): “Achei meu ninho! Obrigado, Tito!” [Passarinho voa até a estrela e pousa, asas fechando devagar.]',
  'Narrador: “E Piu dormiu tranquilo, sabendo que pedir ajuda também é um jeito de voar. Fim.” [Os dois fazem a estrela piscar juntos e apagam a lanterna.]']},
 dica:'Se ela esquecer a fala do Tito, sussurre a primeira palavra — “Calma...” — e deixe ela completar.',
 seguranca:'Lanterna longe dos olhos; caminho livre no escuro.',
 variacao:'Boa para desacelerar antes de dormir, sem tela e sem agitação.',
 fim:'Fim. Carimbe a Missão 4 no passaporte.'},
{id:'ponte',titulo:'Ponte de Almofadas',cat:'movimento',min:10,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'gastar',objetivo:"Atravessar o rio de almofadas com equilíbrio e risada.",clima:'Equilíbrio e risada',bagunca:'Bagunça leve',tags:['10min','energia','sem-material'],
 materiais:'Almofadas, tapete ou lençol no chão para ser o “rio”.',
 fala:'Explorador, o rio subiu! Atravesse pulando nas pedras, sem molhar o pé!',
 passos:['Espalhe as almofadas como pedras sobre o “rio”. Ela atravessa sem tocar o chão; caiu, volta rindo.','A cada travessia, tire uma almofada e avise: “A correnteza levou uma pedra!” Fica mais difícil.','Rodada final: atravessar carregando um bicho de pelúcia: “Salve o passageiro, explorador!”'],
 dica:'Erre de propósito uma vez e ria do erro: é assim que ela aprende que errar faz parte do jogo.',
 seguranca:'Almofadas no chão, nunca sobre móveis; fique ao lado, de mão estendida.',
 variacao:'Mais novos: pedras bem juntinhas. Mais velhos: atravessar de costas ou com um livro equilibrado na cabeça.',
 fim:'Travessia completa, explorador. Carimbe a Missão 5.'},
{id:'sons',titulo:'Detetive dos Sons',cat:'familia',min:10,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'acalmar',objetivo:"Adivinhar sons secretos como um detetive.",clima:'Escutar e adivinhar',bagunca:'Sem bagunça',tags:['10min','acalmar','chuva'],
 materiais:'Chaves, uma colher e um copo, uma folha de papel, uma porta ou mesa para bater.',
 fala:'Detetive, feche os olhos: cinco sons secretos. Adivinhe o que é e de que lado veio.',
 passos:['Sons nesta ordem, atrás dela: 1) chaves chacoalhando; 2) colher no copo; 3) papel amassado; 4) três batidas na mesa; 5) chaves de novo, do outro lado.','5 acertos: distintivo no passaporte e a fala pronta: “Caso encerrado, detetive!”','Depois ela repete os cinco sons e você adivinha, errando uma vez de propósito: “Era um elefante?”'],
 dica:'Variação: sons da casa — porta, torneira, relógio, passarinho na janela.',
 seguranca:'Sons suaves, nada perto do ouvido.',
 variacao:'Mais velhos: ela precisa dizer também a distância — perto ou longe.',
 fim:'Caso encerrado, detetive! Carimbe a Missão 6.'}
];
const BONUS=[
{id:'correio',titulo:'Correio Secreto',cat:'familia',min:20,idade:'7–10 anos',idadeMin:7,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'acalmar',objetivo:"Espalhar gentileza com bilhetes prontos para copiar.",clima:'Gentileza',bagunca:'Bagunça leve',bonus:true,tags:['chuva','acalmar'],
 materiais:'Papel, lápis de cor, uma caixa de sapato para ser a caixa de correio, fita adesiva.',
 fala:'Carteiro oficial, temos entregas secretas hoje. Ninguém pode saber quem mandou!',
 passos:['Decorem a caixa de correio juntos e escolham o lugar dela: perto da porta do quarto ou na sala.','Ela copia os bilhetes prontos abaixo, um para cada pessoa da casa. Você também escreve o seu bilhete para ela, usando o modelo pronto.','Ela entrega escondido: coloca o bilhete no travesseiro, dentro do sapato ou na caixa de correio, e bate três vezes na parede como sinal.','No final, todos leem os bilhetes em voz alta na sala. Quem recebeu, agradece com a frase pronta: “Correio secreto recebido. Obrigado, carteiro misterioso!”'],
 extra:{tipo:'lista',titulo:'Bilhetes prontos para copiar',itens:['“Você é a melhor parte do meu dia. Assinado: um explorador secreto.”','“Obrigado por cuidar de mim. Você merece uma estrela. ⭐”','“Hoje você vai ter uma surpresa boa. Confia. — Carteiro Secreto”','“Você é forte, corajoso e muito amado. Nunca esqueça.”','Bilhete do adulto para ela: “Explorador, a Estrela Lume me contou que você é a criança mais especial desta casa. Ela tem razão.”']},
 dica:'Se ela não souber escrever ainda, ela desenha e você escreve embaixo o que ela ditar, palavra por palavra.',
 seguranca:'Bilhetes só com coisas boas: correio secreto é para espalhar gentileza.',
 variacao:'Mais velhos: bilhetes com pista para um mini tesouro escondido, usando a pista modelo: “Seu tesouro dorme onde as histórias dormem em pé.”',
 fim:'Entregas concluídas, Carteiro Oficial. Carimbe o passaporte.'},
{id:'torre',titulo:'Torre que Não Cai',cat:'construir',min:15,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'casa',local:'dentro',energia:'neutra',objetivo:"Equilibrar copos e caixas na torre mais alta.",clima:'Construir e equilibrar',bagunca:'Bagunça leve',bonus:true,tags:['construir','chuva'],
 materiais:'Copos de plástico ou papel, livros, caixas pequenas, uma bolinha leve.',
 fala:'Mestre Construtor, a torre precisa chegar até o céu. Mas atenção: se cair, a gente ri e constrói maior!',
 passos:['Desafio 1: torre de 5 copos, um sobre o outro. Conte junto: 5, 4, 3, 2, 1... solta!','Desafio 2: pirâmide de copos — 3 embaixo, 2 no meio, 1 no topo, com a bolinha equilibrada no topo.','Desafio 3: torre mista, alternando livro, caixa e copo, até passar da altura do joelho dela.','Caiu? Fale a frase pronta: “A torre caiu, mas o construtor continua de pé. De novo, maior!”'],
 dica:'Se cair sempre no mesmo lugar, sugira: “E se a base for mais larga, Mestre Construtor?”',
 seguranca:'Só material leve: nada de vidro, nada pesado acima da cabeça.',
 variacao:'Mais velhos: cronometre 2 minutos para a torre mais alta; depois tente bater o recorde.',
 fim:'Torre de pé, Mestre Construtor. Carimbe o passaporte.'},
{id:'quintal',titulo:'Tesouro do Quintal',cat:'familia',min:20,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'sem-material',local:'fora',energia:'gastar',objetivo:"Caçar tesouros da natureza e montar um museu.",clima:'Natureza e procura',bagunca:'Sem bagunça',bonus:true,tags:['energia','sem-material'],
 materiais:'Uma sacola ou cesta, papel e lápis para desenhar. Quintal, varanda, praça ou calçada com árvores.',
 fala:'Explorador da Natureza, o museu da casa precisa de tesouros de verdade. Vamos caçar!',
 passos:['Leia a lista pronta abaixo, um tesouro por vez. Ela procura e, com autorização do adulto, recolhe somente folhas caídas seguras. Os outros tesouros são observados sem tocar; ela pode desenhá-los.','Para cada tesouro, ela diz onde encontrou usando a frase pronta: “Encontrei na natureza porque...” e completa.','De volta em casa, monte o Museu do Quintal numa bandeja ou caixa, com as folhas seguras e desenhos dos demais tesouros observados. Ela apresenta cada tesouro com a fala pronta do museu.','No final, devolvam à natureza as folhas recolhidas. A criança desenha seu tesouro favorito no passaporte para guardar a lembrança.'],
 extra:{tipo:'lista',titulo:'Lista pronta da caça',itens:['Uma folha maior que a mão dela','Uma pedra lisinha, que caiba no bolso','Algo que cheira bem','Uma flor caída no chão (não arrancar)','Um graveto em forma de letra','Algo que um passarinho usaria','A folha mais colorida que encontrar']},
 dica:'Fala pronta do museu: “Senhoras e senhores, este tesouro foi encontrado pelo maior explorador da natureza desta rua.”',
 seguranca:'Adulto junto o tempo todo; não pegar nada de animal, espinho ou lixo; lavar as mãos ao voltar.',
 variacao:'Sem quintal: faça na varanda com plantas, ou caça de janela — contar nuvens, pássaros e cores do céu.',
 fim:'Museu inaugurado, Explorador da Natureza. Carimbe o passaporte.'}
];
const ROBO={id:'robo',titulo:'Robô de Caixa que Guarda Tesouros',cat:'construir',min:35,idade:'6–10 anos',idadeMin:6,idadeMax:10,materialTipo:'sucata',local:'dentro',energia:'neutra',objetivo:"Construir um robô guardião de tesouros com caixas.",clima:'Construir com sucata',bagunca:'Bagunça média',img:'assets/robo.webp',tags:['construir','chuva'],
 materiais:'2 caixas de papelão (uma grande, uma menor), 2 rolos de papel higiênico, tampinhas, papel colorido, cola, fita adesiva, tesoura sem ponta, lápis de cor.',
 fala:'Engenheiro, a Estrela Lume precisa de um guardião para os tesouros dela. Vamos construir o robô mais corajoso da casa?',
 passos:[
  'As caixas: a caixa grande é o corpo, a menor é a cabeça. Ela escolhe qual lado é a frente e desenha uma estrela no peito.',
  'A portinha: você, adulto, recorta uma portinha na frente do corpo com a tesoura. É por ela que os tesouros entram.',
  'A cabeça: cole a caixa menor sobre o corpo. Ela desenha os olhos bem grandes e um sorriso de robô feliz.',
  'Os braços: cole um rolo de papel de cada lado do corpo, como braços que abraçam.',
  'Os botões: cole tampinhas coloridas no peito. Cada botão tem um poder que ela escolhe da lista pronta: botão vermelho = abraço, azul = música, amarelo = luz da estrela.',
  'Nome e missão: ela escolhe o nome do robô da lista pronta — Capitão Caixa, Robô Lume ou Guardião Estelar — e fala a frase pronta: “Robô, sua missão é guardar nossos tesouros e lembrar a gente de ser corajoso.”',
  'Guardar os tesouros: coloquem dentro da portinha três tesouros escolhidos juntos: um desenho, uma pedra especial e o bilhete pronto: “Aqui dentro mora a coragem da nossa família.”'],
 dica:'Se a caixa rasgar, fale: “Robô de verdade tem remendo. Fita adesiva é a armadura dele.”',
 seguranca:'Tesoura e recortes só com o adulto. Cola e pintura são da criança.',
 variacao:'6–7 anos: robô já montado por você, ela só decora. 8–10 anos: ela planeja no papel antes e acrescenta antena de graveto com estrela de papel.',
 fim:'Robô de pé e de guarda, Engenheiro de Robôs. Carimbe o passaporte.'};
const HISTORIAS_NOVAS=[
 {
  "id": "coragem",
  "titulo": "Theo e o degrau mais alto",
  "tema": "coragem",
  "min": 6,
  "idade": "6–10 anos",
  "img": "assets/historia-coragem.webp",
  "resumo": "Theo tem medo do escorregador mais alto do parquinho e descobre, com a ajuda do pai e da Lume, que coragem não é não ter medo: é tentar com o coração batendo forte.",
  "partes": [
   "Theo adorava o parquinho da praça. Adorava o balanço, a gangorra e a areia que entrava no sapato. Só havia uma coisa que ele não adorava: o escorregador mais alto, aquele de metal amarelo, com a escada comprida.",
   "Toda vez que Theo chegava perto da escada, o coração dele fazia tum-tum-tum, bem rápido, como um tamborzinho. Então ele fingia que tinha outra coisa para fazer: “Vou só olhar as formigas”, ele dizia. Mas por dentro, Theo queria muito descer aquele escorregador.",
   {
    "pausa": "Pergunte: “Você já quis muito fazer uma coisa e ficou com medo ao mesmo tempo? O que era?” Deixe a criança responder. Se quiser compartilhar, use a frase pronta: “Quando eu era criança, também tinha medo de tentar coisas novas, e meu coração batia forte igual ao do Theo.”"
   },
   "Num sábado de manhã, o pai de Theo sentou no banco ao lado dele e falou baixinho: — Filho, coragem não é não ter medo. Coragem é tentar mesmo com o coração batendo forte. Eu fico aqui embaixo, olhando você.",
   "Theo subiu o primeiro degrau. Tum-tum. Subiu o segundo. Tum-tum-tum. No terceiro, ele parou e olhou para baixo. A praça parecia bem longe, e as pernas dele tremiam um pouquinho.",
   {
    "pausa": "Leia devagar e peça para repetir com você, respirando fundo entre cada parte: “Coragem é tentar... com o coração batendo forte.”"
   },
   "Theo respirou fundo, do jeito que o pai ensinou: cheira a flor, sopra a velinha. Subiu mais um degrau. E mais um. E mais um. Cada degrau era pequeno, mas junto eles viraram uma montanha vencida.",
   "Lá no topo, Theo sentou, segurou nas laterais e olhou para o pai lá embaixo, de braços abertos. — Pode vir! — gritou o pai. E Theo desceu: vuuuush! O vento fez cócegas na barriga dele, e o riso saiu antes mesmo de chegar ao chão.",
   "Theo caiu na areia rindo, com o coração ainda fazendo tum-tum, mas agora era um tum-tum de alegria. — De novo! — ele gritou, já correndo para a escada. Na segunda vez, o medo era menor. Na terceira, ele desceu de braços abertos.",
   {
    "pausa": "Pergunte: “Qual foi o degrau mais difícil para o Theo: o primeiro, o do meio ou o último? Por quê?” Aceite qualquer resposta e elogie o raciocínio."
   },
   "Naquela noite, antes de dormir, Theo olhou pela janela e viu a estrela mais brilhante piscar duas vezes. Era a Lume, que também já teve medo e aprendeu a pedir ajuda. Theo sussurrou para ela: — Hoje eu fui corajoso com o coração batendo forte.",
   "E dormiu sabendo a verdade mais importante do parquinho: o medo não precisa ir embora para a gente tentar. Ele pode ir junto, sentadinho no colo da coragem. Fim."
  ]
 },
 {
  "id": "gentileza",
  "titulo": "A sopa da Dona Rosa",
  "tema": "gentileza",
  "min": 6,
  "idade": "6–10 anos",
  "img": "assets/historia-gentileza.webp",
  "resumo": "Nina percebe que a vizinha Dona Rosa está triste e sozinha, e descobre que um prato de sopa e um desenho podem aquecer uma casa inteira.",
  "partes": [
   "Nina morava numa casa com portão azul, e do outro lado da rua morava a Dona Rosa, uma vizinha de cabelos branquinhos que sempre acenava da janela e cuidava das roseiras mais bonitas do bairro.",
   "Mas naquela semana, a janela da Dona Rosa ficou fechada. As roseiras ficaram sem água, e ninguém acenou para Nina quando ela voltou da escola. Nina ficou olhando para a casa silenciosa e sentiu uma coisinha apertada no peito.",
   {
    "pausa": "Pergunte: “Como a Nina percebeu que a Dona Rosa não estava bem? O que você percebe quando alguém da sua casa está triste?”"
   },
   "Em casa, a mãe de Nina estava fazendo sopa de legumes, daquelas que perfumam a rua inteira. Nina puxou a barra da blusa da mãe e falou: — Mãe, a Dona Rosa está sozinha. A gente pode levar um prato de sopa para ela?",
   "A mãe sorriu, colocou a sopa numa vasilha com tampa e embrulhou num pano de prato florido. Nina fez um desenho bem rápido: uma roseira cheia de flores e um sol sorrindo. Embaixo, escreveu com a letra mais caprichada: “Para a Dona Rosa, da Nina.”",
   {
    "pausa": "Leia devagar e peça para repetir com você: “Gentileza é perceber... e fazer alguma coisa.”"
   },
   "As duas atravessaram a rua de mãos dadas e bateram na porta: toc, toc, toc. Demorou um pouquinho. Depois a porta se abriu devagar, e a Dona Rosa apareceu de roupão, com os olhos vermelhinhos de quem estava gripada e sozinha.",
   "— Trouxemos sopa quentinha — disse Nina, estendendo a vasilha com as duas mãos. — E um desenho das suas roseiras. A Dona Rosa segurou a vasilha, olhou o desenho e os olhos dela encheram de água, mas agora era água de alegria.",
   "— Ninguém batia na minha porta fazia três dias — ela sussurrou. — Vocês aqueceram minha casa inteira. Naquela tarde, Nina e a mãe regaram as roseiras enquanto a Dona Rosa tomava a sopa na varanda, contando histórias de quando era menina.",
   {
    "pausa": "Pergunte: “Qual foi a gentileza da Nina: a sopa, o desenho ou perceber que a vizinha estava sozinha?” Deixe a criança escolher e explicar."
   },
   "No dia seguinte, a janela da Dona Rosa estava aberta de novo, e ela acenou para Nina com um lenço florido. Na cerca do portão azul, havia uma rosa vermelha amarrada com uma fitinha e um bilhete: “Para a Nina, da Dona Rosa.”",
   "Nina guardou a rosa num copo com água, bem ao lado da cama. E aprendeu que gentileza não precisa ser grande: às vezes ela cabe numa vasilha de sopa, num desenho e num toc-toc na porta certa. Fim."
  ]
 },
 {
  "id": "dormir",
  "titulo": "Miguel e o trem dos sonhos",
  "tema": "dormir",
  "min": 5,
  "idade": "6–8 anos",
  "img": "assets/historia-dormir.webp",
  "resumo": "Miguel não quer dormir porque acha que vai perder as coisas boas da noite, até descobrir o trem dos sonhos que só passa para quem fecha os olhos.",
  "partes": [
   "Miguel não gostava da hora de dormir. — Dormir é perder tempo! — ele reclamava, abraçado ao travesseiro. — Enquanto eu durmo, acontecem coisas legais sem mim!",
   "Naquela noite, a mãe de Miguel sentou na beirinha da cama, apagou a luz grande e deixou só o abajur aceso, com aquela luz amarelinha de mel. — Vou te contar um segredo — ela sussurrou. — Toda noite, quando uma criança fecha os olhos, passa um trem especial pela janela do quarto.",
   {
    "pausa": "Pergunte baixinho: “Que barulho você acha que o trem dos sonhos faz quando passa?” Faça o som junto com a criança, bem baixinho: chuu-chuu."
   },
   "— É o trem dos sonhos — continuou a mãe. — Ele não faz barulho de verdade, só um chuu-chuu bem macio, como vento no lençol. Cada vagão guarda um sonho diferente: um vagão de voar, um vagão de nadar com golfinhos, um vagão de bolo de chocolate que nunca acaba.",
   "Miguel apertou os olhos, tentando escutar. A casa estava quietinha: só o relógio da sala fazia tic-tac, tic-tac, que é o jeito que o trem dos sonhos avisa que está chegando.",
   {
    "pausa": "Leia bem devagar, quase sussurrando, e peça para repetir com você: “Fecha os olhos... que o trem já vem.”"
   },
   "— Mas como eu entro no trem? — perguntou Miguel, bocejando sem querer. — É só fechar os olhos e respirar devagar — disse a mãe. — O maquinista é a Estrela Lume, e ela conhece o seu nome. Ela só para na janela de quem já está de pijama, de dente escovado e de coração calmo.",
   "Miguel fechou os olhos. Respirou devagar: um, dois, três. O corpo dele ficou pesado e macio, como se a cama fosse uma nuvem. E então ele ouviu, bem longe e bem pertinho ao mesmo tempo: chuu-chuu... chuu-chuu...",
   "No sonho, Miguel voou sobre a cidade de pijama, nadou com um golfinho que ria e comeu um bolo de chocolate do tamanho de uma mesa. Quando o trem passou de volta pela janela, a Lume piscou duas vezes: toc, toc, que é o jeito dela de dizer boa noite.",
   {
    "pausa": "Pergunte, já em voz de sono: “Se o trem dos sonhos passasse hoje, qual vagão você escolheria: o de voar, o dos golfinhos ou o do bolo de chocolate?”"
   },
   "De manhã, Miguel acordou descansado e correu para contar o sonho no café da manhã. — Mãe, dormir não é perder tempo. Dormir é viajar de trem!",
   "E na noite seguinte, foi Miguel quem chamou: — Mãe, apaga a luz grande. O trem dos sonhos já vai passar, e eu não quero perder o meu vagão. Fim. Boa noite, explorador."
  ]
 },
 {
  "id": "aniversario",
  "titulo": "O aniversário da Sofia e o bolo que caiu",
  "tema": "aniversário",
  "min": 6,
  "idade": "6–10 anos",
  "img": "assets/historia-aniversario.webp",
  "resumo": "No aniversário de Sofia, o bolo cai no chão bem na hora da festa — e a família inteira descobre que festa de verdade é feita de gente, não de bolo perfeito.",
  "partes": [
   "Sofia fez sete anos num sábado de sol. A sala estava cheia de balões, a mesa tinha suco de laranja e brigadeiros enrolados um a um pela avó, e no meio da mesa, dentro de uma caixa bem fechada, esperava o bolo de chocolate com morangos que a mãe tinha feito com tanto carinho.",
   "Quando os amigos chegaram, Sofia estava tão animada que foi correndo mostrar a caixa do bolo. Mas o tapete tinha uma pontinha levantada, e o pé de Sofia tropeçou bem ali. A caixa voou, girou no ar... e caiu de cabeça para baixo no chão. Ploft.",
   {
    "pausa": "Pergunte: “O que você acha que a Sofia sentiu quando o bolo caiu? O que você sentiria?” Deixe a criança responder sem corrigir."
   },
   "A sala ficou em silêncio. Sofia olhou para a caixa no chão e os olhos dela encheram de lágrimas. — Meu aniversário acabou — ela sussurrou. A mãe ajoelhou ao lado dela, segurou suas mãos e falou: — Filha, bolo a gente conserta. Aniversário de verdade é outra coisa.",
   "A avó conferiu que a caixa continuava fechada e o bolo não havia encostado no chão. Abriu a caixa devagar. O bolo estava torto, com os morangos escorregando para um lado, parecendo uma montanha de chocolate depois de um terremoto. O tio Rafael olhou e falou: — Gente, esse é o bolo mais engraçado que eu já vi. Parece que ele desceu o escorregador!",
   {
    "pausa": "Leia devagar e peça para repetir com você: “Festa de verdade... é feita de gente.”"
   },
   "Sofia olhou para o bolo torto, olhou para o tio, e uma risadinha escapou dela. Depois outra. E outra. Logo a sala inteira estava rindo, e o pai pegou uma colher e falou: — Quem quer um pedaço do Bolo Terremoto, o bolo oficial deste aniversário?",
   "Todo mundo comeu o bolo torto de colher, em pequenos pratos, sentados no chão sobre uma toalha, como um piquenique. Estava delicioso. Os amigos disseram que era o bolo mais gostoso e mais divertido de todos os aniversários, porque ninguém precisava ter medo de estragar.",
   "Na hora de soprar as velinhas, colocaram as sete velas no bolo torto mesmo, uma ao lado da outra. Sofia fechou os olhos, fez o desejo em segredo e soprou com toda a força. Todo mundo bateu palmas e cantou parabéns bem alto.",
   {
    "pausa": "Pergunte: “Se você fosse a Sofia, qual desejo você faria ao soprar as velinhas?” Se a criança quiser guardar segredo, respeite: desejo guardado também vale."
   },
   "Naquela noite, Sofia guardou um morango do bolo numa caixinha, de lembrança. E quando a mãe perguntou qual foi a melhor parte do aniversário, Sofia respondeu sem pensar: — Quando o bolo caiu e todo mundo riu junto comigo.",
   "Porque Sofia aprendeu a verdade dos aniversários: o bolo pode cair, o balão pode estourar, mas se a família e os amigos estão juntos rindo, a festa é perfeita do jeito que é. Fim."
  ]
 },
 {
  "id": "familia",
  "titulo": "O piquenique que a chuva mudou de lugar",
  "tema": "família",
  "min": 6,
  "idade": "6–10 anos",
  "img": "assets/historia-familia.webp",
  "resumo": "A família de Davi planeja um piquenique no parque, a chuva estraga o plano — e eles descobrem que o melhor lugar do mundo é onde a família está junta.",
  "partes": [
   "Davi tinha marcado no calendário com um círculo vermelho: sábado era dia de piquenique no parque. A mãe fez sanduíches, o pai separou a bola, a irmã mais nova, Alice, escolheu a toalha xadrez, e a avó prometeu levar o bolo de cenoura com cobertura de chocolate.",
   "Mas no sábado de manhã, o céu acordou cinza, e a chuva começou a bater na janela: toc, toc, toc, cada vez mais forte. Davi olhou para a cesta pronta e sentiu aquela tristeza que aperta o peito quando um plano bonito desmancha.",
   {
    "pausa": "Pergunte: “Você já teve um plano que a chuva ou outra coisa estragou? O que aconteceu depois?” Escute a resposta até o fim."
   },
   "O pai sentou no chão ao lado de Davi e falou: — Filho, a chuva mudou o piquenique de lugar, mas não cancelou. Que tal a gente fazer o piquenique aqui mesmo, na sala? Davi fez uma careta: — Piquenique dentro de casa não é piquenique de verdade.",
   "Mas a avó já estava estendendo a toalha xadrez no meio da sala. Alice colocou as almofadas em volta, como se fossem pedras do parque. A mãe abriu a cesta e o cheiro de sanduíche e bolo de cenoura encheu a casa inteira.",
   {
    "pausa": "Leia devagar e peça para repetir com você: “O melhor lugar do mundo... é onde a família está junta.”"
   },
   "O pai pegou o violão velho do canto e tocou as músicas que a avó cantava quando era menina. A avó contou a história de quando ela tinha a idade de Davi e fez um piquenique debaixo da mesa porque também estava chovendo. Alice dançou de meias no tapete, e todo mundo riu até a barriga doer.",
   "Davi comeu o sanduíche sentado na toalha xadrez, olhando a chuva escorrer na janela. E percebeu uma coisa: no parque, eles iam comer, jogar bola e voltar. Na sala, eles estavam contando histórias, cantando e rindo juntos havia horas.",
   "Quando a chuva parou, no fim da tarde, ninguém quis sair. A Alice tinha dormido na almofada, a avó estava ensinando Davi a fazer um barquinho de papel, e o pai falou: — Acho que a chuva fez um favor para a gente hoje.",
   {
    "pausa": "Pergunte: “Qual foi a melhor parte do piquenique na sala: o bolo da avó, as músicas ou as histórias? E na sua casa, qual é o seu momento favorito com a família?”"
   },
   "Naquela noite, Davi fez outro círculo vermelho no calendário, mas escreveu embaixo: “Piquenique — no parque ou na sala, tanto faz.” E desenhou uma casinha com um coração dentro.",
   "Porque Davi aprendeu o segredo das famílias: o lugar é só o cenário. A festa de verdade são as pessoas que a gente ama, juntas, rindo da chuva. Fim."
  ]
 },
 {
  "id": "natureza",
  "titulo": "Luca e a sementinha paciente",
  "tema": "natureza",
  "min": 6,
  "idade": "6–10 anos",
  "img": "assets/historia-natureza.webp",
  "resumo": "Luca planta uma sementinha de feijão e aprende com a natureza que as coisas mais bonitas crescem devagar, um pouquinho por dia.",
  "partes": [
   "Na escola, a professora deu para cada criança um copinho com algodão molhado e três sementinhas de feijão. — Cuidem bem delas — ela disse. — Quem tiver paciência vai ver um milagre pequenininho acontecer.",
   "Luca levou o copinho para casa segurando com as duas mãos, como se fosse um tesouro. Colocou na janela da cozinha, onde batia sol de manhã. No dia seguinte, correu para olhar: nada. No outro dia: nada de novo. As sementinhas continuavam quietinhas no algodão.",
   {
    "pausa": "Pergunte: “Você já esperou muito por alguma coisa e achou que nunca ia acontecer? O que era?”"
   },
   "— Mãe, minhas sementinhas estão quebradas — reclamou Luca, no quarto dia. A mãe sorriu e falou: — Não estão quebradas, filho. Elas estão trabalhando por dentro, onde a gente não vê. A natureza não tem pressa, mas nunca para.",
   "Luca resolveu ajudar do jeito que podia: molhava o algodão com uma colherinha de água toda manhã e falava com as sementinhas: — Bom dia, sementinhas. Cresçam no tempo de vocês. Eu espero.",
   {
    "pausa": "Leia devagar e peça para repetir com você: “A natureza não tem pressa... mas nunca para.”"
   },
   "No sexto dia, Luca chegou na janela e soltou um grito de alegria: uma sementinha tinha rachado, e dela saía uma raiz branquinha, fininha como um fio de cabelo, procurando água. No dia seguinte, apareceu um brotinho verde, curvado, empurrando a casquinha para cima.",
   "— Mãe! Ela acordou! — gritou Luca. A mãe veio correndo e os dois ficaram olhando o brotinho como quem olha um bebê. Luca pegou uma régua e mediu: dois centímetros de milagre.",
   "Nas semanas seguintes, o feijãozinho cresceu, abriu duas folhinhas em forma de coração e depois mais duas. Luca transplantou a plantinha para um vaso com terra, com a ajuda da mãe, e colocou uma plaquinha. — Feijão do Luca! Crescer devagar também é crescer — disse ele.",
   {
    "pausa": "Pergunte: “O que a sementinha precisou para crescer: água, sol e o quê mais?” Resposta pronta para ajudar: paciência e cuidado todo dia."
   },
   "Um dia, a plantinha deu uma florzinha branca, e depois uma vagenzinha verde com sementinhas novas dentro. Luca guardou três sementinhas num envelope. — Para plantar de novo, com paciência — disse ele.",
   "E Luca aprendeu com o feijãozinho a lição mais bonita da natureza: as coisas mais importantes da vida — uma planta, uma amizade, um explorador corajoso — crescem um pouquinho por dia, mesmo quando a gente ainda não consegue ver. Fim."
  ]
 }
];
const HISTORIAS=[{id:'lume',titulo:HISTORIA_LUME.titulo,tema:'Abrigo e coragem',min:6,idade:'6–10 anos',img:'assets/forte.webp',resumo:'A estrelinha Lume pede abrigo no forte e aprende que ninguém precisa ser corajoso sozinho.',partes:HISTORIA_LUME.partes},...HISTORIAS_NOVAS];
const AVENTURA2={
 "titulo": "O Mapa das Sete Portas da Lume",
 "abertura": "Na noite em que a Estrela Lume pediu abrigo, ela deixou um mapa dobrado em sete partes escondido nesta casa. Cada porta do mapa guarda uma pista, e a sétima porta guarda o Baú das Sete Luzes. Hoje, {nome}, a Lume chamou você pelo nome: só um explorador que conhece esta casa de olhos fechados consegue abrir as sete portas na ordem certa.",
 "falaInicial": "Explorador {nome}, a Estrela Lume deixou um mapa nesta casa com sete portas escondidas. A primeira pista está na minha mão. As outras seis estão esperando por você. Você aceita abrir as sete portas comigo?",
 "preparo": [
  "Personalize antes de começar: troque {nome} pelo nome da criança em todas as falas e no certificado. Se houver irmãos, cada um vira explorador com uma função pronta: um lê a pista, outro procura, outro guarda as pistas encontradas numa sacola. Se a criança tem 6–7 anos, leia cada pista em voz alta; se tem 8–10 anos, deixe ela ler sozinha e só ajude nas dicas.",
  "Separe: 6 papéis dobrados ou as pistas impressas, uma caixa de sapato ou mochila para ser o Baú das Sete Luzes, 7 objetos amarelos ou dourados pequenos para serem as Sete Luzes (tampinhas, moedas de brinquedo, estrelas de papel), fita adesiva, uma lanterna se tiver e o tesouro final: o vale abaixo, um lanche favorito ou o direito de escolher a história da noite entre as histórias prontas do aplicativo.",
  "Preparo em 15 minutos, escondendo de trás para a frente. Minutos 0–3: monte o baú com o tesouro e as Sete Luzes dentro e esconda o baú atrás da cortina da sala ou na varanda, no chão, atrás de uma cadeira ou de um vaso grande — nunca em lugar alto. Se não houver varanda nem cortina comprida, esconda atrás da porta do quarto, encostado na parede.",
  "Minutos 3–11: esconda as pistas de trás para a frente, nesta ordem: primeiro a Pista 6 sobre a cadeira ou a mesa de estudo, depois a Pista 5 pendurada num cabide na parte de fora do guarda-roupa ou presa com fita na porta dele, depois a Pista 4 presa com fita no canto do espelho do banheiro, depois a Pista 3 presa com fita no canto da janela da sala, depois a Pista 2 presa com fita na parte de dentro da porta de entrada, na altura dos olhos da criança. A Pista 1 fica na sua mão.",
  "Minutos 11–13: confira a segurança de cada parada. Porta de entrada: pista só na parte de dentro, sem abrir a porta para a rua. Janela: pista presa no vidro ou na parede ao lado, sem subir em móvel e sem abrir a janela. Banheiro: pista só no espelho, longe de produtos de limpeza, remédios e tomadas — retire ou feche no armário qualquer produto ao alcance antes de começar. Guarda-roupa: pista do lado de fora, sem entrar nem escalar prateleiras. Varanda: só com você junto, sem debruçar na grade.",
  "Minutos 13–15: monte o clima. Apague uma luz, feche uma cortina, pegue a lanterna e chame a criança com a fala inicial. Combinem a regra pronta: “Explorador anda devagar dentro de casa; quem corre perde uma luz.”"
 ],
 "vale": "VALE DAS SETE LUZES — Vale escolher, junto com o guardião da aventura, uma destas três recompensas: um passeio na praça, um lanche especial em casa ou a história da noite escolhida pelo explorador {nome}. Dia combinado: _______. Assinado: a Estrela Lume.",
 "pistas": [
  {
   "titulo": "A primeira porta",
   "entrega": "Você entrega esta pista na mão da criança, depois da fala inicial.",
   "texto": "Sou a porta que recebe todo mundo que chega e se despede de quem sai. Na minha parte de dentro, na altura dos seus olhos, espera a segunda pista. Não precisa abrir: a pista está do lado de cá, onde mora a família.",
   "resposta": "Na parte de dentro da porta de entrada, presa com fita na altura dos olhos da criança, onde está a Pista 2. Não abra a porta para a rua durante a brincadeira.",
   "dicas": [
    "Qual porta a gente usa quando chega em casa?",
    "Olhe para a porta da frente, do lado de dentro."
   ],
   "fala": "Primeira porta aberta, explorador {nome}. Faltam seis. A Lume está piscando de alegria lá no céu."
  },
  {
   "titulo": "A janela que olha o céu",
   "entrega": "Ela encontra esta pista na porta de entrada.",
   "texto": "Daqui eu vejo as nuvens de dia e as estrelas de noite. Sou o olho de vidro da sala, e a terceira pista está colada no meu cantinho, esperando você olhar para mim — sem abrir, sem subir em nada.",
   "resposta": "Presa com fita no canto da janela da sala ou na parede ao lado dela, onde está a Pista 3. Janela fechada durante toda a aventura.",
   "dicas": [
    "De onde a gente olha para ver se está chovendo?",
    "Procure o lugar de vidro da sala, no cantinho dele."
   ],
   "fala": "Você achou o olho da casa. A Lume olha para a gente por essa janela toda noite."
  },
  {
   "titulo": "O espelho que mostra o explorador",
   "entrega": "Ela encontra esta pista na janela.",
   "texto": "No banheiro mora um vidro mágico que mostra exatamente quem olha para ele. Faça sua cara mais corajosa para ele: no cantinho do espelho, a quarta pista está esperando o explorador de verdade aparecer.",
   "resposta": "Presa com fita no canto do espelho do banheiro, onde está a Pista 4. Antes de começar, retire do alcance produtos de limpeza, remédios e qualquer frasco; a parada é só no espelho, sem abrir armários.",
   "dicas": [
    "Onde você vê seu rosto de manhã, quando escova os dentes?",
    "Faça sua cara de corajoso: quem aparece no vidro?"
   ],
   "fala": "O espelho mostrou um explorador de verdade. Três portas abertas, faltam quatro."
  },
  {
   "titulo": "O guarda-roupa das roupas que dormem",
   "entrega": "Ela encontra esta pista no espelho do banheiro.",
   "texto": "Aqui dentro dormem camisas, vestidos e pijamas, todos pendurados em fila. Não precisa entrar: a quinta pista está do lado de fora, pendurada num cabide, como se fosse a roupa mais importante da casa.",
   "resposta": "Pendurada num cabide na maçaneta ou presa com fita na porta do guarda-roupa, do lado de fora, onde está a Pista 5. Sem entrar no guarda-roupa e sem escalar prateleiras.",
   "dicas": [
    "Onde suas roupas dormem penduradas?",
    "Olhe a porta do guarda-roupa por fora: tem uma roupa de papel pendurada."
   ]
  },
  {
   "titulo": "A cadeira do pensamento",
   "entrega": "Ela encontra esta pista no guarda-roupa.",
   "texto": "É aqui que você senta para desenhar, ler e pensar nas coisas grandes. Debaixo da cadeira onde você estuda — ou sobre a mesa dela — a sexta pista está quietinha, esperando o explorador sentar e procurar.",
   "resposta": "Sobre a cadeira ou a mesa de estudo da criança, ou presa com fita embaixo da cadeira, onde está a Pista 6. Se não houver mesa de estudo, use a cadeira onde ela desenha ou faz a lição.",
   "dicas": [
    "Onde você senta para desenhar e fazer a lição?",
    "Sente na sua cadeira de estudo e olhe embaixo dela."
   ],
   "fala": "Cinco portas abertas. Só falta a última pista, explorador. Respire fundo: o baú está perto."
  },
  {
   "titulo": "A sétima porta",
   "entrega": "Ela encontra esta pista na cadeira ou mesa de estudo.",
   "texto": "Você abriu seis portas, explorador {nome}. A sétima é a porta de pano que balança com o vento, ou o cantinho onde a casa respira ar de fora. Atrás da cortina — ou na varanda, juntinho do guardião — o Baú das Sete Luzes espera por você.",
   "resposta": "O baú escondido atrás da cortina da sala ou na varanda, no chão, atrás de uma cadeira ou vaso grande, com o tesouro e as Sete Luzes dentro. Na varanda, fique junto o tempo todo e não deixe debruçar na grade. Se não houver varanda nem cortina comprida, o baú fica atrás da porta do quarto, encostado na parede.",
   "dicas": [
    "Qual é a porta de pano que balança quando o vento entra?",
    "Olhe atrás da cortina, bem no chão."
   ],
   "fala": "Você abriu as sete portas, explorador {nome}. A Lume deixou as Sete Luzes para você lembrar: quem conhece a própria casa com o coração, nunca se perde. Hoje à noite, olhe para o céu: a estrela mais brilhante vai piscar sete vezes, uma para cada porta."
  }
 ],
 "celebracao": [
  "Abra o baú junto com ela e conte as Sete Luzes em voz alta, uma para cada porta, repetindo a rota: porta de entrada, janela, espelho, guarda-roupa, cadeira de estudo, cortina ou varanda e baú. Entregue o vale e combinem o dia da recompensa.",
  "Entregue o certificado com o nome dela escrito e carimbe o passaporte. Leia o certificado em voz alta, com solenidade, como uma cerimônia de verdade.",
  "Reconte a aventura com as perguntas prontas: “Qual porta você abriu primeiro? Qual pista foi a mais difícil? Em qual parada você teve certeza na hora? Como a aventura terminou?” Se travar, comece a frase: “Tudo começou quando a Lume deixou o mapa...” e deixe ela completar.",
  "Perguntas que rendem conversa: “Se a Lume escondesse o mapa de novo, qual porta você abriria primeiro?” · “Qual canto desta casa você mostraria para a Lume?” · “Que nome você daria para a oitava porta?” Se ela responder, repita o nome escolhido e diga: “Na próxima aventura, a gente procura essa porta.”",
  "Tire uma foto dela com o baú, as Sete Luzes e o certificado. Antes de dormir, olhem o céu por um minuto e contem sete piscadas imaginárias da Lume, uma para cada porta aberta."
 ],
 "certificado": {
  "titulo": "Certificado de Explorador das Sete Portas",
  "texto": "Certificamos que {nome} abriu as sete portas do mapa da Estrela Lume nesta casa: a porta de entrada, a janela, o espelho, o guarda-roupa, a cadeira do pensamento, a cortina do vento e o Baú das Sete Luzes. Explorador oficial da família, com direito a olhar para o céu e receber sete piscadas de agradecimento. Assinado: a Estrela Lume e o guardião da aventura. Data: _______."
 }
};
const ATIVIDADES_NOVAS=[
 {
  "id": "braco-robotico",
  "titulo": "Braço Robótico de Papelão",
  "cat": "construir",
  "min": 30,
  "idade": "7–10 anos",
  "idadeMin": 7,
  "idadeMax": 10,
  "clima": "Construir com sucata",
  "bagunca": "Bagunça média",
  "img": "assets/braco-robotico.webp",
  "tags": [
   "construir",
   "chuva"
  ],
  "materiais": "Papelão grosso (caixa desmontada), barbante, 5 pregadores de roupa ou 5 rolos de papel higiênico cortados em anéis, tesoura, cola quente ou fita adesiva forte, lápis e régua. Objetos leves para pegar: bolinha de papel, tampinha, bicho de pelúcia pequeno.",
  "materialTipo": "sucata",
  "local": "dentro",
  "energia": "neutra",
  "objetivo": "Construir um braço robótico de papelão que abre e fecha a garra puxando barbantes, para pegar objetos sem usar as mãos.",
  "fala": "Engenheiro, a Estrela Lume precisa de um braço robótico para pegar tesouros sem encostar neles. Você comanda a construção, eu sou seu assistente.",
  "passos": [
   "Desenhe a mão robótica: no papelão, desenhe uma mão aberta bem grande, do tamanho de duas mãos da criança, com 5 dedos separados. Você, adulto, recorta o desenho com a tesoura, incluindo os cortes entre os dedos até a palma.",
   "Prepare os dedos: dobre cada dedo do papelão para dentro, na altura da primeira articulação, marcando o vinco com a régua. Dobre também a palma ao meio, para a mão conseguir fechar como uma garra.",
   "Cole os guias: cole um pregador aberto ou um anel de rolo de papel no meio de cada dedo, do lado de dentro da mão. É por dentro desses guias que o barbante vai passar, como os tendões da mão de verdade.",
   "Passe os barbantes: amarre um pedaço de barbante na ponta de cada dedo, passe por dentro do guia daquele dedo e leve todos os 5 barbantes até o pulso da mão de papelão, deixando as pontas compridas para a criança segurar.",
   "Teste a garra: a criança segura a palma da mão robótica com uma mão e puxa os barbantes com a outra. Os dedos fecham juntos, como uma garra. Soltou os barbantes, os dedos abrem de novo.",
   "Missão pronta, nesta ordem: pegar a bolinha de papel da mesa, pegar a tampinha do chão e resgatar o bicho de pelúcia pequeno de cima de um livro. A cada resgate, fale: “Tesouro resgatado, Engenheiro!”",
   "Explique o que aconteceu, com estas palavras: “Seu braço robótico funciona igual à sua mão de verdade. Dentro da sua mão tem fiozinhos chamados tendões, que puxam os dedos para fechar. No robô, quem faz esse trabalho é o barbante.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Missões prontas do braço robótico",
   "itens": [
    "Missão 1 — Resgate da bolinha: pegar a bolinha de papel de cima da mesa e colocar dentro de uma tigela.",
    "Missão 2 — Tesouro no chão: pegar a tampinha do chão sem ajoelhar, só com o braço robótico.",
    "Missão 3 — Passagem do rio: passar o bicho de pelúcia de um livro para outro, sobre um lençol azul que é o rio.",
    "Missão 4 — Entrega oficial: pegar o bilhete dobrado e entregar na mão do guardião da aventura."
   ]
  },
  "dica": "Se um dedo não fechar, fale: “Engenheiro, esse dedo está com o tendão frouxo. Vamos apertar o barbante dele.” Ajuste o barbante daquele dedo e teste de novo.",
  "seguranca": "Tesoura e recortes só com o adulto. Cola quente só com o adulto; para a criança, fita adesiva forte. Só pegar objetos leves e que não quebram.",
  "variacao": "Mais novos (6–7 anos): você entrega a mão já recortada e com os guias colados; a criança só passa os barbantes e faz as missões. Mais velhos (9–10 anos): ela desenha e mede a mão sozinha e tenta pegar objetos cada vez menores, cronometrando cada missão.",
  "fim": "Braço robótico testado e aprovado, Engenheiro de Robôs. Carimbe o passaporte.",
  "imprimivel": "FOLHA DO ENGENHEIRO — Braço Robótico de Papelão\nDesenhe aqui a sua mão robótica com os 5 dedos abertos.\nMissões cumpridas (marque um X): [ ] Resgate da bolinha  [ ] Tesouro no chão  [ ] Passagem do rio  [ ] Entrega oficial\nO segredo do braço robótico: o barbante puxa os dedos igual aos tendões da mão de verdade.\nAssinatura do Engenheiro: ______________________"
 },
 {
  "id": "catapulta",
  "titulo": "Catapulta Segura de Colher",
  "cat": "construir",
  "min": 20,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Construir e mirar",
  "bagunca": "Bagunça leve",
  "img": "assets/catapulta.webp",
  "tags": [
   "construir",
   "energia",
   "chuva"
  ],
  "materiais": "1 colher de plástico ou de pau, 6 palitos de picolé (5 na base e 1 de reserva), 3 elásticos de escritório, fita adesiva, trena ou fita métrica, bolinhas de papel amassado ou pompons de algodão, 1 tigela ou caixa para ser o alvo.",
  "materialTipo": "casa",
  "local": "ambos",
  "energia": "gastar",
  "objetivo": "Montar uma catapulta de colher que lança bolinhas de papel macias para acertar um alvo, aprendendo como a força do elástico vira voo.",
  "fala": "Artilheiro da Estrela, nossa missão é lançar bolinhas de papel até a tigela da Lume. Só vale munição macia, e ninguém fica na frente da catapulta.",
  "passos": [
   "Monte a base: empilhe 5 palitos de picolé um sobre o outro, bem alinhados, e amarre cada ponta com um elástico (dois no total), formando um bloquinho firme.",
   "Monte o braço: coloque a colher sobre o bloquinho, com o cabo para trás e a parte funda para a frente. Prenda a colher ao bloquinho com o terceiro elástico, deixando a parte funda livre para um movimento suave.",
   "Teste o lançamento: coloque uma bolinha de papel na parte funda da colher, segure a base com uma mão, puxe a ponta da colher para baixo com a outra e solte de uma vez. A bolinha voa!",
   "Prepare o alvo: coloque a tigela a 1 metro de distância e desenhe ou cole uma estrela nela: é a tigela da Lume. Cada acerto vale 10 pontos de estrela.",
   "Rodadas prontas: 5 lançamentos por rodada, contando os pontos em voz alta. Depois afaste a tigela meio passo e jogue outra rodada. Quem chegar a 50 pontos primeiro ganha o título de Artilheiro da Estrela.",
   "Explique o que aconteceu, com estas palavras: “Quando você puxa a colher para baixo, o elástico guarda força, igual a uma mola apertada. Quando você solta, a força guardada empurra a colher para cima bem rápido, e a bolinha sai voando. Quanto mais você puxa, mais longe ela vai.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Placar pronto da catapulta",
   "itens": [
    "Acertou dentro da tigela: 10 pontos de estrela.",
    "Bateu na borda da tigela: 5 pontos de estrela.",
    "Caiu a um palmo da tigela: 2 pontos de estrela.",
    "Voou para longe: 0 pontos, mas vale a risada. Fale: “A Lume desviou dessa!”",
    "50 pontos: título oficial de Artilheiro da Estrela, com carimbo no passaporte."
   ]
  },
  "dica": "Se a bolinha cair sempre no mesmo lugar, fale: “Artilheiro, ajuste a mira: puxe um pouquinho menos para cair mais perto, um pouquinho mais para ir mais longe.”",
  "seguranca": "Só munição macia: bolinha de papel ou algodão. Nunca pedras, moedas ou objetos duros. Ninguém na frente da catapulta, nunca mirar em pessoas ou animais, e elástico longe do rosto.",
  "variacao": "Mais novos (6–7 anos): tigela bem perto e grande, valendo comemorar cada voo. Mais velhos (9–10 anos): três alvos a distâncias diferentes valendo 10, 20 e 30 pontos, com placar anotado na folha imprimível.",
  "fim": "Missão cumprida, Artilheiro da Estrela. Carimbe o passaporte.",
  "imprimivel": "PLACAR DO ARTILHEIRO DA ESTRELA\nRodada 1: lançamento 1 ___ 2 ___ 3 ___ 4 ___ 5 ___  Total: ___\nRodada 2: lançamento 1 ___ 2 ___ 3 ___ 4 ___ 5 ___  Total: ___\nRodada 3: lançamento 1 ___ 2 ___ 3 ___ 4 ___ 5 ___  Total: ___\nDentro da tigela = 10 · Borda = 5 · Pertinho = 2\nAssinatura do Artilheiro: ______________________"
 },
 {
  "id": "cidade-caixas",
  "titulo": "Cidade de Caixas da Lume",
  "cat": "construir",
  "min": 40,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Construir juntos",
  "bagunca": "Bagunça média",
  "img": "assets/cidade-caixas.webp",
  "tags": [
   "construir",
   "chuva",
   "historia"
  ],
  "materiais": "Caixas de papelão de tamanhos variados (caixa de sapato, de cereal, de leite lavada), rolos de papel higiênico, tampinhas, papel colorido, cola, fita adesiva, tesoura sem ponta, lápis de cor, um lençol ou papel grande para ser o chão da cidade, carrinhos ou bonequinhos se tiver.",
  "materialTipo": "sucata",
  "local": "dentro",
  "energia": "neutra",
  "objetivo": "Construir uma cidade inteira de caixas com ruas, prédios e lugares nomeados, e passear por ela com o roteiro pronto de guia da cidade.",
  "fala": "Prefeito da Cidade da Lume, hoje a gente constrói a cidade inteira: casas, escola, padaria e até a torre da estrela. Você decide onde fica cada prédio.",
  "passos": [
   "Prepare o chão da cidade: estenda o lençol ou o papel grande no chão. Com fita adesiva ou lápis de cor, desenhem juntos duas ruas que se cruzam no meio, formando uma cruz. É o mapa da cidade.",
   "Construam os prédios prontos da lista abaixo: cada caixa vira um lugar da cidade, com porta e janela desenhadas e uma plaquinha com o nome ou um símbolo do lugar. Você recorta as portas; a criança desenha, pinta e faz as placas.",
   "Posicionem a cidade: a criança, como prefeita, decide onde cada prédio fica, um de cada lado das ruas. A Torre da Lume fica no cruzamento central, no lugar mais importante.",
   "Acrescentem os detalhes prontos: rolos de papel viram árvores com copa de papel verde, tampinhas ou carrinhos de brinquedo viram os veículos da cidade, e uma caixa deitada vira a ponte sobre o rio desenhado com papel azul ou lápis.",
   "Inaugurem a cidade com o roteiro pronto de guia abaixo: a criança é a guia oficial e apresenta cada lugar com as falas prontas; você é o visitante que faz as perguntas prontas.",
   "Fechem com a cerimônia pronta: apaguem a luz, acendam a lanterna sobre a Torre da Lume e falem juntos: “Cidade da Lume inaugurada. Que aqui todo mundo seja bem-vindo.”"
  ],
  "extra": {
   "tipo": "roteiro",
   "titulo": "Roteiro pronto do guia da cidade",
   "itens": [
    "Prédios prontos para construir: Casa da Família (caixa de sapato), Escola Estrela (caixa de cereal), Padaria Pão Quentinho (caixa pequena com toldo de papel), Hospital do Abraço (caixa branca com cruz vermelha desenhada), Biblioteca das Histórias (caixa com livros desenhados na parede) e Torre da Lume (caixa alta ou rolos empilhados, com uma estrela de papel no topo).",
    "Guia (criança): “Bem-vindos à Cidade da Lume, a cidade mais acolhedora do mundo. Sigam-me, por favor.”",
    "Guia (criança), na padaria: “Aqui é a Padaria Pão Quentinho. O pão sai do forno quando a estrela pisca.”",
    "Visitante (você): “Guia, onde as crianças desta cidade aprendem coisas novas?”",
    "Guia (criança), na escola: “Na Escola Estrela. Aqui todo mundo aprende e ninguém fica de fora.”",
    "Visitante (você): “E se alguém ficar doente ou triste?”",
    "Guia (criança), no hospital: “No Hospital do Abraço, o remédio principal é abraço, três vezes ao dia.”",
    "Guia (criança), na torre: “E esta é a Torre da Lume. Toda noite, a estrela pisca daqui para lembrar a cidade de ser gentil.”",
    "Visitante (você): “Que cidade maravilhosa. Posso morar aqui?” Guia (criança): “Pode. Na Cidade da Lume, sempre cabe mais um.”"
   ]
  },
  "dica": "Se a criança travar na hora de apresentar, sussurre a primeira palavra da fala pronta — “Bem-vindos...” — e deixe ela completar. Se um prédio cair, fale: “Prefeito, prédio caído a gente levanta junto. Equipe de obras, em ação!”",
  "seguranca": "Tesoura e recortes só com o adulto. Cola e pintura são da criança. Cidade montada no chão, longe de passagens, para ninguém tropeçar.",
  "variacao": "Mais novos (6–7 anos): três prédios só — casa, padaria e torre — com placas desenhadas por você e coloridas por ela. Mais velhos (9–10 anos): ela desenha o mapa da cidade no papel antes, com nome de ruas, e escreve as placas sozinha.",
  "fim": "Cidade inaugurada, Prefeito da Cidade da Lume. Carimbe o passaporte.",
  "imprimivel": "MAPA DA CIDADE DA LUME\nDesenhe aqui as ruas da sua cidade e onde fica cada prédio.\nPrédios da cidade (marque os que você construiu): [ ] Casa da Família  [ ] Escola Estrela  [ ] Padaria Pão Quentinho  [ ] Hospital do Abraço  [ ] Biblioteca das Histórias  [ ] Torre da Lume\nAssinatura do Prefeito: ______________________"
 },
 {
  "id": "vulcao",
  "titulo": "Vulcão que Erupciona de Verdade",
  "cat": "ciencia",
  "min": 25,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Ciência com adulto",
  "bagunca": "Bagunça média",
  "img": "assets/vulcao.webp",
  "tags": [
   "chuva",
   "construir"
  ],
  "materiais": "1 garrafa plástica pequena ou copo, bandeja grande ou bacia, argila, massa de modelar ou papel machê para a montanha (ou um monte de areia/terra num quintal), 3 colheres de bicarbonato de sódio, 1 copo de vinagre, corante vermelho ou suco de beterraba, 1 colher de detergente (opcional, faz mais espuma), pano para limpar, óculos de proteção para quem estiver perto.",
  "materialTipo": "cozinha",
  "local": "ambos",
  "energia": "neutra",
  "objetivo": "Fazer um vulcão de mentirinha que erupciona espuma colorida de verdade, entendendo o que acontece quando bicarbonato e vinagre se encontram.",
  "fala": "Cientista, hoje a gente acorda um vulcão adormecido aqui em casa. Você é o cientista-chefe; eu cuido da segurança do laboratório.",
  "passos": [
   "Monte a montanha: coloque a garrafa ou o copo no meio da bandeja e cubra em volta com argila, massa de modelar ou papel machê, deixando a boca da garrafa aberta no topo, como a cratera do vulcão. Se não tiver massa, encha um monte de areia ou terra ao redor do copo numa bacia ou no quintal.",
   "Prepare a lava: dentro da garrafa, coloque 3 colheres de bicarbonato de sódio, algumas gotas de corante vermelho ou um pouco de suco de beterraba e 1 colher de detergente, se tiver. Mexa com uma colher.",
   "Faça a contagem oficial: todos afastam um passo da bandeja, o adulto levanta o copo de vinagre e vocês contam juntos: “3, 2, 1... erupção!”",
   "O adulto despeja o vinagre na cratera, sem aproximar o rosto; observem: a espuma colorida sobe, borbulha e escorre pela montanha como lava de verdade. Fale: “O vulcão acordou, Cientista!”",
   "Repita a erupção: para erupcionar de novo, basta acrescentar mais bicarbonato e despejar mais vinagre. Façam até três erupções, observando se a espuma sai igual ou diferente a cada vez.",
   "Explique o que aconteceu, com estas palavras: “O bicarbonato e o vinagre, quando se encontram, fazem um gás chamado gás carbônico, o mesmo das bolhinhas do refrigerante. O gás quer sair correndo, empurra a espuma para cima e o vulcão erupciona. Vulcão de verdade faz parecido, mas com pedra derretida de verdade, por isso a gente só brinca com o de mentirinha.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Falas prontas do cientista",
   "itens": [
    "Antes da erupção: “Laboratório pronto. Todos a um passo de distância. Contagem regressiva!”",
    "Durante a erupção: “Olhem a lava descendo a montanha! O vulcão da Lume acordou!”",
    "Depois da erupção: “Erupção encerrada. Cientista, o que você observou?”",
    "Pergunta pronta para conversar: “A espuma saiu mais forte na primeira ou na segunda erupção? Por quê você acha?”"
   ]
  },
  "dica": "Se a erupção for fraquinha, fale: “Cientista, o vulcão está com sono. Mais bicarbonato e vinagre morno para acordar ele.” Vinagre levemente morno, aquecido por você, faz a reação mais rápida.",
  "seguranca": "Adulto presente o tempo todo. Use óculos de proteção, mantenha os rostos afastados da cratera e não deixe a criança beber a mistura nem esfregar os olhos com as mãos sujas; lavar as mãos no final. Bandeja embaixo sempre, longe de tomadas. Nada de fogo: este vulcão não usa fósforo nem vela.",
  "variacao": "Mais novos (6–7 anos): você monta a montanha e despeja o vinagre junto, mão sobre mão. Mais velhos (9–10 anos): ela mede as colheres, anota na folha imprimível quantas colheres usou em cada erupção e compara qual espumou mais.",
  "fim": "Vulcão dominado, Cientista de Vulcões. Carimbe o passaporte.",
  "imprimivel": "RELATÓRIO DO CIENTISTA DE VULCÕES\nErupção 1: colheres de bicarbonato ___  A espuma foi: [ ] fraca  [ ] média  [ ] forte\nErupção 2: colheres de bicarbonato ___  A espuma foi: [ ] fraca  [ ] média  [ ] forte\nErupção 3: colheres de bicarbonato ___  A espuma foi: [ ] fraca  [ ] média  [ ] forte\nO segredo do vulcão: bicarbonato + vinagre fazem um gás que empurra a espuma para cima.\nAssinatura do Cientista: ______________________"
 },
 {
  "id": "arcoiris-copo",
  "titulo": "Arco-Íris no Copo",
  "cat": "ciencia",
  "min": 20,
  "idade": "7–10 anos",
  "idadeMin": 7,
  "idadeMax": 10,
  "clima": "Ciência colorida",
  "bagunca": "Bagunça leve",
  "img": "assets/arcoiris-copo.webp",
  "tags": [
   "chuva",
   "acalmar"
  ],
  "materiais": "1 copo alto e transparente, água, açúcar (ou mel), corantes alimentícios de 3 ou 4 cores OU sucos bem coloridos e concentrados (uva, morango, laranja, limão com corante natural), 3 ou 4 copinhos ou xícaras, colheres, 1 seringa sem agulha ou conta-gotas (opcional, ajuda muito). Sem corante: use suco de uva integral, suco de morango, suco de laranja e água com açúcar.",
  "materialTipo": "cozinha",
  "local": "dentro",
  "energia": "acalmar",
  "objetivo": "Montar camadas coloridas que ficam separadas dentro do copo, como um arco-íris líquido, aprendendo que líquidos de maior densidade tendem a ficar embaixo.",
  "fala": "Cientista das Cores, hoje a gente aprisiona um arco-íris dentro de um copo. Devagar e com paciência, que arco-íris é tímido.",
  "passos": [
   "Prepare as cores: em cada um dos quatro copinhos, coloque meio copo de água morna e uma cor diferente de corante. Para seguir as ilustrações, use roxo, azul, verde e amarelo, nessa ordem. Ou use sucos coloridos puros. Sem corante, os sucos concentrados fazem o mesmo papel: uva roxo, morango vermelho, laranja alaranjado.",
   "Adoce em escadinha: no copinho da cor que vai ficar embaixo, coloque 4 colheres de açúcar e mexa até dissolver. Na segunda cor, 3 colheres. Na terceira, 2 colheres. Na quarta, 1 colher. Para seguir as ilustrações: roxo 4, azul 3, verde 2 e amarelo 1. Quanto mais açúcar dissolvido, maior a densidade da solução para um mesmo volume. Com mel, a camada de baixo pode ser só mel colorido.",
   "Monte a primeira camada: despeje a cor mais doce e pesada no copo alto, com cuidado, até um quarto da altura.",
   "Despeje as próximas bem devagar: encoste a colher na parede interna do copo, com a parte funda virada para cima, e despeje a segunda cor sobre a colher, fiozinho por fiozinho. A colher segura a força da água e a camada nova pousa sobre a outra sem misturar. Com seringa sem agulha ou conta-gotas, pingue devagar encostado na parede do copo.",
   "Repita com as outras cores, sempre da mais doce para a menos doce, até o copo ficar com as faixas do arco-íris separadas. Levantem o copo contra a luz da janela para ver as cores brilhando.",
   "Explique o que aconteceu, com estas palavras: “Para o mesmo volume, a água com mais açúcar dissolvido tem maior massa: ela é mais densa. As soluções menos densas podem ficar por cima se forem despejadas devagar. Elas acabam se misturando com o tempo.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Receita pronta das camadas",
   "itens": [
    "Camada 1 (embaixo): água roxa ou suco de uva + 4 colheres de açúcar.",
    "Camada 2: água vermelha ou suco de morango + 3 colheres de açúcar.",
    "Camada 3: água laranja ou suco de laranja + 2 colheres de açúcar.",
    "Camada 4 (em cima): água amarela ou água com 1 colher de açúcar.",
    "Fala pronta ao terminar: “Arco-íris aprisionado, Cientista das Cores. A Lume vai ficar com inveja.”"
   ]
  },
  "dica": "Se as cores misturarem, fale: “O arco-íris fugiu porque a gente despejou rápido demais. Cientista de verdade tenta de novo, mais devagar.” Recomece despejando sobre a colher, fiozinho por fiozinho.",
  "seguranca": "Adulto junto na cozinha. Copo de vidro só com o adulto segurando; prefira copo transparente de plástico duro. A mistura é para olhar, não para beber depois de montar, principalmente com corante. Limpar respingos na hora para não escorregar.",
  "variacao": "Mais novos (6–7 anos): só duas camadas bem diferentes, como suco de uva embaixo e suco de laranja por cima, despejadas por você com ela segurando a colher. Mais velhos (9–10 anos): quatro camadas medidas por ela, anotando as colheres de açúcar de cada uma na folha imprimível.",
  "fim": "Arco-íris aprisionado, Cientista das Cores. Carimbe o passaporte.",
  "imprimivel": "RECEITA DO ARCO-ÍRIS NO COPO\nCamada 1 (embaixo, mais pesada): cor __________  colheres de açúcar ___\nCamada 2: cor __________  colheres de açúcar ___\nCamada 3: cor __________  colheres de açúcar ___\nCamada 4 (em cima, mais leve): cor __________  colheres de açúcar ___\nO segredo: para o mesmo volume, a água com mais açúcar dissolvido tem maior densidade.\nAssinatura do Cientista das Cores: ______________________"
 },
 {
  "id": "planta-colorida",
  "titulo": "A Planta que Bebe Água Colorida",
  "cat": "ciencia",
  "min": 15,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Ciência da natureza",
  "bagunca": "Sem bagunça",
  "img": "assets/planta-colorida.webp",
  "tags": [
   "chuva",
   "acalmar",
   "historia"
  ],
  "materiais": "1 talo de aipo com folhas, ou 1 folha grande de alface, ou 1 flor branca (margarida ou cravo), 1 copo transparente com água, corante alimentício azul ou vermelho OU suco de beterraba bem concentrado, tesoura, papel e lápis para o diário da planta.",
  "materialTipo": "cozinha",
  "local": "dentro",
  "energia": "acalmar",
  "objetivo": "Colocar um talo ou flor branca em água colorida e observar, ao longo de horas, a cor subindo pela planta até as folhas ou pétalas.",
  "fala": "Guardião da Natureza, hoje a gente vai ver uma planta bebendo água colorida, igual a um canudinho vivo. O experimento começa agora e a mágica acontece devagarinho.",
  "passos": [
   "Prepare a planta: você, adulto, corte a pontinha do talo de aipo, da folha de alface ou do caule da flor branca, na diagonal, para abrir o caminho da água. A criança observa e segura o copo.",
   "Prepare a água colorida: encha o copo com água e coloque bastante corante azul ou vermelho, ou suco de beterraba concentrado, até a água ficar bem escura. Quanto mais forte a cor, mais fácil de ver subindo.",
   "Coloque a planta para beber: mergulhe o talo cortado na água colorida, com as folhas ou a flor para fora do copo, e deixem o copo num lugar claro, sem sol direto forte.",
   "Façam a previsão pronta: antes de esperar, a criança escolhe uma das frases prontas e completa em voz alta: “Eu acho que a cor vai aparecer primeiro nas folhas porque...” ou “Eu acho que a flor vai ficar colorida porque...”. Anotem a previsão na folha imprimível.",
   "Observem em três momentos prontos: depois de 1 hora, depois de 3 horas e no dia seguinte. A cada observação, comparem as folhas ou pétalas com o desenho anterior e marquem na folha o que mudou. A cor pode aparecer nas bordas das folhas ou pétalas e nas veias do talo. O tempo e a intensidade variam; registrem também quando nada mudou. As ilustrações mostram um exemplo com cravo branco e corante azul.",
   "Explique o que aconteceu, com estas palavras: “Dentro do talo da planta tem canudinhos bem fininhos que levam água da raiz até as folhas, igual a veias. A planta bebeu a água colorida por esses canudinhos, e a cor viajou junto, até pintar as folhinhas. É assim que a planta de verdade bebe água da terra.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Diário pronto da planta",
   "itens": [
    "Hora do começo: a planta está branca/verde, sem cor nova. Desenhe como ela está.",
    "Depois de 1 hora: já apareceu alguma cor? Onde: no talo, nas veias ou nas bordas das folhas?",
    "Depois de 3 horas: a cor subiu mais? Desenhe de novo e compare com o primeiro desenho.",
    "No dia seguinte: a planta inteira mudou? Fale a frase pronta: “A planta bebeu a água colorida pelos canudinhos dela.”"
   ]
  },
  "dica": "Se a cor demorar, fale: “Guardião, planta não tem pressa, igual à sementinha do Luca. A gente volta daqui a pouco e ela vai ter bebido mais um pouquinho.” Confira se o corte do talo está fresco e se a água está bem escura.",
  "seguranca": "Adulto corta o talo com a tesoura. Corante mancha roupa e pele: use avental ou roupa de brincar e lave as mãos depois. A água colorida não é para beber. Aipo e alface do experimento não vão para a comida depois.",
  "variacao": "Mais novos (6–7 anos): flor branca em água bem vermelha, que mostra a cor mais rápido nas pétalas. Mais velhos (9–10 anos): dois copos ao mesmo tempo, um com corante e outro só com água, comparando os dois no diário da planta.",
  "fim": "Experimento concluído, Guardião da Natureza. Carimbe o passaporte.",
  "imprimivel": "DIÁRIO DA PLANTA QUE BEBE ÁGUA COLORIDA\nMinha previsão: a cor vai aparecer primeiro em ______________________\nComeço — desenho da planta:\nDepois de 1 hora — o que mudou: ______________________\nDepois de 3 horas — o que mudou: ______________________\nDia seguinte — o que mudou: ______________________\nO segredo: dentro do talo tem canudinhos que levam a água até as folhas.\nAssinatura do Guardião da Natureza: ______________________"
 },
 {
  "id": "ima",
  "titulo": "Caça Magnética do Explorador",
  "cat": "ciencia",
  "min": 15,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Ciência e procura",
  "bagunca": "Sem bagunça",
  "img": "assets/ima.webp",
  "tags": [
   "10min",
   "chuva",
   "energia"
  ],
  "materiais": "1 ímã grande com alça ou de quadro, sob controle do adulto, objetos seguros da casa da lista pronta abaixo, 1 folha de papel, 1 clipe de papel, 1 barbante fino, fita adesiva e, se tiver, uma bússola.",
  "materialTipo": "casa",
  "local": "dentro",
  "energia": "neutra",
  "objetivo": "Descobrir, testando objeto por objeto, quais coisas da casa o ímã atrai e quais ele ignora, e fazer um clipe flutuar no ar com a força invisível do ímã.",
  "fala": "Explorador Magnético, este ímã tem uma força invisível que puxa algumas coisas e ignora outras. Sua missão é descobrir o segredo dele.",
  "passos": [
   "Prepare a mesa de testes: coloque sobre a mesa os objetos da lista pronta abaixo, um ao lado do outro. A criança segura o ímã e aproxima devagar de cada objeto, sem encostar primeiro, para sentir o puxão invisível.",
   "Teste um por um: para cada objeto, a criança diz antes a previsão pronta: “Eu acho que o ímã vai grudar porque...” ou “Eu acho que não vai grudar porque...”. Depois testa e separa os objetos em dois grupos: grudou e não grudou.",
   "Descubram o padrão juntos: olhem os dois grupos e pergunte a pergunta pronta: “O que os objetos que grudaram têm em comum?” Resposta pronta para revelar depois: muitos contêm ferro ou certos tipos de aço; nem todo metal é atraído.",
   "Faça o clipe flutuar: amarre o clipe num barbante, prenda a outra ponta do barbante na mesa com fita e aproxime o ímã por cima do clipe, sem encostar. O clipe levanta e fica flutuando no ar, preso pela força invisível. Afaste o ímã devagar e veja o clipe descer.",
   "Teste através do papel: coloque o clipe sobre a folha de papel e mova o ímã por baixo da folha. O clipe anda sozinho sobre o papel, seguindo o ímã escondido. Fale: “A força do ímã atravessa o papel, Explorador!”",
   "Explique o que aconteceu, com estas palavras: “O ímã tem uma força invisível chamada magnetismo. Essa força atrai alguns materiais, como ferro e certos tipos de aço. Nem toda colher de metal será atraída. Madeira, plástico, papel e borracha ele ignora. A agulha da bússola também é magnética: perto de um ímã ela pode mudar de direção; longe de ímãs, ela indica aproximadamente a direção norte-sul.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Lista pronta da caça magnética",
   "itens": [
    "Clipe de papel — gruda (tem ferro).",
    "Colher de metal — pode grudar ou não, dependendo do material.",
    "Tesoura fechada, segurada pelo adulto — gruda na lâmina de metal.",
    "Chave de casa — algumas grudam, outras não: teste e descubra.",
    "Colher de plástico — não gruda.",
    "Lápis de madeira — não gruda.",
    "Borracha — não gruda.",
    "Tampinha de garrafa de metal — gruda.",
    "Moeda — a maioria não gruda: teste e descubra.",
    "Pregador de roupa de madeira com molinha de metal — gruda só na molinha."
   ]
  },
  "dica": "Se a criança achar que o ímã está quebrado porque não grudou em algo, fale: “Explorador, ímã não gruda em tudo: ele atrai alguns materiais, como ferro e certos tipos de aço. Vamos testar mais um.”",
  "seguranca": "Mantenha ímãs e peças pequenas sob controle do adulto, longe de irmãos menores. Ímã longe de celular, cartão de banco, computador e relógio. Nada de ímã na boca: ímãs pequenos são perigosos se engolidos, por isso use apenas um ímã grande, sob controle do adulto, e guarde depois. Tesoura só fechada e segurada pelo adulto durante o teste.",
  "variacao": "Mais novos (6–7 anos): só o teste de gruda ou não gruda, com objetos grandes e seguros. Mais velhos (9–10 anos): ela anota as previsões na folha imprimível antes de testar e conta quantas acertou, além de fazer o clipe flutuar.",
  "fim": "Segredo do ímã desvendado, Explorador Magnético. Carimbe o passaporte.",
  "imprimivel": "FOLHA DO EXPLORADOR MAGNÉTICO\nObjeto | Minha previsão: gruda ou não gruda | Resultado\nClipe de papel | __________ | __________\nColher de metal | __________ | __________\nColher de plástico | __________ | __________\nLápis de madeira | __________ | __________\nTampinha de metal | __________ | __________\nMoeda | __________ | __________\nO segredo: ímãs atraem certos materiais, como ferro e alguns tipos de aço.\nAssinatura do Explorador Magnético: ______________________"
 },
 {
  "id": "gelo-sal",
  "titulo": "O Barbante que Levanta o Gelo",
  "cat": "ciencia",
  "min": 15,
  "idade": "7–10 anos",
  "idadeMin": 7,
  "idadeMax": 10,
  "clima": "Ciência com adulto",
  "bagunca": "Bagunça leve",
  "img": "assets/gelo-sal.webp",
  "tags": [
   "10min",
   "chuva"
  ],
  "materiais": "Cubos de gelo, 1 copo com água, sal de cozinha, 1 pedaço de barbante fino, 1 colher, pano para secar a mesa.",
  "materialTipo": "cozinha",
  "local": "dentro",
  "energia": "acalmar",
  "objetivo": "Levantar um cubo de gelo pendurado num barbante, sem amarrar e sem usar as mãos, descobrindo como o sal derrete e congela de novo.",
  "fala": "Cientista do Gelo, desafio impossível: levantar o gelo só com um barbante, sem amarrar e sem encostar a mão. Eu sei o truque, e vou te ensinar.",
  "passos": [
   "Prepare o palco: coloque um cubo de gelo boiando no copo com água, ou sobre um pratinho. A criança tenta primeiro do jeito impossível: encostar o barbante seco sobre o gelo e levantar. Não funciona, e tudo bem: fale “Cientista de verdade testa antes de saber o truque.”",
   "Coloque o barbante: deite o barbante sobre o cubo de gelo, bem no meio dele, com as duas pontas para fora, penduradas.",
   "Polvilhe o sal: com a colher, a criança polvilha sal bem em cima do barbante, cobrindo o pedaço que está sobre o gelo. Só um pouquinho, como neve caindo.",
   "Espere a mágica: contem juntos devagar até 30, sem encostar em nada. Nesse tempo, o sal pode derreter um pouquinho do gelo em volta do barbante; se o gelo estiver frio o suficiente, parte da água volta a congelar e prende o barbante. Se não prender, tentem outro cubo.",
   "Levante o gelo: a criança segura as duas pontas do barbante e levanta devagar. O cubo de gelo sobe pendurado, sem nó nenhum. Fale: “Impossível feito, Cientista do Gelo!”",
   "Explique o que aconteceu, com estas palavras: “O sal reduz a temperatura em que a água congela, derretendo um pouco do gelo ao redor do barbante. Se houver gelo frio o suficiente, parte da água pode voltar a congelar e prender o barbante. É o mesmo truque que usam nas ruas com neve: jogam sal para o gelo derreter e ninguém escorregar.”"
  ],
  "extra": {
   "tipo": "lista",
   "titulo": "Desafios prontos do gelo",
   "itens": [
    "Desafio 1: levantar um cubo de gelo com o barbante, sem amarrar.",
    "Desafio 2: levantar dois cubos de uma vez, um em cada ponta do barbante.",
    "Desafio 3: carregar o gelo pendurado da mesa até a pia sem deixar cair.",
    "Pergunta pronta: “O que acontece se a gente colocar sal demais?” Teste com muito sal e observe: o gelo derrete todo e o truque falha."
   ]
  },
  "dica": "Se o gelo não levantar, fale: “Cientista, faltou tempo de congelar. Mais uma pitada de sal e contamos até 30 de novo, sem pressa.” Gelo recém-saído do congelador, bem duro, funciona melhor.",
  "seguranca": "Adulto junto. Sal longe dos olhos e de machucados na mão, porque arde. O gelo do experimento não vai para bebida depois. Secar a água da mesa para ninguém escorregar.",
  "variacao": "Mais novos (6–7 anos): você polvilha o sal e ela só levanta o gelo no final. Mais velhos (9–10 anos): ela testa com pouco sal, sal certo e sal demais, anotando na folha imprimível o que aconteceu em cada tentativa.",
  "fim": "Impossível feito, Cientista do Gelo. Carimbe o passaporte.",
  "imprimivel": "RELATÓRIO DO CIENTISTA DO GELO\nTentativa 1 — sem sal: o gelo levantou? [ ] sim  [ ] não\nTentativa 2 — uma pitada de sal, esperar até 30: o gelo levantou? [ ] sim  [ ] não\nTentativa 3 — sal demais: o que aconteceu? ______________________\nO segredo: o sal derrete o gelo em volta do barbante, e a água congela de novo prendendo o barbante.\nAssinatura do Cientista do Gelo: ______________________"
 },
 {
  "id": "espetinho-frutas",
  "titulo": "Espetinho de Frutas do Arco-Íris",
  "cat": "cozinha",
  "min": 25,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Cozinha com adulto",
  "bagunca": "Bagunça leve",
  "img": "assets/espetinho-frutas.webp",
  "tags": [
   "chuva",
   "energia"
  ],
  "materiais": "Frutas da lista pronta abaixo, palitos de churrasco sem ponta ou canudos grossos cortados, tábua e faca do adulto, prato grande, guardanapos. Pergunte antes sobre alergia a qualquer fruta e troque a fruta da lista se precisar.",
  "materialTipo": "cozinha",
  "local": "dentro",
  "energia": "neutra",
  "objetivo": "Montar espetinhos coloridos de frutas seguindo o cardápio pronto, com o adulto cortando e a criança montando, nomeando e servindo.",
  "fala": "Chef do Arco-Íris, hoje a cozinha é sua. Eu corto as frutas com a faca de adulto, você monta os espetinhos e apresenta o cardápio para a família.",
  "passos": [
   "Lave as mãos e as frutas juntos, cantando a musiquinha pronta: “Lava, lava, lava a mão, para o espetinho ficar bão.” A criança lava as frutas numa bacia com água; você confere uma por uma.",
   "Você, adulto, corta tudo: morango ao meio, banana em rodelas grossas, maçã ou pera em cubos, manga ou mamão em cubos, melancia sem semente em cubos e uvas cortadas ao meio no sentido do comprimento, sempre pelo adulto, para não haver risco de engasgo. Coloque cada fruta numa tigelinha separada, como uma paleta de cores.",
   "Apresente o cardápio pronto abaixo: a criança escolhe qual espetinho vai montar primeiro e lê ou ouve os nomes prontos. Nada de pensar em combinação na hora: o cardápio já vem montado.",
   "Monte os espetinhos: a criança espeta as frutas na ordem das cores do cardápio, uma de cada vez, empurrando devagar até o meio do palito. Você segura o palito firme na horizontal enquanto ela monta, se ela for mais nova.",
   "Sirva como restaurante: a criança coloca os espetinhos no prato grande, leva para a mesa com as duas mãos e apresenta com a fala pronta do cardápio. A família prova e elogia com a frase pronta: “Chef, esse arco-íris está delicioso!”",
   "Fechem a cozinha juntos: a criança joga as cascas no lixo, guarda as tigelinhas na pia e limpa a mesa com o guardanapo. Fale: “Cozinha limpa, Chef. A Lume aprova.”"
  ],
  "extra": {
   "tipo": "menu",
   "titulo": "Cardápio pronto do Chef do Arco-Íris",
   "itens": [
    "Espetinho Arco-Íris da Lume: morango, manga ou mamão, banana, uva cortada ao meio e melancia, nesta ordem de cores.",
    "Espetinho Sol da Manhã: banana, manga, maçã ou pera e morango no topo, como o sol nascendo.",
    "Espetinho Jardim da Vovó: melancia, uva cortada ao meio, banana e morango, alternando até encher o palito.",
    "Fala pronta do Chef ao servir: “Senhoras e senhores, apresento o Espetinho Arco-Íris da Lume, feito com frutas de verdade e muito capricho. Bom apetite!”",
    "Fala pronta da família ao provar: “Chef, esse arco-íris está delicioso! Cinco estrelas!”"
   ]
  },
  "dica": "Se a fruta escorregar no palito, fale: “Chef, fruta escorregadia a gente seca no guardanapo e espeta bem no meio, devagarinho.” Se faltar alguma fruta da lista, troque pela cor mais parecida que houver em casa e mantenha o nome do espetinho.",
  "seguranca": "Faca só com o adulto, longe da criança. Uvas sempre cortadas ao meio no sentido do comprimento pelo adulto, e frutas firmes em cubos pequenos, para evitar engasgo; criança sentada para comer, sem correr com palito na mão. Pergunte antes sobre alergia a frutas e retire da lista qualquer fruta que a criança não possa comer. Palitos sem ponta ou canudos grossos; recolher os palitos ao terminar.",
  "variacao": "Mais novos (6–7 anos): canudo grosso no lugar do palito e frutas grandes e macias, como banana e melancia. Mais velhos (9–10 anos): ela monta os três espetinhos do cardápio, escreve o cardápio na folha imprimível e serve a família como restaurante de verdade.",
  "fim": "Cardápio servido, Chef do Arco-Íris. Carimbe o passaporte.",
  "imprimivel": "CARDÁPIO DO CHEF DO ARCO-ÍRIS\nEspetinho Arco-Íris da Lume: morango · manga · banana · uva cortada ao meio · melancia\nEspetinho Sol da Manhã: banana · manga · maçã · morango\nEspetinho Jardim da Vovó: melancia · uva cortada ao meio · banana · morango\nMarque os espetinhos que você montou: [ ] Arco-Íris da Lume  [ ] Sol da Manhã  [ ] Jardim da Vovó\nAssinatura do Chef: ______________________"
 },
 {
  "id": "museu-casa",
  "titulo": "Museu da Casa da Família",
  "cat": "arte",
  "min": 30,
  "idade": "6–10 anos",
  "idadeMin": 6,
  "idadeMax": 10,
  "clima": "Arte e faz de conta",
  "bagunca": "Sem bagunça",
  "img": "assets/museu-casa.webp",
  "tags": [
   "chuva",
   "sem-material",
   "historia",
   "acalmar"
  ],
  "materiais": "Objetos da casa escolhidos da lista pronta abaixo, papel e lápis para as placas, fita adesiva, uma toalha ou lençol para a mesa de exposição, lanterna se tiver.",
  "materialTipo": "casa",
  "local": "dentro",
  "energia": "acalmar",
  "objetivo": "Montar um museu com objetos comuns da casa, cada um com placa escrita e apresentação de guia com falas prontas, descobrindo que toda família tem tesouros.",
  "fala": "Curadora do Museu, hoje nossa casa vira museu. Você escolhe os tesouros da exposição, eu sou o primeiro visitante. A entrada é um abraço.",
  "passos": [
   "Escolham os tesouros da lista pronta abaixo: a criança, como curadora, passeia pela casa com você e recolhe de 5 a 7 objetos da lista, um de cada tipo. Nada de objeto que quebra fácil, de valor ou perigoso.",
   "Monte a mesa de exposição: estenda a toalha ou o lençol sobre a mesa ou no chão e arrumem os objetos em fila, com espaço entre eles, como num museu de verdade.",
   "Façam as placas prontas: para cada objeto, a criança copia ou completa a placa modelo da lista abaixo, com o nome engraçado e oficial do objeto e uma frase sobre ele. Pode desenhar um símbolo na placa e usar a frase oralmente, como nas ilustrações. Você escreve se ela ainda não souber, ditado por ela palavra por palavra.",
   "Prepare a abertura: apague uma luz, acenda a lanterna sobre a mesa de exposição e a criança recebe o visitante na porta com a fala pronta de abertura da lista abaixo. A entrada custa um abraço, pago na hora.",
   "Façam a visita guiada com o roteiro pronto abaixo: a criança apresenta cada objeto com as falas prontas das placas, e você, visitante, faz as perguntas prontas e reage com espanto de verdade: “Incrível! Nunca vi nada igual!”",
   "Fechem o museu com a cerimônia pronta: a curadora fala a frase de encerramento da lista, todos aplaudem e os objetos voltam para os lugares deles, com a criança devolvendo um por um."
  ],
  "extra": {
   "tipo": "roteiro",
   "titulo": "Placas e falas prontas do Museu da Casa",
   "itens": [
    "Objetos prontos para escolher: uma colher antiga ou a colher mais usada da casa, um sapato de quando a criança era menor ou o chinelo oficial da família, uma foto da família, um livro favorito, uma caneca especial, um brinquedo muito amado e uma chave qualquer da casa.",
    "Placa modelo da colher: “A Colher Real — usada em mil refeições da família. Já provou sopa, bolo e brigadeiro.”",
    "Placa modelo do sapato: “O Sapato Viajante — já pisou em praças, festas e poças de chuva.”",
    "Placa modelo da foto: “O Retrato da Família — as pessoas mais importantes deste museu.”",
    "Placa modelo do livro: “O Livro das Histórias — dentro dele moram mundos inteiros.”",
    "Placa modelo da caneca: “A Caneca do Amanhecer — acorda a família toda manhã.”",
    "Placa modelo do brinquedo: “O Brinquedo Mais Amado — abraçado mais de mil vezes.”",
    "Placa modelo da chave: “A Chave Misteriosa — ninguém lembra o que ela abre, e esse é o mistério do museu.”",
    "Fala pronta de abertura da curadora: “Bem-vindos ao Museu da Casa da Família. Hoje vocês vão ver tesouros de verdade. Por favor, não toquem nas obras, só olhem com os olhos bem abertos.”",
    "Perguntas prontas do visitante: “Curadora, qual é a obra mais antiga do museu?” · “Qual objeto a senhora mais ama?” · “Este museu abre de novo amanhã?”",
    "Fala pronta de encerramento da curadora: “O museu está fechando por hoje. Obrigada pela visita. Voltem sempre, a entrada continua sendo um abraço.”"
   ]
  },
  "dica": "Se a criança travar na apresentação, aponte para a placa e fale: “Curadora, a placa conta a história da obra. Leia para o visitante.” Se ela não souber ler ainda, leia a placa em voz alta e ela repete a última frase com solenidade.",
  "seguranca": "Só objetos seguros, que não quebram e não têm valor sentimental insubstituível. Nada de faca, vidro fino ou remédio na exposição. Objetos devolvidos aos lugares no final, com a criança participando da arrumação.",
  "variacao": "Mais novos (6–7 anos): três objetos só, placas desenhadas por ela e lidas por você. Mais velhos (9–10 anos): ela escreve as placas sozinha, cobra a entrada em abraços e faz uma segunda sala do museu em outro cômodo, com visita guiada completa.",
  "fim": "Museu encerrado com sucesso, Curadora Oficial. Carimbe o passaporte.",
  "imprimivel": "INGRESSO DO MUSEU DA CASA DA FAMÍLIA\nEntrada: um abraço, pago na porta.\nObras da exposição (marque as que você viu): [ ] A Colher Real  [ ] O Sapato Viajante  [ ] O Retrato da Família  [ ] O Livro das Histórias  [ ] A Caneca do Amanhecer  [ ] O Brinquedo Mais Amado  [ ] A Chave Misteriosa\nAssinatura da Curadora: ______________________"
 }
];
const CARIMBOS=[
 {
  "id": "aventura",
  "nome": "Explorador da Estrela Perdida",
  "icon": "⭐"
 },
 {
  "id": "aventura2",
  "nome": "Guardião das Sete Portas",
  "icon": "🚪"
 },
 {
  "id": "forte",
  "nome": "Guardião do Forte",
  "icon": "🏰"
 },
 {
  "id": "cores",
  "nome": "Olho de Águia",
  "icon": "🦅"
 },
 {
  "id": "restaurante",
  "nome": "Chef Maluco",
  "icon": "👨‍🍳"
 },
 {
  "id": "teatro",
  "nome": "Artista das Sombras",
  "icon": "🎭"
 },
 {
  "id": "ponte",
  "nome": "Engenheiro da Sala",
  "icon": "🌉"
 },
 {
  "id": "sons",
  "nome": "Ouvido de Detetive",
  "icon": "🕵️"
 },
 {
  "id": "correio",
  "nome": "Carteiro Oficial",
  "icon": "💌"
 },
 {
  "id": "torre",
  "nome": "Mestre Construtor",
  "icon": "🧱"
 },
 {
  "id": "quintal",
  "nome": "Explorador da Natureza",
  "icon": "🌿"
 },
 {
  "id": "robo",
  "nome": "Engenheiro de Robôs",
  "icon": "🤖"
 },
 {
  "id": "braco-robotico",
  "nome": "Engenheiro de Garras",
  "icon": "🦾"
 },
 {
  "id": "catapulta",
  "nome": "Artilheiro do Pompom",
  "icon": "🎯"
 },
 {
  "id": "cidade-caixas",
  "nome": "Prefeito da Cidade de Caixas",
  "icon": "🏙️"
 },
 {
  "id": "vulcao",
  "nome": "Cientista do Vulcão",
  "icon": "🌋"
 },
 {
  "id": "arcoiris-copo",
  "nome": "Pintor de Arco-Íris",
  "icon": "🌈"
 },
 {
  "id": "planta-colorida",
  "nome": "Botânico Curioso",
  "icon": "🌸"
 },
 {
  "id": "ima",
  "nome": "Caçador Magnético",
  "icon": "🧲"
 },
 {
  "id": "gelo-sal",
  "nome": "Pescador de Gelo",
  "icon": "🧊"
 },
 {
  "id": "espetinho-frutas",
  "nome": "Chef Arco-Íris",
  "icon": "🍓"
 },
 {
  "id": "museu-casa",
  "nome": "Guia do Museu",
  "icon": "🏛️"
 }
];
const TODAS=[...MISSOES,...BONUS,ROBO,...ATIVIDADES_NOVAS];

/* Metadados de preparo por atividade — estimativas para teste com famílias. */
const MISSION_DETAIL = {
  "forte": [
    [
      "2 lençóis leves",
      "4 cadeiras firmes",
      "Almofadas",
      "Lanterna (opcional)"
    ],
    5,
    "Cooperação e imaginação",
    "Se não houver lençol ou cadeiras firmes, façam um cantinho aberto de leitura com almofadas no chão.",
    "junto"
  ],
  "cores": [
    [],
    1,
    "Observação e reconhecimento de cores",
    "Sem sacola: apontem os objetos sem recolher.",
    "supervisão"
  ],
  "restaurante": [
    [
      "Papel e lápis",
      "Pratos de brinquedo ou plástico",
      "Almofadas",
      "Livros"
    ],
    3,
    "Linguagem, criatividade e contagem",
    "Sem pratos: desenhem círculos em papel como pratos imaginários.",
    "junto"
  ],
  "teatro": [
    [
      "Lanterna ou luminária",
      "Parede livre"
    ],
    2,
    "Expressão e narrativa",
    "Sem lanterna: use a história com gestos, em um ambiente iluminado.",
    "junto"
  ],
  "ponte": [
    [
      "Almofadas firmes",
      "Tapete antiderrapante"
    ],
    2,
    "Equilíbrio e coordenação",
    "Sem almofadas firmes: use marcas de papel fixadas no piso, caminhando com o adulto.",
    "junto"
  ],
  "sons": [
    [
      "Chaves",
      "Colher e copo plástico",
      "Papel",
      "Mesa"
    ],
    2,
    "Atenção auditiva e memória",
    "Use palmas, estalos leves e batidas suaves na mesa se faltar algum item.",
    "junto"
  ],
  "correio": [
    [
      "Papel",
      "Lápis de cor",
      "Caixa de sapato",
      "Fita adesiva"
    ],
    3,
    "Expressão de afeto e escrita",
    "Sem caixa: use um envelope de papel dobrado.",
    "preparo"
  ],
  "torre": [
    [
      "Copos de plástico ou papel",
      "Caixas pequenas",
      "Livros leves",
      "Bolinha leve"
    ],
    2,
    "Planejamento, equilíbrio e tentativa e erro",
    "Use apenas caixas leves se não houver copos.",
    "junto"
  ],
  "quintal": [
    [
      "Sacola ou cesta (opcional)",
      "Área externa segura"
    , "Papel e lápis"],
    2,
    "Observação da natureza e vocabulário",
    "Sem área externa: observe cores e formas pela janela fechada com um adulto.",
    "junto"
  ],
  "robo": [
    [
      "2 caixas de papelão",
      "2 rolos de papel",
      "Tampinhas grandes",
      "Papel colorido e lápis",
      "Cola escolar",
      "Fita adesiva",
      "Tesoura (adulto)"
    ],
    5,
    "Criatividade e planejamento espacial",
    "Troque tampinhas por círculos desenhados e rolos por tiras de papelão.",
    "preparo"
  ],
  "braco-robotico": [
    [
      "Papelão grosso",
      "Barbante",
      "5 anéis de papelão ou pregadores",
      "Tesoura (adulto)",
      "Fita adesiva forte",
      "Lápis e régua",
      "Objetos leves"
    ],
    5,
    "Raciocínio mecânico e coordenação",
    "Prefira fita forte em vez de cola quente; anéis de papelão substituem pregadores.",
    "junto"
  ],
  "catapulta": [
    [
      "Colher plástica firme",
      "6 palitos de picolé (5 + 1 de reserva)",
      "3 elásticos",
      "Trena ou fita métrica",
      "Fita adesiva",
      "Bolinhas de papel",
      "Tigela ou caixa"
    ],
    4,
    "Observação de causa e efeito",
    "Sem montagem adequada, use a tigela como alvo e lance bolas de papel com a mão, sempre longe de pessoas.",
    "junto"
  ],
  "cidade-caixas": [
    [
      "Caixas de tamanhos variados",
      "Rolos de papel",
      "Papel colorido",
      "Cola escolar",
      "Fita adesiva",
      "Tesoura (adulto)",
      "Lápis",
      "Papel grande",
      "Carrinhos (opcional)"
    ],
    5,
    "Organização espacial e imaginação",
    "Uma caixa aberta também pode virar uma rua com prédios desenhados.",
    "preparo"
  ],
  "vulcao": [
    [
      "Copo ou garrafa plástica aberta",
      "Bandeja",
      "Massa de modelar (opcional)",
      "Bicarbonato",
      "Vinagre",
      "Corante (opcional)",
      "Detergente (opcional)",
      "Pano",
      "Óculos de proteção"
    ],
    5,
    "Observação de reação e formulação de hipóteses",
    "Sem massa ou corante: observe a reação somente no copo aberto, sobre a bandeja.",
    "junto"
  ],
  "arcoiris-copo": [
    [
      "Copo transparente plástico",
      "Água",
      "Açúcar",
      "Corantes alimentícios ou sucos coloridos",
      "3 ou 4 copinhos",
      "Colheres",
      "Conta-gotas (opcional)"
    ],
    5,
    "Observação da densidade e comparação",
    "Sem conta-gotas, despeje lentamente pela parte de trás de uma colher.",
    "junto"
  ],
  "planta-colorida": [
    [
      "Aipo, folha de alface ou flor branca",
      "Copo plástico transparente",
      "Água",
      "Corante alimentício",
      "Tesoura (adulto)",
      "Papel e lápis"
    ],
    4,
    "Observação de plantas e registro",
    "Sem flor, faça com um talo de aipo; observe novamente algumas horas depois.",
    "junto"
  ],
  "ima": [
    [
      "Ímã grande com alça ou de quadro (adulto)",
      "Objetos seguros da lista",
      "Papel",
      "Clipe grande (adulto)",
      "Barbante",
      "Fita adesiva",
      "Bússola (opcional)"
    ],
    3,
    "Classificação de materiais e hipóteses",
    "Sem ímã adequado, faça só a classificação entre metal e não metal, sem afirmar que todo metal é magnético.",
    "junto"
  ],
  "gelo-sal": [
    [
      "Cubos de gelo",
      "Copo com água",
      "Sal",
      "Barbante",
      "Colher",
      "Pano"
    ],
    3,
    "Observação de mudanças de estado",
    "Se o barbante não prender, observe a diferença entre o gelo com sal e sem sal sem tocar diretamente na mistura.",
    "junto"
  ],
  "espetinho-frutas": [
    [
      "Frutas adequadas à criança",
      "Tigelinhas",
      "Prato",
      "Tábua e faca (adulto)",
      "Guardanapos"
    ],
    5,
    "Sequência de cores, vocabulário e colaboração",
    "Use o que tiver e monte as sequências no prato, sem palitos.",
    "junto"
  ],
  "museu-casa": [
    [
      "Objetos seguros da casa",
      "Papel e lápis",
      "Fita adesiva",
      "Toalha ou lençol",
      "Lanterna (opcional)"
    ],
    4,
    "Comunicação e memória familiar",
    "Sem papel, o adulto anuncia os nomes das obras oralmente.",
    "preparo"
  ]
};

/* Ajustes de segurança editorial da prévia. O PDF antigo ainda exige revisão. */
const missionById=id=>TODAS.find(m=>m.id===id);
Object.assign(missionById('forte'), {seguranca:'Use apenas cadeiras firmes, lençóis leves e ventilação livre. Não cubra entradas, não suba em cadeiras, não bloqueie saídas. Sem velas. Adulto junto.'});
Object.assign(missionById('cores'), {dica:'Façam a última rodada sem cronômetro: encontrem objetos seguros caminhando ou simplesmente apontando.',seguranca:'Combinem os espaços permitidos. Caminhem, sem correr; recolham apenas objetos leves, seguros e ao alcance.'});
Object.assign(missionById('ponte'), {seguranca:'Adulto ao lado. Almofadas firmes e estáveis em tapete antiderrapante; sem pular, nem usar móveis. Se escorregar, substitua por marcas de papel fixadas no chão.'});
Object.assign(missionById('quintal'), {seguranca:'Adulto junto em área segura, longe de ruas, animais, lixo, plantas desconhecidas e espinhos. Não toque, cheire ou prove itens desconhecidos. Lave as mãos ao voltar.'});
missionById('quintal').extra.itens=['Uma folha caída e segura','Uma pedra lisa observada no chão','Uma sombra de árvore','Uma flor caída (apenas observe)','Um graveto visto de longe','Uma forma parecida com uma letra','Uma folha de cor diferente'];
Object.assign(missionById('catapulta'), {seguranca:'Adulto monta, segura e opera a catapulta; criança observa e registra pontos. Apenas bolas de papel macio, com área livre, longe de rostos, pessoas, animais e objetos frágeis. Não estique os elásticos além do necessário; se a montagem não parecer firme, parem e usem a variação manual.'});
Object.assign(missionById('espetinho-frutas'),{
 titulo:'Prato de Frutas do Arco-Íris', objetivo:'Montar sequências coloridas de frutas em um prato, com participação do adulto.',
 materiais:'Frutas adequadas à criança, tigelinhas, prato, tábua e faca usadas apenas pelo adulto, guardanapos.',
 fala:'Chef do Arco-Íris, vamos montar um prato colorido de frutas!',
 passos:['Lavem primeiro as mãos com água e sabonete. Depois, higienizem as frutas conforme orientação do adulto, sem usar sabonete nas frutas. O adulto prepara a mesa. Exemplo das ilustrações: morango, banana e kiwi, se adequados à criança.','O adulto corta as frutas em pedaços adequados à idade e habilidade de mastigação da criança. Não use uvas inteiras, palitos ou espetos.','Disponha as frutas em tigelinhas e escolham três cores.','A criança organiza as frutas no prato em linhas ou em um arco, sem usar espetos.','Sentem juntos para apreciar as frutas.','Organizem a mesa e guardem os utensílios.'],
 extra:{tipo:'lista',titulo:'Cardápio de cores',itens:['Arco-íris da Lume: três cores em sequência.','Sol da manhã: frutas amarelas e vermelhas.','Jardim da vovó: frutas de cores alternadas.']},
 dica:'Se faltar uma fruta, troque pela cor mais parecida que esteja disponível e seja adequada à criança.',
 seguranca:'O adulto faz todo o corte, verifica alergias e adequação dos alimentos e acompanha a criança sentada durante a refeição. Sem palitos, sem espetos e sem correr enquanto come.',
 variacao:'6–7 anos: escolha três cores e organize o prato. 9–10 anos: desenhe o cardápio e planeje uma combinação.',
 fim:'Prato servido, Chef do Arco-Íris! Carimbe o passaporte.',
 imprimivel:'CARDÁPIO DO CHEF DO ARCO-ÍRIS\nMinha primeira cor: __________\nMinha segunda cor: __________\nMinha terceira cor: __________\nAssinatura: ____________________',
 img:null
});

missionById('teatro').materialTipo='casa';
missionById('quintal').materialTipo='sem-material';
const launch=missionById('catapulta');
launch.passos[2]='O adulto verifica a montagem, coloca uma bola de papel macio e opera a catapulta em área livre, longe de pessoas. A criança observa a trajetória a uma distância segura.';
launch.passos[4]='Façam até cinco tentativas com o adulto operando e a criança contando os pontos, sem buscar distância maior.';
launch.variacao='Se a montagem não estiver firme, substituam por lançar bolinhas de papel diretamente com a mão para uma caixa próxima. Sem elásticos ou peças soltas.';
launch.dica='Se a montagem falhar, não force o elástico. Desmonte com o adulto e use a versão manual.';
launch.passos[5]='Explique: quando uma peça flexível se deforma e retorna, ela pode mover um objeto leve. A criança compara com o lançamento manual.';

// Canonical visual storyboard shared by the reader and PDF. Pause panels reuse the preceding narrative only.
const STORY_VISUALS={
  "lume": {
    "src": "assets/historias/lume-cenas-v3.png",
    "width": 1448,
    "height": 1086,
    "x": [
      0,
      362,
      724,
      1086,
      1448
    ],
    "y": [
      0,
      361,
      723,
      1086
    ],
    "cover": 11,
    "partMap": [
      0,
      1,
      2,
      2,
      3,
      4,
      5,
      6,
      6,
      7,
      7,
      8,
      9,
      10
    ],
    "alt": [
      "Lume desce do céu noturno sobre a cidade iluminada",
      "Lume treme de medo no vento sob nuvens escuras",
      "Lume bate com a pontinha na entrada do forte de lençol verde-azulado",
      "Lume pede abrigo e a menina olha pela abertura do forte",
      "A menina abre a entrada e oferece uma almofada a Lume",
      "Lume está envergonhada e a menina escuta com carinho",
      "A menina conversa com Lume e a tranquiliza",
      "O vento sacode o forte; a menina segura a lanterna e conta com Lume",
      "Lume e a menina ficam juntas, mais calmas, apesar do vento",
      "Lume volta ao céu e deixa uma faísca dourada na almofada",
      "A menina observa Lume piscando da janela do quarto",
      "Lume e a menina exploradora juntas no forte"
    ]
  }
};
function storyScene(id,index){const book=STORY_VISUALS[id];if(!book)return null;const n=index==='cover'?book.cover:book.partMap[index];if(!Number.isInteger(n))throw new Error('Cena ausente: '+id+' '+index);const separate=book.extra?.[n];if(separate)return {src:separate.src,fullW:separate.width,fullH:separate.height,x:0,y:0,w:separate.width,h:separate.height,number:n,alt:book.alt[n]};const adjusted=book.crop?.[n];if(adjusted){const [x,y,w,h]=adjusted;return {src:book.src,fullW:book.width,fullH:book.height,x,y,w,h,number:n,alt:book.alt[n]};}const c=n%4,r=Math.floor(n/4),x=book.x[c]+3,y=book.y[r]+3,w=book.x[c+1]-x-3,h=book.y[r+1]-y-3;return {src:book.src,fullW:book.width,fullH:book.height,x,y,w,h,number:n,alt:book.alt[n]};}

STORY_VISUALS.coragem={"src":"assets/historias/theo-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,361,723,1086],"cover":9,"partMap":[0,1,1,2,3,3,4,5,6,6,7,8],"alt":["Theo observa o escorregador amarelo alto no parquinho","Theo tem medo da escada e olha as formigas na areia","O pai conversa com Theo no banco do parquinho","Theo para no terceiro degrau e olha para o pai","Theo respira fundo e continua a subir","Theo se senta no alto do escorregador e segura as laterais enquanto o pai espera","Theo chega à areia rindo enquanto seu pai aplaude","Theo olha Lume brilhando pela janela do quarto","Theo dorme tranquilo após vencer o medo","Theo e o pai diante do escorregador no parquinho"]};

STORY_VISUALS.gentileza={"src":"assets/historias/dona-rosa-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,330,694,1086],"cover":9,"partMap":[0,1,1,2,3,3,4,5,6,6,7,8],"alt":["Nina acena para Dona Rosa na janela entre roseiras","Nina observa a janela fechada e as roseiras murchas","Nina conversa com sua mãe enquanto ela prepara sopa de legumes","A mãe embrulha a vasilha de sopa e Nina desenha rosas e um sol","Nina e sua mãe batem na porta de Dona Rosa","Nina entrega sopa e desenho a Dona Rosa emocionada","Nina e a mãe regam roseiras enquanto Dona Rosa toma sopa","Nina encontra uma rosa com bilhete no portão azul e Dona Rosa acena","Nina põe a rosa vermelha num copo junto da cama","Nina, Dona Rosa e a mãe com sopa e desenho"]};

STORY_VISUALS.dormir={"src":"assets/historias/miguel-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,361,724,1086],"cover":9,"partMap":[0,1,1,11,3,3,4,5,6,6,7,8],"alt":["Miguel abraça o travesseiro e reclama da hora de dormir","A mãe conta um segredo baixinho a Miguel","Quadro rejeitado: duplicação indevida do personagem","Miguel fecha os olhos e ouve o relógio da casa","Miguel boceja e imagina Lume maquinista","Miguel respira devagar e adormece na cama","Miguel sonha que voa, nada com golfinho e come bolo de chocolate","Miguel conta seu sonho à mãe no café da manhã","Miguel chama a mãe para apagar a luz na noite seguinte","Miguel dorme enquanto imagina o trem dos sonhos","Lume maquinista no trem","Os vagões dos sonhos: voo, golfinhos e bolo de chocolate"]};

STORY_VISUALS.aniversario={"src":"assets/historias/sofia-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,361,724,1086],"cover":9,"partMap":[0,1,1,2,3,3,4,12,12,5,7,8],"extra":{"12":{"src":"assets/historias/sofia-sete-velas-v3.png","width":1254,"height":1254}},"alt":["Sofia comemora seu aniversário diante da caixa fechada do bolo","Sofia tropeça no tapete e a caixa fechada voa","A mãe acolhe Sofia chorando ao lado da caixa","A avó abre a caixa e o tio observa o bolo torto","Sofia e família riem com o Bolo Terremoto","A família come pedaços do bolo em pratos sobre a toalha","Quadro rejeitado: número incorreto de velas","Sofia conversa com a mãe e guarda um morango","Sofia e a família riem juntas","Sofia e a família diante do bolo torto de chocolate","Detalhe do bolo torto na caixa","Detalhe de sete velas","Sofia sopra exatamente sete velas sobre o mesmo bolo torto, enquanto a família aplaude"]};

STORY_VISUALS.familia={"src":"assets/historias/davi-piquenique-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,361,724,1086],"cover":9,"crop":{"1":[365,3,356,286],"2":[727,3,356,286]},"partMap":[0,1,1,2,3,3,4,5,6,6,7,8],"alt":["Davi marca o calendário enquanto a família prepara o piquenique","Davi triste com a chuva e a cesta pronta","O pai conversa com Davi sobre fazer o piquenique na sala","A avó estende a toalha xadrez, Alice põe uma almofada e a mãe abre a cesta","O pai toca violão, Alice dança e a família ri","Davi come sanduíche enquanto a família conversa e a chuva cai","A chuva para, Alice dorme e a avó ensina Davi a fazer um barquinho de papel","Davi marca o calendário e desenha casa e coração","A família reunida recorda o piquenique e ri junta","A família no piquenique na sala enquanto chove"]};

STORY_VISUALS.natureza={"src":"assets/historias/luca-cenas-v3.png","width":1448,"height":1086,"x":[0,362,724,1086,1448],"y":[0,361,724,1086],"cover":9,"partMap":[0,1,1,2,3,3,4,5,6,6,7,8],"alt":["A professora entrega a Luca um copinho com algodão e três feijões","Luca observa o copinho na janela da cozinha","Luca conversa preocupado com a mãe sobre os feijões","Luca molha o algodão com uma colher de água","Uma das três sementes germina e mostra raiz branca e broto verde","Luca e a mãe observam o brotinho junto a uma régua","Luca e a mãe transplantam o feijão para um vaso de terracota","O feijoeiro tem flor branca e vagem verde; Luca guarda sementes em um envelope","Luca contempla o feijoeiro que cuidou","Luca sorrindo com o copinho de feijão","Três feijões em algodão úmido","Detalhe de um feijão germinando"]};


// V3 consolidation: align supplemental cards with the approved illustrated sequence.
missionById('arcoiris-copo').extra.itens=[
 'Camada 1 (embaixo): água roxa + 4 colheres de açúcar.',
 'Camada 2: água azul + 3 colheres de açúcar.',
 'Camada 3: água verde + 2 colheres de açúcar.',
 'Camada 4 (em cima): água amarela + 1 colher de açúcar.',
 'Use o mesmo volume inicial de água em cada copinho; despeje devagar sobre a colher.'
];
missionById('ponte').variacao='Mais novos: almofadas bem próximas. Mais velhos: planejem um caminho diferente, sempre de frente, com apoio do adulto e sem equilibrar objetos na cabeça.';
missionById('robo').variacao='6–7 anos: adulto entrega o robô montado para decorar. 8–10 anos: criança planeja no papel e acrescenta uma antena de papelão com estrela de papel.';
missionById('vulcao').dica='Se a espuma for pouca, observem e registrem o que aconteceu; com o adulto, repitam as quantidades da receita em temperatura ambiente, sem aproximar o rosto.';
missionById('vulcao').variacao='6–7 anos: adulto monta e despeja; criança conta e observa de longe. 9–10 anos: criança registra as quantidades usadas pelo adulto e compara as erupções.';
missionById('gelo-sal').extra.itens[2]='Desafio 3: levante o gelo sobre uma bandeja, sem caminhar com ele.';
missionById('gelo-sal').extra.itens[3]='Pergunta: o que acontece com sal demais? Compare sobre a bandeja e registre o resultado, sem garantir que o gelo levantará.';
missionById('gelo-sal').imprimivel=missionById('gelo-sal').imprimivel.replace('o sal derrete o gelo em volta do barbante, e a água congela de novo prendendo o barbante.','o sal pode derreter um pouco do gelo; em certas condições parte da água recongela e prende o barbante.');
missionById('ima').extra.itens[2]='Tesoura fechada, segurada pelo adulto — a lâmina pode grudar, dependendo do metal.';
missionById('ima').extra.itens[7]='Tampinha de metal — pode grudar se contiver ferro ou aço magnético.';
missionById('ima').extra.itens[8]='Moeda — algumas grudam, outras não: teste e descubra.';
missionById('braco-robotico').fim='Experiência de engenharia concluída! Carimbe o passaporte e registre o que funcionou e o que precisa de ajuste.';
missionById('catapulta').imprimivel='PLACAR DA ESTRELA\nTentativa 1 ___  2 ___  3 ___  4 ___  5 ___  Total: ___\nDentro = 10 · Borda = 5 · Perto = 2\nO adulto opera ou usem a alternativa manual.\nAssinatura: ______________________';

// V3 visual continuity: candles precede serving the cake; final image is a memory.
const sofiaBook=HISTORIAS.find(h=>h.id==='aniversario');
const [sofiaServed,sofiaCandles,sofiaPause]=sofiaBook.partes.slice(7,10);
sofiaBook.partes.splice(7,3,sofiaCandles,sofiaPause,sofiaServed);
sofiaBook.partes[11]='Ao lembrar da festa, de todos reunidos em torno do bolo antes de repartirem, Sofia aprendeu a verdade dos aniversários: o bolo pode cair, o balão pode estourar, mas se a família e os amigos estão juntos rindo, a festa é perfeita do jeito que é. Fim.';
const daviBook=HISTORIAS.find(h=>h.id==='familia');
daviBook.partes[10]='Naquela noite, Davi fez outro círculo vermelho no calendário e desenhou uma casinha com um coração dentro. Disse: "Piquenique - no parque ou na sala, tanto faz."';
