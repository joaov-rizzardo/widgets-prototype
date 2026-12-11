# Widget: Acessos

**Página de origem:** https://areadogestor-cer.b3.com.br/home (os cards de acesso da home)

A home mostra os acessos como cards grandes, cada um com título, descrição e um botão amarelo ACESSAR. Eles ficam em três seções. O widget reúne os oito acessos abaixo:

| Acesso | Seção na home | Destino (abre em nova aba) | Observação |
|---|---|---|---|
| Atendimento Buy Side | Seção Principal | ServiceNow (`b3uxqas.service-now.com/gestor`) | |
| B3 for Developers | Seção Principal | `developers.b3.com.br` | |
| Gestão de Acesso | Seção Principal | Portal do CAU (`portaldocau-cert.b3.com.br/identityiq`) | Tem o botão **INSTRUÇÕES**, que abre o passo a passo "Como criar e gerenciar usuários" (5 passos + manual em PDF) |
| Inteligência de Dados | Seção Principal | Neoway (`cloud.conteudo.neoway.com.br/lp-area-do-gestor`) | |
| Ofícios e Comunicados | Comunicação B3 | `b3.com.br/.../oficios-e-comunicados` | |
| Hub Balcão | Sistemas | `hubbalcao-cert.b3.com.br/bfi` | Desabilitado para o usuário observado |
| iMercado | Sistemas | `imercado-cert.b3.com.br/iMercado` | |
| Plataforma de Onboarding | Sistemas | `onboardingb3-cliente-cer.internalenv.corp/cliente` | Desabilitado para o usuário observado |

**Sem permissão:** na home, o card fica esmaecido, com o botão desabilitado. Ao passar o mouse, aparece a orientação: *"Para verificar a elegibilidade de acesso a este sistema ou solicitar permissões, entre em contato com o usuário privilegiado na sua instituição."*

## Quem usa e para quê

Qualquer usuário da gestora que use a Área do Gestor. O widget é a porta de entrada para os sistemas e serviços externos da B3.

**Perguntas-chave:**
- "Onde abro o sistema X?" Um clique na linha.
- "Qual sistema faz Y?" Por exemplo: abrir chamado, consultar API, tratar renda fixa no balcão, criar usuário. A busca responde pelo assunto.
- "Por que não consigo abrir este sistema?" O acesso fica no lugar, com cadeado e a orientação da home.
- "Como crio ou libero um usuário?" O botão Instruções do Gestão de Acesso.

**Fica na página completa ("Ver todos" → /home):** os demais cards da home (Ativos Aceitos em Garantia, Consulta de ISIN, Consulta de Posições, Eventos Corporativos, Limites de Posições, Meus Acessos Rápidos, Novidades, Plataforma BTB, Trademate etc.). Eles levam a páginas internas e terão widgets próprios.

## Proposta

O usuário escolheu só esta abordagem. As abordagens "abas por categoria" e "lista agrupada por seção" foram descartadas.

| | Arquivo | Pergunta que responde | Tamanho mínimo |
|---|---|---|---|
| A | [proposta-a-busca.html](proposta-a-busca.html) | "Qual sistema faz o que eu preciso? Abra." | **3 colunas × 6 linhas** (332 × 464px) |

### A · Busca + lista

- **Busca:** um campo filled, no estilo dos filtros da app, que filtra enquanto se digita.
  - A busca casa no início das palavras, ignorando acentos e maiúsculas. Assim, "api" encontra "APIs", mas não "Capitais".
  - Ela procura no nome, na descrição curta e em termos de assunto que não aparecem na tela (por exemplo: *chamado*, *senha*, *renda fixa*, *Portal do CAU*, *ServiceNow*).
  - Quando o resultado veio de um termo oculto, a linha mostra **"Encontrado por: senha"**, para o usuário entender por que ela apareceu.
  - Os resultados aparecem na ordem nome > descrição > termo. Entre resultados iguais, os acessos disponíveis vêm antes.
