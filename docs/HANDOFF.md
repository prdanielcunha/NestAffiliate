# NestAffiliate: guia de continuidade

Retrato de 17/12/2026. Comece por [README](../README.md), [AGENTS](../AGENTS.md), [fila de pesquisa Cash-First](radar/CASH_FIRST_RESEARCH_QUEUE_2026-12-17.md) e [backlog](https://github.com/prdanielcunha/NestAffiliate/issues).


Para o piloto de produto próprio publicado fora do app, veja [Merry Minutes: oferta, criativos e plano de teste](cases/merry-minutes/README.md).
Para executar a pesquisa internacional, siga o [guia operacional do Radar Europa](RADAR_EUROPA_HANDOFF.md).

## Produto e arquitetura
O NestAffiliate começou como ferramenta de descoberta e publicação assistida de afiliados. A frente internacional incorpora pesquisa de ofertas e validação de produtos digitais próprios sem substituir a operação existente. Frontend React/TypeScript/Vite em [apps/web](../apps/web); regras de radar, pontuação, compliance e integrações em [packages](../packages). Firebase Auth, Firestore e Hosting com isolamento por organização do Hub; regras do produto não substituem as regras compartilhadas do ecossistema.

## Estado e decisões
- [PR #119](https://github.com/prdanielcunha/NestAffiliate/pull/119) foi integrado. Calendário, pontuação e mineração manual evoluem como incrementos; não aguarde checkout, entrega e estúdio completos para liberar um módulo já homologado.
- [Produção 50155884395](https://github.com/prdanielcunha/NestAffiliate/actions/runs/50155884395) passou publicação do Hosting e verificações do fallback e do proxy. Isso não demonstra, por si só, que a mineração restaura dados após recarregar.
- Antes de chamar a pesquisa de persistente, prove importação, filtro Espanha/Portugal, reimportação sem duplicar, exportação, recarga e restauração. No código da revisão de produção c50791c, as observações manuais ainda ficam na sessão. Importar sinais do histórico Meta não salva a sessão manual; exporte o JSON antes de sair.
- Preço anunciado e número de anúncios são evidências de oferta, não demanda comprovada. Registre país observado, país de venda, fonte e data. A mesma oferta do mesmo vendedor conta uma vez mesmo se aparecer em vários canais. Preserve pesquisas sem sucesso para não repetir trabalho.
- Custo zero por padrão e aprovação humana antes de publicar. Não habilite API paga, anúncios, checkout ou cobrança por inferência. Para produtos próprios, não confunda histórico de preços de afiliados com o catálogo do Hub.

## Retomar
Use os scripts vigentes de lint, typecheck, testes, build e E2E no [package.json](../package.json). Para liberar, valide o caminho usado por uma pessoa real, a versão no domínio e os controles de isolamento. Mantenha credenciais, contas, observações comerciais não públicas e dados de compradores fora do Git público.
