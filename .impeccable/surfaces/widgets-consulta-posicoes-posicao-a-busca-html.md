---
version: 1
slug: "widgets-consulta-posicoes-posicao-a-busca-html"
primary_target: "widgets/consulta-posicoes/posicao-a-busca.html"
related_targets: ["widgets/consulta-posicoes/posicao-b-situacao.html","widgets/consulta-posicoes/posicao-c-tabela.html","widgets/consulta-posicoes/imbarq006-a-lista.html","widgets/consulta-posicoes/imbarq006-b-distribuicao.html","widgets/consulta-posicoes/imbarq006-c-inspetor.html"]
---

# Surface brief: widgets Consulta de Posições (arquivos IMBARQ006/012)

Scope: 2 widgets from one page, 3 proposals each (Operate mode). Posição de Ativos: A busca (4 cols), B por situação (5), C tabela compacta (7). IMBARQ006: A lista por tipo (3), B distribuição em barras (4), C inspetor de registros (5). IMBARQ012 tab disabled, out of scope for now.
Audience: gestor de fundos / back-office; hypothesis (unconfirmed): daily reconciliation of B3 positions against internal systems. Data is quantities only (no prices); custódia has 3 decimals; empty = —. Upload persists server-side; 5 business days kept; geração = D+1 of movimento.

## Direction contract
THESIS: The widget is both the upload door and the answer: with no file it takes IMBARQ006/012 in place; with a file it answers one position question in seconds, always naming the movimento date.
OWN-WORLD: Área do Gestor: white card, navy header tile, Mulish, filled fields with accent underline, 12px/700 uppercase tracked actions in #0063de, tabular numbers right-aligned.
FIRST VIEWPORT: header + faixa do movimento (Data do movimento select, Gerado em, ⓘ iMercado) + proposal body; footer VER TODOS + count.
FORM: Lightning card; one layout minCols→12 (flex-wrap reflow only); whole-item cut with "Mostrar mais".
SIGNATURE: shared states none / só IMBARQ006 / desatualizado (sugestão) with in-widget upload honoring the page's file rules.
