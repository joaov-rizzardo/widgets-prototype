/* Catálogo dos widgets escolhidos: lido por apresentacao.html e devs.html.
 * A ordem do array é a ordem nas duas páginas e a posição no painel da apresentação.
 *
 * Cada widget tem, em widgets/:
 *   <id>.html   versão final (protótipo de referência, com <script src="../embed.js">)
 *   <id>.md     instruções para agentes: regras de negócio, dados, layout, comportamento, estados
 *
 * Esquema:
 * {
 *   id:          'limites-posicoes',          // nome dos arquivos em widgets/
 *   titulo:      'Limites de Posições · Ativos acompanhados',
 *   origem:      { pagina: 'Limites de Posições', url: 'https://…' },
 *   minCols: 4, minRows: 5,                   // tamanho mínimo (o painel não deixa reduzir abaixo)
 *   defaultCols: 6, defaultRows: 6,           // tamanho inicial
 *   painel:      { cols: 6, rows: 6 },        // tamanho na apresentação (opcional; padrão = default*)
 *   estados:     [{ id: 'normal', rotulo: 'Normal' }, …],   // data-v do seletor #stateSeg do widget
 * }
 */
window.CATALOGO = [
  {
    id: 'limites-posicoes',
    titulo: 'Limites de Posições · Ativos acompanhados',
    origem: { pagina: 'Limites de Posições', url: 'https://areadogestor-cer.b3.com.br/home/limites-posicoes' },
    minCols: 4, minRows: 5,
    defaultCols: 6, defaultRows: 6,
    painel: { cols: 6, rows: 6 },
    estados: [
      { id: 'normal',   rotulo: 'Normal' },
      { id: 'loading',  rotulo: 'Carregando' },
      { id: 'empty',    rotulo: 'Vazio' },
      { id: 'error',    rotulo: 'Erro' },
    ],
  },
  {
    id: 'consulta-posicoes',
    titulo: 'Consulta de Posições · Posição de Ativos',
    origem: { pagina: 'Consulta de Posições', url: 'https://areadogestor-cer.b3.com.br/home/consulta-posicoes' },
    minCols: 5, minRows: 6,
    defaultCols: 6, defaultRows: 8,
    painel: { cols: 6, rows: 8 },
    estados: [
      { id: 'normal',   rotulo: 'Normal' },
      { id: 'loading',  rotulo: 'Carregando' },
      { id: 'empty',    rotulo: 'Vazio' },
      { id: 'error',    rotulo: 'Erro' },
      { id: 'none',     rotulo: 'Sem arquivo' },
    ],
  },
  {
    id: 'eventos-corporativos',
    titulo: 'Eventos Corporativos · Tabela por Data Ex',
    origem: { pagina: 'Eventos Corporativos', url: 'https://areadogestor-cer.b3.com.br/home/eventos-corporativos' },
    minCols: 6, minRows: 7,
    defaultCols: 7, defaultRows: 7,
    painel: { cols: 12, rows: 7 },
    estados: [
      { id: 'normal',   rotulo: 'Normal' },
      { id: 'loading',  rotulo: 'Carregando' },
      { id: 'empty',    rotulo: 'Vazio' },
      { id: 'error',    rotulo: 'Erro' },
      { id: 'detail',   rotulo: 'Linha aberta' },
    ],
  },
  {
    id: 'ativo-garantia',
    titulo: 'Ativos Aceitos em Garantia',
    origem: { pagina: 'Ativos Aceitos em Garantia', url: 'https://areadogestor-cer.b3.com.br/home/ativo-garantia' },
    minCols: 3, minRows: 6,
    defaultCols: 6, defaultRows: 6,
    painel: { cols: 6, rows: 6 },
    estados: [
      { id: 'normal',   rotulo: 'Normal' },
      { id: 'paste',    rotulo: 'Colar lista' },
      { id: 'loading',  rotulo: 'Carregando' },
      { id: 'empty',    rotulo: 'Vazio' },
      { id: 'error',    rotulo: 'Erro' },
    ],
  },
  {
    id: 'consultar-isin',
    titulo: 'Consulta de ISIN',
    origem: { pagina: 'Consulta de ISIN', url: 'https://areadogestor-cer.b3.com.br/home/consultar-isin' },
    minCols: 3, minRows: 6,
    defaultCols: 6, defaultRows: 6,
    painel: { cols: 6, rows: 6 },
    estados: [
      { id: 'normal',   rotulo: 'Sem busca' },
      { id: 'lista',    rotulo: 'Busca em lista' },
      { id: 'ficha',    rotulo: 'Ficha (popup)' },
      { id: 'emissor',  rotulo: 'Por emissor' },
      { id: 'paste',    rotulo: 'Colar lista' },
      { id: 'dv',       rotulo: 'Dígito errado' },
      { id: 'loading',  rotulo: 'Carregando' },
      { id: 'empty',    rotulo: 'Vazio' },
      { id: 'error',    rotulo: 'Erro' },
    ],
  },
];

/* Título exibido acima dos widgets na apresentação. */
window.CATALOGO_PAINEL = {
  titulo: 'Meu painel',
};
