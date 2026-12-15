# Widget "Consulta de ISIN": instruções para agentes

Você vai implementar este widget na aplicação real **Área do Gestor (B3)**. A referência visual e de comportamento
é o protótipo `consultar-isin.html` (nesta pasta). Abra `../devs.html#consultar-isin` para ver o widget em qualquer
largura, altura e estado.

**O protótipo é referência, não código de produção.** Reimplemente no stack, nos componentes e nos padrões do
repositório de destino. Os dados do protótipo são simulados: nunca use dados reais de clientes em fixtures, testes
ou stories.

---

## 1. Propósito

- **Página de origem:** `https://areadogestor-cer.b3.com.br/home/consultar-isin`, "Pesquisa de informações de ISIN. A
  consulta retorna somente ISINs com status ativo."
- **Quem usa:** gestor, operador ou backoffice que recebe um ou vários códigos (numa boleta, num e-mail, numa planilha).
- **Pergunta que o widget responde em segundos:** "O que é este ativo?", para um código ou para uma lista.
- **O que o widget faz:** pesquisa por **ISIN, emissor ou código CETIP**, um por vez ou **em lista**, lista
  todos os ISINs quando não há busca e abre a **ficha** de cada ISIN num popup, só com os campos preenchidos.
- **O que fica só na página completa (não traga para o widget):** o filtro por CNPJ, os filtros por indexador, tipo de
  emissão, categoria, tipo de fundo, vencimento e frequência de juros; a tabela de 33 colunas e a sua personalização.

## 2. Regras de negócio

1. **Só ISINs ativos.** Um código sem resultado pode estar inativo ou não existir: a base não diz qual dos dois. O texto
   é sempre "Inativo ou inexistente na base".
2. **Um tipo de busca por vez.** Todos os códigos da lista são do tipo selecionado.

   | Tipo | Casa com | Mínimo |
   |---|---|---|
   | ISIN | trecho do código; 12 caracteres = código completo | 3 caracteres |
   | Emissor | código exato de 4 caracteres (`PETR`); senão, trecho do nome | 3 caracteres |
   | CETIP | código exato; se não houver, trecho | 3 caracteres |

3. **Dígito verificador (ISO 6166):** um ISIN de 12 caracteres é conferido **antes** da consulta. Letras viram números
   (A = 10 … Z = 35) e aplica-se o algoritmo de Luhn. Se não confere, não consulte: mostre o dígito esperado.
4. **Máximo de 50 códigos por lista** (proposta, §9).
5. O mesmo ISIN aparece uma vez só no resultado, mesmo que dois códigos o encontrem.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa**. Não crie uma API paralela.

| Campo | Tipo | Exemplo |
|---|---|---|
| `isin` | string | `BRPETRACNPR6` |
| `nome`, `emissor`, `cnpj` | string | `PETROLEO BRASILEIRO S.A. PETROBRAS`, `PETR`, `33.000.167/0001-01` |
| `cetip` | string | `25H1923004`; vazio em ações e opções |
| `categoria`, `especie` | string | `Renda Fixa`, `Debêntures` |
| demais colunas da página | string | 33 no total; rótulos exatos em `CAMPOS`, no protótipo |
| `ultimaAtualizacao` | datetime | "Atualizado em 10/12/2026 às 08:31" |

- **O código CETIP é uma coluna da página, mas não é um filtro dela.** Confirme se o serviço aceita buscar por ele. Se
  não aceitar, reporte: essa busca depende do backend.
- **Desempenho:** no CER, a busca por `PETR` deu erro 504 duas vezes e a busca por um ISIN completo levou cerca de 20
  segundos. Na digitação, espere 400ms sem teclas e cancele a consulta anterior. Na lista, prefira uma consulta em lote;
  se não houver, limite as chamadas simultâneas.
