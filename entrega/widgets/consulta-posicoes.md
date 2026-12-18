# Widget "Consulta de Posições" (Posição de Ativos): instruções para agentes

Você vai implementar este widget na aplicação real **Área do Gestor (B3)**. A referência visual e de comportamento
é o protótipo `consulta-posicoes.html` (nesta pasta). Abra `../devs.html#consulta-posicoes` para ver o widget em
qualquer largura, altura e estado.

**O protótipo é referência, não código de produção.** Reimplemente no stack, nos componentes e nos padrões do
repositório de destino. Os dados do protótipo são simulados: nunca use dados reais de clientes em fixtures, testes
ou stories.

---

## 1. Propósito

- **Página de origem:** `https://areadogestor-cer.b3.com.br/home/consulta-posicoes`, "Realize uploads e consulte
  posições de ativos e informações dos arquivos IMBARQ em um único ambiente". O widget cobre a aba **Posição de
  Ativos** (IMBARQ006 + IMBARQ012). No CER havia 371 ativos.
- **Quem usa (hipótese, a confirmar):** o gestor de fundos ou o back-office da gestora, na conciliação diária da
  posição informada pela B3 com a do sistema interno.
- **Pergunta que o widget responde em segundos:** "Quanto tenho deste ativo?"
- **O que o widget faz:** busca um ativo por ticker, ISIN ou emissor e mostra as **cinco quantidades** do ativo,
  lado a lado e no mesmo formato: **Custódia, Comprado, Vendido, Doado e Tomado**. Sem busca, lista **todos os
  ativos do movimento**, com os acompanhados (marcados com a estrela) **na frente**. Sem arquivo, recebe o upload.
- **O que fica só na página completa (não traga para o widget):**
  - a tabela completa, com ordenação, colunas arrastáveis e paginação;
  - a exportação da **consulta atual** (com filtros);
  - o Visualizador do IMBARQ006 (84 colunas) e o do IMBARQ012 ("em breve").

## 2. Regras de negócio

1. **Os arquivos trazem só quantidades.** Não há preço nem valor financeiro: não crie colunas de valor, totais em R$
   nem somas entre ativos diferentes.
2. **Termos e textos exatos da página** (não renomear). As definições aparecem no tooltip de cada bloco:
   - **Custódia:** Quantidade registrada em custódia (contempla os ativos registrados em todas as suas carteiras).
   - **Comprado:** Quantidade comprada dentro da janela de liquidação (o ativo está em fluxo de liquidação).
   - **Vendido:** Quantidade vendida dentro da janela de liquidação.
   - **Doado:** Quantidade com contrato de empréstimo do lado doador.
   - **Tomado:** Quantidade com contrato de empréstimo do lado tomador.
3. **Formato:** Custódia com **3 casas decimais** (`1.320.500,000`); as demais, inteiras (`15.000`). Sem posição:
   `—`, em peso normal e cinza.
4. **Upload:** os mesmos dois campos da página, um arquivo por campo, `.txt` ou `.zip`, com arrastar e soltar.
   - O widget exige **os dois**: IMBARQ006 + IMBARQ012 do mesmo movimento. ENVIAR só habilita com os dois.
   - Só o IMBARQ006 → ENVIAR desabilitado: "Envie também o IMBARQ012 do mesmo movimento."
   - Só o IMBARQ012 → ENVIAR desabilitado: "O IMBARQ012 só é aceito junto com o IMBARQ006."
   - Extensão errada → erro no próprio campo: "“nome.pdf” não é .txt nem .zip."
5. **O upload fica salvo no servidor por 5 dias úteis.** O seletor **Data do movimento** lista esses dias, abre no
   mais recente e é o recorte de escopo do widget (visível em todas as larguras).
6. **Geração no dia útil seguinte ao movimento** ("Gerado em" mostra a data de geração do movimento escolhido).
7. **Aviso do iMercado** (texto da página, no ⓘ da faixa do movimento): "O arquivo considera apenas as contas que
   foram previamente solicitadas e aprovadas no iMercado. Caso alguma conta não esteja refletida no arquivo,
   verifique se o processo de solicitação e aprovação foi concluído no sistema."
8. **Os arquivos são compartilhados com o widget do IMBARQ006** (se existir no painel): enviar por um atualiza o outro.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa** para a posição, o upload e a lista de movimentos.
Não crie uma API paralela.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `movimento` | date | `2026-12-08` | Um dos 5 dias úteis guardados |
| `dataGeracao` | date | `2026-12-09` | "Gerado em 09/12/2026" |
| `origem` | string | `BVMF` | |
| `codigoUsuario` | string | `0000935` | Não exibido no widget |
| `ticker` | string | `PETR4` | |
| `isin` | string | `BRPETRACNPR6` | |
| `emissor` | string \| null | `PETROBRAS` | `—` quando vazio |
| `custodia` | number \| null | `1320500` | 3 casas decimais |
| `comprado`, `vendido`, `doado`, `tomado` | number \| null | `15000` | Inteiros; `null` = `—` |
| `arquivos` | `{ imbarq006: bool, imbarq012: bool }` por movimento | | Sem os dois arquivos, o widget fica no estado Sem arquivo |
| `ativosAcompanhados` | string[] | `["PETR4","VALE3"]` | **Preferência do usuário: não existe hoje.** Precisa de persistência por usuário (§9) |

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  - Largura = `N × 100 + (N − 1) × 16`.
  - Altura = `R × 80 − 16`.
