# Widget "Limite de Posições": instruções para agentes

Você vai implementar este widget na aplicação real **Área do Gestor (B3)**. A referência visual e de comportamento
é o protótipo `limites-posicoes.html` (nesta pasta). Abra `../devs.html#limites-posicoes` para ver o widget em
qualquer largura, altura e estado.

**O protótipo é referência, não código de produção.** Reimplemente no stack, nos componentes e nos padrões do
repositório de destino. Os dados do protótipo são simulados: nunca use dados reais de clientes em fixtures, testes
ou stories.

---

## 1. Propósito

- **Página de origem:** `https://areadogestor-cer.b3.com.br/home/limites-posicoes`, "Limites para posições em
  aberto de clientes e grupos com atuação conjunta". A atualização é diária, às 00:00. Tem duas abas: Mercado Listado
  (~15.758 registros) e Mercado Balcão (~31.432).
- **Quem usa:** a mesa de operações da gestora, antes ou durante a operação.
- **Pergunta que o widget responde em segundos:** "Qual o limite dos ativos que eu negocio?"
- **O que o widget faz:** o usuário mantém uma lista de tickers por mercado e vê o Limite L1, o Limite L2 e o
  Free Float de todos ao mesmo tempo, numa única **visão** (tipo de limite × natureza × nível de agregação).
- **O que fica só na página completa (não traga para o widget):**
  - a varredura de todos os registros e a paginação;
  - os filtros combinados;
  - os limites por vencimento e por vértice (Balcão: início e fim do vértice, Possui Barreira);
  - a exportação da consulta ou da base completa.

## 2. Regras de negócio

1. **O widget mostra só limites.** A página não tem a posição do cliente, então não existe consumo ou utilização de
   limite. Não crie barras de consumo nem percentuais de uso.
2. **Termos exatos da página** (não renomear): *Limite L1* (primeiro patamar quantitativo), *Limite L2* (segundo
   patamar), *Free Float* (ações em livre circulação, base de cálculo de L1/L2), *Natureza*, *Nível de Agregação*,
   *Tipo de Limite*, *Ativo Objeto*.
3. **Mercados e tipos de limite:**
   - Listado: BTB, COMPROMISSADA, EMPRESTIMO TPF, FUTURO, OPÇÃO AÇÃO, OPÇÃO DIGITAL, OPÇÃO FINANCEIRA CALL/PUT,
     TERMO.
   - Balcão: NDF, OPFLEX CALL, OPFLEX PUT, SWAP.
   - O select "Tipo de Limite" lista **só os tipos do mercado selecionado**. Ao trocar de mercado, se o tipo atual
     não existir no novo mercado, use o primeiro tipo disponível.
4. **Natureza:** o widget usa COMPRADO e VENDIDO, as naturezas vistas nos registros. POTENCIAL ENTREGA e POTENCIAL
   RECEBIMENTO existem no filtro da página, mas ainda não se sabe a que tipos se aplicam (ponto em aberto, §9).
5. **Nível de Agregação:** AG1, AG2, AG3, INTERMEDIAÇÃO, MERCADO, nesta ordem.
6. **Vencimento:** use o limite **sem vencimento específico** (vencimento vazio, que é o caso da maioria dos
   registros do Listado). Limites por vencimento ficam na página completa.
7. **Uma lista por mercado.** A lista do Listado e a do Balcão são independentes. Trocar o mercado troca a lista
   exibida.
8. **Tipo que não se aplica ao ativo:** L1 e L2 mostram "—", com o tooltip "<TIPO> não se aplica a este ativo".
   O Free Float continua aparecendo.
9. **Só entra na lista um ticker que tenha limite no mercado atual.** As sugestões do popover vêm da própria base de
   limites do mercado.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa**. Não crie uma API paralela. A consulta é
