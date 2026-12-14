# Widgets: Consulta de Posições

**Página de origem:** https://areadogestor-cer.b3.com.br/home/consulta-posicoes
"Realize uploads e consulte posições de ativos e informações dos arquivos IMBARQ em um único ambiente."
Levantada no ambiente CER em 09/12/2026, somente leitura.

## Quem usa e para quê (hipótese)

O usuário é o **gestor de fundos** (ou o back-office da gestora). O uso provável é a **conciliação diária**: comparar a posição que a B3 informa nos arquivos IMBARQ com a do sistema interno ou a do administrador. O usuário ainda não confirmou essa hipótese, e o manual de layout dos IMBARQ não foi consultado.

**Perguntas-chave:**
1. Já enviei o arquivo de hoje? O movimento está atualizado?
2. Quanto tenho deste ativo em custódia, em liquidação (comprado/vendido) e em empréstimo (doado/tomado)? → **Posição A e C**
3. O que está em liquidação e o que está emprestado? → **Posição B**
4. O que veio no IMBARQ006 de hoje, e o que diz cada tipo de registro? → **IMBARQ006 A, B e C**

**Fica na página completa ("Ver todos"):**
- a tabela completa da Posição de Ativos, com ordenação e colunas arrastáveis;
- a exportação da consulta filtrada;
- o Visualizador do IMBARQ006, com 84 colunas, seletor de colunas e filtro de tipos;
- a paginação.

## Regras observadas na página

- **Dois arquivos, um por campo**, cada um em `.txt` ou `.zip`:
  - IMBARQ006 + IMBARQ012 → aba **Posição de Ativos**;
  - só o IMBARQ006 → aba **Visualizador do IMBARQ006**;
  - o **Visualizador do IMBARQ012** está "em breve", com a aba desabilitada.
- O upload fica **salvo no servidor**: a página continua mostrando os dados depois de recarregar. Os dados ficam **5 dias úteis** e o seletor **Data do movimento** escolhe entre eles.
- **A geração é no dia útil seguinte ao movimento** (movimento 01/10, geração 02/10). O movimento esperado hoje é o do dia útil anterior.
- Metadados do arquivo: data do movimento, data de geração, código do usuário (0000935) e código da origem (BVMF).
- Aviso fixo da Posição de Ativos: o arquivo só considera as **contas solicitadas e aprovadas no iMercado**.
- **Os arquivos trazem só quantidades**, sem preço nem valor financeiro. A custódia tem 3 casas decimais; as demais colunas são inteiras. Posição vazia aparece como `—`.
- Textos dos ⓘ das colunas (usados nos widgets sem alteração):
  - **Custódia:** quantidade registrada em custódia (contempla os ativos registrados em todas as suas carteiras).
  - **Comprado:** quantidade comprada dentro da janela de liquidação (o ativo está em fluxo de liquidação).
  - **Vendido:** quantidade vendida dentro da janela de liquidação.
  - **Doado:** quantidade com contrato de empréstimo do lado doador.
  - **Tomado:** quantidade com contrato de empréstimo do lado tomador.
- Volumes no CER: **371 ativos** na Posição de Ativos. O IMBARQ006 tem **16 tipos de registro**, cerca de 9.956 registros (ex.: 06 Empréstimos de ativos 5.417, 04 Recompra 2.187).
- Exportar tem dois escopos, **consulta atual** (com filtros) e **base completa**, cada um em CSV, XLSX ou TXT.

## Propostas

A página vira **dois widgets independentes**, um por aba ativa. Cada um tem três propostas.
A aba Visualizador do IMBARQ012 está desabilitada ("em breve") e fica de fora por enquanto.

