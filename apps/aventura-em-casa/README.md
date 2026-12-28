# Aventura em Casa — webapp standalone (combo completo)

Aplicativo web para os pais conduzirem aventuras, histórias e atividades fora do celular com as crianças. A criança não usa tela: o celular fica na mão do adulto, com falas, histórias, roteiros e cardápios prontos — nenhum ponto manda o pai inventar história.

## O que tem (combo completo, 28/12/2026)

- **2 aventuras guiadas completas**: “A Chave da Estrela Perdida” e “O Mapa das Sete Portas da Lume”, com personalização, preparo em 15 minutos, ordem de esconder pistas, 6 pistas cada, falas prontas, dicas progressivas, respostas só do adulto, celebração e certificado próprio.
- **7 histórias prontas para ler**, originais, em letra grande com pausas e perguntas prontas: Lume (forte), coragem, gentileza, dormir, aniversário, família e natureza.
- **20 atividades completas fora do celular**: Construir 6, Ciência 5 (vulcão, arco-íris no copo, planta colorida, ímã, gelo e sal), Arte 3, Família 3, Movimento 2 e Cozinha 1. Cada uma com ilustração própria, idade, tempo, materiais, bagunça, objetivo, passo a passo, fala pronta, dica se travar, segurança, variação por idade e carimbo.
- **Busca e filtros** por categoria, idade, tempo, material, dentro/fora e energia, além dos atalhos por situação (“O que fazemos agora?”).
- **Passaporte com 22 carimbos**, histórias lidas, 2 certificados, área dos pais completa e folhas imprimíveis das 2 aventuras e das atividades.
- **Guia dos Pais em PDF** nova edição espelhando o combo, em `assets/guia-dos-pais.pdf`.
- 21 ilustrações em série no mesmo estilo, locais em WebP, sem hotlink e sem texto embutido.

## Como rodar

Sem build e sem dependências. Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Como publicar no GitHub Pages

Funciona em subpasta, com caminhos relativos. No repositório `prdanielcunha/NestAffiliate`, com o GitHub Pages servindo a raiz, ele abre em:

```text
https://prdanielcunha.github.io/NestAffiliate/apps/aventura-em-casa/
```

## Progresso e privacidade

Personalização e progresso ficam no `localStorage` do navegador, neste aparelho, compatível com a versão anterior (progresso antigo é preservado). Sem conta, sem senha, sem servidor e sem envio de dados.

## Limites honestos

- Um perfil de criança por vez; progresso só neste aparelho/navegador.
- Sem login, cobrança, assinatura ou clube nesta etapa.
- Folhas imprimíveis simples e funcionais; o PDF do Guia traz as ilustrações completas.

## Direitos

Todos os direitos reservados. A presença destes arquivos neste repositório público foi autorizada expressamente por Daniel em 28/12/2026 e não concede licença de uso comercial, cópia ou redistribuição.