filtrada pelos tickers da lista e pela visão (mercado, tipo, natureza, nível). O detalhe da linha precisa dos cinco
níveis do ticker.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `mercado` | `"listado" \| "balcao"` | `listado` | Aba da página |
| `ativoObjeto` | string | `PETR4` | Ticker |
| `tipoLimite` | string | `OPÇÃO AÇÃO` | Ver §2.3 |
| `natureza` | string | `COMPRADO` | |
| `nivelAgregacao` | string | `AG1` | |
| `limiteL1` | number | `9100000` | |
| `limiteL2` | number | `17000000` | |
| `freeFloat` | number | `4436172000` | |
| `vencimento` | date \| null | `null` | O widget usa `null` |
| `dataAtualizacao` | datetime | `2026-12-09T00:00` | Exibida como "Atualizado 09/12/2026 às 00:00" |
| `ativosAcompanhados` | `{ listado: string[], balcao: string[] }` | `["PETR4","VALE3"]` | **Preferência do usuário: não existe hoje.** Precisa de persistência por usuário (§9) |

Para o popover também é preciso listar os tickers que têm limite no mercado, com o Free Float de cada um.

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  - Largura = `N × 100 + (N − 1) × 16`.
  - Altura = `R × 80 − 16`.
- **Mínimo: 4 colunas × 5 linhas (448 × 384px).** O painel impede reduzir abaixo disso. **Padrão: 6 × 6.**
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica (as colunas da tabela ganham
  largura). É proibido criar variações por largura.
- Adapte pela largura do **card**, com container query (`container-type: inline-size`), e não pela viewport.
  O único ajuste: abaixo de **760px** de largura, os controles da visão quebram em duas linhas.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px, padding `12px 8px 12px 16px`):
   - ícone de marcador num quadrado navy de 32px, raio 4px;
   - título "Limite de Posições", **sem contador** (a quantidade está no botão);
   - subtítulo 12px: "Listado · Atualizado 09/12/2026 às 00:00" (sem "Mercado" e sem "em", para a data caber inteira no
     mínimo);
   - à direita, o botão **+** (abre o popover, §5.3) e o botão **⋯** (menu de exportação, §5.4), ambos de 32px.
     A **quantidade selecionada** no mercado atual fica num selo que flutua no canto superior direito do +: 18px de
     altura, fundo `#0063de`, 10px/700 branco, borda branca de 2px. Com 0, o selo some.
2. **Barra da visão** (fixa no topo do corpo ao rolar), nesta ordem:
   - select **Tipo de Limite**;
   - **Natureza**: dois botões-pílula, COMPRADO verde `#008750` e VENDIDO laranja `#cc4400`, preenchidos quando
     ativos;
   - select **Nível de Agregação**;
   - segmentado **Listado | Balcão**, alinhado à direita.
   - Os selects usam o estilo "filled" da app: fundo `#f6f6f7`, altura 44px, rótulo flutuante de 11px, valor em
     14px/700 e sublinhado `#67a4e0`, que vira `#00b0e6` com 2px no foco.
   - Abaixo de 760px: Tipo e Nível dividem a primeira linha; Natureza e Mercado vão para a segunda.
3. **Tabela** (cabeçalho **claro**, não o thead navy da página, para não pesar no painel):
   - colunas: **Ativo | Free Float | Limite L1 | Limite L2 | ações**;
   - th: 11px/700, maiúsculas, letter-spacing 1.5px, `#40444d`;
   - td: altura 46px, 14px, borda inferior `#e3e5e7`, linhas zebradas (`#f6f6f7`) e hover `#eef3f9`;
   - Ativo à esquerda, em 700 `#1a2e4a`; os números à direita, com `tabular-nums`;
   - **Free Float compacto** ("4,4 bi", "52,4 mi"), com o valor completo no tooltip;
   - **Limite L1 em negrito** e por extenso ("9.100.000"); **Limite L2** por extenso, em peso normal.
   - Coluna de ações (72px):
     - ✕ "Remover", visível só no hover ou no foco da linha;
     - chevron que abre o detalhe.