**Escolhida: Posição A · Busca de ativo.** A versão final está em [`entrega/widgets/consulta-posicoes.html`](../../entrega/widgets/consulta-posicoes.html) (guia em `entrega/devs.html#consulta-posicoes`). Na versão final, a **Custódia desceu para a grade dos blocos**: as cinco quantidades ficam lado a lado, no mesmo formato, com a Custódia primeiro e mais larga (3 casas decimais). Com isso o mínimo passou de 4 para **5 colunas** (em 4, os cinco blocos precisariam de ~480px e o card tem 414px úteis). Sem busca, a lista traz **todos os ativos do movimento, com os acompanhados (estrela) na frente**, em vez de só os acompanhados; na busca, os acompanhados também vêm primeiro. O menu ⋯ ficou só com **Novo upload** e **Exportar base completa** (CSV, XLSX, TXT). A versão final tem só cinco estados: **normal, carregando, vazio, erro e sem arquivo**. Saíram o estado Só IMBARQ006 (o upload do widget agora exige os dois arquivos do mesmo movimento) e o aviso de arquivo desatualizado.

### Widget 1 · Posição de Ativos (IMBARQ006 + IMBARQ012)

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [posicao-a-busca.html](posicao-a-busca.html) | "Quanto tenho deste ativo?" | **4 col × 6 linhas** (448 × 464px) |
| B | [posicao-b-situacao.html](posicao-b-situacao.html) | "O que está em liquidação e o que está emprestado?" | **5 col × 6 linhas** (564 × 464px) |
| C | [posicao-c-tabela.html](posicao-c-tabela.html) | "Quais são as minhas maiores posições?" | **7 col × 6 linhas** (796 × 464px) |

### Widget 2 · IMBARQ006 (só o IMBARQ006)

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [imbarq006-a-lista.html](imbarq006-a-lista.html) | "O que veio no arquivo de hoje?" | **3 col × 6 linhas** (332 × 464px) |
| B | [imbarq006-b-distribuicao.html](imbarq006-b-distribuicao.html) | "Do que é feito o arquivo, e o que mudou?" | **4 col × 6 linhas** (448 × 464px) |
| C | [imbarq006-c-inspetor.html](imbarq006-c-inspetor.html) | "O que diz o arquivo sobre este tipo de registro?" | **5 col × 6 linhas** (564 × 464px) |

### Partes comuns às seis propostas

- **Faixa do movimento:**
  - o seletor **Data do movimento**, com os 5 dias úteis guardados. É o recorte de escopo da página e fica visível em todas as larguras;
  - "Gerado em dd/mm/aaaa · BVMF";
  - um ⓘ com o aviso do iMercado. O aviso é o mesmo da página; no widget ele fica num ⓘ para não ocupar uma faixa amarela no painel.
- **Sem arquivo:** o próprio widget recebe o upload, com as regras da página: um arquivo por campo, `.txt` ou `.zip`, com arrastar e soltar. Arquivo com extensão errada mostra o erro no próprio campo.
  - **Posição de Ativos:** pede os dois campos. O IMBARQ012 sozinho não habilita o ENVIAR. O IMBARQ006 sozinho habilita, mas avisa que só o visualizador fica disponível.
  - **IMBARQ006:** pede só o IMBARQ006.
- **Os arquivos são os mesmos para os dois widgets.** O upload fica salvo no servidor, então enviar por um widget atualiza o outro. O que muda é o que cada um exige: com só o IMBARQ006, o widget de posição mostra o estado **Só IMBARQ006** ("Falta o IMBARQ012"), e o widget do IMBARQ006 já fica completo.
- **Desatualizado** (**sugestão**: a página não avisa nada). Quando o último movimento enviado é anterior ao esperado (o dia útil anterior), aparece o aviso "Arquivo desatualizado", com NOVO UPLOAD.
- **Menu ⋯:** Novo upload, Exportar (CSV, XLSX ou TXT), Atualizar, Configurar widget e Abrir página completa.
  - O Exportar é da base completa; o escopo "consulta atual" fica na página, porque os filtros moram lá.
- **Estados:** normal, sem arquivo, só IMBARQ006 (posição), desatualizado, carregando (skeleton), vazio e erro.

