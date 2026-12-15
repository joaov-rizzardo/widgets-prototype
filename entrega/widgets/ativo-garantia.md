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
- **Pergunta que o widget responde em segundos:** "Qual o limite dos ativos que eu uso? Algum saiu da lista?"
- **O que o widget faz:** mantém a lista de ativos do usuário, com o limite aceito de cada um. O usuário adiciona um
  ativo pela busca, **cola uma lista inteira** ou **copia a lista** com os limites.
- **O que fica só na página completa (não traga para o widget):** a tabela com todos os ativos, os filtros por
  categoria, a ordenação por coluna e a exportação da consulta filtrada.

## 2. Regras de negócio

1. **Limite (Quantidade)** é a quantidade aceita em garantia. Não é valor financeiro: não crie colunas em R$ nem somas.
2. **O widget não compara** o limite com uma quantidade do gestor. Mostra só o limite.
3. **Fora da lista:** o código está na lista do usuário, mas não consta na base. A página não informa o motivo: não
   sugira um. O texto de apoio é "Sem limite publicado".
4. **Categorias:** Ação, ADR, BDR, Debênture, Fundos e Unit.
5. **Busca:** a partir de **3 caracteres**, por ticker ou ISIN, como na página.
6. **Aviso da página** (no `title` do subtítulo): "Os limites são reavaliados periodicamente de forma a refletir as
   condições de mercado vigentes."
7. O mesmo ativo aparece uma vez só, mesmo que seja informado pelo ticker e pelo ISIN.

## 3. Dados

Reutilize **o mesmo serviço/endpoint que a página de origem usa**. Não crie uma API paralela.

| Campo | Tipo | Exemplo | Observação |
|---|---|---|---|
| `categoria` | string | `Ação` | |
| `ticker` | string | `PETR4`, `PETR4 BZ` | ADRs têm espaço no código |
| `isin` | string | `US71654V1017` | Não é sempre brasileiro |
| `limite` | number | `108667000` | Inteiro, exibido como `108.667.000` |
| `ultimaAtualizacao` | datetime | `2026-12-08T19:00` | "Atualizado em 08/12/2026 às 19:00" |
| `total` | number | `1344` | Rodapé |
| `ativos` | string[] | `["PETR4","OIBR3"]` | **Lista do usuário: não existe hoje.** Precisa de persistência (§9) |

Se algum campo não existir no backend, **não invente**: reporte.

## 4. Tamanho e layout

- **Grid do painel:** 12 colunas de 100px, gutter de 16px, linhas de 80px.
  Largura = `N × 100 + (N − 1) × 16`; altura = `R × 80 − 16`.
- **Mínimo: 3 colunas × 6 linhas (332 × 464px).** O painel impede reduzir abaixo disso. **Padrão: 6 × 6.**
- **Um único layout do mínimo até 12 colunas.** Ao crescer, o widget só estica. Em 3 colunas (card com
  menos de 400px, via container query), o título vai de 16px para 14px, para caber com o contador numa linha, e o
  cabeçalho "Limite (Quantidade)" ocupa duas linhas. Se o contador tiver 3 dígitos, o título quebra; nunca trunca.

### Anatomia (de cima para baixo)

1. **Header** (mín. 60px): ícone de escudo num quadrado navy de 32px; título "Ativos Aceitos em Garantia" com o contador
   `(10)`; subtítulo 12px "Atualizado em 08/12/2026 às 19:00"; botão **⋯** de 32px.
2. **Campo "Adicionar ativo (ticker ou ISIN)"**: estilo "filled", 44px, placeholder "Ex.: ABEV3", lupa à direita.
3. **Ações da lista:** "COLAR LISTA" à esquerda e "COPIAR LISTA" à direita, botões de texto com ícone, 32px de altura.
   O campo e as ações ficam fixos no topo quando o corpo rola.
4. **Tabela** (cabeçalho compacto sobre branco, zebra, linhas de 46px):
   - **Ativo:** ticker 14px/700 `#1a2e4a`; abaixo, "Ação · BRPETRACNPR5" em 11px;
   - **Limite (Quantidade):** à direita, 14px/700, `tabular-nums`; ou o badge **FORA DA LISTA** (`#cc4400`);
   - **✕** "Remover", 32px.
