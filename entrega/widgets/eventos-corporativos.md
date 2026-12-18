# Widget "Eventos Corporativos" (Tabela por Data Ex): instruções para agentes

Você vai implementar este widget na aplicação real **Área do Gestor (B3)**. A referência visual e de comportamento
é o protótipo `eventos-corporativos.html` (nesta pasta). Abra `../devs.html#eventos-corporativos` para ver o widget
em qualquer largura, altura e estado.

**O protótipo é referência, não código de produção.** Reimplemente no stack, nos componentes e nos padrões do
repositório de destino. Os dados do protótipo são simulados: nunca use dados reais de clientes em fixtures, testes
ou stories.

---

## 1. Propósito

- **Página de origem:** `https://areadogestor-cer.b3.com.br/home/eventos-corporativos`, "Acompanhe eventos
  corporativos organizados por sua Data Ex." É uma tabela de 12 colunas agrupada por Data Ex (no CER: 36 eventos em
  15 datas, com só a Data Ex de hoje selecionada ao abrir).
- **Quem usa:** gestor, operador e backoffice da gestora. O evento muda posição e preço do ativo: ele fica "ex",
  o preço ajusta, entram proventos em dinheiro ou novas ações.
- **Pergunta que o widget responde em segundos:** "Quais eventos da semana, por tipo?"
- **O que o widget faz:** mostra a tabela da página em **5 colunas**, agrupada por Data Ex, com busca por ticker,
  ISIN ou empresa, período de Data Ex e abas por grupo de tipo de evento. A linha se abre com o restante do Detalhamento.
- **O que fica só na página completa (não traga para o widget):**
  - a tabela com as 12 colunas, a personalização de colunas e a paginação;
  - a multisseleção livre de datas e o filtro por segmento;
  - o filtro pelos 39 tipos de evento (o widget filtra por grupo);
  - os dados societários da empresa (capital social, quantidade de ações, escriturador) e as tabelas de histórico do
    modal Detalhamento (Proventos em Ativos, Proventos em Dinheiro, Subscrição).

## 2. Regras de negócio

1. **Agrupamento por Data Ex**, da mais recente para a mais antiga, como a página. Dentro do grupo, ordem
   alfabética de ticker.
2. **Data Com** é "até qual data o investidor pode adquirir o ativo para ser elegível ao recebimento do provento
   especificado" (texto exato da nota de rodapé da página; vai no ⓘ do cabeçalho). A Data Ex vem do backend; não
   calcule. (No protótipo, a Data Ex é o dia útil seguinte à Data Com, como observado no CER.)
3. **Período de Data Ex** (select "Data Ex"):
   - **Hoje:** Data Ex igual à data de hoje;
   - **Últimos 7 dias / Últimos 30 dias:** Data Ex entre hoje − 6 e hoje / hoje − 29 e hoje (dias corridos,
     hoje incluso);
   - Não há opção "Todas as datas": Data Ex com mais de 30 dias só na página completa.
   - A página só lista Data Ex até hoje; o widget não mostra datas futuras (§9).
4. **Grupos de tipo de evento** (abas). Os três primeiros são os grupos do modal Detalhamento da página:

   | Grupo | Tipos |
   |---|---|
   | Em dinheiro | DIVIDENDO, JRS CAP PROPRIO, RENDIMENTO, AMORTIZACAO, RESTITUICAO CAPITAL |
   | Em ativos | BONIFICACAO, DESDOBRAMENTO, GRUPAMENTO, INCORPORACAO |
   | Subscrição | SUBSCRICAO, EXERCICIO SUBS |
   | Outros (**sugestão**) | ATUALIZACAO, RESG TOTAL RV e qualquer tipo sem grupo no Detalhamento |

   O mapeamento completo dos 39 tipos precisa ser confirmado (§9). Tipo desconhecido vai para **Outros**.
5. **Tipo de evento** é exibido como na tabela da página: maiúsculas, sem acento (`JRS CAP PROPRIO`).
6. **Valor/Percentual:** a página mostra 11 casas (`10,00000000000`). O widget mostra **todas as casas
   significativas, sem arredondar**:
   - R$: mínimo 2 casas (`R$ 0,4523681`, `R$ 1,10`), com "R$" em 11px peso 400;
   - %: sem zeros à direita (`20%`, `100%`);
   - sem unidade (grupamento): `fator 0,5`.
   - Não interprete a proporção (desdobramento, grupamento): repita número e unidade.
