# Widget "Ativos Aceitos em Garantia": instruções para agentes

Você vai implementar este widget na aplicação real **Área do Gestor (B3)**. A referência visual e de comportamento
é o protótipo `ativo-garantia.html` (nesta pasta). Abra `../devs.html#ativo-garantia` para ver o widget em qualquer
largura, altura e estado.

**O protótipo é referência, não código de produção.** Reimplemente no stack, nos componentes e nos padrões do
repositório de destino. Os dados do protótipo são simulados: nunca use dados reais de clientes em fixtures, testes
ou stories.

---

## 1. Propósito

- **Página de origem:** `https://areadogestor-cer.b3.com.br/home/ativo-garantia`, "Consulta dos limites operacionais
  por código de negociação". No CER havia 1.344 ativos.
- **Quem usa:** o gestor ou operador da gestora que precisa saber o que pode depositar como garantia.
- **Pergunta que o widget responde em segundos:** "Qual o limite dos ativos que eu uso?"
- **O que o widget faz:** mostra o limite aceito dos ativos que o usuário selecionou. O botão **+** indica quantos
  estão selecionados e abre o seletor, o mesmo do widget Limite de Posições.
- **O que fica só na página completa (não traga para o widget):** a tabela com todos os ativos, os filtros por
  categoria, a ordenação por coluna e a exportação da consulta filtrada.

## 2. Regras de negócio

1. **Limite (Quantidade)** é a quantidade aceita em garantia. Não é valor financeiro: não crie colunas em R$ nem somas.
2. **O widget não compara** o limite com uma quantidade do gestor. Mostra só o limite.
3. **Só entram ativos da base.** Um ativo selecionado que deixar de constar na base não é exibido nem contado, e não há
   marca para ele (§9).
4. **Categorias:** Ação, ADR, BDR, Debênture, Fundos e Unit.
5. **Busca** (no seletor): por ticker ou ISIN, como na página. Filtra desde o primeiro caractere; a página exige 3 (§9).
6. **Aviso da página** (no `title` do subtítulo): "Os limites são reavaliados periodicamente de forma a refletir as
   condições de mercado vigentes."
7. O mesmo ativo aparece uma vez só.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa**. Não crie uma API paralela.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `categoria` | string | `Ação` | |
| `ticker` | string | `PETR4`, `PETR4 BZ` | ADRs têm espaço no código |
| `isin` | string | `US71654V1017` | Não é sempre brasileiro |
| `limite` | number | `108667000` | Inteiro, exibido como `108.667.000` |
| `ultimaAtualizacao` | datetime | `2026-12-08T19:00` | "Atualizado 08/12/2026 às 19:00" |
| `total` | number | `1344` | Rodapé e seletor |
| `ativos` | string[] | `["PETR4","VALE3"]` | **Lista do usuário: não existe hoje.** Precisa de persistência (§9) |

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  Largura = `N × 100 + (N − 1) × 16`; altura = `R × 80 − 16`.
- **Mínimo: 3 colunas × 6 linhas (332 × 464px).** O painel impede reduzir abaixo disso. **Padrão: 6 × 6.**
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica. Em 3 colunas (card com
  menos de 400px, via container query), o título vai de 16px para 14px, para caber numa linha ao
  lado dos botões, e o cabeçalho "Limite (Quantidade)" ocupa duas linhas. O título nunca trunca.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px): ícone de escudo num quadrado navy de 32px; título "Ativos Aceitos em Garantia", **sem
   contador** (a quantidade está no botão); subtítulo 12px "Atualizado 08/12/2026 às 19:00"; botão **+** de 32px com a
   quantidade selecionada num selo (§5.2);
   botão **⋯** de 32px.
2. **Tabela** (cabeçalho compacto sobre branco, zebra, linhas de 46px):
   - **Ativo:** ticker 14px/700 `#1a2e4a`; abaixo, "Ação · BRPETRACNPR5" em 11px;
   - **Limite (Quantidade):** à direita, 14px/700, `tabular-nums`;
   - **✕** "Remover", 32px.
3. **"Mostrar mais N ativos"**: quando a tabela não cabe na altura, ela para numa **linha inteira** e mostra o link.
   Ao clicar, todas aparecem e o corpo rola.
4. **Footer** (44px): "ACESSAR TODOS →", que abre a página de origem; à direita, "1.344 ativos aceitos". As mensagens de
   retorno (§5) ocupam esse espaço por 3 segundos.

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e os
tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 Ordem da lista

- Vale a ordem do usuário, com os últimos adicionados na frente.

### 5.2 Seletor de ativos (botão +)

- **Botão:** ícone + de 32px, sem borda. A quantidade selecionada fica num selo que flutua no canto superior direito:
  18px de altura, fundo `#0063de`, 10px/700 branco, borda branca de 2px. Com 0, o selo some. A quantidade muda a cada seleção ou remoção.
- **Popover "Selecionar ativos":** abre sobre o card, preso ao botão, com largura `min(300px, card − 52px)` e altura
  máxima igual ao card menos o header. A lista rola por dentro.
