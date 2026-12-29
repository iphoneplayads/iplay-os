import { renderToStaticMarkup } from 'react-dom/server';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '@/auth/AuthContext';
import { ToastProvider } from '@/components/ui/Toast';
import { PublicLayout } from '@/components/layout/Layout';
import { HomePage, HOME_FAQ_ITEMS } from '@/pages/public/HomePage';
import { ConsertoIphonePage, FAQ as consertoFaq } from '@/pages/seo/ConsertoIphonePage';
import { TrocaBateriaIphonePage, FAQ as bateriaFaq } from '@/pages/seo/TrocaBateriaIphonePage';
import { TrocaTelaIphonePage, FAQ as trocaTelaFaq } from '@/pages/seo/TrocaTelaIphonePage';
import { TrocaVidroIphonePage, FAQ as trocaVidroFaq } from '@/pages/seo/TrocaVidroIphonePage';
import { VidroTraseiroIphonePage, FAQ as vidroTraseiroPageFaq } from '@/pages/seo/VidroTraseiroIphonePage';
import { OutrosDefeitosIphonePage } from '@/pages/seo/OutrosDefeitosIphonePage';
import { OrientacoesHubPage } from '@/pages/seo/OrientacoesHubPage';
import { OrientacaoTelaPage } from '@/pages/seo/OrientacaoTelaPage';
import { OrientacaoBateriaPage } from '@/pages/seo/OrientacaoBateriaPage';
import { OrientacaoDeliveryPage } from '@/pages/seo/OrientacaoDeliveryPage';
import { OrientacaoGuiaPage, FAQ as guiaFaq } from '@/pages/seo/OrientacaoGuiaPage';
import { OrientacaoMesmoDiaPage, FAQ as mesmoDiaFaq } from '@/pages/seo/OrientacaoMesmoDiaPage';
import { OrientacaoVidroTraseiroPage, FAQ as vidroTraseiroFaq } from '@/pages/seo/OrientacaoVidroTraseiroPage';
import { OrientacaoVidroTraseiroTrincadoPage } from '@/pages/seo/OrientacaoVidroTraseiroTrincadoPage';
import { FAQ_BATERIA_13, FAQ_TELA_BARRA, FAQ_VIDRO14_ZONA_SUL, TrocaBateria13RioPage, TrocaTelaBarraPage, VidroTraseiro14ZonaSulPage } from '@/pages/seo/OrientacoesLongtailPages';
import { PrivacidadePage, SobrePage } from '@/pages/seo/SobrePrivacidadePages';
import { SEO_ROUTES, type SeoRouteMeta } from '@/seo/routes';
import { bateriaSchemas, consertoSchemas, homeSchemas, orientacaoSchemas, orientacoesHubSchemas, servicePageSchemas, simplePageSchemas, trocaTelaSchemas, vidroSchemas, vidroTraseiroSchemas } from '@/seo/schemas';

/**
 * Entry do prerender (Node, sem DOM, sem rede, sem Supabase).
 * Renderiza SOMENTE conteúdo estático: efeitos (useEffect) não executam no
 * renderToStaticMarkup, então seletores/preços hidratam no cliente.
 * Páginas devem manter a fase de render livre de window/document/fetch.
 *
 * P0 (2026-12-06): o FAQPage do schema usa o MESMO FAQ visível da página
 * (fonte única — os arrays FAQ exportados por cada página).
 */

export interface PrerenderTarget {
  routeId: 'home' | 'conserto' | 'trocaTela' | 'trocaBateria' | 'trocaVidro' | 'vidroTraseiro' | 'outrosDefeitos' | 'orientacoes' | 'orientacaoTela' | 'orientacaoBateria' | 'orientacaoDelivery' | 'orientacaoGuia' | 'orientacaoMesmoDia' | 'orientacaoVidroTraseiro' | 'orientacaoVidroTraseiroTrincado' | 'longtailTelaBarra' | 'longtailBateria13' | 'longtailVidro14ZonaSul' | 'sobre' | 'privacidade';
  meta: SeoRouteMeta;
  outFile: string;
}

