---
version: 1
slug: "widgets-eventos-corporativos-proposta-a-agenda-html"
primary_target: "widgets/eventos-corporativos/proposta-a-agenda.html"
related_targets: ["widgets/eventos-corporativos/proposta-b-meus-ativos.html","widgets/eventos-corporativos/proposta-c-tabela.html"]
---

# Surface brief: widgets Eventos Corporativos

Scope: 3 widgets (Operate mode), extension of the established widget family; no new visual decisions.
Audience: gestor/operator/backoffice tracking corporate events (proventos) that change position and price. Uses: what goes ex today (A, 4×6), events of watched tickers (B, 4×6), compact table by Data Ex (C, 6×7).
Source truth: table grouped by Data Ex (default today), 12 columns, filters Data Ex/ticker/empresa/tipo/segmento, Detalhamento modal with Proventos em Ativos / em Dinheiro / Subscrição; no export, no last-update stamp.

## Direction contract
THESIS: The widget answers "which events hit my assets, how much, and until when to buy" without opening a 12-column table.
OWN-WORLD: Área do Gestor card, navy header tile, Mulish, filled fields with accent underline, navy selected chips, compact table header, tabular values with all significant decimals.
STORY: operator lands on today's Data Ex (A), checks watched tickers (B) or scans the week by type (C), opens the detail in-card, hands off to the page.
FIRST VIEWPORT: header + Data Ex context + controls + event rows; footer VER TODOS.
FORM: Lightning card, one layout minCols to 12, whole-item cut with "Mostrar mais"; detail views scroll inside the body. seed: none
