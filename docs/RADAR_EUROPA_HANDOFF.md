# NestAffiliate: do Radar Europa ao teste de venda

Complemento do [guia de continuidade](HANDOFF.md). Retrato de 17/12/2026. É um roteiro de execução, não aprovação de oferta, anúncio ou cobrança.

## O que usar primeiro

| Entrada | Para quê | Limite verificado no código |
| --- | --- | --- |
| `/seasonal` | Planejar por datas, países e antecedência de preparação. | Datas e hipóteses do calendário precisam de fonte local; calendário não mede intenção de compra. |
| `/radar-europa` | Investigar produtos digitais usando as fontes e integrações oficiais configuradas. | Uma consulta ou anúncio é sinal, não venda. Se a integração estiver indisponível, registre a limitação e continue manualmente. |
| `/global-research` | Registrar ofertas públicas, buscas negativas, incompletas ou com erro; consolidar a leitura de ES/PT. | As anotações manuais ficam na sessão. O botão de importar sinais consulta o histórico Meta da organização; isso não salva as anotações manuais. Exporte o JSON antes de sair. |

Base: [rotas publicadas no código](https://github.com/prdanielcunha/NestAffiliate/blob/c50791cf4984dd435ca08ede6c1e5c8261f652c0/apps/web/src/App.tsx), [tela de mineração](https://github.com/prdanielcunha/NestAffiliate/blob/c50791cf4984dd435ca08ede6c1e5c8261f652c0/apps/web/src/features/ManualGlobalResearch.tsx), [normalização e contagem](https://github.com/prdanielcunha/NestAffiliate/blob/c50791cf4984dd435ca08ede6c1e5c8261f652c0/packages/radar/manual-mining.ts) e [release 50155884395](https://github.com/prdanielcunha/NestAffiliate/actions/runs/50155884395). O workflow validou Hosting, fallback e proxy. Não substitui aceite autenticado dos fluxos nem prova acesso real à API Meta.

## Como fazer uma rodada

1. Escolha **um destino e uma necessidade** por rodada. Use o idioma local na busca e anote separadamente o país de descoberta e o de venda. Para produtos sazonais, confirme data e disponibilidade de tempo; se não der para testar compra, entrega e produto antes do evento, passe a uma hipótese não sazonal.
2. Registre consulta, fonte pública HTTPS, data, vendedor, chave estável da oferta, preço na moeda original e a limitação da evidência. O preço é em unidades menores (`990` = €9,90). Sem preço verificado, deixe em branco; não substitua por zero. Registre resultados negativos ou truncados para não repetir o trabalho.
3. Diferencie **observação**, **oferta distinta** e **sinal de anúncio**. A mesma oferta capturada em duas fontes tem IDs de observação diferentes, mas o mesmo vendedor e chave de oferta no mesmo destino. A importação de um JSON com os mesmos IDs não acrescenta registros. A meta de 100 ofertas distintas é global para o ciclo, não por país.
4. Compare alternativas gratuitas e pagas e formule uma melhoria que a pessoa consiga perceber em uma amostra. Use a [fila vigente](radar/CASH_FIRST_RESEARCH_QUEUE_2026-12-17.md) para definir a próxima hipótese. Não transforme preço de concorrente, volume de anúncios ou estimativa de pontuação em receita projetada sem evidência.
5. Só proponha lançamento quando houver evidência de utilidade e um caminho testável de oferta pelo Hub, checkout e entrega. Faça a primeira compra de ponta a ponta em ambiente de teste antes de qualquer cobrança real. Mantenha o fluxo de afiliados existente separado. Não use gastos, agendamentos ou publicação automática para preencher lacunas de validação.

## Aceite mínimo antes de trabalhar com um lote real

Use uma sessão de teste autorizada, sem dados de cliente. Exemplo de cenários:

| Dado sintético | Resultado esperado |
| --- | --- |
| ES: dois registros do mesmo vendedor e chave, vindos de fontes distintas | 2 observações, 1 oferta distinta e 2 famílias de fonte de ofertas. |
| ES: um sinal Meta da rodada | Conta como sinal; não aumenta ofertas distintas. |
| PT: uma oferta e uma busca sem resultado | 2 observações, 1 oferta distinta e 1 busca negativa; não mistura com ES. |
| Reimportação do mesmo arquivo | Mesmos IDs, mesmos totais. |
| Exportar → recarregar → reimportar | A sessão recarregada inicia vazia; o JSON restaura cinco observações com seus destinos e fontes. |
| Trocar de organização e usuário | Nenhum histórico Meta da organização anterior aparece. Teste também falta de permissão e retorno em branco. |

No próximo incremento de engenharia, priorize a persistência autorizada das anotações antes de aumentar o volume de pesquisa. Prove isolamento, concorrência entre abas, importação, remoção, exportação reversível e recuperação no Safari/Chromium. Classifique cada entrega como planejada, integrada, publicada ou aceita no fluxo real. Não copie contas, anexos de projeto, dumps ou fontes privadas para o repositório público.
