# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS: one self-contained HTML file per widget proposal, no build and no external JS (see CLAUDE.md).

## Users

The **trading desk / operators of asset managers (gestoras)** using B3's "Área do Gestor". The typical situation: before or during trading, the operator needs the position limit for a specific asset, e.g. "what are the L1/L2 limits of PETR4 for an option, for the bought side, at the AG1 level?", and wants the answer in seconds without leaving their home panel.

## Product Purpose

Prototypes that turn pages of the Área do Gestor into **widgets** for a configurable home panel (12-column grid, Salesforce Lightning-style cards). A widget is a fast entry point to a page: it answers the page's most frequent question and hands off to the full page ("Ver todos") for the rest.

## Operating Context

- Source page: `https://areadogestor-cer.b3.com.br/home/limites-posicoes`, "Limites de Posições: limites para posições em aberto de clientes e grupos com atuação conjunta". Data is updated daily ("Última atualização 09/12/2026 às 00:00").
- Two markets (tabs): **Mercado Listado** (15.758 records) and **Mercado Balcão** (31.432 records).
- Listado columns: Tipo de Limite, Ativo Objeto (ticker), Vencimento, Natureza, Nível de Agregação, Limite L1, Limite L2, Free Float.
  Balcão adds: Vértice, Início do Vértice, Fim do Vértice, Possui Barreira.
- Filters: ticker search (3+ characters), Tipo de Limite, Natureza, Nível de Agregação (+ Vértice and Possui Barreira on Balcão). Export: current query or full database, as CSV, XLSX or TXT.
- Widgets sit on a grid of up to 12 columns; each widget has a minimum size in columns that the panel software enforces.

## Capabilities and Constraints

- Terminology (keep exactly):
  - **Limite L1**: primeiro patamar quantitativo.
  - **Limite L2**: segundo patamar quantitativo.
  - **Free Float**: quantidade de ações em livre circulação, base de cálculo de L1/L2.
  - **Natureza**: sentido em que o limite é apurado. Values: COMPRADO, VENDIDO, POTENCIAL ENTREGA, POTENCIAL RECEBIMENTO.
  - **Nível de Agregação**: AG1, AG2, AG3, INTERMEDIAÇÃO, MERCADO.
  - **Tipo de Limite**:
    - Listado: BTB, COMPROMISSADA, EMPRESTIMO TPF, FUTURO, OPÇÃO AÇÃO, OPÇÃO DIGITAL, OPÇÃO FINANCEIRA CALL/PUT, TERMO.
    - Balcão: NDF, OPFLEX CALL, OPFLEX PUT, SWAP.
- **Only limits exist.** The page has no client position, so widgets must not show consumption/utilization of a limit (confirmed by the user).
- One asset has many limit rows: by tipo × natureza × nível de agregação (× vencimento/vértice).

## Evidence on Hand

- Real structure and volumes observed in the CER environment (above). Prototype data is synthetic but follows the real shape. Example tickers observed: 3TEN3, 2ABU3, 0CAS97, 0NAZ35, AAPL34.
- No real client data may appear in prototypes.

## Product Principles

1. **Answer the one question first**: "what is the limit of this asset?" must be answerable in seconds from the widget.
2. **Faithful to the source**: same terms, same data, same semantics as the page; anything new is labeled "sugestão".
3. **The widget summarizes, the page details**: hand off to the full page instead of rebuilding it.
4. **One layout, declared minimum**: each widget declares a minimum column/row size (enforced later by the panel software) and keeps one layout from that minimum up to 12 columns, only stretching.

## Accessibility & Inclusion

WCAG AA contrast, keyboard operable, semantic tables. The source page already ships detailed aria-labels (e.g. sortable header descriptions), so prototypes should match that standard.
