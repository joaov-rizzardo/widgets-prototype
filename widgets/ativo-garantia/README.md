# Widgets: Ativos Aceitos em Garantia

**Página de origem:** https://areadogestor-cer.b3.com.br/home/ativo-garantia
"Consulta dos limites operacionais por código de negociação."
Levantada no ambiente CER em 10/12/2026, somente leitura.

## O que a página mostra

- Uma tabela: **Categoria**, **Código (Ticker)**, **ISIN** e **Limite (Quantidade)**, a quantidade aceita em garantia.
- **1.344 ativos**: Ação 135, ADR 26, BDR 905, Debênture 103, Fundos 174, Unit 1.
- Busca por ticker ou ISIN (3 caracteres ou mais) e filtros por categoria, que combinam entre si.
- Ordenação por coluna, carregamento em blocos de 50 e "Nenhum registro encontrado" quando a busca não acha nada.
- Exportar em CSV, XLSX ou TXT: consulta atual ou base completa.
- Aviso: "Os limites são reavaliados periodicamente de forma a refletir as condições de mercado vigentes."
- "Última atualização 08/12/2026 às 19:00".

## Quem usa e para quê

Gestor ou operador da gestora que precisa saber o que pode depositar como garantia. Usos confirmados:

1. **Acompanhar os meus ativos** → proposta A.
2. **Conferir vários de uma vez** → proposta B.
3. **Explorar por categoria** → proposta C.

Os widgets **não comparam** uma quantidade do gestor com o limite; mostram só o limite (decisão do usuário).

**Fica na página completa ("Ver todos"):** a tabela completa, a busca livre, a ordenação por qualquer coluna e a exportação da consulta filtrada.

## Propostas

**Escolhida: A · Minhas garantias, com a lista da proposta B.** A versão final está em [`entrega/widgets/ativo-garantia.html`](../../entrega/widgets/ativo-garantia.html) (guia em `entrega/devs.html#ativo-garantia`). O layout e o mínimo (**3 × 6**) são os da proposta A. O título passou de "Minhas garantias" para **"Ativos Aceitos em Garantia"**, o nome da página. Da B vieram **Colar lista** (tickers ou ISINs, inclusive colunas de planilha, somados à lista do usuário) e **Copiar lista** (a tabela com os limites, pronta para colar numa planilha). O menu ⋯ ficou só com as exportações: saíram Atualizar, Configurar widget e Abrir página completa, como nos outros widgets da entrega. Também saiu o estado **Desatualizado**. A versão final tem cinco estados: **normal, colar lista, carregando, vazio e erro**.

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [proposta-a-carteira.html](proposta-a-carteira.html) | "Qual o limite dos ativos que eu uso? Algum saiu da lista?" | **3 col × 6 linhas** (332 × 464px) |
| B | [proposta-b-conferencia.html](proposta-b-conferencia.html) | "Destes ativos, quais são aceitos e até quanto?" | **4 col × 6 linhas** (448 × 464px) |
| C | [proposta-c-categorias.html](proposta-c-categorias.html) | "O que há em cada categoria e quais os maiores limites?" | **4 col × 6 linhas** (448 × 464px) |

Estados em todas: normal, carregando, vazio, erro e desatualizado. Menu ⋯: atualizar, exportar a base completa, configurar e abrir a página.

## Sugestões (não existem na página)

- A lista pessoal de ativos (A) e a conferência em lote (B), com copiar e exportar o resultado.
- A marca **Fora da lista** para um ativo sem limite publicado. A página só diz "Nenhum registro encontrado", e **não informa o motivo**.
- O aviso de **dados desatualizados**.
- A barra de distribuição por categoria e o ranking de maiores e menores (C). O ranking é em **quantidade**: não compara o valor entre ativos.

## Em aberto

- A lista de ativos de A precisaria ser salva por usuário. No protótipo ela volta ao padrão ao recarregar.
- A frequência real de atualização da base não foi confirmada.

## Propriedades

| Propriedade | Padrão | Onde |
|---|---|---|
| `title` | nome da proposta | todas |
| `minCols` / `minRows` | ver tabela acima | todas |
| `colSpan` | 6 | todas |
| `ativos` | lista de tickers | A |
| `categorias` | `[]` (todas) | C |
| `ordem` | `"maiores"` | C |
| `rows` | 10 | C |

## Dados dos protótipos

Amostra fictícia no formato da página. Os totais por categoria são os observados, mas a base contém cerca de 100 ativos: um ticker real fora da amostra aparece como "Fora da lista".