4. **Detalhe da linha** (chevron): uma faixa com os 5 níveis lado a lado.
   - Cada nível mostra o rótulo (10px/700 navy), o L1 em 13px/700 e o L2 em 11px.
   - Valores ≥ 10 milhões ficam compactos ("11 mi").
   - O nível da visão atual tem fundo `#e6f6fc` e sublinhado `#00b0e6`.
   - "INTERMEDIAÇÃO" aparece como "INTERMED." em **todas** as larguras, com o nome completo no tooltip.
5. **"Mostrar mais N ativos"**: quando a lista não cabe na altura, ela para numa **linha inteira** (nunca cortada) e
   mostra o link. Ao clicar, todas as linhas aparecem (o corpo rola).
6. **Footer** (44px):
   - "ACESSAR TODOS →" (12px/700, maiúsculas, `#0063de`), que abre a página de origem;
   - à direita, "Visão: OPÇÃO AÇÃO · COMPRADO · AG1".

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e
os tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 Visão

- Trocar Tipo, Natureza, Nível ou Mercado **recalcula todas as linhas juntas**, com um realce breve (≤ 900ms) nos
  valores alterados.
- Trocar o mercado: troca a lista, fecha os detalhes abertos e aplica a regra §2.3.

### 5.2 Linhas

- O chevron abre e fecha o detalhe. Vários detalhes podem ficar abertos ao mesmo tempo.
- O ✕ remove o ticker da lista do mercado atual.

### 5.3 Popover "Selecionar ativos" (botão +)

- **Posição:** abre **sobre o card**, preso ao botão +, com uma seta apontando para ele.
  - Largura `min(300px, card − 52px)`; altura máxima igual ao card menos o header. A lista rola por dentro.
  - Não empurra a tabela nem sai do card.
- **Conteúdo:**
  - título "Selecionar ativos" e um ✕ para fechar;
  - campo "Ativo (ticker)", com placeholder "Buscar ticker";
  - a linha "Mercado Listado · **N** selecionados";
  - a lista dos tickers com limite no mercado atual, em ordem alfabética. Cada item tem um checkbox (marcado se o
    ticker já está na lista), o ticker em 700 e o Free Float compacto.
- **Busca:** filtra por "contém", põe primeiro os tickers que **começam** com o termo e destaca o trecho digitado.
- **Clicar num item** adiciona o ticker (no **topo** da lista) ou o remove. O popover continua aberto e a tabela
  atrás e a quantidade do botão se atualizam.
- **Teclado:**
  - Enter no campo adiciona o primeiro item ainda não marcado;
  - ↓ leva à lista, ↑/↓ navegam, e ↑ no primeiro item volta ao campo.
- **Sem resultado:** "Nenhum limite para **XPTO** no Mercado Listado." e, abaixo, "Confira o ticker ou troque o
  mercado no card."
- **Fechar:** Esc, ✕ ou clique fora; com Esc ou ✕, o foco volta ao botão +. Um clique num controle do card fora do popover fecha o
  popover **e** executa aquele clique.
- O botão "Selecionar ativos" do estado vazio abre o mesmo popover.

### 5.4 Menu ⋯ (só exportação)

- Os únicos itens são **Exportar CSV**, **Exportar TXT** e **Exportar XLSX**, os mesmos formatos da página.
- Exporta a lista na visão atual com as colunas: Ativo; Mercado; Tipo de Limite; Natureza; Nível de Agregação;
  Limite L1; Limite L2; Free Float.
  - CSV separado por ";" e TXT por tabulação, os dois em UTF-8 com BOM.
  - XLSX com o cabeçalho em negrito e números com separador de milhar.
  - Tipo que não se aplica ao ativo: células vazias.
- Nome do arquivo: `limites-ativos-acompanhados-<mercado>-<aaaa-mm-dd>.<ext>`, com a data da carga.
- O botão ⋯ fica **desabilitado** quando não há o que exportar: carregando, erro ou lista vazia.
- Esc fecha o menu.

## 6. Estados