### Posição A · Busca de ativo

- Busca **"Buscar por ticker ou ISIN"**, com o mesmo texto da página. Ela também encontra pelo nome do emissor e destaca o trecho que casou.
- Cada ativo aparece numa **ficha**:
  - ticker · emissor · ISIN;
  - **custódia** em destaque;
  - os blocos Comprado, Vendido, Doado e Tomado.
- Sem busca, o widget mostra os **Acompanhados** (**sugestão**), os ativos marcados com a estrela.
- **Por que 4 colunas:** em 3 colunas, os quatro blocos teriam menos de 75px. De 7 colunas em diante, a ficha cabe numa linha, por reflow `flex-wrap`.

### Posição B · Por situação

- Cinco blocos, um para cada coluna da página, agrupados em *Em liquidação* e *Empréstimo*. Cada bloco conta **em quantos ativos** há posição naquela situação, porque quantidades de ativos diferentes não se somam.
- O bloco escolhido mostra a definição da coluna e os ativos com a maior quantidade naquela situação. Dá para trocar de situação com ← →.
- Cabeçalho de tabela compacto em vez do thead navy: são duas ou três colunas dentro de um card.
- **Por que 5 colunas:** os cinco blocos ficam lado a lado, com cerca de 100px cada.

### Posição C · Tabela compacta

- É a **tabela da página**, com as mesmas seis colunas (Ativo, Custódia, Comprado, Vendido, Doado, Tomado), a mesma busca e a ordenação por clique no cabeçalho (`aria-sort`). Não tem paginação: o que não cabe vira "Mostrar mais".
- A coluna Ativo mostra o ticker, com o ISIN e o emissor embaixo. Os ⓘ das colunas da página viram `title` no cabeçalho.
- Abre ordenada pela **maior custódia**. A página abre por ativo (A–Z), e a ordenação inicial pode ser configurada.
- Cabeçalho compacto (`--gs-bg-subtle`) e zebra leve, pelo mesmo motivo da B.
- **Por que 7 colunas:** em 6 colunas (680px), a coluna Tomado transborda cerca de 12px.

### IMBARQ006 A · Lista por tipo

- Total de registros e a lista dos 16 tipos com a contagem de cada.
- **Em destaque** (**sugestão**, configurável): 17 Instruções a liquidar, 23 Eventos em dinheiro, 24 Eventos em ações e 22 Subscrições.
- Cada linha leva ao visualizador. A página não tem URL por tipo de registro, então hoje o link abre a página; ir direto à aba do tipo dependeria de deep link (**sugestão**).
- **Por que 3 colunas:** o nome mais longo ("Saldo de EFT RF - empréstimo") cabe com o código e a contagem.

### IMBARQ006 B · Distribuição por tipo

- **Barras horizontais**, uma por tipo:
  - uma só série, numa cor só (`--gs-navy-alt`), sem legenda, com a barra começando numa linha de base;
  - quantidade escrita ao lado de cada barra;
  - ao passar o mouse (ou focar), um tooltip com a participação no arquivo.
- A ordem pode ser por quantidade ou por código, num controle dentro do widget.
- **Variação contra o movimento anterior guardado** (**sugestão**: a página não compara movimentos). A cor é neutra, porque verde e laranja já significam COMPRADO e VENDIDO.
- A escala é linear e honesta: tipos com 1 a 5 registros aparecem como um traço mínimo de 2px, com o número ao lado.
- **Por que 4 colunas:** em 3 colunas, os rótulos ocupariam quase toda a largura e a barra ficaria com menos de 50px.

### IMBARQ006 C · Inspetor de registros

