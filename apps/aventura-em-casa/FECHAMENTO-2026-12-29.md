# Checkpoint de fechamento — 29/12/2026

Base auditada: PR #147, commit `3002d536caffc95437269c17b36c319a00ef9b93`. PR #145 já incorporada. Histórico compartilhado confirmado: V2.9 concluiu arte, não PDF nem comercialização.

- [x] `node --check js/app.js` e `node tests/logic.cjs` executados sobre os arquivos exatos do GitHub: 90 combinações, 20 fichas, 100 estados e 100 painéis distintos.
- [x] 33 arquivos de recursos recuperados e comparados por SHA Git: 33 correspondências; nenhuma alteração nas artes aprovadas.
- [ ] PDF sincronizado com conteúdo canônico, teste visual e impressão.
- [ ] Navegador móvel/desktop real, download e persistência.
- [ ] Separação de conteúdo comercial, Checkout Stripe em teste e entrega autorizada por servidor; não usar segredo ou controle de acesso apenas no JS.
- [ ] Famílias reais e impressão física; não simular esses resultados.

**Atenção:** o repositório é público. Arquivos presentes no histórico público não se tornam confidenciais ao retirar um link. Não mudar visibilidade do repositório inteiro nem ativar vendas/anúncios sem plano de segurança validado.

## Manifesto de recursos (SHA Git)
- `assets/arcoiris-copo.webp`: `cda2b8f42806779c8f73f7bc99c31869ecb8e6bc` ✓
- `assets/atividades-ilustradas.png`: `b39bc0f3734e12fd37cdc3ebb7fbf4141dbb336f` ✓
- `assets/aventura2.webp`: `9fddf533c5f4a3d541d512832d94c3a53ae4c864` ✓
- `assets/braco-robotico.webp`: `b3275919ba3a432e445cc52653e6cb5219491384` ✓
- `assets/casa.webp`: `73e342ad52f92df1c8ece6aa7634d5e60e57be32` ✓
- `assets/catapulta.webp`: `300e23179b44098798c80898f74ee5d7c1960b51` ✓
- `assets/cidade-caixas.webp`: `55c26b88d29e8b9b84266046ce1e17ad8b012df4` ✓
- `assets/espetinho-frutas.webp`: `51733b69526b0a482117ab74a3050f8f3c8c3c7d` ✓
- `assets/forte.webp`: `6354fdf2d5a41b9cf236d0b94e53207497e70c0d` ✓
- `assets/gelo-sal.webp`: `5933bc282585579be9c1d43cce8784a29f8807d3` ✓
- `assets/guia-dos-pais.pdf`: `fbd0fb5f4af70a8006ed87517e60534c58fa28be` ✓
- `assets/historia-aniversario.webp`: `13690382783f33bcbcd5a55d139824a597db5d81` ✓
- `assets/historia-coragem.webp`: `dd01fe7f60ffc8af2fcb17cf09492f2ab89b029f` ✓
- `assets/historia-dormir.webp`: `b27965528def988af90e17dfe26d975a45185e09` ✓
- `assets/historia-familia.webp`: `f11905ca856e52b51a4ffb63949961f9896c6545` ✓
- `assets/historia-gentileza.webp`: `6b3e2b5aba2cd2eb5211b0cd18fd267623078c35` ✓
- `assets/historia-natureza.webp`: `92dbe7b76fab8f34e6cea493aebc0a12cfb7de86` ✓
- `assets/ima.webp`: `e497393b5e2785039a37ce89269317cef4741fb9` ✓
- `assets/mapa.webp`: `6525fc159a63527f6e6609aaa263b663a6d7edc3` ✓
- `assets/museu-casa.webp`: `37f829c4eea20f377a43a39cdbaf9b0cf1500f86` ✓
- `assets/planta-colorida.webp`: `4d8de40507ca818d07921baa6233ca663830cfff` ✓
- `assets/robo.webp`: `e44f6066c4f500142b5d1fad37be0bd7d4fbf478` ✓
- `assets/vulcao.webp`: `bc9c457ad082aeb94a345536f3b9e10f27486a08` ✓
- `assets/etapas/atividades-capas.webp`: `562fc3ad84a966067200a32bf9d4b4cc07601a9f` ✓
- `assets/etapas/casa-tres.webp`: `9c18c095a441693d5f8d538835936df8bda0b91c` ✓
- `assets/etapas/ciencia-quatro.webp`: `ac7241312163d8f0ea4a225391e41d2f88898826` ✓
- `assets/etapas/ciencia-tres.webp`: `546edfcd2ff62efb65d9131acd5853ba0cf7a4fe` ✓
- `assets/etapas/construcao-ciencia-etapas.webp`: `09dfe6f083fb4ba0981d62a73563c6ba3ff7caf3` ✓
- `assets/etapas/criatividade-tres.webp`: `e24de5684bfabc232a482488b89cf5efc28f59da` ✓
- `assets/etapas/engenharia-etapas.webp`: `6b3df07fa746153f991ba18b6a05b0e5d10570ac` ✓
- `assets/etapas/experimentos-etapas.webp`: `f5d7076765d5f3cca0c88ff3118e26508dd47a19` ✓
- `assets/etapas/familia-novas.webp`: `bb9031a054cd26f24fc8d83e62730f8b23ae6b3b` ✓
- `assets/etapas/familia-quatro.webp`: `c709d67e4d19239439b672f90df9001e7ae6d993` ✓


