# Widgets: Consulta de ISIN

**Página de origem:** https://areadogestor-cer.b3.com.br/home/consultar-isin
"Pesquisa de informações de ISIN. A consulta retorna somente ISINs com status ativo."
Levantada no ambiente CER em 10/12/2026, somente leitura.

## O que a página mostra

- **Filtros** ("Utilize um ou mais filtros para localizar o ISIN desejado"), que combinam entre si:
  - **Código ISIN**: 3 a 12 caracteres (busca por trecho).
  - **Nome do Emissor**: 3 a 40 caracteres.
  - **CNPJ do Emissor**: 14 dígitos.
  - **Código Emissor**: exatamente 4 caracteres (ex.: B3SA).
  - Seis listas: **Indexador** (19 opções, de Contrato Futuro Taxa DI a Taxa TMS), **Tipo de Emissão** (Doméstica, Internacional),
    **Categoria de Ativo** (Direitos, Estratégia, Financiamento, Futuro, Instrumento Referencial, Opções, Opções de Balcão, Outros,
    Renda Fixa, Renda Variável, Swap, Termo, Veículos de Investimento Coletivo), **Tipo de Fundo** (Aberto, Fechado),
    **Tipo de Vencimento** (Perpétuo, Perpétuo com Opção de Resgate, Plano de Amortização, Plano de Amortização com Resgate
    Antecipado, Resgate Antecipado, Vencimento Fixo) e **Frequência de Juros** (Anual, Bianual, Mensal, Outros, Semanal, Semestral, Trimestral).
- **PESQUISAR**, **LIMPAR FILTROS** e **EXPORTAR** (CSV, XLSX ou TXT; consulta atual ou base completa).
- Antes de pesquisar, a página não mostra resultado nenhum.
- **Tabela** com 33 colunas, thead navy, ordenação por coluna, carregamento em blocos de 50 e um modal
  **"Personalizar colunas da tabela"** (escolher e ordenar colunas; mínimo de cinco). As colunas: Código ISIN, Nome do Emissor, CNPJ do Emissor,
  Ação Sofrida, Emissor, Código CFI, Data Emissão, Taxa Juros (%), Valor Nominal (R$), Preço Exercício (R$), Indexador,
  Percentual Indexador (%), Código CETIP, Tipo Ativo, Código Categoria, Código Espécie, Número Emissão, Número Série, Tipo Emissão,
  Tipo Ativo Objeto, Tipo Entrega, Tipo Fundo, Tipo Juros, Tipo Mercado, Status ISIN, Tipo Política de Investimento do Fundo,
  Tipo Vencimento, Tipo Política de Distribuição de Fundos, Tipo Forma, Tipo Estilo Opção, Número de Série de Opção,
  Código Frequência de Juros, Data Primeiro Pagamento de Juros.
- O código ISIN da linha tem cor de link, mas **não abre detalhe**. Para ver um ISIN inteiro, é preciso rolar as 33 colunas na horizontal.
- A maior parte dos campos vem vazia (`-`) conforme o tipo do ativo. Exemplo real: BRPETRACNPR6 tem 11 de 33 campos preenchidos.
- "Última atualização 10/12/2026 às 08:31".
- **Lentidão observada:** a busca só por Código Emissor (PETR) **expirou com erro 504** duas vezes. A busca pelo ISIN completo respondeu, mas demorou uns 20 segundos.

## Quem usa e para quê

Gestor, operador ou backoffice da gestora que recebe um código ISIN (numa boleta, num e-mail, num arquivo) e precisa saber o que ele é.
Perguntas que um widget deve responder em segundos:

1. **"O que é este ISIN?"**: emissor, categoria, espécie e as condições (indexador, taxa, preço de exercício). Proposta **A**.
2. **"Quais ISINs ativos este emissor tem?"**: ações, debêntures, opções, separados por categoria. Proposta **B**.
3. **"Esta lista de ISINs está certa?"**: quais estão ativos, quais não aparecem, quais foram digitados errado. Proposta **C**.

**Fica na página completa ("Ver todos"):** os filtros por indexador, tipo de emissão, tipo de fundo, vencimento e frequência de juros;
a tabela com as 33 colunas e a personalização de colunas; a ordenação; a exportação da consulta ou da base completa.

## Propostas

**Escolhida: A**, com busca por ISIN, emissor ou código CETIP, um por vez ou em lista, a ficha num popup e, sem busca, todos os ISINs de 50 em 50. Versão final em
[entrega/widgets/consultar-isin.html](../../entrega/widgets/consultar-isin.html) (mínimo 3 × 6).

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [proposta-a-ficha.html](proposta-a-ficha.html) | "O que é este ISIN?" | **3 col × 7 linhas** (332 × 544px) |
| B | [proposta-b-emissor.html](proposta-b-emissor.html) | "Quais ISINs ativos este emissor tem?" | **4 col × 6 linhas** (448 × 464px) |
| C | [proposta-c-conferir.html](proposta-c-conferir.html) | "Quais destes ISINs estão ativos?" | **5 col × 6 linhas** (564 × 464px) |

