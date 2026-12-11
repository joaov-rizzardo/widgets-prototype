---
version: 1
slug: "widgets-acessos-proposta-a-busca-html"
primary_target: "widgets/acessos/proposta-a-busca.html"
related_targets: []
---

# Surface brief: widget Acessos (cards de acesso da home)

Scope: 1 widget proposal (Operate mode) for the home panel, source /home (cards de acesso). User chose only "Busca + lista" (other structures dealt: abas por categoria, lista agrupada; declined). Disabled (sem permissão) accesses stay in place, faded, with the home's tooltip message.
Audience: everyone on the gestora using Área do Gestor. Job: get to one of 8 external B3 systems/services in one click, or find the right one by what it does. Content: Atendimento Buy Side, B3 for Developers, Gestão de Acesso (+ Instruções), Hub Balcão, iMercado, Inteligência de Dados, Ofícios e Comunicados, Plataforma de Onboarding. All open in a new tab.

## Direction contract
THESIS: A launcher you can type into: name the task ("chamado", "API", "renda fixa", "usuário") and the right system is first, Enter opens it. Refuses the category default: a grid of yellow ACESSAR cards copied from the home.
OWN-WORLD: Área do Gestor: white card, navy header tile, Mulish 700 navy names, filled search field with accent underline, 32px navy-tint icon tiles with authored 1.5px outline icons, ↗ external marks, 12px/700 uppercase tracked text actions in #0063de, accent #00b0e6 highlight on matched text.
STORY: The user glances, clicks a row, lands in the system; or types a word, sees the list narrow with the match highlighted and why it matched, presses Enter.
FIRST VIEWPORT: Header (tile, "Acessos (8)", overflow). Full-width search. Alphabetical list of 8 rows (tile · name · one-line purpose · ↗); Gestão de Acesso carries an INSTRUÇÕES action; Hub Balcão and Onboarding faded with lock + SEM ACESSO. Footer VER TODOS + "6 disponíveis · 2 sem acesso".
FORM: Lightning card; one layout minCols→12; stretched-link rows; in-card instructions stepper instead of a modal. seed: none (unavailable) (surface, operate; dealt 3,4,1: 1 lista agrupada, 2 grade de lançadores, 3 busca+lista, 4 abas por categoria, 5 status de acesso, 6 favoritos, 7 mais usados)
SIGNATURE: the search that answers by purpose, showing "encontrado por: …" when the match comes from a keyword not on screen.
FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
