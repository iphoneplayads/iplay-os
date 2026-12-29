import { SEO_CONFIG } from './config';
import { SCREEN_CAMPAIGN_PRICES, SCREEN_PIX_MAX, SCREEN_PIX_MIN } from '@/data/prices/screen-campaign';

/**
 * Dados estruturados — P0 SEO/GEO (2026-12-06) + Etapa 5 (2026-12-28).
 *
 * Cadastro ÚNICO da empresa (anexo etapa5-dados-da-empresa.json do plano),
 * incluído em todas as páginas e referenciado pelo @id
 * (provider/publisher/author = { "@id": LOCAL_BUSINESS_ID }).
 * Sem aggregateRating no schema: a nota 4,8 continua visível na página,
 * com link para o Google. Sem endereço público (decisão do dono,
 * 2026-12-05 — delivery, sem loja física; só areaServed).
 * BreadcrumbList: item com URL completa em todas as posições, MENOS na
 * última (página atual), conforme a recomendação do Google.
 * Guias em /orientacoes/ são Article (não Service), autor = a própria
 * iPlay pelo @id (nenhum autor pessoa inventado) e datas reais do
 * histórico do repositório (ARTICLE_DATES).
 */

export const LOCAL_BUSINESS_ID = 'https://iplayrio.com.br/#localbusiness';
export const SITE_URL = 'https://iplayrio.com.br';

/** Base para URLs absolutas do schema (domínio canônico oficial). */
function baseUrl(siteUrl?: string): string {
  return (siteUrl ?? SEO_CONFIG.siteUrl ?? SITE_URL).replace(/\/+$/, '');
}

export function localBusinessSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: 'iPlay - Conserto de iPhone RJ',
    alternateName: 'iPlay',
    url: 'https://iplayrio.com.br/',
    logo: 'https://iplayrio.com.br/brand/logo-iplay.png',
    image: 'https://iplayrio.com.br/brand/og-iplay.png',
    telephone: '+55-21-98004-7779',
    taxID: '23.683.100/0001-65',
    foundingDate: '2016',
    priceRange: 'R$ 247 - R$ 2.560',
    areaServed: [
      { '@type': 'City', name: 'Rio de Janeiro' },
      { '@type': 'Place', name: 'Zona Sul, Rio de Janeiro' },
      { '@type': 'Place', name: 'Barra da Tijuca, Rio de Janeiro' },
      { '@type': 'Place', name: 'Recreio dos Bandeirantes, Rio de Janeiro' },
      { '@type': 'Place', name: 'Jacarepaguá, Rio de Janeiro' },
      { '@type': 'Place', name: 'Centro, Rio de Janeiro' },
      { '@type': 'Place', name: 'Grande Tijuca, Rio de Janeiro' },
      { '@type': 'Place', name: 'Grande Méier, Rio de Janeiro' },
    ],
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    sameAs: [
      'https://www.instagram.com/iplay.rio/',
      'https://www.tiktok.com/@iphoneplayrj',
      'https://www.facebook.com/iphoneplayrj',
      'https://www.google.com/maps/search/?api=1&query=iPlay+-+Conserto+de+IPhone+RJ&query_place_id=ChIJhY-AeE59mQARitw09z5yJ1Y',
    ],
  };
}

/**
 * WebSite — o site como entidade, publicado pelo cadastro único
 * da empresa (@id). Sem SearchAction: não existe busca interna.
 */
export function webSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://iplayrio.com.br/#website',
    name: 'iPlay',
    url: 'https://iplayrio.com.br/',
    inLanguage: 'pt-BR',
    publisher: { '@id': LOCAL_BUSINESS_ID },
  };
}

/** WebPage: espelha a página real (título, URL, descrição). */
export function webPageSchema(input: { name: string; url?: string; description: string }): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: input.name,
    description: input.description,
    inLanguage: 'pt-BR',
  };
  if (input.url) schema.url = input.url;
  return schema;
}

/**
 * Service: descreve o serviço oferecido. O provider é só a referência
 * ao cadastro único da empresa pelo @id (a entidade completa vai no
 * mesmo documento).
 */
