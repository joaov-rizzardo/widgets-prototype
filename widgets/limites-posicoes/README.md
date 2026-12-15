# Widgets: Limites de Posições

**Página de origem:** https://areadogestor-cer.b3.com.br/home/limites-posicoes
"Limites para posições em aberto de clientes e grupos com atuação conjunta." A página é atualizada diariamente e tem duas abas: Mercado Listado (15.758 registros) e Mercado Balcão (31.432 registros).

## Quem usa e para quê

O usuário é a **mesa/operador da gestora**. Antes ou durante a operação, ele precisa saber o limite de um ativo específico,
por exemplo: *"qual o L1/L2 de PETR4 em opção, comprado, no AG1?"*.

**Pergunta principal:** qual é o limite deste ativo? O widget precisa responder isso em segundos, sem abrir a página.

**Fica na página completa ("Ver todos"):**
- a varredura de todos os registros;
- os filtros combinados;
- o vencimento e o vértice (Balcão);
- a exportação da base completa;
- a paginação.

Os widgets mostram **só limites** (L1, L2, Free Float). A página não tem a posição do cliente, então não há consumo de limite (decisão confirmada).

## Propostas

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [proposta-a-escada.html](proposta-a-escada.html) | "Como fica o limite deste ativo em cada nível de agregação?" | **5 colunas × 6 linhas** (564 × 464px) |
| B | [proposta-b-acompanhados.html](proposta-b-acompanhados.html) | "Qual o limite dos ativos que eu negocio?" | **4 colunas × 5 linhas** (448 × 384px) |

A proposta C (consulta em frase) foi descartada.

**Escolhida: B · Ativos acompanhados.** O título passou a **"Limite de Posições"**. A versão final está em [`entrega/widgets/limites-posicoes.html`](../../entrega/widgets/limites-posicoes.html) (guia em `entrega/devs.html#limites-posicoes`). Na versão final entraram o controle de altura e o popover **Adicionar ativos** (busca + lista de tickers com marcação, preso ao botão +, no lugar do campo que empurrava a tabela); o menu ⋯ ficou só com **Exportar CSV, TXT e XLSX** (os formatos da página); o subtítulo mostra só "Listado"/"Balcão" para a data caber inteira na largura mínima.

Cada widget tem **um único layout** do tamanho mínimo até 12 colunas: ao crescer, ele só estica (CLAUDE.md §3.4). O tamanho mínimo está declarado no comentário `@widget-properties` no topo de cada HTML, para ser aplicado depois como limite no software do painel.

### A · Escada de agregação

- **Controles:** ativo (ticker) e tipo de limite; na linha de baixo, natureza (Comprado/Vendido) e mercado (Listado/Balcão).
- **Corpo:** a escada com os cinco níveis, do AG1 ao Mercado. Cada nível tem uma barra e os valores L1 e L2.
  - Todas as barras usam a mesma escala: a barra vai até o L2 e uma marca indica o L1. Assim a escada sobe junto com os limites.
  - Não é medidor de consumo, porque a página não tem posição.
- **Por que 5 colunas:** em 4 colunas, o rótulo INTERMEDIAÇÃO é cortado pela barra e o cabeçalho da escada quebra em duas linhas.

### B · Ativos acompanhados

- **Controles (visão):** tipo de limite, nível de agregação, natureza e mercado. Em larguras menores, eles quebram em duas linhas. Trocar a visão recalcula todas as linhas juntas.
- **Corpo:** uma tabela com Ativo, Free Float, Limite L1 e Limite L2. Cada linha abre o detalhe pelos cinco níveis e pode ser removida da lista.
  - Quando a lista não cabe na altura, o widget para numa linha inteira e mostra "Mostrar mais N ativos".
  - Cada mercado tem sua própria lista de ativos.
- **Por que 4 colunas:** em 3 colunas, a tabela (Ativo, Free Float, L1, L2 e ações) passa a rolar na horizontal. No detalhe por nível, INTERMEDIAÇÃO aparece como "INTERMED." em todas as larguras, com o nome completo no tooltip.

Em ambas, o mercado inicial vem da propriedade `mercado`, que o controle "Mercado padrão" da página de demonstração simula. O usuário pode trocar o mercado dentro do widget a qualquer momento.

## Regras de dados

- **Vencimento:** na página, a coluna Vencimento aparece vazia ("-") na maioria dos registros do Mercado Listado. Os widgets mostram o limite sem vencimento específico e dizem isso no rodapé (A). Limites por vencimento ficam na página completa.
- **Natureza:** COMPRADO e VENDIDO, as naturezas vistas nos registros (inclusive de TERMO). POTENCIAL ENTREGA e POTENCIAL RECEBIMENTO existem no filtro da página, mas não ficou claro a que tipos se aplicam.
- **Cabeçalho das tabelas:** os widgets usam o cabeçalho claro (12px, maiúsculas), e não o thead azul-marinho da página. Num painel com vários widgets, várias faixas navy competiriam com o header de cada card (CLAUDE.md §3.3). As linhas zebradas da app foram mantidas.

## Sugestões (não existem na página hoje)

- **B:** a lista de ativos acompanhados precisa ser guardada por usuário (preferência persistente).
- **Ambas:** abrir a página completa já filtrada pelo ativo exigiria que a página aceitasse filtros pela URL.

## Pontos em aberto

- **Mercado Balcão:**
  - a página tem limites por vértice (com início e fim), e os widgets não detalham o vértice;
  - falta saber o que aparece como "Ativo Objeto" nas linhas de SWAP e NDF.
- **Natureza:** confirmar a que tipos de limite se aplicam POTENCIAL ENTREGA e POTENCIAL RECEBIMENTO.
- **Dados:** são fictícios, gerados no formato real (tickers, tipos, níveis e ordem de grandeza). Os tipos de balcão atribuídos a cada ativo foram inventados.
