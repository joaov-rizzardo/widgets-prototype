# Widgets: Eventos Corporativos

**Página de origem:** https://areadogestor-cer.b3.com.br/home/eventos-corporativos
"Acompanhe eventos corporativos organizados por sua Data Ex."
Levantada no ambiente CER em 11/12/2026, somente leitura.

## O que a página mostra

- **Tabela agrupada por Data Ex.** Cada grupo começa com uma linha de data (ex.: `11/12/2026`), da mais recente para a mais antiga.
  Ao abrir, só a **Data Ex de hoje** vem selecionada (4 eventos no CER). Com todas as datas selecionadas: **36 eventos** em 15 datas, de 08/10 a 11/12, numa página só.
- **Colunas (12):** Ticker, ISIN, Empresa, Tipo de Evento, Razão Social (cortada com "…"), Segmento (vazio em todas as linhas observadas),
  Deliberado Em, Data Com\*, Valor/Percentual (unidade `(R$)` ou `(%)` ao lado, 11 casas decimais, ex.: `10,00000000000`; grupamento sem unidade, `0,50000000000`),
  Início de Pagamento (`Não se aplica` nos eventos em ativos), Lote Padrão de Negociação (100 em ações, 1 em fundos e BDRs) e Fato Relevante (ícone de download).
  Nota de rodapé: *"A coluna "Data com" indica até qual data o investidor pode adquirir o ativo para ser elegível ao recebimento do provento especificado."*
- **Filtros:** Data Ex (multisseleção só com as datas que têm eventos, com dia da semana, "Selecionar todos" e "Limpar"),
  Buscar por ticker, Buscar por empresa, Tipo de evento (39 tipos, 12 marcados "Em breve" e desabilitados: Administração de Frações,
  Conversão de Ativos, Dissidência, Retratação etc.) e Buscar por segmento (BDRs, Fundos, Empresas, ETFs). **LIMPAR FILTROS**.
- **Engrenagem** "Personalizar colunas da tabela de eventos" e paginação (50 ou 100 por página).
- **"Clique em uma linha para visualizar os detalhes"** abre o modal **Detalhamento**:
  - dados da empresa: Empresa, Segmento, Capital Social, Qtde Ações Ordinárias e Preferenciais, Total Ações, Forma das Ações (escriturador), Ticker, Lote Padrão;
  - o histórico do ativo em três tabelas: **Proventos em Ativos** (% Fator de Grupamento, Ativo Emitido), **Proventos em Dinheiro** (Valor R$, Relativo A,
    Início de Pagamento) e **Subscrição** (%, Preço Emissão, Negociação de Direitos, Subscrição Até). Todas trazem Deliberado Em e "Negócios Com Até" (a Data Com).
- O ícone ↗ da linha tem o rótulo "Visualizar detalhamento" (abre o mesmo modal).
- Não há "Última atualização" nem exportação nesta página.

## Quem usa e para quê

Gestor, operador e backoffice da gestora. Os eventos mudam posição e preço dos ativos da carteira: o ativo fica "ex" (perde o direito),
o preço ajusta, entram proventos em dinheiro ou novas ações. Perguntas que um widget deve responder em segundos:

1. **"O que fica ex hoje?"**: quais ativos têm Data Ex hoje, que evento, quanto e quando paga. Proposta **A**.
2. **"Algum ativo da minha carteira teve evento?"**: o último evento de cada ticker acompanhado. Proposta **B**.
3. **"Quais eventos da semana, por tipo?"**: a tabela da página em versão compacta, com busca e abas por tipo. Proposta **C**.

**Fica na página completa ("Ver todos"):** a tabela com as 12 colunas e a personalização de colunas, a multisseleção livre de datas,
o filtro por segmento e pelos 39 tipos de evento, os dados societários da empresa (capital social, quantidade de ações, escriturador) e as
tabelas completas de histórico do Detalhamento (preço de emissão, negociação de direitos etc.).

## Propostas

**Escolhida: C · Tabela por Data Ex.** A versão final está em [`entrega/widgets/eventos-corporativos.html`](../../entrega/widgets/eventos-corporativos.html) (guia em `entrega/devs.html#eventos-corporativos`). O layout, o mínimo (**6 × 7**) e o comportamento são os da proposta. Saíram o **menu ⋯** (Atualizar, Configurar widget e Abrir página completa: a página não tem atualização nem exportação, a configuração é feita pelo painel e "Ver todos" já abre a página) e os estados **Filtrado** e **Desatualizado** (a página não informa a hora da última atualização). A versão final tem cinco estados: **normal, carregando, vazio, erro e linha aberta**.

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [proposta-a-agenda.html](proposta-a-agenda.html) | "O que fica ex hoje?" | **4 col × 6 linhas** (448 × 464px) |
| B | [proposta-b-meus-ativos.html](proposta-b-meus-ativos.html) | "Algum ativo meu teve evento?" | **4 col × 6 linhas** (448 × 464px) |
| C | [proposta-c-tabela.html](proposta-c-tabela.html) | "Quais eventos da semana, por tipo?" | **6 col × 7 linhas** (680 × 544px) |