export function serviceSchema(input: {
  name: string;
  url?: string;
  description: string;
}): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: input.name,
    description: input.description,
    provider: { '@id': LOCAL_BUSINESS_ID },
    areaServed: { '@type': 'City', name: `${SEO_CONFIG.city}/${SEO_CONFIG.region}` },
  };
  if (input.url) schema.url = input.url;
  return schema;
}

/** FAQPage — só usar com o MESMO FAQ visível na página. */
export function faqPageSchema(items: Array<{ q: string; a: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: { '@type': 'Answer', text: item.a },
    })),
  };
}

/**
 * AggregateOffer da troca de tela — faixa Pix e quantidade de ofertas
 * derivadas da tabela oficial da campanha (src/data/prices/screen-campaign.ts).
 */
export function screenAggregateOfferSchema(url?: string): Record<string, unknown> {
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'AggregateOffer',
    priceCurrency: 'BRL',
    lowPrice: SCREEN_PIX_MIN,
    highPrice: SCREEN_PIX_MAX,
    offerCount: SCREEN_CAMPAIGN_PRICES.length,
  };
  if (url) schema.url = url;
  return schema;
}

/**
 * BreadcrumbList espelhando EXATAMENTE a hierarquia visível da página.
 * item (URL completa) em todas as posições menos na última — a página
 * atual entra só com name/position.
 */
export function breadcrumbSchema(items: Array<{ name: string; url?: string }>): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => {
      const entry: Record<string, unknown> = {
        '@type': 'ListItem',
        position: i + 1,
        name: item.name,
      };
      if (item.url && i < items.length - 1) entry.item = item.url;
      return entry;
    }),
  };
}

/**
 * Datas reais dos guias (Etapa 5): publicação = primeiro commit da
 * página neste repositório (port .com → .com.br em 2026-12-08, etapa 2
 * em 2026-12-23, longtail em 2026-12-24); modificação = último commit
 * de conteúdo antes da etapa 5. Nada inventado, nada "atualizado hoje"
 * só por mudança de schema/rodapé.
 */
export const ARTICLE_DATES: Record<string, { published: string; modified: string }> = {
  '/orientacoes/tela-premium-pro-remanufaturada/': { published: '2026-12-08', modified: '2026-12-08' },
  '/orientacoes/bateria-descarregando-rapido/': { published: '2026-12-08', modified: '2026-12-28' },
  '/orientacoes/assistencia-delivery-rj/': { published: '2026-12-08', modified: '2026-12-28' },
  '/orientacoes/assistencia-tecnica-iphone-rj-guia/': { published: '2026-12-08', modified: '2026-12-28' },
  '/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/': { published: '2026-12-08', modified: '2026-12-08' },
  '/orientacoes/vidro-traseiro-ou-carcaca-iphone/': { published: '2026-12-08', modified: '2026-12-28' },
  '/orientacoes/vidro-traseiro-trincado-cuidados/': { published: '2026-12-23', modified: '2026-12-23' },
  '/orientacoes/troca-tela-iphone-barra-da-tijuca/': { published: '2026-12-24', modified: '2026-12-28' },
  '/orientacoes/troca-bateria-iphone-13-rio/': { published: '2026-12-24', modified: '2026-12-28' },
  '/orientacoes/vidro-traseiro-iphone-14-zona-sul/': { published: '2026-12-24', modified: '2026-12-28' },
};

/**
 * Article dos guias em /orientacoes/. Autor e publisher são a iPlay
 * pelo @id — nenhum técnico/autor pessoa inventado (o plano previa
 * "[PREENCHER: técnico responsável]"; até o dono indicar um nome real,
 * a autoria fica com a empresa).
 */
export function articleSchema(input: {
  headline: string;
  url: string;
  description: string;
  path: string;
}): Record<string, unknown> {
  const dates = ARTICLE_DATES[input.path];
  const schema: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.headline,
    description: input.description,
    mainEntityOfPage: input.url,
    inLanguage: 'pt-BR',
    image: 'https://iplayrio.com.br/brand/og-iplay.png',
    author: { '@id': LOCAL_BUSINESS_ID },
    publisher: { '@id': LOCAL_BUSINESS_ID },
  };
  if (dates) {
    schema.datePublished = dates.published;
    schema.dateModified = dates.modified;
  }
  return schema;
}

