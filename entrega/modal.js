/* Popup de widget em tela cheia (apresentacao.html e devs.html).
 *
 * Cada widget roda num <iframe>, e um popup aberto lá dentro ficaria preso à área do card. Em vez de abrir o
 * popup, o widget incorporado avisa esta página:
 *   parent.postMessage({ type: 'widget:modal', query: 'ficha=BRPETRACNPR6' }, '*')
 *
 * Aqui o mesmo widget é aberto num <iframe> transparente sobre a tela toda (?embed&<query>), mostrando só o popup.
 * Ao fechar, ele envia { type: 'widget:modal-close' } e o widget de origem recebe
 * { type: 'widget:modal-closed' } para devolver o foco ao item que abriu o popup.
 */
(function () {
  var aberto = null;
  function fechar() {
    if (!aberto) return;
    aberto.camada.remove();
    document.documentElement.style.overflow = '';
    document.body.style.paddingRight = '';
    aberto.origem.focus();
    aberto.origem.contentWindow.postMessage({ type: 'widget:modal-closed' }, '*');
    aberto = null;
  }
  window.addEventListener('message', function (e) {
    var tipo = e.data && e.data.type;
    if (tipo === 'widget:modal-close' && aberto && e.source === aberto.camada.contentWindow) return fechar();
    if (tipo !== 'widget:modal' || aberto) return;
    var origem = [].find.call(document.querySelectorAll('iframe'), function (f) { return f.contentWindow === e.source; });
    if (!origem) return;
    var camada = document.createElement('iframe');
    camada.title = origem.title + ': popup';
    camada.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1000;background:transparent';
    camada.src = origem.getAttribute('src').split('?')[0] + '?embed&' + e.data.query;
    camada.addEventListener('load', function () { camada.focus(); });
    document.body.style.paddingRight = (innerWidth - document.documentElement.clientWidth) + 'px';
    document.documentElement.style.overflow = 'hidden';
    document.body.appendChild(camada);
    aberto = { camada: camada, origem: origem };
  });
})();
