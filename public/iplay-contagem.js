/* iPlay — contagem de conversão sem dado pessoal (v1, 2026-12-28)
   O que faz, e só isso:
   1) Conta clique em link wa.me e em link /agendar, por página (slug).
   2) Acrescenta "[site: <página>]" no fim da mensagem pré-preenchida do
      WhatsApp, pra origem aparecer na conversa.
   3) Acrescenta utm_source/medium/campaign=<página> nos links internos
      /agendar (sem sobrescrever UTM de anúncio), pra origem cair no
      agendamento que o site já grava.
   Sem cookie, sem IP, sem user-agent, sem nome/telefone. ~1,5 KB.
   Instalação: <script src="/iplay-contagem.js" defer></script> antes de </body> */
(function () {
  'use strict';
  var pagina = location.pathname.replace(/\/+$/, '') || '/';
  var rotulo = pagina === '/' ? 'home' : pagina.replace(/^\//, '').replace(/\//g, '-');
  var ultimo = 0;

  function contar(evento) {
    var agora = Date.now();
    if (agora - ultimo < 2000) return; // clique duplo não conta 2x
    ultimo = agora;
    var corpo = JSON.stringify({ e: evento, p: pagina });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/contar.php', new Blob([corpo], { type: 'text/plain' }));
      } else {
        fetch('/contar.php', { method: 'POST', body: corpo, keepalive: true });
      }
    } catch (err) { /* contagem nunca quebra o clique */ }
  }

  function prepararLinks() {
    document.querySelectorAll('a[href*="wa.me/5521980047779"]').forEach(function (a) {
      try {
        var url = new URL(a.href);
        var texto = url.searchParams.get('text') || 'Olá! Quero orçamento de conserto de iPhone.';
        if (texto.indexOf('[site:') === -1) {
          url.searchParams.set('text', texto + '\n[site: ' + rotulo + ']');
          a.href = url.toString();
        }
      } catch (err) { /* link estranho fica como está */ }
    });
    document.querySelectorAll('a[href*="/agendar"]').forEach(function (a) {
      try {
        var url = new URL(a.href, location.origin);
        if (url.origin !== location.origin) return;
        if (!url.searchParams.get('utm_source')) {
          url.searchParams.set('utm_source', 'site');
          url.searchParams.set('utm_medium', 'pagina-interna');
          url.searchParams.set('utm_campaign', rotulo);
          a.href = url.toString();
        }
      } catch (err) { /* idem */ }
    });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    if (a.href.indexOf('wa.me/5521980047779') !== -1) contar('whatsapp_click');
    else if (/\/agendar(\/|\?|#|$)/.test(a.getAttribute('href') || '')) contar('agendar_click');
  }, true);

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', prepararLinks);
  } else {
    prepararLinks();
  }
})();