5. **"Mostrar mais N ativos"**: quando a tabela não cabe na altura, ela para numa **linha inteira** e mostra o link.
   Ao clicar, todas aparecem e o corpo rola.
6. **Footer** (44px): "VER TODOS →", que abre a página de origem; à direita, "1.344 ativos aceitos". As mensagens de
   retorno (§5) ocupam esse espaço por 3 segundos.

**Card:** fundo branco, borda 1px `#e3e5e7`, raio 8px, sombra `0 1px 2px rgba(0,44,99,.06)`. A fonte é Mulish e os
tokens estão em `../../CLAUDE.md` §2.1. Se o repositório tiver variáveis equivalentes, use as do repositório.

## 5. Comportamento

### 5.1 Ordem da lista

- Os ativos **fora da lista** vêm primeiro. Dentro de cada grupo vale a ordem do usuário, com os últimos adicionados
  na frente.

### 5.2 Adicionar um ativo

- Com 1 ou 2 caracteres: "É necessário inserir 3 caracteres ou mais." Sem resultado: "Nenhum registro encontrado."
- Até 8 sugestões, com ticker, categoria, ISIN e limite. Tickers que começam com o termo vêm antes.
- Um ativo que já está na lista aparece desabilitado, com "Já está na lista".
- Enter adiciona a primeira sugestão; ↑ e ↓ percorrem; Esc limpa.

### 5.3 Colar lista

- Abre no corpo do card, no lugar da tabela: rótulo "Cole os tickers ou ISINs para adicionar à sua lista.", campo de
  texto, prévia, CANCELAR e ADICIONAR.
- **Soma à lista atual.** Nunca substitui nem remove o que já está nela.
- **Colar no campo de busca** um texto com 2 ou mais códigos abre esta tela já preenchida.
- **Leitura do texto:**
  - separadores: quebra de linha, vírgula, ponto e vírgula, tabulação (colunas de planilha) e espaço;
  - o sufixo ` BZ` dos ADRs faz parte do código (`PETR4 BZ` é um ativo só);
  - maiúsculas e minúsculas são equivalentes, e repetidos contam uma vez;
  - um ISIN da base vira o ticker correspondente;
  - um código que não está na base só entra se tiver **formato de ticker** (4 a 10 caracteres, com letra, terminado em
    número) ou **de ISIN** (12 caracteres), e aparece como Fora da lista;
  - o resto (cabeçalhos, nomes de empresa, quantidades) é ignorado.
- **Prévia**, atualizada a cada alteração:
  - vazio: "Um por linha, separados por vírgula ou em colunas de planilha.";
  - com códigos: "7 ativos novos · 2 já estão na lista";
  - nada reconhecido: "Nenhum ticker ou ISIN reconhecido no texto." em `#cc4400`.
- O botão mostra a quantidade ("ADICIONAR 7") e fica desabilitado quando não há ativo novo.
- Ctrl/Cmd + Enter adiciona; Esc cancela. Ao adicionar: "7 ativos adicionados".

### 5.4 Copiar lista

- Copia **a lista inteira**, inclusive o que está atrás do "Mostrar mais", na ordem da tela.
- Texto separado por tabulação, com cabeçalho, pronto para colar numa planilha:
  `Código (Ticker)`, `Categoria`, `ISIN`, `Limite (Quantidade)`. O limite vai sem separador de milhar.
- Ativo fora da lista: `OIBR3`, `-`, `-`, `Fora da lista`.
- Retorno: "Lista copiada" ou "Não foi possível copiar". Desabilitado com a lista vazia.
- O texto copiado pode ser colado de volta em Colar lista.

### 5.5 Remover

- O ✕ remove na hora, sem confirmação, e mostra "PETR4 removido". O foco vai para o ✕ da linha seguinte e a rolagem
  não muda.

### 5.6 Menu ⋯

- Os **únicos** itens são **Exportar minha lista (CSV)**, com as mesmas colunas de §5.4, e o grupo **Exportar base
  completa**: CSV, XLSX, TXT. Ficam desabilitados ao carregar e no erro; o primeiro, também com a lista vazia.