### A · Agenda por Data Ex

- Abre na **Data Ex de hoje**, como a página. Um seletor "Data Ex" lista **só as datas que têm eventos**, como o filtro da página,
  com o dia da semana e a contagem (`11/12/2026 · sexta (hoje) · 5 eventos`). As setas ‹ › pulam para a data com eventos anterior ou seguinte.
- **Chips por grupo:** Todos · Em dinheiro · Em ativos · Subscrição · Outros, com a contagem do dia. Chip sem evento fica desabilitado.
- **Linha:** ticker (700 `--gs-ink`) e empresa; tipo de evento e "Data Com 10/12 · Pagamento 17/12"; valor à direita
  (`R$ 0,4523681`, `20%`, `fator 0,5`). As colunas se alinham entre as linhas (subgrid).
- **Detalhamento dentro do card**, no lugar do modal: ticker, tipo, razão social completa e o valor em destaque ("por ação" ou "por cota");
  Data Com (com a explicação da página no ⓘ), Data Ex, Início de pagamento, Deliberado em, ISIN, Segmento, Lote padrão e o grupo;
  botão **Fato relevante** quando existe; e **"Outros eventos de PETR4"**, que leva a outro detalhamento. ‹ ou Esc voltam à lista.
  O detalhamento rola dentro do card quando passa da altura; a lista não rola, para num evento inteiro com "Mostrar mais N eventos".
- **Vazio:** "Nenhum evento com Data Ex hoje, 11/12/2026." e o atalho para a data anterior com eventos.
- **Por que 4 colunas:** em 3 (332px), a linha "Data Com 10/12 · Pagamento 17/12" é cortada e só cabem 2 eventos antes de "Mostrar mais".

### B · Eventos dos meus ativos

- O gestor mantém a lista de tickers acompanhados (**sugestão**: a página não tem lista salva). Campo "Adicionar ativo" com sugestões por ticker ou empresa
  e a contagem de eventos de cada um; ↑↓ e Enter escolhem, Esc limpa. O ✕ da linha deixa de acompanhar.
- **Chips de período** pela Data Ex: 7 dias · 30 dias · Todo o período.
- **Uma linha por ativo** com o **último evento** no período: tipo, Data Ex, pagamento e valor. Os ativos com evento mais recente vêm primeiro;
  quem tem Data Ex hoje leva a etiqueta **EX HOJE** (navy). Ativos sem evento ficam no fim, com "Sem eventos nos últimos 30 dias".
- **+N** indica mais eventos no período. A linha se abre e lista os demais (Data Ex, tipo, valor), alinhados com a linha principal.
- Subtítulo do header: "3 ativos com Data Ex hoje · 7 na semana".
- **Por que 4 colunas:** em 3 colunas, o ✕, o +N e o valor espremem o tipo de evento e a linha de datas, que quebram em três linhas: cabe um ativo só antes de "Mostrar mais".

### C · Tabela por Data Ex

- A tabela da página com **5 colunas**: Ticker (com a empresa embaixo), Tipo de evento, Data Com (ⓘ com a nota da página), Valor/Percentual e Início de pagamento.
  Saíram ISIN, Razão Social, Segmento, Deliberado Em, Lote e Fato Relevante, que vão para a linha aberta.
- **Agrupada por Data Ex**, como a página: linha de grupo "Data Ex 11/12/2026 · sexta (hoje) · 5 eventos". O corte por altura nunca termina num cabeçalho de grupo.
- **Controles:** "Buscar por ticker ou empresa" (um campo para os dois filtros da página), **Data Ex** (Hoje · Últimos 7 dias · Últimos 30 dias · Todas as datas)
  e **abas** por grupo com contagem. ← → navegam entre as abas.
- **Linha aberta:** Razão Social completa, ISIN, Deliberado em, Segmento, Lote padrão e Fato relevante, sem sair do painel.
- **Cabeçalho compacto** (`--gs-bg-subtle`, 11px uppercase) em vez do thead navy: o widget já tem campos e abas acima da tabela, e um bloco navy pesaria ao lado de outros widgets.
- **Por que 6 × 7:** em 5 colunas (564px), todos os rótulos do cabeçalho quebram em duas linhas e as cinco colunas ficam apertadas para valores como `R$ 0,4523681`.
  Com 6 linhas de altura, os campos, as abas e o cabeçalho deixam só 2 eventos visíveis; com 7, cabem 5.