- **Paginação no servidor, 50 por vez**, com ou sem busca. O serviço precisa devolver também o total.
- **Sem busca, o widget lista toda a base.** A página de origem não faz essa consulta: ela só mostra resultado depois de
  pesquisar. Confirme se o serviço aceita consulta sem filtro e em quanto tempo responde.

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  Largura = `N × 100 + (N − 1) × 16`; altura = `R × 80 − 16`.
- **Mínimo: 3 colunas × 6 linhas (332 × 464px).** O painel impede reduzir abaixo disso. **Padrão: 6 × 6.**
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica. O seletor "Buscar por"
  tem 100px fixos e o campo ocupa o resto.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px): ícone de código num quadrado navy de 32px; título; "Atualizado em …"; botão **⋯** de 32px.
2. **Busca**, numa linha, com campos "filled" de 48px:
   - seletor **"Buscar por"** (100px): ISIN, Emissor, CETIP. É um critério da mesma busca: **não use abas**, que sugerem
     conteúdos diferentes;
   - campo de texto, cujo rótulo acompanha o tipo: "Código ISIN", "Código ou nome", "Código CETIP".
3. **Linha de apoio:** resumo da consulta à esquerda; à direita **COLAR LISTA**, que vira **EDITAR LISTA** quando o campo
   tem 2 ou mais códigos. Os itens 2 e 3 ficam fixos no topo quando o corpo rola.
4. **Lista** (§4.1): todos os ISINs ativos, ou o resultado da busca. Ela rola dentro do corpo do card.
5. **"VER MAIS 50"**: botão outline centralizado no fim da lista, visível ao rolar até lá (§5.3).
6. **Footer** (44px): "VER TODOS →", que abre a página de origem; à direita, "50 de 151 ISINs" enquanto houver mais para
   carregar, "6 ISINs" com tudo carregado, e "Somente ISINs ativos" na busca por emissor e nos demais estados.

### 4.1 Lista de resultados

- **Linha:** ISIN em 14px/700; abaixo, emissor, código CETIP (se houver) e o que distingue o ativo, por exemplo "VALE ·
  CETIP VALE16 · Debêntures · 6ª emissão, série 1"; à direita, a categoria e ›. O trecho buscado aparece destacado.
- **Sem resultado vêm primeiro**, em fundo `#fff4ee`, com badge `#cc4400`: **NÃO ENCONTRADO** ou **INVÁLIDO** (com o
  motivo, por exemplo "O dígito final deveria ser 6"). Depois, a ordem em que foram digitados.
- **Por emissor**, os ISINs ficam agrupados. O cabeçalho do grupo tem nome, código, CNPJ e quantidade, e abre e fecha.
  Com um emissor, o grupo já vem aberto; com vários, todos vêm fechados.

### 4.2 Popup da ficha

- **Sobre a página inteira, não dentro do card.** Largura de 600px (ou a da tela menos 32px), altura máxima da tela menos
  32px; o que passar disso rola dentro do popup. Fundo escurecido `rgba(0,44,99,.45)`. Use o modal padrão do repositório.
  Na apresentação e na página de devs, o popup fica limitado ao card porque o protótipo roda num iframe.
- **Cabeçalho:** "Ficha do ISIN" e ✕. **Rodapé:** "11 de 33 campos preenchidos".
- **Identificação:** ISIN com botão copiar, nome, código e CNPJ do emissor, categoria, espécie e **dois dados que definem
  o ativo**: Remuneração e Valor Nominal (renda fixa), Preço Exercício e Estilo (opções), Tipo Fundo e CFI (fundos),
  CFI e Forma (renda variável).
- Remuneração é um resumo: `IPCA + 5,9113%`, `104,50% CDI`, `13,4000% pré`.
- Abaixo, os demais campos **preenchidos**, nos grupos Identificação, Emissão, Remuneração, Opção e Fundo. Campos
  vazios e os que já estão no topo não aparecem.

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e os
tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 O que abre em cada caso