- **A · Ficha do ISIN.** Campo Código ISIN (mesmo limite de 3 a 12 caracteres). Com um trecho, lista os ISINs que o contêm;
  com o código completo, confirma "ISIN válido e ativo" e abre a **ficha**. No topo, um bloco de identificação traz o código grande
  com botão copiar, o emissor (nome, código, CNPJ), a categoria e a espécie, e **dois dados que definem o ativo**: Remuneração e
  Valor Nominal numa renda fixa, Preço Exercício e Estilo numa opção, Código CFI e Forma numa ação. Abaixo vêm os demais campos
  **preenchidos**, em grupos (Identificação, Emissão, Remuneração, Opção, Fundo), como uma ficha técnica: rótulo à esquerda e valor
  à direita, com os rótulos exatos da tabela e sem repetir o que já está no topo. Os vazios são omitidos; o rodapé diz quantos
  campos estão preenchidos ("11 de 33 campos preenchidos"). Sem busca, mostra os consultados recentemente.
  Precisa de **7 linhas**: em 3 colunas, o bloco de identificação e a busca ocupam quase toda a altura de 6.
- **B · Por emissor.** Um campo que aceita **código do emissor, nome ou CNPJ** e diz qual reconheceu, com as regras de cada filtro da página.
  Mostra o emissor (nome, código, CNPJ, total de ISINs ativos), filtro por **categoria** (chips com contagem) e a lista agrupada por categoria.
  Cada linha traz o dado que diferencia o ISIN dos irmãos: `IPCA + 5,9113%` numa debênture, `R$ 38,50` numa opção, o CFI numa ação.
  A linha abre os campos principais sem sair do painel. Se o nome casa com vários emissores, a lista de emissores aparece antes.
  O estado de **erro** trata o timeout observado e sugere buscar pelo código ou pelo CNPJ.
- **C · Conferir lista.** Área para colar vários códigos (linha, vírgula, ponto e vírgula), contagem e repetidos antes de conferir,
  e uma tabela com três colunas: Código ISIN, Emissor e espécie, Situação. **Ativo** (verde `#008750`), **Não encontrado** (laranja `#cc4400`:
  "inativo ou inexistente na base", porque a consulta só retorna ativos) e **Inválido** (contorno laranja: tamanho, formato ou dígito verificador,
  com o motivo). Chips filtram por situação; por padrão as pendências vêm primeiro.
  Cabeçalho da tabela na versão compacta (`--gs-bg-subtle`, 11px uppercase), e não navy, para não pesar ao lado de outros widgets e porque o widget já tem um campo e chips acima da tabela.

Estados em todas: normal, filtrado, carregando (skeleton no formato do conteúdo), vazio, erro e desatualizado.
Mais os específicos: A, sem busca e dígito errado; B, vários emissores; C, sem pendências.
Menu ⋯: atualizar, exportar (abre a página), configurar e abrir a página. Em C: copiar resultado.

## Sugestões (não existem na página)

- **Ficha** de um ISIN só com os campos preenchidos, agrupados (A). A página só tem a linha da tabela.
- **Conferência do dígito verificador** (ISO 6166) antes de consultar, com o dígito esperado (A e C). A página só valida o tamanho.
- **Consultados recentemente** (A), salvos por usuário.
- **Campo único de emissor** que reconhece código, nome ou CNPJ (B). Na página são três campos.
- **Agrupamento por categoria** e o **dado que distingue** cada ISIN na linha (B): é um resumo de Indexador, Percentual Indexador e
  Taxa Juros, ou de Preço Exercício, ou do Código CFI. Não é um campo novo.
- **Conferência em lote** (C). A página consulta um código ou trecho por vez. Cada código seria uma consulta ao mesmo serviço;
  o limite de 50 por vez é proposta.
- O aviso de **dados desatualizados**.

## Em aberto

- Os valores possíveis de **Status ISIN**, **Tipo Juros**, **Tipo Mercado**, **Tipo Entrega** e das políticas de fundo não foram levantados.
  Só foram observados "Isin Novo" (Status ISIN), "Alterado" (Ação Sofrida), "Preferenciais" (Código Espécie) e "Nominativo" (Tipo Forma).
  Os demais valores dos protótipos são suposições plausíveis.
- A busca por Código ISIN é por trecho, mas não foi confirmado se o trecho casa no início ou em qualquer posição. Os protótipos usam qualquer posição.
- Não há campo de data de vencimento na tabela (só Tipo Vencimento). Por isso nenhum widget mostra o vencimento.
- O desempenho da consulta (504 no CER) pesa mais em B e C, que fazem buscas largas ou várias buscas.

## Propriedades

| Propriedade | Padrão | Onde |
|---|---|---|
| `title` | nome da proposta | todas |
| `minCols` / `minRows` | ver tabela acima | todas |
| `colSpan` | 4 (A), 5 (B), 6 (C) | todas |
| `isin` | `""` (mostra os recentes) | A |
| `recentes` | 5 | A |
| `grupos` | todos | A |
| `validarDV` | `true` | A |
| `emissor` | `"PETR"` | B |
| `categoria` | `"todas"` | B |
| `ordem` | `"categoria"` (B) / `"situacao"` (C) | B, C |
| `lista` | `""` | C |
| `maxCodigos` | 50 | C |

## Dados dos protótipos

Fictícios, no formato da página: 23 ISINs de 6 emissores. Os quatro emissores listados (Petrobras, Vale, B3 e Itaú Unibanco)
são companhias abertas, com nome e CNPJ públicos. A securitizadora e o fundo imobiliário são inventados. Os códigos ISIN seguem o padrão
brasileiro (BR + emissor + tipo) e os **dígitos verificadores são calculados**, então um código digitado errado é detectado como no mundo real.
Só BRPETRACNPR6 e seus 11 campos preenchidos foram copiados da página.