Implemente todos. Os textos são estes:

| Estado | O que aparece |
|---|---|
| **Normal** | Como em §4. |
| **Carregando** | Barra da visão desabilitada + skeleton de 6 linhas (ticker à esquerda, valor à direita, cinza `#e9ecef` com brilho). `aria-busy="true"` no card; o + (sem selo) e o ⋯ ficam desabilitados. |
| **Vazio** (lista sem tickers) | Ícone de marcador com +. "Nenhum ativo selecionado." / "Selecione os tickers que você negocia para ver os limites deles aqui." / botão outline "SELECIONAR ATIVOS" (abre o popover). O + fica sem selo. Sem barra da visão. |
| **Erro** | Sem barra da visão. Ícone de alerta. "Não foi possível carregar os limites." / "Verifique a conexão e tente de novo." / botão outline "TENTAR NOVAMENTE". Só este widget falha; o painel continua. |

## 7. Propriedades configuráveis (configuração do painel)

São o **valor inicial**. O usuário muda mercado, visão e lista dentro do card.

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Limite de Posições"` |
| `minCols` / `minRows` | number | `4` / `5` |
| `colSpan` | 4..12 | `6` |
| `rows` | 5.. | `6` |
| `mercado` | `"listado" \| "balcao"` | `"listado"` |
| `ativos` | string[] | `["PETR4","VALE3","ITUB4","BBDC4","WEGE3","3TEN3"]` |
| `tipo` | string | `"OPÇÃO AÇÃO"` |
| `natureza` | `"COMPRADO" \| "VENDIDO"` | `"COMPRADO"` |
| `nivel` | `"AG1".."MERCADO"` | `"AG1"` |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- A tabela tem uma `<caption>` (pode ser só para leitores de tela) com a visão, por exemplo: "Limites COMPRADO em
  OPÇÃO AÇÃO, nível AG1, dos ativos acompanhados". Os cabeçalhos usam `<th scope="col">`.
- Natureza e Mercado são grupos de botões com `aria-pressed`.
- Rótulos dos botões:
  - ✕ da linha: "Deixar de acompanhar PETR4";
  - chevron da linha: "Ver PETR4 por nível de agregação", com `aria-expanded`;
  - botão +: "Selecionar ativos, 6 selecionados", `aria-haspopup="dialog"`, `aria-expanded` e `aria-controls`;
  - itens do popover: botões com `aria-pressed`.
- O popover tem `role="dialog"` e `aria-labelledby`.
- O "nenhum limite" do popover usa `role="status"`.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - **Lista de ativos acompanhados por usuário:** precisa de persistência no backend.
  - **Exportar só a lista:** a página exporta a consulta ou a base completa.
  - **Abrir a página já filtrada pelo ativo:** exigiria que a página aceitasse filtros pela URL. Hoje "Acessar todos"
    abre a página sem filtro.
- **Pontos em aberto:**
  - o que aparece como "Ativo Objeto" nas linhas de SWAP e NDF;
  - a que tipos se aplicam POTENCIAL ENTREGA e POTENCIAL RECEBIMENTO;
  - limites por vértice no Balcão (o widget não os mostra).

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 4 a 12 colunas** e na altura mínima (5 linhas). Compare com
   `../devs.html#limites-posicoes`:
   - sem rolagem horizontal;
   - sem número ou data cortados;
   - a lista para numa linha inteira, com "Mostrar mais".
2. Force cada estado de §6 (mock do serviço: atraso, lista vazia, 500) e compare com a seção
   "Estados" da página de devs.
3. Teste o popover e o menu só com o teclado.
4. Abra os três arquivos exportados (CSV no Excel com os acentos corretos; XLSX abre sem aviso).
5. Escreva testes para: a formatação pt-BR (L1/L2 por extenso, Free Float compacto), a troca de mercado (§2.3),
   o "—" de tipo que não se aplica, "Mostrar mais", a quantidade no botão ao selecionar, desmarcar e trocar de mercado, e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
