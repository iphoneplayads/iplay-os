import type { AttributionInput } from '@/types/booking';

const KEYS = ['origem', 'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'utm_term', 'gclid'] as const;

/** origem=<página> só aceita slug fechado (o que o iplay-contagem.js gera). */
const ORIGEM_OK = /^[a-z0-9-]{1,80}$/;

/** Captura atribuição da URL uma vez e carrega até a criação do agendamento. */
export function captureAttributionFromUrl(search: string): AttributionInput {
  const params = new URLSearchParams(search);
  const origem = params.get('origem');
  return {
    origem: origem && ORIGEM_OK.test(origem) ? origem : null,
    utm_source: params.get('utm_source'),
    utm_medium: params.get('utm_medium'),
    utm_campaign: params.get('utm_campaign'),
    utm_content: params.get('utm_content'),
    utm_term: params.get('utm_term'),
    gclid: params.get('gclid'),
  };
}

export function hasAttribution(a: AttributionInput): boolean {
  return KEYS.some((k) => a[k] != null && a[k] !== '');
}
