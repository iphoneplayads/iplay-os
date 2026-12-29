/* iPlay — contagem de conversão sem dado pessoal (v3, 2026-12-28)
   O que faz, e só isso:
   1) Conta clique em link wa.me e em link /agendar, por página (slug).
   2) Acrescenta "[site: <página>]" no fim da mensagem pré-preenchida do
      WhatsApp, pra origem aparecer na conversa.
   3) Acrescenta origem=<página> nos links internos /agendar — parâmetro
      PRÓPRIO, nunca utm_*: UTM de anúncio que já estiver no link ou na
      URL da página é preservado (copiado pro link se faltar, nunca
      sobrescrito), pra origem interna e anúncio coexistirem no
      agendamento gravado.
   SPA (React): página e links são recalculados a cada troca de rota
   (pushState/replaceState/popstate + MutationObserver), então header/
   footer que persistem entre rotas ganham o rótulo da página atual —
   o [site: ...] antigo é substituído, não duplicado.
   Sem cookie, sem IP, sem user-agent, sem nome/telefone.
   Instalação: <script src="/iplay-contagem.js?v=3" defer></script> antes de </body> */
(function () {
  'use strict';
  if (window.__iplayContagem) return; // nunca instala 2x
  // Mirror /site/ e /previa-home/ são cópias de preview (noindex): clique de teste lá não
  // entra na contagem nem ganha carimbo.
  if (/^\/(site|previa-home)(\/|$)/.test(location.pathname)) return;
  var ultimo = {}; // dedupe por evento (clique duplo não conta 2x)
  var agendado = false;

  function paginaAtual() {
    var p = location.pathname.toLowerCase()
      .replace(/\/index\.html$/, '/')
      .replace(/\.html$/, '')
      .replace(/\/+$/, '');
    return p || '/';
  }
  function rotuloDe(pagina) {
    if (pagina === '/') return 'home';
    return pagina.replace(/^\//, '').replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '').slice(0, 80) || 'home';
  }
  // Rótulo efetivo: em /agendar, a página de origem é a que veio no
  // parâmetro origem= (ex.: home); sem ele, o próprio "agendar".
  function rotuloAtual() {
    var pagina = paginaAtual();
    if (pagina === '/agendar') {
      var origem = new URLSearchParams(location.search).get('origem');
      if (origem && /^[a-z0-9-]{1,80}$/.test(origem)) return origem;
    }
    return rotuloDe(pagina);
  }

  function contar(evento) {
    var agora = Date.now();
    if (agora - (ultimo[evento] || 0) < 2000) return;
    ultimo[evento] = agora;
    var corpo = JSON.stringify({ e: evento, p: paginaAtual() });
    try {
      if (navigator.sendBeacon) {
        navigator.sendBeacon('/contar.php', new Blob([corpo], { type: 'text/plain' }));
      } else {
        fetch('/contar.php', { method: 'POST', body: corpo, keepalive: true });
      }
    } catch (err) { /* contagem nunca quebra o clique */ }
  }

  var CHAVES_ANUNCIO = ['utm_source', 'utm_medium', 'utm_campaign',
    'utm_content', 'utm_term', 'gclid'];

  function prepararLinks() {
    var rotulo = rotuloAtual();
    var emAgendar = paginaAtual() === '/agendar';
    var paramsPagina = new URLSearchParams(location.search);

    document.querySelectorAll('a[href*="wa.me/5521980047779"]').forEach(function (a) {
      try {
        var url = new URL(a.href);
        var texto = url.searchParams.get('text') || 'Olá! Quero orçamento de conserto de iPhone.';
        // Remove carimbo de uma rota anterior (SPA) antes de recarimbar.
        texto = texto.replace(/\s*\[site: [^\]]*\]\s*$/, '');
        url.searchParams.set('text', texto + '\n[site: ' + rotulo + ']');
        var novo = url.toString();
        if (a.href !== novo) a.href = novo;
      } catch (err) { /* link estranho fica como está */ }
    });

    document.querySelectorAll('a[href*="/agendar"]').forEach(function (a) {
      try {
        var url = new URL(a.href, location.origin);
        if (url.origin !== location.origin) return;
        if (!/\/agendar\/?$/.test(url.pathname)) return;
        // origem = página atual. Já em /agendar, não apaga a origem que
        // veio na URL: propaga a dela se o link ainda não tiver uma.
        if (!emAgendar) {
          url.searchParams.set('origem', rotulo);
        } else if (!url.searchParams.get('origem') && paramsPagina.get('origem')) {
          url.searchParams.set('origem', paramsPagina.get('origem'));
        }
        // UTM/gclid do anúncio (URL da página) viaja pro /agendar se o
        // link ainda não tiver — nunca sobrescreve o que já está no link.
        CHAVES_ANUNCIO.forEach(function (chave) {
          var valor = paramsPagina.get(chave);
          if (valor && !url.searchParams.get(chave)) {
            url.searchParams.set(chave, valor);
          }
        });
        var novo = url.toString();
        if (a.href !== novo) a.href = novo;
      } catch (err) { /* idem */ }
    });
  }

  function agendarPreparo() {
    if (agendado) return;
    agendado = true;
    // Espera o React renderizar a nova rota antes de recarimbar os links.
    requestAnimationFrame(function () {
      setTimeout(function () { agendado = false; prepararLinks(); }, 0);
    });
  }

  document.addEventListener('click', function (ev) {
    var a = ev.target.closest && ev.target.closest('a[href]');
    if (!a) return;
    if (a.href.indexOf('wa.me/5521980047779') !== -1) contar('whatsapp_click');
    else if (/\/agendar(\/|\?|#|$)/.test(a.getAttribute('href') || '') &&
             paginaAtual() !== '/agendar') contar('agendar_click');
  }, true);

  // Troca de rota SPA: React Router usa pushState/replaceState.
  ['pushState', 'replaceState'].forEach(function (metodo) {
    var original = history[metodo];
    history[metodo] = function () {
      var retorno = original.apply(this, arguments);
      agendarPreparo();
      return retorno;
    };
  });
  window.addEventListener('popstate', agendarPreparo);

  // Links que nascem depois (render tardio, modal, lista) também carimbam.
  // Só childList: mudar href não dispara o observer (sem loop).
  if (window.MutationObserver) {
    new MutationObserver(agendarPreparo)
      .observe(document.documentElement, { childList: true, subtree: true });
  }

  window.__iplayContagem = { prepararLinks: prepararLinks };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', prepararLinks);
  } else {
    prepararLinks();
  }
})();
