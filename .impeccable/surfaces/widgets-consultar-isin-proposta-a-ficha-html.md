---
version: 1
slug: "widgets-consultar-isin-proposta-a-ficha-html"
primary_target: "widgets/consultar-isin/proposta-a-ficha.html"
related_targets: ["widgets/consultar-isin/proposta-b-emissor.html","widgets/consultar-isin/proposta-c-conferir.html"]
---

# Surface brief: widgets Consulta de ISIN

Scope: 3 widgets (Operate mode), extension of the established widget family; no new visual decisions.
Audience: gestor/operator/backoffice who receives an ISIN code and needs to know what it is. Uses: identify one ISIN (A, 3×7), list an issuer's ISINs (B, 4×6), batch-check a pasted list (C, 5×6).
Source truth: 33 table columns, 4 text filters + 6 lists, only active ISINs, no detail view, slow backend (504 on issuer-only search in CER).

## Direction contract
THESIS: The widget turns a 33-column row of mostly empty fields into the answer the operator needs: what this ISIN is, and whether it is valid and active.
OWN-WORLD: Área do Gestor card, navy header tile, Mulish, filled fields with accent underline, outline/solid pills, tabular ISIN codes in ink 700, app badges (success green / danger orange).
STORY: operator types or pastes codes, sees the ficha / issuer list / check result, copies or hands off to the page.
FIRST VIEWPORT: header + "Atualizado" + the input (ISIN / emissor / paste area) + result; footer VER TODOS.
FORM: Lightning card, one layout minCols to 12, whole-item cut with "Mostrar mais" (per field in A, per row in B and C). seed: none