### Estados (todas)

Normal · Filtrado (A: chip Em dinheiro; B: 7 dias; C: aba Em dinheiro, 30 dias) · Carregando (skeleton no formato do conteúdo) ·
Vazio (A: dia sem eventos; B: nenhum ativo acompanhado; C: busca sem resultado, com "Limpar filtros") · Erro (com "Tentar novamente") ·
Desatualizado (faixa "Dados de 10/12/2026 às 19:00…" com "Atualizar"). Específicos: A, **Detalhe**; B, **Expandido**; C, **Linha aberta**.
Menu ⋯: Atualizar, Configurar widget, Abrir página completa. Não há exportação, porque a página não tem.

## Decisões de apresentação

- **Valor/Percentual:** a página mostra 11 casas (`10,00000000000`). O widget mostra **todas as casas significativas, sem arredondar**,
  com mínimo de 2 em R$ (`R$ 0,4523681`, `R$ 1,10`) e sem zeros à direita em % (`20%`). Grupamento sem unidade vira `fator 0,5`.
- **Tipo de evento** como a tabela da página: maiúsculas, sem acento (`JRS CAP PROPRIO`, `EXERCICIO SUBS`).
- **Grupos** (Em dinheiro, Em ativos, Subscrição) são os do modal Detalhamento. **"Outros"** (Atualização, Resgate total RV) é **sugestão**:
  esses tipos aparecem na tabela, mas não em nenhum grupo do modal.
- Sem cor por tipo de evento: verde e laranja já significam COMPRADO e VENDIDO na app. O grupo vai no texto e nos chips/abas.

## Sugestões (não existem na página)

- Navegação ‹ › entre datas com eventos e o atalho "Ver dd/mm" no vazio (A).
- Detalhamento dentro do card, com o histórico do ativo como lista (A) e a linha que se abre (C), em vez do modal.
- Lista de **ativos acompanhados**, etiqueta **EX HOJE** e o resumo do header (B).
- Períodos prontos de Data Ex (B e C); a página só tem a multisseleção de datas.
- Campo único de ticker ou empresa (C); na página são dois campos.
- Grupo **Outros** e as contagens por grupo.
- Aviso de **dados desatualizados**: a página não mostra a hora da última atualização.

## Em aberto

- A página só lista Data Ex **até hoje**. Não foi possível ver se eventos já deliberados com Data Ex futura aparecem;
  por isso nenhum widget mostra "próximos eventos". Se a base tiver datas futuras, A ganha as setas para frente e B um "próximo evento".
- No CER, a coluna Segmento veio vazia em todas as linhas, e em várias linhas Data Com e Deliberado Em vêm com valores de teste (`31/12/9999`).
- O significado do valor em Desdobramento (`(%) 0,5` e `(%) 100` no CER) e em Grupamento (`0,5` sem unidade) não está documentado na página;
  os protótipos repetem o número e a unidade, sem interpretar a proporção.

## Propriedades

| Propriedade | Padrão | Onde |
|---|---|---|
| `title` | "Eventos Corporativos" (A, C) / "Eventos dos meus ativos" (B) | todas |
| `minCols` / `minRows` | ver tabela acima | todas |
| `colSpan` | 5 (A, B) / 7 (C) | todas |
| `dataEx` | hoje (ou a mais recente com eventos) | A |
| `grupo` | `"todos"` (`dinheiro`, `ativos`, `subscricao`, `outros`) | A, C |
| `ativos` | `["PETR4","ITUB4","VALE3","BBAS3","TAEE11","HGLG11","WEGE3","ABEV3","B3SA3"]` | B |
| `periodo` | `30` dias (B) / `"7"` (C; `"hoje"`, `"7"`, `"30"`, `"todas"`) | B, C |

## Dados dos protótipos

Fictícios, no formato da página: 35 eventos de 27 ativos, com Data Ex de 08/10 a 11/12/2026 ("hoje" é sexta, 11/12/2026).
A Data Ex é o dia útil seguinte à Data Com, como no CER. Empresas, tickers e ISINs são de companhias e fundos listados (informação pública);
valores, datas e fatos relevantes são inventados. Alguns tickers e tipos vieram do CER (PINE4, OIBR4, RSID3, QUAL3, CEGR3/CEGR1, JSLG1, VULC3, HGLG11).
