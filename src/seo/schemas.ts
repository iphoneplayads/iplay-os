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
    priceRange: `R$ ${SCREEN_PIX_MIN} - ${SCREEN_PIX_MAX.toLocaleString('pt-BR')}`,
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

/**
 * Organization — entidade genérica sem endereço, geo ou avaliação.
 * As páginas usam LocalBusiness (localBusinessSchema) como entidade
 * principal; este export existe para os testes estáticos da fundação
 * SEO (src/seo/seo.test.ts), que verificam que a Organization não
 * carrega endereço, geo nem aggregateRating.
 */
export function organizationSchema(): Record<string, unknown> {
  const sameAs = [SEO_CONFIG.instagram, SEO_CONFIG.tiktok, SEO_CONFIG.facebook, SEO_CONFIG.googleMaps].filter(
    (u: string) => u !== '',
  );
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'iPlay - Conserto de iPhone RJ',
    url: SEO_CONFIG.siteUrl ?? 'https://iplayrio.com.br',
    sameAs,
  };
}