- **Mínimo: 5 colunas × 6 linhas (564 × 464px).** O painel impede reduzir abaixo disso. **Padrão: 6 × 8.**
  - Por que 5: os cinco blocos de quantidade ficam numa linha só. Em 4 colunas eles precisariam de ~480px e o card
    tem 414px úteis (os rótulos COMPRADO e VENDIDO transbordam).
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica. Adapte pela largura do **card**, com
  container query (`container-type: inline-size`), e não pela viewport. Ajustes permitidos:
  - a ficha do ativo usa `flex-wrap`: até 6 colunas, a identificação fica numa linha e os blocos na de baixo; a
    partir de 7 colunas, tudo cabe numa linha;
  - a partir de **680px** de largura do card, o ticker vai para 16px e o espaço entre blocos para 8px.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px, padding `12px 8px 12px 16px`):
   - ícone de documento com barras num quadrado navy de 32px, raio 4px;
   - título "Consulta de Posições";
   - subtítulo 12px: "Posição de Ativos · IMBARQ006 + IMBARQ012";
   - à direita, o botão **⋯** (menu, §5.5), de 32px.
2. **Faixa do movimento** (grid `auto 1fr 32px`):
   - select **Data do movimento** no estilo "filled" (fundo `#f6f6f7`, altura 40px, rótulo flutuante de 10.5px,
     valor 14px/700, sublinhado `#67a4e0`, que vira `#00b0e6` com 2px no foco);
   - "Gerado em **09/12/2026** · BVMF" (12px);
   - botão ⓘ com o aviso do iMercado num tooltip escuro (`#2b3036`, até 320px).
3. **Busca:** campo "filled" de 44px, placeholder "Buscar por ticker ou ISIN", lupa `#00b0e6` à direita, ✕ "Limpar
   busca" quando há texto. Abaixo, a contagem: "**47 ativos** · 5 acompanhados na frente" ou, com busca, "**3** de 47 ativos · 1 acompanhado na
   frente" (o trecho dos acompanhados some quando não há nenhum na lista).
4. **Lista de fichas** (uma por ativo, separadas por borda `#e3e5e7`):
   - **estrela** (acompanhar), 32px, azul `#0063de` preenchida quando ativa;
   - **identificação:** ticker 15px/700 `#1a2e4a` + emissor 12px; ISIN 12px embaixo;
   - **os cinco blocos de quantidade**, todos no mesmo formato: fundo `#f6f6f7`, raio 4px, padding `5px 8px 4px`,
     alinhados à direita; rótulo 10.5px/700 maiúsculo, letter-spacing 1.2px; valor 13.5px/700 `#40444d` com
     `tabular-nums`.
     - **A Custódia é o primeiro bloco** e o único com valor em `#1a2e4a`. É a coluna mais larga da grade:
       `grid-template-columns: minmax(max-content, 1.5fr) repeat(4, minmax(0, 1fr))`, gap 6px.
     - A grade tem `flex: 1 1 480px` dentro da ficha.
5. **"Mostrar mais N ativos"**: quando a lista não cabe na altura, ela para numa **ficha inteira** e mostra o link.
   Ao clicar, todas aparecem (o corpo rola).
6. **Footer** (44px):
   - "ACESSAR TODOS →" (12px/700, maiúsculas, `#0063de`), que abre a página de origem;
   - à direita, "47 ativos no movimento".

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e
os tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 Busca

- Procura o termo em **qualquer posição** do ticker e do ISIN e no **início de palavra** do emissor, sem diferenciar
  maiúsculas nem acentos.
- Ordem: tickers que **começam** com o termo, depois os que o contêm, depois ISIN/emissor; empate em ordem
  alfabética do ticker.
- O trecho que casou fica destacado (`<mark>`, fundo `#cdeefa`).
- Esc no campo limpa a busca. Sem busca, a lista volta a mostrar todos os ativos.

### 5.2 Ordem da lista

- **Os acompanhados vêm sempre primeiro**, com ou sem busca; depois, os demais.
- Dentro de cada grupo: sem busca, ordem alfabética do ticker; com busca, a ordem de relevância de §5.1.
- Marcar ou desmarcar a estrela reordena a lista na hora, e o foco continua na estrela do mesmo ativo.

### 5.3 Acompanhados

- A estrela adiciona ou remove o ativo da lista de acompanhados, na busca ou na lista.
- Sem acompanhados, a lista é só a ordem alfabética de todos os ativos.

### 5.4 Data do movimento

