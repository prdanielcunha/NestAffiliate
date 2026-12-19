# Merry Minutes | estudo de caso de produto próprio

**Registro de 18/12/2026 (horário de Brasília).** Este é o handoff público do piloto, não um catálogo operacional, uma autorização de gasto ou prova de vendas.

- [Copy, criativos e instruções de veiculação](CAMPAIGN_US.md)
- [Produto, oferta, vitrine e entrega](PRODUCT_AND_FULFILLMENT.md)
- [Criativos prontos para baixar](assets/README.md)
- [Radar Europa](../../RADAR_EUROPA_HANDOFF.md) · [Guia NestCommerce](../../releases/NESTCOMMERCE_TRANSITION.md)

## Decisão

**EUA primeiro, produto em inglês, divulgação orgânica primeiro.** O pacote, a vitrine e a entrega já existiam nesse mercado. Espanha é a próxima hipótese, não um lançamento aprovado. Portugal fica depois. Não dividir verba entre países, não traduzir todos os arquivos antes de validar e não contar com este piloto como receita imediata garantida.

O **NestCommerce** é a marca guarda-chuva. **Radar Global** é a frente de pesquisa de produtos próprios e **NestAffiliate** é a operação de afiliados. O repositório continua **NestAffiliate**. Merry Minutes é um caso da frente de produto próprio, **não** um link de afiliado, uma assinatura ou um checkout implementado dentro do app. O domínio público do produto é [Merry Minutes](https://shop.millionsnest.com/merry-minutes/#packs). A vitrine roda separadamente no ChatGPT Sites, com entrega digital própria. A decisão não exige renomear o repositório, mover hosting, mudar OAuth ou criar um segundo catálogo.

## O que está pronto e o que falta

| Item | Estado neste registro |
| --- | --- |
| Site, PDFs e vitrine | Publicados; página e seção de opções verificadas. |
| Checkout e entrega | Configurados; cenários sintéticos passaram. Compra real com cartão e repasse ao lojista não verificados neste registro. |
| Criativo, legenda e CTA dos EUA | Arquivados aqui, com alternativa focada na oferta de entrada. Não publicados em mídia. |
| Meta Ads, evento Purchase e demanda | Sem campanha criada ou ativada nesta execução; nenhum resultado de venda, CPA ou lucro verificado. |
| Espanhol e português europeu | Não publicados; sem checkout EUR. |
| App NestCommerce | Este commit não muda código, operações de afiliados, catálogo, deploy ou regras de dados. |

## Mercado e próximos passos

- **EUA:** há [bundles de jogos imprimíveis](https://www.etsy.com/listing/1822819890/printable-christmas-games-bundle-20) e [experiências familiares mais elaboradas](https://www.etsy.com/listing/1026249642/christmas-escape-room-for-kids-printable). Não competir pela folha mais barata. Diferenciar pelo jogo em família, leitura no celular e início sem impressora.
- **Espanha:** há [escape a €12,99](https://www.escaperoomencasa.es/el-gran-robo-de-navidad) e [bundle sazonal a €14,90](https://celebraparties.com/p/imp-pack-navidad.html). Primeiro teste es-ES: uma prévia privada e amostra de Nochevieja; adaptar 12 campanadas, referências de Natal, trocadilhos e folhas A4. €9,90 foi hipótese inicial, não preço aprovado.
- **Portugal:** há [caderno pt-PT a €6,90](https://payhip.com/b/UcNhB) e [kits gratuitos](https://www.natalsentido.com/jogos/jogos-de-natal/). Adaptar consoada, passagem de ano, telemóvel e referências culturais. Não reutilizar uma tradução espanhola nem presumir que o público ou a aquisição sejam equivalentes.
- Listagens e preços observados **não** são volume comprado, lucro ou custo de anúncio. A moeda mais forte não garante margem: comparar valor líquido em BRL, IVA quando aplicável, taxa de pagamento, conversão, reembolsos e aquisição. Antes de cobrar em EUR, validar [IVA/OSS](https://europa.eu/youreurope/business/finance-and-tax/vat/one-stop-shop/index_en.htm), regras de compra de conteúdo digital, checkout e entrega localizada.
- Próximo incremento: veicular organicamente com o material atual e medir pedidos pagos; não ampliar catálogo nem desenvolver login por hipótese. Se a sazonalidade passar sem sinal, investigar os jogos para o ano todo como oferta separada, sem alterar a atual sem aprovação.

## Lições reutilizáveis para o Radar Global

1. Registre oferta própria, ocasião, país de venda, moeda, prova de entrega e quantidade verificável antes de criar anúncios.
2. Separe dados de concorrência, sinal de atenção, clique e pedido pago. Deduplicate ofertas por vendedor/oferta/destino.
3. Mostre **o benefício e a quantidade real**, não a quantidade de arquivos. Uma capa pode ilustrar a oferta, mas não substitui a amostra do que a pessoa vai usar.
4. Em anúncios de coleção, separe **máximo incluído** de **preço inicial**. O mais barato não recebe automaticamente a coleção.
5. Não confunda esse caso com persistência implementada no Radar. Até validar o fluxo atual, siga a instrução do handoff e exporte o JSON das anotações manuais antes de sair.