- **Teclado:**
  - **Enter** abre o primeiro resultado disponível. A dica "Enter abre …" aparece sob o campo.
  - **↓/↑** percorre a lista.
  - **Esc** limpa a busca.
- **Lista:** os acessos em ordem alfabética, uma linha por acesso. Cada linha tem ícone, nome, uma linha de descrição e ↗, e a linha inteira é clicável.
  - A descrição completa da home aparece no tooltip e é lida pelo leitor de tela.
  - Quando a lista não cabe na altura, ela para numa linha inteira e mostra "Mostrar mais N acessos".
- **Sem permissão:** escolha do usuário. O acesso fica no lugar, esmaecido, com cadeado e a etiqueta SEM ACESSO ao lado do nome. A orientação da home aparece ao passar o mouse, ao focar com o teclado ou ao clicar.
- **Instruções (Gestão de Acesso):** o passo a passo abre **dentro do card**, no lugar da lista, em vez do modal da home.
  - O texto dos 5 passos é o mesmo da home. As capturas de tela do modal ficaram de fora.
  - Embaixo há o link para o *Portal do CAU - Manual do Privilegiado (PDF, 264KB)*.
  - VOLTAR, AVANÇAR e CONCLUIR navegam entre os passos. ‹ ou Esc voltam para a lista.
- **Rodapé:** VER TODOS (→ /home) e o resumo "6 disponíveis · 2 sem acesso".
- **Por que 3 colunas:** em 3 colunas, as descrições quebram em duas linhas, mas nada é cortado. Em 2 colunas (216px), nome e descrição ficariam com menos de 130px e o campo de busca não comportaria o texto de exemplo.
- **Por que 6 linhas:** com 5 linhas, numa largura de 3 colunas, cabem só 1 ou 2 acessos antes de "Mostrar mais".

### Estados

| Estado | O que aparece |
|---|---|
| Normal | A lista completa |
| Filtrado | Busca "chamado" |
| Carregando | Skeleton das linhas |
| Vazio | Busca sem resultado, com "Limpar busca" |
| Erro | As permissões não responderam, com "Tentar novamente" |

## Propriedades (design properties)

```js
/* @widget-properties
 * title:     string  = "Acessos"
 * minCols:   3       (332px)
 * minRows:   6       (464px)
 * colSpan:   3..12   = 4
 * rows:      6..     = 9
 * acessos:   string[] = ["atendimento","developers","gestao-acesso","hub-balcao","imercado",
 *                        "inteligencia-dados","oficios","onboarding"]
 * ordem:     "alfabetica" | "manual" = "alfabetica"
 * semAcesso: "desabilitado"  (fixo)
 */
```

## Regras de dados

- **Fonte dos dados:** títulos, descrições, destinos, a mensagem de sem permissão e o texto das instruções foram copiados da home em CER (09/12/2026).
- **Descrição curta:** é uma versão de uma linha, derivada da descrição original. O texto original continua no tooltip e no leitor de tela.
- **Permissões:** são as do usuário logado. O protótipo simula as permissões observadas, com Hub Balcão e Plataforma de Onboarding sem acesso.
- **Tooltip:** usa o cinza-escuro do tooltip da home, que não está na paleta §2.1.

## Sugestões (não existem na home hoje)

- **Termos de busca por assunto** (`chaves`): precisam ser mantidos junto com o cadastro de cada card.
- **Escolher quais acessos aparecem** (`acessos`, no "Configurar widget"): a home sempre mostra todos.
- **Instruções dentro do card:** a home usa um modal com capturas de tela.

## Pontos em aberto

- Confirmar se o widget deve incluir os outros sistemas externos da home: Plataforma BTB e Trademate. O Trademate tem os botões Manual e Instalador, e não ACESSAR.
- Confirmar se a lista e a regra de permissão vêm de um serviço, que é o que justifica o estado de erro, ou se são estáticas.
