# Entrega: widgets escolhidos

Esta pasta reúne **só as propostas escolhidas** para virar widget no sistema real.

| Arquivo | Para quem | O que mostra |
|---|---|---|
| `apresentacao.html` | Superiores | Só os widgets finais, funcionando, montados num painel de 12 colunas. |
| `devs.html` | Devs | Uma tela por widget (`devs.html#<id>`): o widget configurável em largura, altura e estado, e todos os estados no tamanho mínimo. |
| `widgets/<id>.md` | Agentes de IA | Instruções de implementação do widget: regras de negócio, dados, layout, comportamento, estados. `AGENTS.md` é o índice. |

```
entrega/
  README.md          este arquivo
  AGENTS.md          índice das instruções por widget
  apresentacao.html  página para os superiores
  devs.html          página para os devs
  catalogo.js        lista dos widgets escolhidos (lido pelas duas páginas)
  embed.js           modo incorporado (?embed): mostra só o card, para as páginas usarem em <iframe>
  modal.js           abre em tela cheia o popup de um widget incorporado (widget:modal)
  widgets/
    <id>.html        versão final do widget (protótipo de referência)
    <id>.md          instruções para agentes
```

Tudo abre com duplo clique (`file://`), sem servidor e sem build.

## Como adicionar um widget escolhido

1. **Versão final:** copiar a proposta para `widgets/<id>.html` (`<id>` = slug da página de origem; se a página
   tiver dois widgets escolhidos, `<pagina>-<nome>`). Ajustar título e breadcrumb, aplicar os ajustes pedidos e
   colar `<script src="../embed.js"></script>` imediatamente antes de `</head>`.
2. **Instruções:** escrever `widgets/<id>.md` seguindo o modelo de `widgets/limites-posicoes.md`, com estas seções:
   propósito, regras de negócio, dados, tamanho e layout, comportamento, estados (com os textos exatos),
   propriedades, acessibilidade, sugestões e pontos em aberto, e verificação. Tudo específico do widget.
3. **Catálogo:** acrescentar a entrada em `catalogo.js` (id, título, origem, tamanhos e estados = os `data-v`
   do seletor `#stateSeg` do widget) e a linha na tabela do `AGENTS.md`.
4. **Conferir** `apresentacao.html` e `devs.html#<id>`: o widget aparece no painel, os controles de largura,
   altura e estado respondem, e nenhum estado corta texto no tamanho mínimo.

## Modo incorporado

`widgets/<id>.html?embed&cols=7&rows=6&state=normal` esconde a demonstração e mostra só o card. A página que
incorpora muda os valores sem recarregar com
`iframe.contentWindow.postMessage({ type: 'widget:set', cols, rows, state }, '*')`. Detalhes em `embed.js`, que
depende do harness padrão das propostas (`#span`, `#rows` opcional, `#stateSeg`, `.stage-wrap`, `.grid12`, `#main`).