export const PRERENDER_TARGETS: PrerenderTarget[] = [
  { routeId: 'home', meta: SEO_ROUTES.home, outFile: 'index.html' },
  { routeId: 'conserto', meta: SEO_ROUTES.conserto, outFile: 'conserto-iphone/index.html' },
  { routeId: 'trocaTela', meta: SEO_ROUTES.trocaTela, outFile: 'troca-tela-iphone/index.html' },
  { routeId: 'trocaBateria', meta: SEO_ROUTES.trocaBateria, outFile: 'troca-bateria-iphone/index.html' },
  { routeId: 'trocaVidro', meta: SEO_ROUTES.trocaVidro, outFile: 'troca-vidro-iphone/index.html' },
  { routeId: 'vidroTraseiro', meta: SEO_ROUTES.vidroTraseiro, outFile: 'vidro-traseiro-iphone/index.html' },
  { routeId: 'outrosDefeitos', meta: SEO_ROUTES.outrosDefeitos, outFile: 'outros-defeitos-iphone/index.html' },
  { routeId: 'orientacoes', meta: SEO_ROUTES.orientacoes, outFile: 'orientacoes/index.html' },
  { routeId: 'orientacaoTela', meta: SEO_ROUTES.orientacaoTela, outFile: 'orientacoes/tela-premium-pro-remanufaturada/index.html' },
  { routeId: 'orientacaoBateria', meta: SEO_ROUTES.orientacaoBateria, outFile: 'orientacoes/bateria-descarregando-rapido/index.html' },
  { routeId: 'orientacaoDelivery', meta: SEO_ROUTES.orientacaoDelivery, outFile: 'orientacoes/assistencia-delivery-rj/index.html' },
  { routeId: 'orientacaoGuia', meta: SEO_ROUTES.orientacaoGuia, outFile: 'orientacoes/assistencia-tecnica-iphone-rj-guia/index.html' },
  { routeId: 'orientacaoMesmoDia', meta: SEO_ROUTES.orientacaoMesmoDia, outFile: 'orientacoes/conserto-iphone-delivery-mesmo-dia-rj/index.html' },
  { routeId: 'orientacaoVidroTraseiro', meta: SEO_ROUTES.orientacaoVidroTraseiro, outFile: 'orientacoes/vidro-traseiro-ou-carcaca-iphone/index.html' },
  { routeId: 'orientacaoVidroTraseiroTrincado', meta: SEO_ROUTES.orientacaoVidroTraseiroTrincado, outFile: 'orientacoes/vidro-traseiro-trincado-cuidados/index.html' },
  { routeId: 'longtailTelaBarra', meta: SEO_ROUTES.longtailTelaBarra, outFile: 'orientacoes/troca-tela-iphone-barra-da-tijuca/index.html' },
  { routeId: 'longtailBateria13', meta: SEO_ROUTES.longtailBateria13, outFile: 'orientacoes/troca-bateria-iphone-13-rio/index.html' },
  { routeId: 'longtailVidro14ZonaSul', meta: SEO_ROUTES.longtailVidro14ZonaSul, outFile: 'orientacoes/vidro-traseiro-iphone-14-zona-sul/index.html' },
  { routeId: 'sobre', meta: SEO_ROUTES.sobre, outFile: 'sobre/index.html' },
  { routeId: 'privacidade', meta: SEO_ROUTES.privacidade, outFile: 'politica-de-privacidade/index.html' },
];

const PAGE_BY_ROUTE = {
  home: HomePage,
  conserto: ConsertoIphonePage,
  trocaTela: TrocaTelaIphonePage,
  trocaBateria: TrocaBateriaIphonePage,
  trocaVidro: TrocaVidroIphonePage,
  vidroTraseiro: VidroTraseiroIphonePage,
  outrosDefeitos: OutrosDefeitosIphonePage,
  orientacoes: OrientacoesHubPage,
  orientacaoTela: OrientacaoTelaPage,
  orientacaoBateria: OrientacaoBateriaPage,
  orientacaoDelivery: OrientacaoDeliveryPage,
  orientacaoGuia: OrientacaoGuiaPage,
  orientacaoMesmoDia: OrientacaoMesmoDiaPage,
  orientacaoVidroTraseiro: OrientacaoVidroTraseiroPage,
  orientacaoVidroTraseiroTrincado: OrientacaoVidroTraseiroTrincadoPage,
  longtailTelaBarra: TrocaTelaBarraPage,
  longtailBateria13: TrocaBateria13RioPage,
  longtailVidro14ZonaSul: VidroTraseiro14ZonaSulPage,
  sobre: SobrePage,
  privacidade: PrivacidadePage,
} as const;

/** Meta do /agendar para o shell estático gerado no prerender (noindex). */
export const AGENDAR_META = SEO_ROUTES.agendar;

