# Continuidade V2 — Aventura em Casa

## Objetivo deste incremento
Iteração sobre a PR #147, sem recriar o webapp. Preserva os IDs de atividades, os 22 carimbos, histórias, rotas existentes e o armazenamento local.

- As 20 fichas receberam checklist individual, preparo estimado, participação do adulto, habilidades exploradas e sugestão de substituição.
- Segurança passa a aparecer antes dos passos. Revisão editorial de atividades com almofadas, forte, caça às cores, natureza, lançamento de papel e preparo de frutas. A atividade de frutas passa ao formato de prato, mantendo o ID anterior.
- Atividades sem imagem individual recebem imagem temática identificada, sem alegar que é o resultado exato.
- O preparo de uma rota personalizada explicita onde esconder os cartões seguintes, ou como conduzir sem papel.
- Atalho de recomendação encaminha idade e duração para uma nova aventura; não substitui planos já em andamento.
- Certificado concluído só após conclusão; navegação ativa acessível; ajustes de contraste, hierarquia e responsividade.

## Verificação
Execução de funções de renderização e roteiro com DOM simulado em JavaScript: 90 combinações de aventura, 20 atividades, 751 assertivas, 16 referências de imagens cruzadas com o inventário GitHub. Não houve teste real de navegador da revisão nem prática com crianças. Teste de regressão atualizado no próprio repositório.

## Bloqueios para comercialização
- Validar telas e interações em Safari iOS e Android, incluindo impressão e retomada após recarregar.
- Recuperar as seis ilustrações da conversa interrompida, verificar cada uma e integrar somente se representar o passo correto. Criar as ilustrações restantes por etapa; as imagens temáticas não substituem esse trabalho.
- Revisar e sincronizar o Guia dos Pais (PDF) com as rotas personalizadas, fichas e ajustes de segurança deste incremento.
- Validar atividades fisicamente com supervisão, 5 famílias e revisão responsável de conteúdo.
- Separar amostra pública e conteúdo adquirido; implementar autorização comercial no servidor, nunca apenas esconder componentes via frontend. O material anterior continua público conforme autorização histórica.
- Sem merge, publicação, pagamento, checkout, preço, assinatura ou publicidade. Não declarar o produto pronto para vender.


## V2.3 — Passaporte e kit de exploração
- Passaporte com capa ilustrada, progresso por mundo, selos com arte, datas novas, atalhos e personalização local de apelido e idade sem iniciar aventura.
- Home oferece retomada de atividade ou leitura parcialmente concluída; checklist de materiais atualiza o contador sem recarregar.
- Impressão seletiva: passaporte, cartões, mapa sem respostas/roteiro, fichas de atividade e certificados conquistados. A imagem é pré-carregada antes do diálogo de impressão, com timeout.
- Certificado previamente conquistado permanece disponível durante nova tentativa da aventura.
- Mantém chave local e dados existentes. Não envia nome, idade ou progresso a servidor.
- Verificação por execução JS com DOM simulado: 80 saídas de renderização (20 atividades e fichas, 7 histórias, 8 categorias, aventuras, certificados bloqueados e conquistados, passaporte vazio/preenchido, escape de nome); retomada de história e atividade verificadas. **Não é teste visual real em navegador, nem impressão física**.
- Pendências: validar layout e impressão física em iOS/Android/desktop, revisão do PDF antigo, completar ilustrações específicas que ainda usam arte temática, sessão com famílias, e decisão sobre acesso pago. Sem merge, publicação ou alterações de checkout.


## V2.4 — Ilustrações originais para todas as atividades
- Nova prancha editorial original, 1254 × 1254 px, 9 ilustrações individuais em células quadradas de 418 px: cores, restaurante, teatro, ponte, sons, correio, torre, quintal e prato de frutas sem espetos.
- As células são recortadas visualmente em CSS sem esticar e são usadas em cards de atividades, abertura, guia, retomada, passaporte e impressão; 20/20 atividades agora têm arte correspondente.
- PNG único (~3,5 MB); antes de lançamento, converter para WebP otimizado e testar consumo de dados/rede lenta. Não há imagem duplicada por arquivo.
- Verificação de 102 saídas por execução JS com DOM simulado, inclusão de arte em 20/20 atividades, 9 novos recortes, retomada, proteção de certificado, escape de nome. Inspeção visual da prancha original realizada, mas recortes no layout, impressão e acessibilidade ainda precisam de teste real em navegador.
- O passo anterior que indicava imagens temáticas pendentes foi parcialmente resolvido: capas de atividades completas; ilustrações específicas por etapa e revisão do PDF ainda pendentes.