| Busca | Resultado |
|---|---|
| Vazia, ou um código com menos de 3 caracteres | Todos os ISINs ativos, em ordem de código |
| Um código completo, um trecho ou um emissor | Lista, mesmo com um só resultado |
| Dois ou mais códigos | Lista, com os sem resultado primeiro |

- Clicar numa linha abre o popup. **O popup nunca abre sozinho**, para não interromper a digitação.
- Fecha com ✕, Esc ou clique fora. A lista continua como estava, e o foco volta para a linha de origem.
- Trocar o tipo mantém o texto e refaz a consulta.
- Teclado: Enter abre o popup do primeiro resultado; ↑ e ↓ percorrem; Esc limpa.

### 5.2 Colar lista

- Abre no corpo do card, com o seletor "Buscar por" no topo: campo de texto, prévia, CANCELAR e PESQUISAR.
- **Colar no campo de busca** um texto com 2 ou mais códigos abre esta tela já preenchida. Em EDITAR LISTA, os códigos
  atuais vêm um por linha.
- Se o campo estiver vazio e **tudo o que foi colado for ISIN completo e válido**, o tipo passa para ISIN.
- **Leitura do texto:**
  - separadores: quebra de linha, vírgula, ponto e vírgula e tabulação;
  - em ISIN e CETIP, o espaço também separa. Em Emissor, só quando todos os pedaços têm 4 caracteres: `PETR VALE` são
    dois emissores, `VALE S.A.` é um;
  - maiúsculas, minúsculas e acentos são equivalentes, a pontuação é ignorada e repetidos contam uma vez;
  - os cabeçalhos "Código", "ISIN", "CETIP", "Emissor" e "Nome do Emissor" são ignorados;
  - é para colar **uma coluna** de planilha. O resto do texto é tratado como código.
- **Prévia**, atualizada a cada alteração:
  - vazio: "Também separados por vírgula ou ponto e vírgula. Até 50 por vez.";
  - com códigos: "4 códigos · 1 repetido ignorado" (ou "2 emissores");
  - nada reconhecido: "Nenhum código reconhecido no texto.", em `#cc4400`;
  - acima do limite: "51 códigos. O máximo é 50 por vez.", em `#cc4400`.
- O botão mostra a quantidade ("PESQUISAR 4") e fica desabilitado sem códigos ou acima do limite.
- Ctrl/Cmd + Enter pesquisa; Esc cancela e preserva a busca anterior.

### 5.3 Paginação

- Aparecem 50 ISINs. No fim da lista, o botão **VER MAIS 50** acrescenta os próximos 50 abaixo; nunca carregue sozinho ao
  rolar. Na última página o botão mostra o que falta ("VER MAIS 1") e depois some.
- A posição da rolagem não muda, e o foco vai para o primeiro ISIN novo.
- Vale para todos os ISINs e para qualquer busca. Uma nova busca volta à primeira página.
- Por emissor, cada grupo tem a sua paginação. Com vários emissores: "VER MAIS 29 DE PETR".
- Os sem resultado ficam fora da contagem e sempre no topo.
- O protótipo carrega na hora. Na aplicação, desabilite o botão enquanto carrega; se falhar, mantenha a lista e deixe
  o usuário tentar de novo.

### 5.4 Menu ⋯

- Os **únicos** itens são **Exportar consulta** (CSV, XLSX, TXT) e **Exportar base completa** (CSV, XLSX, TXT), como na
  página, com as 33 colunas. O primeiro grupo fica desabilitado sem resultado; ambos, ao carregar e no erro.
- "Exportar consulta" leva todos os ISINs do resultado.
- Não há Atualizar, Configurar nem Abrir página. Esc fecha o menu e devolve o foco ao ⋯.

## 6. Estados