7. **Início de pagamento:** data ou "Não se aplica" (12px, `#666e7a`) quando vazio, como a página.
8. **Sem cor por tipo de evento.** Verde e laranja já significam COMPRADO e VENDIDO na app.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa**. Não crie uma API paralela. Para as abas com
contagem, o widget precisa dos eventos do período inteiro (após a busca), não só do grupo selecionado.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `dataEx` | date | `11/12/2026` | Agrupamento e filtro de período |
| `dataCom` | date | `10/12/2026` | Coluna Data Com |
| `ticker` | string | `PETR4` | |
| `isin` | string | `BRPETRACNPR6` | Embaixo do ticker; também entra na busca |
| `empresa` | string | `PETROBRAS` | Nome de pregão. Linha aberta; também entra na busca |
| `razaoSocial` | string | `PETROLEO BRASILEIRO S.A. PETROBRAS` | Linha aberta; também entra na busca |
| `segmento` | string | `Empresas` | BDRs, Fundos, Empresas, ETFs. Veio vazio no CER (§9) |
| `tipoEvento` | string | `DIVIDENDO` | Ver §2.4 |
| `unidade` | `"R$" \| "%" \| ""` | `R$` | |
| `valor` | number (decimal) | `0.4523681` | Não arredondar |
| `inicioPagamento` | date \| null | `22/12/2026` | `null` → "Não se aplica" |
| `deliberadoEm` | date | `06/11/2026` | Linha aberta |
| `lotePadrao` | number | `100` | 100 em ações, 1 em fundos e BDRs |
| `fatoRelevante` | url \| null | | Download, como o ícone da página |

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  - Largura = `N × 100 + (N − 1) × 16`.
  - Altura = `R × 80 − 16`.
- **Mínimo: 6 colunas × 7 linhas (680 × 544px).** O painel impede reduzir abaixo disso. **Padrão: 7 × 7.**
  - Em 5 colunas (564px), os rótulos do cabeçalho quebram em duas linhas e as cinco colunas ficam apertadas para
    valores como `R$ 0,4523681`.
  - Com 6 linhas, os campos, as abas e o cabeçalho deixam só 2 eventos visíveis; com 7, cabem 5.
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica (as colunas da tabela ganham
  largura). É proibido criar variações por largura.
- Adapte pela largura do **card** (`container-type: inline-size`), e não pela viewport. Os únicos reflows: os dois
  campos e as abas usam `flex-wrap`.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px, padding `12px 16px`), **sem ações**:
   - ícone de lista num quadrado navy de 32px, raio 4px;
   - título "Eventos Corporativos" + contador "(N)" em peso 400 (N = eventos visíveis com busca, período e aba);
   - subtítulo 12px: "Data Ex de 08/12 a 11/12" (da mais antiga à mais recente com eventos no período) ou
     "Data Ex 11/12/2026 · hoje" no período Hoje. Carregando e erro: "Organizados por Data Ex".
2. **Controles** (padding lateral 16px):
   - campo **"Buscar por ticker, ISIN ou empresa"** (placeholder "Ex.: PETR4", lupa à direita, que vira ✕ "Limpar busca"
     quando há texto), `flex: 2 1 220px`;
   - select **"Data Ex"** (Hoje · Últimos 7 dias · Últimos 30 dias), `flex: 1 1 170px`;
   - estilo "filled" da app: fundo `#f6f6f7`, altura 44px, rótulo flutuante de 11px, valor em 14px/700 e sublinhado
     `#67a4e0`, que vira `#00b0e6` com 2px no foco.
3. **Abas** (abaixo dos campos, borda inferior `#e3e5e7`): Todos · Em dinheiro · Em ativos · Subscrição · Outros,
   cada uma com a contagem `(N)` em peso 400. 12px/700 maiúsculas, altura 36px; a ativa tem sublinhado de 3px
   `#00b0e6` e texto navy. Aba com 0 continua clicável (mostra o vazio).
4. **Tabela** (encosta nas bordas do card; cabeçalho **claro** em vez do thead navy, porque já há campos e abas
   acima e um bloco navy pesaria ao lado de outros widgets):
   - colunas: **Ticker / ISIN | Tipo de evento | Data Com ⓘ | Valor/Percentual | Início de pagamento**;
   - th: fundo `#f6f6f7`, 11px/700 maiúsculas, `#40444d`, fixo no topo ao rolar; as três últimas alinhadas à direita;
   - **linha de grupo:** "**Data Ex 11/12/2026** · sexta (hoje) · 5 eventos" (12px, data em 700 navy, resto 400);
   - td: altura 46px, 14px, borda inferior `#e3e5e7`, hover `#eef3f9`;
   - Ticker em 700 `#1a2e4a` com o ISIN embaixo (12px, sempre completo); tipo em 12px/700 maiúsculas;
     datas e valores com `tabular-nums`, sem quebra.
5. **Linha aberta** (clique na linha): faixa `#eef3f9` logo abaixo, com:
   - Razão Social (linha inteira), Empresa, Deliberado em, Segmento, Lote padrão (rótulo 11px, valor 13px/700, grade
     `auto-fill minmax(120px, 1fr)`);
   - à direita, botão outline **"Fato relevante"** (ícone de documento) ou o texto "Sem fato relevante".
6. **"Mostrar mais N eventos"**: quando a tabela não cabe na altura, ela para numa **linha inteira** e nunca termina
   numa linha de grupo (o cabeçalho de grupo órfão também é escondido). Ao clicar, todas as linhas aparecem e o corpo
   rola.
7. **Footer** (44px): "ACESSAR TODOS →" (abre a página de origem) e, à direita, "N datas Ex com eventos" (no período,
   antes da busca e da aba).

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e
os tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 Busca

