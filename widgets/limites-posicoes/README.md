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

| | Arquivo | Pergunta que responde | Destaque |
|---|---|---|---|
| A | [proposta-a-escada.html](proposta-a-escada.html) | "Como fica o limite deste ativo em cada nível de agregação?" | Escada AG1 → Mercado: todos os níveis na mesma escala (barra = L2, marca = L1); a partir de 8 colunas, comprado e vendido lado a lado (borboleta) |
| B | [proposta-b-acompanhados.html](proposta-b-acompanhados.html) | "Qual o limite dos ativos que eu negocio?" | Lista de ativos acompanhados com uma única visão (tipo · natureza · nível); trocar a visão recalcula todas as linhas |
| C | [proposta-c-consulta.html](proposta-c-consulta.html) | "Qual o limite de X em Y, Z, nível N, no mercado M?" | A pergunta como frase editável; resposta imediata, consultas recentes e, a partir de 8 colunas, a tabela de níveis do ativo |

Todas usam o card padrão (header com ícone, título e menu ⋯; corpo; rodapé com "Ver todos"). Também têm em comum:
- a **escolha do mercado (Listado/Balcão) dentro do widget**, descrita abaixo;
- quando a lista não cabe na altura, o widget para num item inteiro e mostra "Mostrar mais N ativos" (B) ou esconde os chips que sobram (C);
- os estados carregando, vazio e erro;
- um painel "Configurar widget";
- a mesma adaptação de 2 a 12 colunas, por container query.

### Prioridade de conteúdo (o que some primeiro ao estreitar)

**A: Escada de agregação**

| Faixa | O que mostra |
|---|---|
| XL (10–12) | Borboleta + painel "Sobre o ativo" (Free Float, definições de L1/L2, tipos) |
| L (8–9) | Borboleta comprado × vendido. O tipo vira abas e o seletor de natureza some |
| M (a partir de 520px) | Escada com barras para uma natureza, valores completos, Free Float compacto |
| S (240–520px, ou seja, 3–4 colunas) | Tabela zebrada nível · L1 · L2, sem barras |
| XS (2) | Só o ticker, um nível por vez (setas ‹ ›) e L1/L2 em formato compacto (`9,1 mi`). Tipo e natureza vêm das propriedades |

**B: Ativos acompanhados**

| Faixa | O que mostra |
|---|---|
| XL | Matriz ativo × tipo de limite (L1 e L2 em cada célula) + coluna Free Float |
| L | Matriz sem Free Float. A visão perde o seletor de tipo, porque os tipos viram colunas |
| M | Tabela Ativo · Free Float · L1 · L2. Linhas abrem o detalhe por nível. Abaixo de 560px some o Free Float |
| S | Lista empilhada: ticker + Free Float à esquerda, L1 e L2 à direita. A visão recolhe num único campo "Visão" |
| XS | Ticker + L1 e L2 compactos (valor completo no tooltip) |

**C: Consulta de limite**

| Faixa | O que mostra |
|---|---|
| XL | Frase + resposta + recentes \| tabela de níveis × comprado/vendido (L1 e L2) |
| L | Tabela lateral só com a natureza consultada |
| M | Frase em linha, resposta, nota de vencimento e Free Float, até 4 recentes |
| S | A frase vira grade de campos rotulados; até 2 recentes, sem a nota |
| XS | Campos empilhados + L1/L2. Sem recentes, nota ou botão copiar |

## Onde se escolhe o mercado

A página tem duas abas, Mercado Listado e Mercado Balcão. Nos widgets:

| | Onde escolher |
|---|---|
| A | Seletor **LISTADO \| BALCÃO** nos controles a partir de 520px (ao lado da natureza; em 8+ colunas, à direita das abas de tipo). Abaixo de 520px, no menu ⋯. Em 2 colunas, o mercado aparece na linha de resumo. |
| B | Seletor **LISTADO \| BALCÃO** na barra de visão a partir de 640px; no painel "Visão" em 3–4 colunas; sempre também no menu ⋯. Cada mercado tem sua própria lista de ativos acompanhados. |
| C | O mercado é o último termo da frase: "…, nível AG1, no **Mercado Listado**". |

A propriedade `mercado` define só o mercado inicial. O controle "Mercado padrão" acima do widget, na página de demonstração, simula essa propriedade.

## Regras de dados

- **Vencimento:** na página, a coluna Vencimento aparece vazia ("-") na maioria dos registros do Mercado Listado. Os widgets mostram o limite sem vencimento específico e dizem isso (A no painel lateral em 10+ colunas, C na nota da resposta). Limites por vencimento ficam na página completa.
- **Natureza:** as três propostas usam COMPRADO e VENDIDO, as naturezas vistas nos registros (inclusive de TERMO). POTENCIAL ENTREGA e POTENCIAL RECEBIMENTO existem no filtro da página, mas não ficou claro a que tipos se aplicam; ficam na página completa até essa confirmação.
- **Cabeçalho das tabelas:** os widgets usam o cabeçalho claro (12px, maiúsculas), e não o thead azul-marinho da página. Num painel com vários widgets, várias faixas navy competiriam com o header de cada card (CLAUDE.md §3.3). As linhas zebradas da app foram mantidas.

## Propriedades (design properties)

As propriedades estão documentadas no comentário `@widget-properties` no topo de cada HTML. São configuráveis pelo menu ⋯ → "Configurar widget". A propriedade **mercado** (Listado/Balcão) é demonstrada no controle acima do widget.

## Sugestões (não existem na página hoje)

- **B:** a lista de ativos acompanhados precisa ser guardada por usuário (preferência persistente).
- **C:** "Consultas recentes" e "Copiar resposta" são conveniências novas.
- **Todas:** abrir a página completa já filtrada pelo ativo do widget exigiria que a página aceitasse filtros pela URL.

## Pontos em aberto

- **Mercado Balcão:** a página tem limites por vértice (com início e fim). Nos protótipos, o vértice não é detalhado e fica na página completa. Falta validar se o operador de balcão precisa dele no widget.
- **Natureza:** confirmar a que tipos de limite se aplicam POTENCIAL ENTREGA e POTENCIAL RECEBIMENTO, para decidir se entram nos widgets.
- **Dados:** são fictícios, gerados no formato real (tickers, tipos, níveis e ordem de grandeza).