## Continuação — publicação de teste V2.9.1
- PR #147 incorporada à main (`6b3ec4276baaa1678fd7ac104da4d376f089f354`); PR #148 incorporada (`6ea393cd4b4a1e6ade150f4aebd1545d12536421`). GitHub Pages público, URL: https://prdanielcunha.github.io/NestAffiliate/apps/aventura-em-casa/
- Teste Chromium real: 20/20 fichas abriram com guia e ilustração; 19 tinham materiais, uma não exige materiais. O fluxo de marcar material, avançar etapa e recarregar persistiu; controles utilizados foram revertidos. Cache inconsistente de data.js detectado e corrigido em `4b7720f6ba3e522825e7eb928c4dc92859b51dd4`. Não houve validação em Safari/iOS físico.
- PDF V2.9 gerado no Chromium real: 118 páginas, 100 etapas ilustradas, 20 atividades, 7 histórias e 2 aventuras, 24.856.710 bytes. Cabeçalho, contagem de páginas, xref e trailer verificados estruturalmente. Páginas rasterizadas a 144 dpi; ainda falta inspeção visual página por página e impressão física. Arquivo estático arquivado em `assets/Aventura_em_Casa_Guia_dos_Pais_V2.9.pdf` (commit be27eb1), edição anterior preservada. A área dos pais aponta para guia.html; a geração local permanece disponível como contingência.
- CI geral: testes unitários/integrados e scripts de regressão passaram na PR #147 (329 + 13), auditoria de dependências reprovou por parse5 via jsdom, GHSA-wp8c-jm64-5g84. O app standalone não depende desses pacotes. Não contornar esse gate para os demais produtos.
- PENDENTE ANTES DE VENDER: impressão física, revisão visual do PDF completo, Safari/iOS/Android reais e famílias, separar conteúdo pago do repositório público (histórico já exposto), entrega autorizada por servidor e testar Stripe em modo de teste, página de venda. Nenhuma cobrança, anúncio ou mudança de visibilidade executada.

### Confirmação final do arquivo público
- URL de download direto verificada em Chromium: https://prdanielcunha.github.io/NestAffiliate/apps/aventura-em-casa/assets/Aventura_em_Casa_Guia_dos_Pais_V2.9.pdf
- Leitor PDF exibiu 118 páginas; capa e página 60 (etapas do robô de caixa, arte e texto legíveis) visualmente conferidas. O preview embutido do GitHub apresentou erro, mas o PDF público abriu normalmente. O site apresenta o download estático e opção alternativa para gerar localmente. Inspeção visual integral e impressão física ainda não executadas.