- Filtra a cada tecla, por "contém", em **ticker, ISIN, empresa e razão social**, sem diferenciar maiúsculas nem acentos.
- Esc no campo limpa a busca; o ✕ também.
- Mudar a busca fecha a linha aberta e volta ao corte "Mostrar mais". O foco e a posição do cursor ficam no campo.
- As contagens das abas refletem período + busca.

### 5.2 Período e abas

- Trocar o período ou a aba fecha a linha aberta e volta ao corte "Mostrar mais".
- ← → movem entre as abas (circular) e ativam a aba.

### 5.3 Linhas

- Clicar em qualquer parte da linha (ou Enter/Espaço no ticker, que é o botão da linha) abre ou fecha a linha.
  **Uma linha aberta por vez.**
- Abrir uma linha mostra todas as linhas (sem "Mostrar mais") e rola o corpo até a faixa aberta.
- **Fato relevante:** baixa o arquivo, como o ícone da coluna Fato Relevante da página. (No protótipo, o footer só
  mostra "Fato relevante de PETR4: o download é feito pela aplicação" por 2,6s.)

### 5.4 Sem menu ⋯

A página não tem atualização manual nem exportação, a configuração é feita pelo painel e "Acessar todos" abre a
página. Por isso o header não tem ações.

## 6. Estados

Implemente todos. Os textos são estes:

| Estado | O que aparece |
|---|---|
| **Normal** | Como em §4. |
| **Carregando** | Skeleton: dois campos (2:1), uma barra no lugar das abas e 6 linhas de 5 colunas (cinza `#e9ecef` com brilho). `aria-busy="true"` no card; "Carregando eventos corporativos…" só para leitores de tela. Sem contador no título. |
| **Vazio com filtros** (busca ou aba sem resultado) | Campos e abas continuam. Ícone de calendário com ✕. "Nenhum evento encontrado para os filtros." / botão outline "LIMPAR FILTROS" (limpa a busca e volta para a aba Todos; mantém o período). |
| **Vazio sem filtros** (período sem eventos) | "Nenhum evento com Data Ex no período." / botão outline "VER ÚLTIMOS 30 DIAS". |
| **Erro** | Sem campos nem abas. Ícone de alerta. "Não foi possível carregar os eventos corporativos." / "O serviço não respondeu. Tente de novo em alguns instantes." / botão outline "↻ TENTAR NOVAMENTE". Só este widget falha; o painel continua. |
| **Linha aberta** | Ver §4.5 e §5.3. |

## 7. Propriedades configuráveis (configuração do painel)

São o **valor inicial**. O usuário muda período, aba e busca dentro do card.

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Eventos Corporativos"` |
| `minCols` / `minRows` | number | `6` / `7` |
| `colSpan` | 6..12 | `7` |
| `rows` | 7.. | `7` |
| `periodo` | `"hoje" \| "7" \| "30"` | `"7"` |
| `grupo` | `"todos" \| "dinheiro" \| "ativos" \| "subscricao" \| "outros"` | `"todos"` |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- A tabela tem `<caption>` só para leitores de tela: "Eventos corporativos por Data Ex. Clique numa linha para ver os
  detalhes." Cabeçalhos com `<th scope="col">`; linha de grupo com `<th scope="rowgroup" colspan="5">`.
- O ⓘ da Data Com tem `role="img"` e `aria-label` com o texto da nota.
- As abas usam `role="tablist"` / `role="tab"` com `aria-selected`.
- O botão do ticker tem `aria-expanded` e `aria-controls` apontando para a faixa aberta.
- O ✕ da busca: "Limpar busca". Os campos têm `aria-label` iguais aos rótulos.
- Mensagens do footer em `role="status"`.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - períodos prontos de Data Ex (a página só tem a multisseleção de datas);
  - campo único de ticker, ISIN ou empresa (a página tem campos separados de ticker e empresa);
  - grupo **Outros** e as contagens por grupo;
  - detalhamento na linha aberta, em vez do modal.
- **Pontos em aberto:**
  - se eventos já deliberados com Data Ex futura existem na base (a página só lista até hoje);
  - o mapeamento dos 39 tipos de evento para os grupos (12 estão "Em breve" na página);
  - a coluna Segmento veio vazia no CER, e Data Com / Deliberado Em vêm com `31/12/9999` em várias linhas de teste;
  - o significado do valor em Desdobramento (`(%)`) e Grupamento (sem unidade).

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 6 a 12 colunas** e na altura mínima (7 linhas). Compare com
   `../devs.html#eventos-corporativos`:
   - sem rolagem horizontal;
   - sem número, data ou rótulo do cabeçalho cortados ou quebrados;
   - a tabela para numa linha inteira, nunca numa linha de grupo, com "Mostrar mais".
2. Force cada estado de §6 (mock do serviço: atraso, lista vazia, 500) e compare com a seção "Estados" da página de
   devs.
3. Use busca, período, abas e linha aberta só com o teclado.
4. Escreva testes para: a formatação de Valor/Percentual (§2.6, sem arredondar), o filtro de período (limites de
   7 e 30 dias), a busca sem acento, o mapeamento de grupos (tipo desconhecido → Outros), o corte em item inteiro
   e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