## V2.5 — recuperação das imagens por etapa
- Seis pranchas WebP fornecidas pelo Daniel foram recuperadas, preservadas sem recomposição. Os painéis são exibidos individualmente por recorte CSS, sem repetir imagens genéricas para suprir etapas ausentes.
- 55 de 100 etapas possuem correspondência visual inicial verificada; 45 ainda exigem ilustração dedicada. As 20 capas anteriores continuam intactas.
- A arte da etapa aparece no guia progressivo, na lista de etapas e na impressão individual de atividades. A descrição alternativa identifica a cena.
- Regressão do teste de impressão corrigida: cartões infantis não devem conter a rota-resposta. Teste Node local passou, incluindo 90 combinações de aventura e 55 referências de arte; não representa inspeção de layout em navegador.
- Sem alteração de texto de atividades, preços, acesso comercial, PDF ou publicação.


## V2.6 — continuidade das passagens ilustradas
- Nova prancha familiar: 14 cenas mapeadas, mais cinco correspondências adicionais encontradas nas pranchas anteriores. Total de 74/100 etapas em 12 atividades completas; outras oito têm 26 cenas pendentes. As sete pranchas ficam em WebP.
- Recortes corrigidos por coordenadas reais das pranchas, com margem interna para evitar divisórias; 74 miniaturas conferidas visualmente. Capas de Arco-Íris no Copo e Caça Magnética corrigidas para cenas que correspondem às experiências reais.
- Node: 90 combinações de aventura e 74 referências únicas de arte, limites dos recortes e capas científicas passaram. Chromium local incompleto, sem teste real em navegador nesta revisão.
- Limite do gerador bloqueou as duas pranchas adicionais. Ver `PENDENCIAS-IMAGENS.md` para os 26 painéis exatos e duas capas a revisar. Não publicar ou declarar o trabalho visual finalizado até concluir e validar esse inventário.


## V2.7 — engenharia ilustrada
- Integrados 9 novos painéis conferidos visualmente: Braço Robótico (7 etapas) e Robô de Caixa (etapas 2 e 4).
- Capa do Braço Robótico renovada com a mão de papelão realista, cinco fios e anéis, no lugar da máquina articulada anterior (preservada como arquivo). Mantidas todas as 74 imagens anteriores.
- Cobertura: 83/100 etapas; 17 pendentes. Sem publicação ou mudança de conteúdo.


## V2.8 — catapulta e ciência
- Nove novas cenas: catapulta (seis etapas), densidade (duas) e planta colorida (uma). As ilustrações foram conferidas individualmente, com recortes por linha para divisórias assimétricas. Capa da catapulta substituída por cena da colher real sobre o bloco de palitos, com adulto operando. 92/100 etapas ilustradas; oito faltam.


## V2.9 — coleção ilustrada completa
- Integradas as oito últimas cenas: seis do vulcão com bicarbonato e vinagre (sem fogo), o clipe suspenso por ímã sem contato e a arrumação após o prato de frutas.
- RESULTADO: 20 atividades, 100 etapas, 100 painéis específicos únicos e 10 pranchas WebP. Todas as 26 novas cenas conferidas visualmente após recorte; uma célula extra da última prancha permanece sem uso. As 74 cenas anteriores foram preservadas.
- Capas da mão robótica e catapulta foram corrigidas nas revisões V2.7 e V2.8; as originais ficam preservadas. Nenhuma mudança de roteiro, cobrança, preços, ou produção.
- Testes Node verificam os 100 estados do guia, as referências de impressão, painel único, coordenadas de recorte e as 90 combinações de aventura. Não foi executado teste real em navegadores ou impressão física; a coleção visual está completa, não significa que a publicação comercial esteja validada.