export function renderTargetBody(routeId: PrerenderTarget['routeId']): string {
  const Page = PAGE_BY_ROUTE[routeId];
  // Mesma composição do App (providers inclusos): o primeiro render do
  // cliente precisa ser estruturalmente idêntico para hidratar sem mismatch.
  // ToastProvider renderiza um container vazio determinístico; AuthProvider
  // só toca browser/rede em useEffect (não executa no SSR).
  return renderToStaticMarkup(
    <MemoryRouter initialEntries={['/']}>
      <AuthProvider>
        <ToastProvider>
          <PublicLayout wide>
            <Page />
          </PublicLayout>
        </ToastProvider>
      </AuthProvider>
    </MemoryRouter>,
  );
}

export function targetSchemas(routeId: PrerenderTarget['routeId'], siteUrl?: string): Array<Record<string, unknown>> {
  const meta = SEO_ROUTES[routeId];
  if (routeId === 'home') return homeSchemas(meta, siteUrl, HOME_FAQ_ITEMS);
  if (routeId === 'conserto') return consertoSchemas(meta, siteUrl, consertoFaq);
  if (routeId === 'trocaTela') return trocaTelaSchemas(meta, siteUrl, trocaTelaFaq);
  if (routeId === 'trocaBateria') return bateriaSchemas(meta, siteUrl, bateriaFaq);
  if (routeId === 'trocaVidro') return vidroSchemas(meta, siteUrl, trocaVidroFaq);
  if (routeId === 'outrosDefeitos')
    return servicePageSchemas('Outros defeitos de iPhone', '/outros-defeitos-iphone/', 'Outros defeitos', meta, siteUrl);
  if (routeId === 'orientacoes') return orientacoesHubSchemas(meta, siteUrl);
  if (routeId === 'orientacaoTela')
    return orientacaoSchemas('/orientacoes/tela-premium-pro-remanufaturada/', 'Tela Premium, Pro e Original', meta, siteUrl);
  if (routeId === 'orientacaoBateria')
    return orientacaoSchemas('/orientacoes/bateria-descarregando-rapido/', 'Bateria descarregando rápido', meta, siteUrl);
  if (routeId === 'orientacaoDelivery')
    return orientacaoSchemas('/orientacoes/assistencia-delivery-rj/', 'Assistência delivery no RJ', meta, siteUrl);
  if (routeId === 'orientacaoGuia')
    return orientacaoSchemas('/orientacoes/assistencia-tecnica-iphone-rj-guia/', 'Como escolher assistência', meta, siteUrl, guiaFaq);
  if (routeId === 'orientacaoMesmoDia')
    return orientacaoSchemas('/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/', 'Conserto delivery no mesmo dia', meta, siteUrl, mesmoDiaFaq);
  if (routeId === 'orientacaoVidroTraseiro')
    return orientacaoSchemas('/orientacoes/vidro-traseiro-ou-carcaca-iphone/', 'Vidro traseiro ou carcaça', meta, siteUrl, vidroTraseiroFaq);
  if (routeId === 'orientacaoVidroTraseiroTrincado')
    return orientacaoSchemas('/orientacoes/vidro-traseiro-trincado-cuidados/', 'Vidro traseiro trincado', meta, siteUrl);
  if (routeId === 'longtailTelaBarra')
    return orientacaoSchemas('/orientacoes/troca-tela-iphone-barra-da-tijuca/', 'Troca de tela na Barra da Tijuca', meta, siteUrl, FAQ_TELA_BARRA);
  if (routeId === 'longtailBateria13')
    return orientacaoSchemas('/orientacoes/troca-bateria-iphone-13-rio/', 'Bateria do iPhone 13 no Rio', meta, siteUrl, FAQ_BATERIA_13);
  if (routeId === 'longtailVidro14ZonaSul')
    return orientacaoSchemas('/orientacoes/vidro-traseiro-iphone-14-zona-sul/', 'Vidro traseiro iPhone 14 na Zona Sul', meta, siteUrl, FAQ_VIDRO14_ZONA_SUL);
  if (routeId === 'sobre') return simplePageSchemas('/sobre/', 'Sobre a iPlay', meta, siteUrl);
  if (routeId === 'privacidade')
    return simplePageSchemas('/politica-de-privacidade/', 'Política de privacidade', meta, siteUrl);
  return vidroTraseiroSchemas(meta, siteUrl, vidroTraseiroPageFaq);
}