- **Conteúdo:** campo "Ativo (ticker ou ISIN)", a linha "1.344 ativos aceitos · **N** selecionados" e a lista com
  checkbox, ticker, "Ação · ISIN" e o limite compacto ("108,7 mi", valor completo no tooltip).
- **Ordem:** primeiro os que já estavam selecionados ao abrir, depois os demais; cada grupo em ordem alfabética. A
  ordem **não muda** enquanto o popover está aberto. Na busca, os tickers que começam com o termo vêm antes.
- **Clicar num item** seleciona (entra na frente dos demais) ou desmarca. O popover continua aberto e a tabela atrás
  se atualiza.
- **Sem resultado:** "Nenhum registro encontrado." / "Confira o ticker ou o ISIN."
- **Teclado:** Enter no campo seleciona o primeiro item ainda não marcado e limpa a busca; ↑ e ↓ percorrem.
- **Fechar:** Esc ou ✕ (o foco volta ao botão), ou clique fora. Um clique num controle do card fecha o popover **e**
  executa aquele clique.

### 5.3 Remover

- O ✕ remove da seleção na hora, sem confirmação, atualiza a quantidade do botão e mostra "PETR4 removido". O foco vai para o ✕ da linha seguinte e a rolagem
  não muda.

### 5.4 Menu ⋯

- Os **únicos** itens são **Exportar minha lista (CSV)**, com a seleção inteira na ordem da tela, e o grupo **Exportar base
  completa**: CSV, XLSX, TXT. Ficam desabilitados ao carregar e no erro; o primeiro, também com a lista vazia.
- Colunas da lista: `Código (Ticker)`, `Categoria`, `ISIN`, `Limite (Quantidade)`, com o limite sem separador de
  milhar.
- Não há Atualizar, Configurar nem Abrir página. Também não há colar nem copiar lista.
- Esc fecha o menu e devolve o foco ao ⋯.

## 6. Estados

| Estado | O que aparece |
|---|---|
| **Normal** | Como em §4. |
| **Carregando** | Skeleton de 6 linhas. `aria-busy="true"` no card e "Carregando ativos…" para leitores de tela. Botão + desabilitado e sem selo. |
| **Vazio** (nada selecionado) | Botão + sem selo. "Nenhum ativo selecionado." / "Selecione os ativos que você usa como garantia para acompanhar o limite aceito." / botão outline "SELECIONAR ATIVOS" (abre o seletor). |
| **Erro** | Botão + desabilitado e sem selo. "Não foi possível carregar os ativos aceitos." / "Verifique a conexão e tente de novo." / botão outline "TENTAR NOVAMENTE". Só este widget falha; o painel continua. |

## 7. Propriedades configuráveis (configuração do painel)

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Ativos Aceitos em Garantia"` |
| `minCols` / `minRows` | number | `3` / `6` |
| `colSpan` | 3..12 | `6` |
| `rows` | 6.. | `6` |
| `ativos` | string[] | seleção inicial; depois vale a do usuário |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- Tabela com `<caption>` para leitores de tela e `<th scope="col">`; a coluna do ✕ tem o cabeçalho oculto "Remover".
- ✕ com rótulo "Remover PETR4 da seleção".
- Botão +: rótulo "Selecionar ativos, 10 selecionados", `aria-haspopup="dialog"`, `aria-expanded` e
  `aria-controls`. O popover tem `role="dialog"` e `aria-labelledby`; os itens são botões com `aria-pressed`.
- As mensagens do rodapé são `role="status"`.
- Menu ⋯: `aria-haspopup="menu"`, `aria-expanded`; itens com `role="menuitem"`.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - **lista de ativos por usuário:** precisa de persistência no backend (no protótipo, volta ao padrão ao recarregar);
  - exportar só a lista do usuário.
- **Pontos em aberto:**
  - se um ativo selecionado que sai da base deve voltar a aparecer sozinho quando voltar a constar nela;
  - se o serviço permite carregar a base inteira (1.344 ativos) no seletor. Se só houver busca no servidor, mostre os
    selecionados ao abrir e busque a partir de 3 caracteres, como a página;
  - a frequência real de atualização da base;
  - se há um limite de ativos por lista.

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 3 a 12 colunas** e na altura mínima (6 linhas). Compare com
   `../devs.html#ativo-garantia`:
   - sem rolagem horizontal;
   - sem número, ticker ou botão cortado;
   - a tabela para numa linha inteira, com "Mostrar mais".
2. Force cada estado de §6 (mock do serviço: atraso, lista vazia, 500) e compare com a seção "Estados" da página de
   devs.
3. Use seletor, remover e menu só com o teclado.
4. Escreva testes para: a quantidade no botão (selecionar, desmarcar, remover pelo ✕, zero), a busca por ticker e por
   ISIN, a ordem do seletor e da lista, o ativo selecionado que saiu da base (não aparece), o CSV exportado, "Mostrar mais" e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
