import { SEO_CONFIG } from './config';
import { SOCIAL_PROOF } from '@/config/app';
import { SCREEN_CAMPAIGN_PRICES, SCREEN_PIX_MAX, SCREEN_PIX_MIN } from '@/data/prices/screen-campaign';

/**
 * Dados estruturados — P0 SEO/GEO (2026-12-06).
 *
 * Entidade local: LocalBusiness, SEM endereço público (decisão do dono,
 * 2026-12-05 — delivery, sem loja física; só areaServed Rio de Janeiro).
 * Horário oficial único: segunda a sábado, janelas das 09:00 às 19:00.
 * aggregateRating: 4,8/126 — contagem de 04/12/2026 (screenshot do dono),
 * PROVISÓRIA até a automação via Google Places/Business Profile API.
 * Preços de tela no AggregateOffer: faixa Pix da campanha (fonte única
 * em src/data/prices/screen-campaign.ts). JSON-LD reflete conteúdo visível
 * na página (nome, telefone, CNPJ, horário, nota e preços).
 */

export const LOCAL_BUSINESS_ID = 'https://iplayrio.com.br/#localbusiness';

export function localBusinessSchema(): Record<string, unknown> {
  const sameAs = [SEO_CONFIG.instagram, SEO_CONFIG.tiktok, SEO_CONFIG.facebook, SEO_CONFIG.googleMaps].filter(
    (u: string) => u !== '',
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': LOCAL_BUSINESS_ID,
    name: 'iPlay - Conserto de iPhone RJ',
    slogan: SEO_CONFIG.slogan,
    url: SEO_CONFIG.siteUrl ?? 'https://iplayrio.com.br',
    telephone: '+55-21-98004-7779',
    taxID: '23.683.100/0001-65',
    foundingDate: '2016',
    priceRange: `R$ ${SCREEN_PIX_MIN} - R$ ${SCREEN_PIX_MAX.toLocaleString('pt-BR')}`,
    areaServed: {
      '@type': 'City',
      name: 'Rio de Janeiro',
    },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '09:00',
        closes: '19:00',
      },
    ],
    aggregateRating: {
      '@type': 'AggregateRating',
      ratingValue: SOCIAL_PROOF.googleRating,
      reviewCount: SOCIAL_PROOF.googleReviewCount,
      bestRating: 5,
      worstRating: 1,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+55-21-98004-7779',
      contactType: 'customer service',
      areaServed: 'Rio de Janeiro',
      availableLanguage: ['Portuguese'],
    },
    sameAs,
  };
}

export const ORGANIZATION_ID = 'https://iplayrio.com.br/#organization';

/**
 * Organization — a marca, sem geo ou avaliação (a nota fica no
 * LocalBusiness). Emitida na home junto de LocalBusiness/WebPage/
 * FAQPage/WebSite para o Google e as IAs entenderem quem é a marca.
 */
export function organizationSchema(): Record<string, unknown> {
  const sameAs = [SEO_CONFIG.instagram, SEO_CONFIG.tiktok, SEO_CONFIG.facebook, SEO_CONFIG.googleMaps].filter(
    (u: string) => u !== '',
  );
  const base = SEO_CONFIG.siteUrl ?? 'https://iplayrio.com.br';
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': ORGANIZATION_ID,
    name: 'iPlay - Conserto de iPhone RJ',
    url: base,
    logo: `${base}/brand/logo-iplay.png`,
    taxID: '23.683.100/0001-65',
    telephone: '+55-21-98004-7779',
    foundingDate: '2016',
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+55-21-98004-7779',
      contactType: 'customer service',
      areaServed: 'Rio de Janeiro',
      availableLanguage: ['Portuguese'],
    },
    sameAs,
  };
}

/**
 * WebSite — o site como entidade, publicado pela Organization.
 * Sem SearchAction: não existe busca interna no site, então não
 * inventamos uma.
 */
export function webSiteSchema(): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': 'https://iplayrio.com.br/#website',
    name: 'iPlay',
    url: SEO_CONFIG.siteUrl ?? 'https://iplayrio.com.br',
    inLanguage: 'pt-BR',
    publisher: {
      '@type': 'Organization',
      '@id': ORGANIZATION_ID,
      name: 'iPlay - Conserto de iPhone RJ',
    },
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
 * Service: descreve o serviço oferecido. O provider referencia o
 * LocalBusiness pelo @id (a entidade completa vai no mesmo documento).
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
    provider: {
      '@type': 'LocalBusiness',
      '@id': LOCAL_BUSINESS_ID,
      name: 'iPlay - Conserto de iPhone RJ',
    },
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

/** BreadcrumbList espelhando EXATAMENTE a hierarquia visível da página. */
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
      if (item.url) entry.item = item.url;
      return entry;
    }),
  };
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
  const url = siteUrl ? `${siteUrl}/` : undefined;
  return withFaq(
    [
      localBusinessSchema(),
      organizationSchema(),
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
  const url = siteUrl ? `${siteUrl}/conserto-iphone/` : undefined;
  const home = siteUrl ? `${siteUrl}/` : undefined;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: 'Conserto de iPhone', url, description: meta.description }),
      breadcrumbSchema([
        { name: 'Início', url: home },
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
  const url = siteUrl ? `${siteUrl}/troca-tela-iphone/` : undefined;
  const home = siteUrl ? `${siteUrl}/` : undefined;
  const hub = siteUrl ? `${siteUrl}/conserto-iphone/` : undefined;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: 'Troca de tela de iPhone', url, description: meta.description }),
      screenAggregateOfferSchema(url),
      breadcrumbSchema([
        { name: 'Início', url: home },
        { name: 'Conserto de iPhone', url: hub },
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
  const url = siteUrl ? `${siteUrl}${path}` : undefined;
  const home = siteUrl ? `${siteUrl}/` : undefined;
  const hub = siteUrl ? `${siteUrl}/conserto-iphone/` : undefined;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: serviceName, url, description: meta.description }),
      breadcrumbSchema([
        { name: 'Início', url: home },
        { name: 'Conserto de iPhone', url: hub },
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
 * Páginas informativas (orientações e guias) — mesma composição das
 * páginas de serviço, com o hub "Orientações" no breadcrumb.
 */
export function orientacaoSchemas(
  serviceName: string,
  path: string,
  crumb: string,
  meta: PageMetaInput,
  siteUrl?: string,
  faq?: FaqInput[],
): Array<Record<string, unknown>> {
  const url = siteUrl ? `${siteUrl}${path}` : undefined;
  const home = siteUrl ? `${siteUrl}/` : undefined;
  const hub = siteUrl ? `${siteUrl}/orientacoes/` : undefined;
  return withFaq(
    [
      localBusinessSchema(),
      webPageSchema({ name: meta.title, url, description: meta.description }),
      serviceSchema({ name: serviceName, url, description: meta.description }),
      breadcrumbSchema([
        { name: 'Início', url: home },
        { name: 'Orientações', url: hub },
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
  const url = siteUrl ? `${siteUrl}/orientacoes/` : undefined;
  const home = siteUrl ? `${siteUrl}/` : undefined;
  return [
    localBusinessSchema(),
    webPageSchema({ name: meta.title, url, description: meta.description }),
    serviceSchema({ name: 'Orientações sobre reparos de iPhone', url, description: meta.description }),
    breadcrumbSchema([
      { name: 'Início', url: home },
      { name: 'Orientações', url },
    ]),
  ];
}
