# Widgets Prototype — Área do Gestor (B3)

Repositório de **protótipos de widgets**: páginas da aplicação "Área do Gestor" (B3) transformadas em
componentes compactos, no estilo dos componentes Lightning do Salesforce, que podem ser montados lado a lado num
painel (home configurável).

- Cada protótipo é **um único arquivo HTML autocontido** (CSS e JS inline, sem build, sem dependências externas
  além da fonte Mulish do Google Fonts). Abre com duplo clique no navegador.
- Os dados são **mockados**, realistas e coerentes com a página de origem. Nunca usar dados reais de clientes.
- Idioma da interface: **português do Brasil** (formatos `1.000.000`, `09/12/2026 às 00:00`, `R$ 1.234,56`).

---

## 1. Premissa dos widgets do Salesforce (referência conceitual)

No Salesforce Lightning, uma página (Lightning Page) é montada no **Lightning App Builder** arrastando
**componentes** para as **regiões** de um template (ex.: coluna principal + barra lateral). Cada componente é
uma unidade independente, quase sempre envolvida por um **card** (`lightning-card`). Os princípios que adotamos:

1. **Card como contêiner padrão.** Estrutura fixa:
   - **Header**: ícone do objeto (quadrado colorido, 32px) + **título** (+ contador opcional, ex. `Limites (15.758)`)
     + **ações** à direita (botão(s) e/ou menu de overflow ▾). Título, ações e footer são opcionais.
   - **Body**: qualquer layout, desde que seja **um agrupamento de informação relacionada**. Body com padding
     interno para conteúdo livre; body **sem padding** quando contém tabela (a tabela encosta nas bordas).
   - **Footer** (opcional): normalmente um link **"Ver todos"** que leva à página completa.
2. **Um widget = uma tarefa/pergunta.** O widget é um resumo/porta de entrada, não a página inteira. Mostra o
   essencial (ex.: 5–6 linhas de uma lista, as métricas-chave) e delega o detalhe para "Ver todos" / página completa.
   Related Lists do Salesforce mostram poucos registros e um link para a lista completa — seguir essa lógica.
3. **Autocontido e independente.** Cada widget carrega, filtra e trata erros sozinho; não depende de outro
   widget na tela. Pode ser colocado em qualquer posição do painel.
4. **Configurável (design properties).** No Salesforce, o admin configura cada componente no App Builder
   (título, filtro padrão, nº de registros, tipo de visualização). Nossos protótipos devem **expor essas
   propriedades** (ver §4.6) e, quando fizer sentido, demonstrá-las num painel "Configurar widget".
5. **Responsivo à região, não só à viewport.** Componentes Lightning sabem a largura da região onde estão
   (`SMALL` / `MEDIUM` / `LARGE`) e se adaptam. Nossos widgets usam **container queries** para se adaptar
   à largura do próprio card.
6. **Padrões de dashboard.** Componentes de dashboard do Salesforce se dividem em: **métrica** (KPI único),
   **gráfico** (tendência, distribuição, comparação/benchmark), **tabela** (top N) e **medidor/gauge** (progresso
   contra meta/limite). Escolher o padrão que responde à pergunta do usuário.
7. **Estados completos.** Carregando (skeleton/stencil), vazio (ilustração + texto + ação), erro (mensagem + tentar
   novamente), sem permissão, e dados normais.
8. **Princípios SLDS:** **Clareza** (eliminar ambiguidade), **Eficiência** (menos cliques para a tarefa),
   **Consistência** (mesmos padrões em todos os widgets), **Beleza** (cuidado e acabamento).

