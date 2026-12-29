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
