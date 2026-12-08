import { APP_CONFIG } from '@/config/app';
import { isProductionUrl } from './sitemap';

/**
 * Configuração central de SEO (SEO MASTER — P0, 2026-12-06).
 *
 * Domínio principal: https://iplayrio.com.br (decisão do dono, 2026-12-05).
 * Ele chega via VITE_SITE_URL no ambiente de build da Hostinger (confirmado
 * no painel). Sem URL válida, canonical/OG/sitemap são OMITIDOS
 * (nunca localhost, nunca falso).
 */

function viteEnv(): Record<string, string | undefined> {
  try {
    const meta = import.meta as unknown as { env?: Record<string, string | undefined> };
    return meta.env ?? {};
  } catch {
    return {};
  }
}

function readSiteUrl(): string | undefined {
  const raw = (viteEnv().VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');
  return isProductionUrl(raw)
    ? raw
    : undefined;
}

export const SEO_CONFIG = {
  brand: 'iPlay',
  slogan: 'Seu iPhone em boas mãos.',
  locale: 'pt_BR',
  city: 'Rio de Janeiro',
  region: 'RJ',
  country: 'BR',
  phone: APP_CONFIG.company.phone,
  whatsapp: APP_CONFIG.company.whatsapp,
  /** Redes oficiais — usadas em sameAs/OG. */
  instagram: 'https://www.instagram.com/iplay.rio/',
  tiktok: 'https://www.tiktok.com/@iphoneplayrj',
  facebook: 'https://www.facebook.com/iphoneplayrj',
  googleMaps:
    'https://www.google.com/maps/search/?api=1&query=iPlay+-+Conserto+de+IPhone+RJ&query_place_id=ChIJhY-AeE59mQARitw09z5yJ1Y',
  googleReviewsUrl: 'https://share.google/7UGKSTUHppFp5C0KO',
  siteUrl: readSiteUrl(),
  /** Imagem padrão de compartilhamento (OG/Twitter), arquivo real do site. */
  defaultImagePath: '/brand/logo-iplay.png',
  defaultTitle: 'Conserto de iPhone RJ com Delivery | Assistência | iPlay',
  defaultDescription:
    'Conserto de iPhone no Rio de Janeiro com atendimento delivery: escolha o modelo, veja o preço antes de agendar e receba o técnico onde você estiver.',
} as const;

export type SeoConfig = typeof SEO_CONFIG;