- Um seletor **Tipo de registro**, com os 16 tipos e as contagens, mais uma busca nos campos exibidos.
- A tabela mostra os registros com **3 ou 4 campos-chave por tipo**, em vez das 13 a 84 colunas do visualizador. Os campos são colunas reais da página, lidas no CER:

  | Tipo | Campos |
  |---|---|
  | 01 | Código de Negociação, Data de Vencimento, Natureza Posição Atual, Valor Posição Atual |
  | 02 | Código de Negociação, Data de Liquidação, Quantidade Comprada, Quantidade Vendida |
  | 03 | Código de Negociação, Data de Alocação do Aviso de Entrega, Natureza da Posição |
  | 04 | ISIN, Data de Encerramento da Posição de Recompra, Natureza da Operação, Quantidade Original |
  | 05 | Código de Negociação, Data de Vencimento, Natureza da Operação, Quantidade |
  | 06 | Código de Negociação, Data de Vencimento, Natureza Doador/Vendedor, Quantidade Atual |
  | 14, 15 | Código de Negociação, Data de Negociação, Natureza Posição, Quantidade Original |
  | 16 | Data do Pregão, Data de Liquidação, Tipo Liquidação |
  | 17 | ISIN, Data de Liquidação, Natureza da Operação, Quantidade Total da Instrução de Liquidação |
  | 22 | ISIN Ativo Objeto, Data Limite Solicitação Direitos, Quantidade Direitos Subscrição |
  | 23 | Código de Negociação do Ativo Objeto, Data de Pagamento do Evento Corporativo, Valor Líquido do Evento Corporativo |
  | 24 | Código de Negociação do Ativo Objeto, Tipo de Provento, Data de Atualização da Custódia, Quantidade Atual COM |
  | 32 | Código de Negociação, Vencimento do Título, Quantidade total |
  | 33, 34 | **a confirmar**: por enquanto, Código Instrumento e Código do Investidor Solicitado (comuns a todos os tipos) |

- O cabeçalho usa rótulos curtos; o nome completo da coluna aparece no `title`.
- Os códigos (C/V, 1/2/3) aparecem como no arquivo, sem tradução, porque o significado não foi confirmado.
- O protótipo carrega no máximo 120 registros por tipo. O resto fica no visualizador ("Ver todos").
- **Por que 5 colunas:** em 4 colunas, os tipos com ISIN + data + natureza + quantidade transbordam alguns pixels.

## Propriedades configuráveis

| Propriedade | Pos. A | Pos. B | Pos. C | 006 A | 006 B | 006 C |
|---|---|---|---|---|---|---|
| `title` | "Consulta de Posições" | "Posições por situação" | "Posição de Ativos" | "Registros do IMBARQ006" | idem | idem |
| `minCols` × `minRows` | 4 × 6 | 5 × 6 | 7 × 6 | 3 × 6 | 4 × 6 | 5 × 6 |
| `colSpan` (padrão) | 5 | 6 | 8 | 4 | 5 | 6 |
| específica | `acompanhados` (**sugestão**) | `situacao` | `ordenacao`, `direcao` | `destaques` (**sugestão**) | `ordem`, `comparar` (**sugestão**) | `tipo` = "17" |

Em todas, `movimento` abre no mais recente, e o seletor do widget troca entre os 5 dias úteis guardados.

## Dados

Os dados são sintéticos, na forma da página:
- 47 ativos com tickers e ISINs no formato real e quantidades inventadas;
- os 16 tipos de registro, com os volumes observados no CER;
- registros do inspetor gerados no formato observado em cada coluna.

Os demais movimentos variam de forma determinística, para o seletor de data ter efeito. Nenhum dado de cliente real é usado.

## Em aberto

- Confirmar com quem usa o fluxo de conciliação e se o IMBARQ012 sozinho é mesmo rejeitado.
- Confirmar que tipos do IMBARQ006 merecem destaque (IMBARQ006 A).
- Confirmar os campos-chave dos tipos 33 e 34 e o significado dos códigos de natureza (IMBARQ006 C).
- Visualizador do IMBARQ012: levantar e propor quando a aba for habilitada.