Fontes: [lightning-card (Component Reference)](https://developer.salesforce.com/docs/platform/lightning-component-reference/guide/lightning-card.html),
[SLDS Cards](https://slds-site-test.herokuapp.com/components/cards),
[Trailhead — Principles of Good Design](https://trailhead.salesforce.com/content/learn/modules/analytics-app-design/principles-good-design),
[Salesforce UX — B2B Data Visualization](https://medium.com/salesforce-ux/designing-for-efficient-b2b-data-visualization-b08548495443).

---

## 2. Design system da Área do Gestor (extraído de `/home/limites-posicoes`)

Extraído do CSS computado da página em produção (ambiente CER) em 09/12/2026. A aplicação usa **Bootstrap 5
customizado** com a fonte **Mulish**. Os widgets devem parecer nativos da aplicação: **use estes valores**.

### 2.1 Tokens (copiar este bloco para cada protótipo)

```css
:root {
  /* Marca / superfícies */
  --gs-navy:          #002c63;  /* topbar, footer, cabeçalho de tabela, títulos */
  --gs-navy-alt:      #023375;  /* --blue-primary (variação do navy) */
  --gs-ink:           #1a2e4a;  /* texto de destaque em célula (ex.: ticker em negrito) */
  --gs-primary:       #0063de;  /* links, botões outline, página não-ativa da paginação */
  --gs-accent:        #00b0e6;  /* indicador ativo: aba, paginação, foco/underline de input */
  --gs-accent-soft:   #67a4e0;  /* underline de select */
  --gs-success:       #008750;  /* badge COMPRADO / positivo */
  --gs-danger:        #cc4400;  /* badge VENDIDO / negativo (laranja queimado, não vermelho) */
  --gs-warning:       #fa7c4a;

  /* Texto */
  --gs-text:          #666e7a;  /* texto padrão do body e de células */
  --gs-text-strong:   #40444d;  /* labels de aba, valor de input, página ativa */
  --gs-text-muted:    rgba(102,110,122,.4); /* ações desabilitadas (ex.: LIMPAR FILTROS) */
  --gs-on-dark:       #ffffff;
  --gs-on-dark-muted: rgba(255,255,255,.7);

  /* Fundos e bordas */
  --gs-bg:            #ffffff;
  --gs-bg-subtle:     #f6f6f7;  /* header da página, linhas zebradas, campos de filtro */
  --gs-border:        #e3e5e7;  /* divisória de linhas e do header de página (3px) */
  --gs-skeleton:      #e9ecef;

  /* Tipografia */
  --gs-font: "Mulish", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;

  /* Raios */
  --gs-radius-sm: 3px;   /* inputs, abas (3px 3px 0 0) */
  --gs-radius-md: 8px;   /* cards de widget */
  --gs-radius-pill: 42px;/* botões */
  --gs-radius-badge: 24px;

  /* Espaçamento (escala 4px) */
  --gs-space-1: 4px;  --gs-space-2: 8px;  --gs-space-3: 12px; --gs-space-4: 16px;
  --gs-space-5: 20px; --gs-space-6: 24px; --gs-space-8: 32px; --gs-space-10: 40px;

  /* Movimento */
  --gs-ease: cubic-bezier(.2, 0, .1, 1);
  --gs-ease-expressive: cubic-bezier(.05, .7, .1, 1);
  --gs-dur-fast: 200ms;
  --gs-dur: 300ms;
}
```

### 2.2 Tipografia (Mulish 400 / 700; 300 e 600 pontuais)

| Uso | Tamanho / peso / altura | Extras |
|---|---|---|
| Título da página (h1) | 24px / 700 / 26px | cor `--gs-navy` |
| Subtítulo da página | 16px / 400 / 25.6px | cor `--gs-navy` |
| Texto padrão / célula | 16px / 400 / 24px | cor `--gs-text` |
| Cabeçalho de tabela | 16px / 700 / 24px | branco sobre `--gs-navy`, centralizado, ícone ⓘ + ordenação ⇅ |
| Rótulo de aba / botão / link de ação | 12px / 700 | **UPPERCASE**, `letter-spacing: 1.5px` |
| Badge | 10px / 700 / 22px | UPPERCASE, `letter-spacing: 1.5px` |
| Breadcrumb | 12px / 400 | `--gs-navy` |
| Texto auxiliar (paginação, "Mostrando 1 a 50 de 15.758 registros") | 13.5px / 400 / 22px | `--gs-text` |
| Placeholder / select | 13–16px / 400 | `--gs-text-strong` |
| Marca no topbar ("Área do Gestor") | 18px / 400 | branco |

Números: alinhados à **direita**, separador de milhar `.`; usar `font-variant-numeric: tabular-nums` nos widgets.

### 2.3 Componentes observados

- **Topbar**: fundo `--gs-navy`, altura 72px, logo B3 + "Área do Gestor"; à direita usuário em 12px/700 uppercase.
- **Header de página**: fundo `--gs-bg-subtle`, `border-bottom: 3px solid --gs-border`; breadcrumb, h1, subtítulo;
  à direita link **← VOLTAR** e "Última atualização dd/mm/aaaa às hh:mm".
- **Abas**: texto 12px/700 uppercase `--gs-text-strong`, padding 7px 24px, ativa com **sublinhado `--gs-accent`**;
  contador no rótulo: `MERCADO LISTADO (15.758)`.
- **Campos de filtro**: estilo "filled" — fundo `--gs-bg-subtle`, raio 3px, altura 48px, sem borda exceto
  `border-bottom: 1px solid --gs-accent` (input) / `--gs-accent-soft` (select); chevron à direita.
- **Botão outline (primário de ação)**: pill (`radius 42px`), borda 1px `--gs-primary`, texto `--gs-primary`
  12px/700 uppercase, padding 10.5px 16.8px, altura 44px, ícone à esquerda (ex.: download) e caret ▾ se for menu.
- **Botão texto (secundário)**: sem borda, 12px/700 uppercase, ícone ✕; desabilitado com `--gs-text-muted`.
- **Tabela**: `thead` fundo `--gs-navy`, th padding 15px 25px, altura 56px; células padding 10px, altura 49px,
  `border-bottom: 1px solid --gs-border`; **zebra** (`#fff` / `--gs-bg-subtle`); texto centralizado,
  números à direita, identificador (ticker) em 700 `--gs-ink`; vazio = `-`.
- **Badge de status**: pill, 10px/700 uppercase branco sobre `--gs-success` (COMPRADO) / `--gs-danger` (VENDIDO),
  `border: 2px solid #fff`, padding 0 7px, altura ~26px.
- **Paginação**: "Mostrando X a Y de N registros" à esquerda; "Linhas por página" (select) + `« ‹ 1 2 3 … 316 › »`
  à direita; página ativa em 700 `--gs-text-strong` com `border-bottom: 3px solid --gs-accent`.
- **Loading**: skeleton (barras cinza `--gs-skeleton` com cantos arredondados) no lugar das linhas.
- **Footer da app**: fundo `--gs-navy`, "Área do Gestor / Versão x.y.z • 2026".
- **Ícones**: a app usa a fonte de ícones proprietária `b3-icons` (traço fino, outline). Nos protótipos use
  **SVG inline** de traço 1.5px, estilo outline, 16–20px, `currentColor`.

### 2.4 Design system novo (B3 Sans) — apenas referência

O CSS da aplicação já carrega um design system mais novo (escopo `[data-brand="b3"][data-mode="light|dark"]`), com
fontes **B3 Sans Text / B3 Sans Display**, ícones **Material Symbols Outlined** e tokens semânticos
(`--elements-title #0A0A0A`, `--elements-body #404040`, `--elements-caption #5E5E5E`,
`--elements-border-subtle #D9D9D9`, `--elements-background-grey #F7F7F7`; raios `xs 2 / sm 4 / md 8 / lg 12 /
xl 16px`; espaçamento `3xs 2 / 2xs 4 / xs 8 / sm 12 / md 16 / lg 20 / xl 24 / 2xl 32 / 3xl 40 / 4xl 48px`;
paletas `blue-deep`, `blue-vibrant`, `coral`, `green`, `red`, `yellow`, `grey` 50–950). **Ele não está aplicado
nesta página** (nenhum elemento usa B3 Sans). Os protótipos seguem o visual atual (§2.1–2.3); a escala de raio e
espaçamento acima é compatível e pode ser usada.

---

## 3. Regras para criar cada widget

### 3.1 Estrutura de pastas e nomes

```
widgets/
  <slug-da-pagina>/                 ex.: limites-posicoes/
    README.md                       página de origem (URL), perguntas que o widget responde, propostas
    proposta-a-<nome>.html          uma proposta por arquivo
    proposta-b-<nome>.html
index.html                          galeria que lista todas as propostas (atualizar a cada novo widget)
```

### 3.2 Processo (para cada URL recebida)

1. **Acessar a página no navegador do usuário** (Claude in Chrome — a sessão já está logada) e levantar:
   objetivo da página, dados exibidos, filtros, ações (exportar, voltar, etc.), estados e volumes reais
   (ex.: 15.758 registros). Não alterar nada na aplicação; somente leitura.
2. Escrever o `README.md` da pasta com: URL, **quem usa e para quê**, as **perguntas-chave** que um widget deve
   responder em segundos, e o que fica para a página completa.
3. Criar **2 a 3 propostas** com abordagens distintas (ex.: KPI + mini-lista; tabela top-N compacta;
   gráfico/medidor de consumo do limite). Usar a skill **impeccable** para gerar e refinar as propostas.
4. Cada proposta declara seu **tamanho mínimo** (`minCols`/`minRows`) e mantém **um único layout** do mínimo até
   12 colunas (ver §3.4), com todos os estados (§3.5).
5. Atualizar o `index.html` da raiz.

### 3.3 Anatomia obrigatória do widget (card)

```
┌──────────────────────────────────────────────────────┐
│ [ícone] Título do widget (contador)   [ação] [⋯ ▾]  │  header 56px, padding 16px
│ subtítulo/contexto opcional · Atualizado 09/12 00:00 │
├──────────────────────────────────────────────────────┤
│ filtros compactos (chips/segmented) — opcional       │
│ conteúdo (KPI / lista / tabela / gráfico)             │  body
├──────────────────────────────────────────────────────┤
│ Ver todos →                                           │  footer 44px, link para a página completa
└──────────────────────────────────────────────────────┘
```

- Card: fundo branco, `border: 1px solid var(--gs-border)`, `border-radius: var(--gs-radius-md)`,
  sombra no máximo sutil (`0 1px 2px rgba(0,44,99,.06)`).
- Ícone do header: quadrado 32px, raio 4px, fundo `--gs-navy` (ou tom da categoria), ícone branco 18px.
- Título: 16px/700 `--gs-navy`. Contador em 400 `--gs-text`.
- Ações no header: no máximo **1 ação visível** + menu de overflow (Exportar, Atualizar, Configurar, Abrir página).
- **Recortes de escopo da página** (ex.: abas Mercado Listado / Mercado Balcão) precisam ser **selecionáveis dentro do
  widget**, não só pela propriedade padrão: um controle visível nos controles do widget, em todas as larguras.
  A propriedade define apenas o valor inicial.
- Footer: link "VER TODOS" (12px/700 uppercase `--gs-primary`, letter-spacing 1.5px) apontando para a URL de origem.
- Tabela dentro de widget: body sem padding; header da tabela pode usar a versão compacta (`--gs-bg-subtle`
  com texto `--gs-text-strong` 12px/700 uppercase) em vez do thead navy, para não pesar no painel — justificar a escolha.

### 3.4 Tamanho mínimo e layout único

O painel é um grid de **até 12 colunas** (gutter 16px; numa tela de ~1440px, 1 coluna ≈ 100px).
Largura do card = `N × 100 + (N − 1) × 16` px.

| Colunas | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12 |
|---|---|---|---|---|---|---|---|---|---|---|---|
| px | 216 | 332 | 448 | 564 | 680 | 796 | 912 | 1028 | 1144 | 1260 | 1376 |

**Regras:**

1. **Cada widget declara um tamanho mínimo**: `minCols` (colunas) e `minRows` (linhas de 80px). É a menor
   largura e altura em que o layout completo funciona sem perder, truncar ou quebrar conteúdo. O software vai
   impedir que o usuário reduza o widget abaixo disso, então o protótipo **não** precisa funcionar abaixo do mínimo.
2. **Um único layout do mínimo até 12 colunas.** São os mesmos blocos, na mesma ordem, com o mesmo conteúdo. Ao crescer, o
   widget só **estica**: colunas de tabela, barras e campos ganham largura. É proibido ter versões diferentes por largura (tabela
   que vira lista, gráfico que some, colunas que aparecem ou somem, controles que migram para o menu).
3. **Permitido apenas reflow natural**: controles em `flex-wrap` que quebram linha quando não cabem, e ajustes finos
   de espaçamento/tamanho de fonte via `@container` (o mesmo widget pode estar estreito numa tela larga, por isso
   `@container` e não `@media`).
4. **Como achar o `minCols`**: montar o layout completo e reduzir coluna a coluna até o primeiro ponto em que algo
   trunca, sobrepõe, quebra número ou rola na horizontal; o mínimo é a coluna anterior. Referência: KPI simples
   2–3 colunas; lista ou tabela de 3–4 colunas 4–5; tabela ou gráfico mais ricos 6+.
5. **Números nunca quebram nem truncam** (valores completos, `tabular-nums`). Formato compacto (`15,7 mil`) só se o
   layout único sempre usar compacto.
6. **Altura**: o conteúdo que não cabe na altura **para num item inteiro**, com "Mostrar mais N …" ou "Ver todos",
   nunca cortado no meio.
7. **Áreas de clique** de no mínimo 32px.

**Demonstração obrigatória** em cada protótipo: um controle fora do card com um **slider de `minCols` a 12 colunas**
(simulando o grid real) e um seletor de estados; e uma seção com o widget **no mínimo, em 7 e em 12 colunas** para
comparação.

### 3.5 Estados obrigatórios

`carregando` (skeleton no formato do conteúdo) · `vazio` (ícone/ilustração simples + frase + ação, ex.
"Nenhum limite encontrado para os filtros." + "Limpar filtros") · `erro` (mensagem + "Tentar novamente") ·
`normal` · quando aplicável `filtrado` e `dados desatualizados`.

### 3.6 Propriedades configuráveis (design properties)

Cada widget documenta, no README e num bloco comentado no topo do HTML, suas propriedades, por exemplo:

```js
/* @widget-properties
 * title:        string   = "Limites de Posições"
 * minCols:      5        (largura mínima em colunas; o software bloqueia abaixo disso)
 * minRows:      6        (altura mínima em linhas de 80px)
 * colSpan:      5..12    = 6
 * defaultTab:   "listado"|"balcao" = "listado"
 * rows:         number   = 5
 * view:         "tabela"|"lista"|"grafico" = "tabela"
 */
```

### 3.7 Qualidade

- Acessibilidade: card é `<section aria-labelledby>`; contraste AA; foco visível (`outline 2px --gs-accent`);
  tabelas com `<th scope>`; ícones decorativos com `aria-hidden`.
- Números com `tabular-nums`, alinhados à direita, formato pt-BR (`Intl.NumberFormat('pt-BR')`).
- Badges e cores semânticas exatamente como na app (COMPRADO verde `#008750`, VENDIDO laranja `#cc4400`).
- Animações discretas (≤ 300ms, `--gs-ease`), respeitar `prefers-reduced-motion`.
- Sem frameworks, sem CDNs de JS. Gráficos em SVG/CSS puro.
- Não inventar funcionalidades que a página de origem não tem sem marcar como **"sugestão"** no README.

### 3.8 Checklist antes de entregar

- [ ] Abre localmente sem erros no console
- [ ] Usa os tokens de §2.1 (nenhuma cor fora da paleta sem justificativa)
- [ ] Header / body / footer conforme §3.3, com link "Ver todos" para a URL de origem
- [ ] `minCols` e `minRows` declarados (topo do HTML e README)
- [ ] Mesmo layout do mínimo até 12 colunas (testado no slider), sem rolagem horizontal, sem texto/número cortado e sem item cortado na altura
- [ ] Todos os estados de §3.5
- [ ] Propriedades documentadas (§3.6)
- [ ] `index.html` e `README.md` da pasta atualizados

---

## 4. Entrega (widgets escolhidos)

A pasta `entrega/` reúne só as propostas **escolhidas**: `apresentacao.html` (só os widgets finais, para os
superiores), `devs.html` (uma tela por widget, com largura/altura/estado configuráveis e todos os estados) e, por
widget, `widgets/<id>.html` (versão final) + `widgets/<id>.md` (instruções para agentes, específicas do widget).

- Para promover uma proposta: seguir `entrega/README.md` § "Como adicionar um widget escolhido".
- As listas das duas páginas vêm de `entrega/catalogo.js`; não editar as páginas à mão.
- Mudança num widget escolhido: alterar `entrega/widgets/<id>.html` **e** o `<id>.md` correspondente (a proposta
  original fica como histórico).
