---
version: 1
slug: "widgets-limites-posicoes-proposta-a-escada-html"
primary_target: "widgets/limites-posicoes/proposta-a-escada.html"
related_targets: ["widgets/limites-posicoes/proposta-b-acompanhados.html","widgets/limites-posicoes/proposta-c-consulta.html"]
---

# Surface brief: widgets Limites de Posições

Scope: 3 widget proposals (Operate mode) for the home panel, source page /home/limites-posicoes. World inherited from CLAUDE.md §2 (Área do Gestor: Mulish, navy #002c63, accent #00b0e6, badges COMPRADO/VENDIDO). Audience: mesa/operador. Job: "qual o limite deste ativo?" in seconds. Only limits (L1, L2, Free Float), no consumption.

seed:95df5755539f8cde (surface, operate; dealt 5,2,3 of ranked list: 1 busca+matriz, 2 watchlist, 3 linha de consulta, 4 tabela compacta, 5 escada de agregação, 6 recentes)

## Direction contract
THESIS: A widget answers one asset's limits faster than the page. It refuses the category default: a shrunken copy of the page's table with filters.
OWN-WORLD: The Área do Gestor itself: white card, navy header icon, Mulish 700 uppercase tracked labels, filled filter fields with an accent underline, pill outline buttons, green/orange natureza badges, tabular numerals right-aligned.
STORY: The operator types or picks a ticker, sees L1/L2 for the configuration that matters, and goes to the full page only for the rest.
FIRST VIEWPORT: (A) Escada: ticker + tipo/natureza selectors, then the five aggregation levels as a stepped ladder of L1/L2 bars; at L/XL a butterfly (VENDIDO left, COMPRADO right). (B) Watchlist: pinned tickers with L1/L2 for one chosen view (natureza · nível), expandable rows, matrix by tipo at L/XL. (C) Consulta: a sentence of tokens "Limite de [ATIVO] em [TIPO], [NATUREZA], nível [AG]" answered by L1/L2 numerals; recent queries.
FORM: Salesforce Lightning card grammar inside the Área do Gestor world: header (navy icon tile, title, one action + overflow menu), body, footer "Ver todos"; standard web controls only (filled selects/combobox, app tabs, pill segmented, sortable-style tables with zebra rows); container queries degrade XS/S/M/L/XL by content priority; market (Listado/Balcão) selectable inside every widget.
SIGNATURE: A: the aggregation ladder/butterfly. B: the view switch re-pricing every row at once. C: the editable sentence query.
RISK: A's bars compare levels at very different magnitudes: one linear scale per ticker (0 to the largest L2), L2 as bar and L1 as tick, values always labeled; never a fill meter (reads as consumption, which does not exist). C's sentence must not become a costume: every token is a real select/combobox.