- Trocar a data recarrega as fichas com a posição daquele movimento e atualiza "Gerado em".

### 5.5 Menu ⋯

- Os **únicos** itens são:
  - **Novo upload** (abre o upload no corpo do card, com CANCELAR);
  - o grupo **Exportar base completa**: CSV, XLSX, TXT (desabilitados sem dados).
- Não há Atualizar, Configurar nem Abrir página: a página completa fica no "ACESSAR TODOS" do footer, e "TENTAR
  NOVAMENTE" fica no estado de erro.
- O escopo "consulta atual" da exportação fica na página, porque os filtros moram lá.
- Esc fecha o menu e devolve o foco ao ⋯.

### 5.6 Upload

- O corpo do card mostra o cabeçalho, a regra ("**Posição de Ativos:** IMBARQ006 + IMBARQ012, do mesmo
  movimento") e os dois campos de arquivo lado a lado (quebram em duas linhas quando
  não cabem, `minmax(176px, 1fr)`).
- Campo com arquivo: nome + tamanho + ✕ "Remover".
- ENVIAR (só com os dois arquivos) → carregando → estado Normal, no movimento mais recente.

## 6. Estados

São cinco estados. Implemente todos; os textos são estes:

| Estado | O que aparece |
|---|---|
| **Normal** | Como em §4: todos os ativos, acompanhados na frente. |
| **Carregando** | Skeleton: faixa do movimento, busca e 3 fichas (identificação + 5 blocos). `aria-busy="true"` no card e "Carregando posições…" para leitores de tela. |
| **Vazio** (busca sem resultado) | Lupa. "Nenhum ativo encontrado para “XPTO3” no movimento de 08/12/2026." / "Busque pelo ticker (ex.: PETR4) ou pelo ISIN (ex.: BRPETRACNPR6)." / botão outline "✕ LIMPAR BUSCA". |
| **Erro** | Alerta. "Não foi possível carregar o arquivo do movimento." / "O serviço de consulta não respondeu. Os arquivos enviados continuam guardados." / botão outline "TENTAR NOVAMENTE". Só este widget falha; o painel continua. |
| **Sem arquivo** | Upload: "Nenhum arquivo enviado" / "Envie os arquivos do movimento para consultar aqui a posição dos seus ativos." + a regra dos dois arquivos + dois campos + ENVIAR. Sem faixa do movimento. |

## 7. Propriedades configuráveis (configuração do painel)

São o **valor inicial**. O usuário muda o movimento, a busca e os acompanhados dentro do card.

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Consulta de Posições"` |
| `minCols` / `minRows` | number | `5` / `6` |
| `colSpan` | 5..12 | `6` |
| `rows` | 6.. | `8` |
| `movimento` | fixo | o mais recente |
| `acompanhados` | string[] | `["PETR4","VALE3","ITUB4","ABEV3","BBAS3"]` (sugestão) |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- A busca fica num `role="search"`; o campo tem `aria-label` "Buscar ativo por ticker, ISIN ou emissor" e
  `aria-controls` para a lista. A contagem é `role="status"` com `aria-live="polite"`.
- Os blocos de quantidade são uma `<dl>` (`<dt>` rótulo, `<dd>` valor); o `title` do `<dt>` traz a definição da §2.2.
- Estrela: `aria-pressed` e rótulo "Acompanhar PETR4" / "Deixar de acompanhar PETR4".
- ⓘ do iMercado: `aria-describedby` apontando para o tooltip (`role="tooltip"`), que abre no hover, no foco e no clique.
- Menu ⋯: `aria-haspopup="menu"`, `aria-expanded`; itens com `role="menuitem"`.
- Campos de arquivo: `<input type="file" accept=".txt,.zip">` dentro de `<label>`, com a dica/erro em
  `aria-describedby`.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - **Ativos acompanhados por usuário:** precisa de persistência no backend.
  - **Busca pelo emissor:** a página busca só por ticker ou ISIN.
- **Pontos em aberto:**
  - confirmar com quem usa o fluxo de conciliação;
  - confirmar que o IMBARQ012 sozinho é mesmo rejeitado pelo servidor.

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 5 a 12 colunas** e na altura mínima (6 linhas). Compare com
   `../devs.html#consulta-posicoes`:
   - sem rolagem horizontal;
   - nenhum rótulo ou número cortado nos cinco blocos (o pior caso é a Custódia com 13 caracteres, ex.
     `1.978.400,000`);
   - a lista para numa ficha inteira, com "Mostrar mais".
2. Force cada estado de §6 (mock do serviço: atraso, busca sem resultado, 500, sem arquivo) e compare com a
   seção "Estados" da página de devs.
3. Teste a busca, a estrela, o menu e o upload só com o teclado.
4. Escreva testes para: a formatação pt-BR (3 casas na custódia, `—` sem posição), a ordem da lista (acompanhados
   na frente, com e sem busca), a ordem e o destaque da busca, as regras
   de upload (§2.4), "Mostrar mais" e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
