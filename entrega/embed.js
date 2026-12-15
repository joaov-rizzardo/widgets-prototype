/* Modo incorporado dos widgets finais (entrega/widgets/*.html).
 *
 * Cada widget final é a cópia da proposta escolhida, com esta linha logo antes de </head> (assim a
 * demonstração já nasce escondida e não pisca ao carregar):
 *   <script src="../embed.js"></script>
 *
 * Aberto normalmente, o arquivo continua igual à proposta (com o slider, os estados e a comparação).
 * Com ?embed na URL, esconde a demonstração e mostra só o card, para ser usado num <iframe>:
 *   widgets/limites-posicoes.html?embed&cols=7&rows=6&state=normal
 *
 *   cols   largura em colunas do grid (mín. = minCols do widget, máx. 12)
 *   rows   altura em linhas de 80px
 *   state  um dos data-v do seletor de estados da proposta (#stateSeg): normal, loading, empty, error…
 *
 * A página que incorpora pode mudar esses valores sem recarregar:
 *   iframe.contentWindow.postMessage({ type: 'widget:set', cols: 9, rows: 6, state: 'empty' }, '*')
 *
 * Popup: o widget incorporado pede à página que o abra em tela cheia (widget:modal, ver modal.js).
 *
 * Depende do harness padrão das propostas: #span, #rows (opcional), #stateSeg, .stage-wrap, .grid12, #main.
 */
(function () {
  var params = new URLSearchParams(location.search);
  if (!params.has('embed')) return;

  var css = document.createElement('style');
  css.textContent =
    '.app-top,.demo-head,.demo-controls,.compare{display:none!important}' +
    'html,body{background:transparent!important;overflow:hidden}' +
    '.stage-wrap{padding:0!important;overflow:visible!important}' +
    '.grid12{width:auto!important}.grid12::before{display:none!important}' +
    '#main{transition:none!important}' +
    'html:not(.is-ready) body{visibility:hidden}';
  document.head.appendChild(css);
  document.documentElement.classList.add('is-embed');

  function set(o) {
    if (o.cols != null) {
      var span = document.getElementById('span');
      if (span) { span.value = o.cols; span.dispatchEvent(new Event('input', { bubbles: true })); }
    }
    if (o.rows != null) {
      var rows = document.getElementById('rows');
      if (rows) { rows.value = o.rows; rows.dispatchEvent(new Event('input', { bubbles: true })); }
      else { document.documentElement.style.setProperty('--rows', o.rows); window.dispatchEvent(new Event('resize')); }
    }
    if (o.state) {
      var b = document.querySelector('#stateSeg [data-v="' + o.state + '"]');
      if (b && b.getAttribute('aria-pressed') !== 'true') b.click();
    }
  }

  function boot() {
    window.EMBED_BOOT = true;   /* estado vindo da URL, e não de uma ação do usuário */
    set({ cols: params.get('cols'), rows: params.get('rows'), state: params.get('state') });
    window.EMBED_BOOT = false;
    document.documentElement.classList.add('is-ready');
    parent.postMessage({ type: 'widget:ready', href: location.pathname.split('/').pop() }, '*');
  }

  window.addEventListener('message', function (e) {
    if (e.data && e.data.type === 'widget:set') set(e.data);
  });

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