export interface PageMetaInput {
  title: string;
  description: string;
}

export interface FaqInput {
  q: string;
  a: string;
}

function withFaq(
  schemas: Array<Record<string, unknown>>,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  return faq && faq.length > 0 ? [...schemas, faqPageSchema(faq)] : schemas;
}

/** Mesma composição usada pelas páginas e pelo prerender (fonte única). */
export function homeSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const url = `${baseUrl(siteUrl)}/`;
  return withFaq(
    [
      localBusinessSchema(),
      webSiteSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
    ],
    faq,
  );
}

export function consertoSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}/conserto-iphone/`;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: 'Conserto de iPhone', url, description: meta.description }),
      breadcrumbSchema([
        { name: 'Início', url: `${base}/` },
        { name: 'Conserto de iPhone', url },
      ]),
    ],
    faq,
  );
}

export function trocaTelaSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}/troca-tela-iphone/`;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: 'Troca de tela de iPhone', url, description: meta.description }),
      screenAggregateOfferSchema(url),
      breadcrumbSchema([
        { name: 'Início', url: `${base}/` },
        { name: 'Conserto de iPhone', url: `${base}/conserto-iphone/` },
        { name: 'Troca de tela', url },
      ]),
    ],
    faq,
  );
}

export function servicePageSchemas(
  serviceName: string,
  path: string,
  crumb: string,
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}${path}`;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: serviceName, url, description: meta.description }),
      breadcrumbSchema([
        { name: 'Início', url: `${base}/` },
        { name: 'Conserto de iPhone', url: `${base}/conserto-iphone/` },
        { name: crumb, url },
      ]),
    ],
    faq,
  );
}

export function bateriaSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  return servicePageSchemas('Troca de bateria de iPhone', '/troca-bateria-iphone/', 'Troca de bateria', meta, siteUrl, faq);
}

export function vidroSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  return servicePageSchemas('Troca de vidro de iPhone', '/troca-vidro-iphone/', 'Troca de vidro', meta, siteUrl, faq);
}

export function vidroTraseiroSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  return servicePageSchemas(
    'Troca de vidro traseiro de iPhone',
    '/vidro-traseiro-iphone/',
    'Vidro traseiro',
    meta,
    siteUrl,
    faq,
  );
}

/**
 * Guias em /orientacoes/ — Article (Etapa 5.4) + cadastro único da
 * empresa + breadcrumb com hub "Orientações".
 */
export function orientacaoSchemas(
  path: string,
  crumb: string,
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}${path}`;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      articleSchema({
        headline: meta.title.replace(/\s*\|\s*iPlay$/, ''),
        url,
        description: meta.description,
        path,
      }),
      breadcrumbSchema([
        { name: 'Início', url: `${base}/` },
        { name: 'Orientações', url: `${base}/orientacoes/` },
        { name: crumb, url },
      ]),
    ],
    faq,
  );
}

/** Hub /orientacoes/ — breadcrumb sem nível intermediário. */
export function orientacoesHubSchemas(
  meta: PageMetaInput,
  siteUrl?: string,
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}/orientacoes/`;
  return [
    localBusinessSchema(),
    webPageSchema({ name: meta.title, url, description: meta.description }),
    serviceSchema({ name: 'Orientações sobre reparos de iPhone', url, description: meta.description }),
    breadcrumbSchema([
      { name: 'Início', url: `${base}/` },
      { name: 'Orientações', url },
    ]),
  ];
}

/** Página institucional simples (/sobre/, /politica-de-privacidade/): WebPage + breadcrumb. */
export function simplePageSchemas(
  path: string,
  crumb: string,
  meta: PageMetaInput,
  siteUrl?: string,
): Array<Record<string, unknown>> {
  const base = baseUrl(siteUrl);
  const url = `${base}${path}`;
  return [
    localBusinessSchema(),
    webPageSchema({ name: meta.title, url, description: meta.description }),
    breadcrumbSchema([
      { name: 'Início', url: `${base}/` },
      { name: crumb, url },
    ]),
  ];
}