| Estado | O que aparece |
|---|---|
| **Busca em lista** | Como em §4.1. Resumo: "6 de 7 códigos com resultado". Para um ISIN completo: "ISIN válido e ativo", em verde. |
| **Ficha** (popup) | Como em §4.2. |
| **Por emissor** | Grupo aberto com os ISINs. Resumo: "79 ISINs encontrados". |
| **Colar lista** | Como em §5.2. |
| **Sem busca** (`normal`) | Todos os ISINs ativos. Resumo: "Um ou vários, separados por vírgula". Rodapé: "50 de 151 ISINs". |
| **Dígito errado** (um ISIN só) | "Dígito verificador não confere" e "O último caractere de BRPETRACNPR3 deveria ser 6. Confira se o código foi copiado inteiro." Se o código corrigido existir: "USAR BRPETRACNPR6", que corrige o campo. |
| **Carregando** | Skeleton da lista; seletor, campo e Colar lista desabilitados. `aria-busy="true"` e "Consultando…" para leitores de tela. |
| **Vazio** | "Nenhum ISIN ativo para “BRMGLU”." / "A consulta retorna somente ISINs com status ativo. Confira o código ou troque o tipo de busca." / "LIMPAR BUSCA" |
| **Erro** | "Não foi possível consultar." / "O serviço de consulta não respondeu a tempo. Tente de novo em instantes." / "TENTAR NOVAMENTE", que repete a mesma busca. Só este widget falha. |

## 7. Propriedades configuráveis (configuração do painel)

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Consulta de ISIN"` |
| `minCols` / `minRows` | number | `3` / `6` |
| `colSpan` | 3..12 | `6` |
| `rows` | 6.. | `6` |
| `buscarPor` | `"isin"`, `"emissor"`, `"cetip"` | `"isin"` (valor inicial) |
| `maxCodigos` | number | `50` |
| `porPagina` | number | `50` |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- "Buscar por" é um `<select>` com rótulo.
- O popup é um diálogo modal (`<dialog>` ou `role="dialog"` com `aria-modal`), com título associado, foco preso dentro
  dele e devolvido à linha ao fechar. O botão da linha tem `aria-haspopup="dialog"`.
- O campo tem `aria-describedby` para o resumo (`aria-live="polite"`).
- O botão da linha é o ISIN, descrito pelo texto de apoio. O cabeçalho de emissor usa `aria-expanded`.
- O campo de colar tem `<label>` e `aria-describedby` para a prévia (`role="status"`). Ao abrir, recebe o foco; ao
  cancelar, o foco volta para COLAR LISTA; ao pesquisar, vai para o campo de busca.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - a **busca por código CETIP** (a página só tem a coluna);
  - a **busca em lista**, que precisa de consulta em lote ou de várias chamadas, e o limite de 50 códigos;
  - a ficha de um ISIN e o resumo "Remuneração";
  - a conferência do dígito verificador;
  - a lista de todos os ISINs sem busca (a página começa vazia).
- **Pontos em aberto:**
  - se o trecho do ISIN casa em qualquer posição ou só no início (o protótipo usa qualquer posição);
  - se um código CETIP pode ter mais de um ISIN ativo (nesse caso o widget mostra a lista);
  - os valores possíveis de Status ISIN, Tipo Juros, Tipo Mercado e Tipo Entrega.

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 3 a 12 colunas** e na altura mínima (6 linhas). Compare com
   `../devs.html#consultar-isin`:
   - sem rolagem horizontal;
   - sem código, badge ou botão cortado (só o texto do campo de busca pode terminar em reticências);
   - a lista rola até o fim e mostra "VER MAIS 50".
2. Force cada estado de §6 (mock do serviço: atraso, lista vazia, 504) e compare com a seção "Estados" da página de devs.
3. Use seletor, busca, lista, popup, colar e menu só com o teclado.
4. Escreva testes para: a leitura do texto (§5.2, com `PETR VALE` e `VALE S.A.`), o dígito verificador, o que aparece em
   cada caso (§5.1), os sem resultado primeiro, o limite de 50 códigos, a paginação (50, última página, por emissor), abrir e fechar o popup e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado, e se ele aceita código CETIP e consulta em lote;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
