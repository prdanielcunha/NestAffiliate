# Aventura em Casa — webapp standalone

Aplicativo web para os pais conduzirem aventuras, histórias e atividades fora do celular com as crianças. A criança não usa tela: o celular fica na mão do adulto, com falas, histórias, roteiros e cardápios prontos — nenhum ponto manda o pai inventar história.

## O que tem

- Tela inicial como casa-mapa com a Estrela Lume, botão “O que fazemos agora?” e atalhos por situação.
- Categorias: Aventuras, Histórias, Construir, Ciência (em preparação, sinalizada), Arte, Movimento e Família.
- Aventura completa “A Chave da Estrela Perdida”: personalização, preparo em 15 minutos, 6 pistas (sofá → livro → cozinha → cama → planta → baú), dicas progressivas, respostas só do adulto, celebração e certificado.
- 6 missões principais do Guia dos Pais: Forte Relâmpago, Caça às Cores, Restaurante Maluco, Teatro de Sombras, Ponte de Almofadas e Detetive dos Sons.
- 3 missões bônus do app: Correio Secreto, Torre que Não Cai e Tesouro do Quintal.
- Atividade exemplar “Robô de Caixa que Guarda Tesouros”, com passo a passo, segurança e variação por idade.
- História completa “A noite em que a Estrela Lume pediu abrigo”, em letra grande, com pausas destacadas.
- Passaporte com 11 carimbos, certificado, área dos pais e folhas imprimíveis.
- Guia dos Pais em PDF para baixar em `assets/guia-dos-pais.pdf`.

## Como rodar

Sem build e sem dependências. Abra `index.html` no navegador, ou sirva a pasta:

```bash
python3 -m http.server 8000
# http://localhost:8000
```

## Como publicar no GitHub Pages

Este app foi feito para funcionar em subpasta, com caminhos relativos. No repositório `prdanielcunha/NestAffiliate`, com o GitHub Pages servindo a raiz ou a pasta `apps/aventura-em-casa`, ele abre em:

```text
https://prdanielcunha.github.io/NestAffiliate/apps/aventura-em-casa/
```

Nenhuma configuração de build é necessária.

## Progresso e privacidade

Personalização e progresso ficam no `localStorage` do navegador, neste aparelho. Sem conta, sem senha, sem servidor e sem envio de dados. Trocar de aparelho não leva o progresso junto; limpar os dados do navegador apaga nome, progresso e carimbos.

## Limites honestos

- É a prova/modelo visual aprovado para publicação, não o combo completo de venda: a biblioteca de 20 atividades e a categoria Ciência ainda não existem.
- Um perfil de criança por vez.
- Sem login, cobrança, assinatura ou clube.
- As folhas imprimíveis são simples e funcionais; o PDF do Guia dos Pais traz as ilustrações completas.

## Direitos

Todos os direitos reservados. A presença destes arquivos neste repositório público foi autorizada expressamente por Daniel em 28/12/2026 e não concede licença de uso comercial, cópia ou redistribuição.