- Não há Atualizar, Configurar nem Abrir página.
- Esc fecha o menu e devolve o foco ao ⋯.

## 6. Estados

| Estado | O que aparece |
|---|---|
| **Normal** | Como em §4. |
| **Colar lista** | Como em §5.3. |
| **Carregando** | Skeleton do campo e de 6 linhas. `aria-busy="true"` no card e "Carregando ativos…" para leitores de tela. Sem contador. |
| **Vazio** (lista do usuário vazia) | Campo e ações continuam (Copiar desabilitado). "Nenhum ativo na sua lista." / "Busque pelo ticker ou ISIN, ou cole uma lista, para acompanhar o limite aceito." |
| **Erro** | "Não foi possível carregar os ativos aceitos." / "Verifique a conexão e tente de novo." / botão outline "TENTAR NOVAMENTE". Só este widget falha; o painel continua. |

## 7. Propriedades configuráveis (configuração do painel)

| Propriedade | Tipo | Padrão |
|---|---|---|
| `title` | string | `"Ativos Aceitos em Garantia"` |
| `minCols` / `minRows` | number | `3` / `6` |
| `colSpan` | 3..12 | `6` |
| `rows` | 6.. | `6` |
| `ativos` | string[] | lista inicial; depois vale a do usuário |

## 8. Acessibilidade

- O card é uma `<section aria-labelledby>` apontando para o título.
- Tabela com `<caption>` para leitores de tela e `<th scope="col">`; a coluna do ✕ tem o cabeçalho oculto "Remover".
- ✕ com rótulo "Remover PETR4 da lista".
- O campo de colar tem `<label>` e `aria-describedby` para a prévia (`role="status"`). As mensagens do rodapé também
  são `role="status"`.
- Ao abrir Colar lista, o foco vai para o campo; ao cancelar ou adicionar, volta para COLAR LISTA.
- Menu ⋯: `aria-haspopup="menu"`, `aria-expanded`; itens com `role="menuitem"`.
- Foco visível com `outline: 2px solid #00b0e6`. Áreas de clique de pelo menos 32px. Contraste AA.
- Animações ≤ 300ms com `cubic-bezier(.2,0,.1,1)`, desligadas com `prefers-reduced-motion`.

## 9. Sugestões e pontos em aberto (confirmar antes de implementar)

- **Sugestões (não existem na página hoje):**
  - **lista de ativos por usuário:** precisa de persistência no backend (no protótipo, volta ao padrão ao recarregar);
  - colar, copiar e exportar a lista do usuário;
  - a marca **Fora da lista** (a página só diz "Nenhum registro encontrado").
- **Pontos em aberto:**
  - a frequência real de atualização da base;
  - se há um limite de ativos por lista;
  - se todo ticker da base termina em número (a regra de formato de §5.3 depende disso só para códigos fora da base).

## 10. Como verificar e o que entregar

1. Renderize o widget em **cada largura de 3 a 12 colunas** e na altura mínima (6 linhas). Compare com
   `../devs.html#ativo-garantia`:
   - sem rolagem horizontal;
   - sem número, ticker ou botão cortado;
   - a tabela para numa linha inteira, com "Mostrar mais".
2. Force cada estado de §6 (mock do serviço: atraso, lista vazia, 500) e compare com a seção "Estados" da página de
   devs.
3. Use busca, colar, copiar, remover e menu só com o teclado.
4. Escreva testes para: a leitura do texto colado (§5.3: separadores, `PETR4 BZ`, ISIN que vira ticker, repetidos,
   cabeçalhos e quantidades ignorados, código fora da base), a soma à lista existente, o conteúdo copiado (§5.4), a
   ordem da lista, "Mostrar mais" e cada estado.

**Ao entregar, informe:**
- os arquivos criados e alterados;
- o serviço/endpoint usado;
- os campos de §3 que faltaram no backend;
- quais sugestões de §9 ficaram de fora;
- o resultado das verificações acima;
- as diferenças intencionais em relação ao protótipo, com o motivo.
