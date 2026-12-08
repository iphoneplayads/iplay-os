/**
 * Preços oficiais vigentes da troca de tela — campanha iPlay.
 * GERADO a partir de ~/workspace/iplay-rio-precos-oficiais/tabela-oficial-campanha.csv
 * (84 valores; não redigitar à mão — regenere a partir do CSV).
 * Sem data de validade definida (decisão do dono, 2026-12-05); preços sujeitos
 * a alteração sem aviso prévio. Parcelamento igual ao da campanha: Pix + parcela
 * como estão; rótulo "Pix com desconto; no cartão, 10x de R$ X (total R$ Y)".
 * NUNCA derivar o cartão de Pix × 1,11 e NUNCA usar "10x sem juros".
 */

export interface ScreenCampaignPrice {
  model: string;
  screen: 'Premium' | 'Pro' | 'Original Remanufaturada';
  /** Preço "de" (antigo), só para exibição. null quando não informado. */
  de: number | null;
  /** Pix com desconto (preço oficial). null = sob consulta. */
  pix: number | null;
  /** Parcela da campanha (10x). null = sob consulta. */
  installment: number | null;
  /** Total no cartão = 10 × parcela. null = sob consulta. */
  cardTotal: number | null;
  warranty: '3 meses' | '1 ano';
}

export const SCREEN_CAMPAIGN_PRICES: ScreenCampaignPrice[] = [
  { model: 'iPhone 17 Pro Max', screen: 'Premium', de: 1600, pix: 1197, installment: 135, cardTotal: 1350, warranty: '3 meses' },
  { model: 'iPhone 17 Pro Max', screen: 'Pro', de: 2500, pix: 1997, installment: 220, cardTotal: 2200, warranty: '1 ano' },
  { model: 'iPhone 17 Pro Max', screen: 'Original Remanufaturada', de: 3200, pix: 2560, installment: 355, cardTotal: 3550, warranty: '1 ano' },
  { model: 'iPhone 17 Pro', screen: 'Premium', de: 1500, pix: 897, installment: 100, cardTotal: 1000, warranty: '3 meses' },
  { model: 'iPhone 17 Pro', screen: 'Pro', de: 2400, pix: 1497, installment: 165, cardTotal: 1650, warranty: '1 ano' },
  { model: 'iPhone 17 Pro', screen: 'Original Remanufaturada', de: 2700, pix: 2160, installment: 299, cardTotal: 2990, warranty: '1 ano' },
  { model: 'iPhone 17 Air', screen: 'Premium', de: null, pix: null, installment: null, cardTotal: null, warranty: '3 meses' },
  { model: 'iPhone 17 Air', screen: 'Pro', de: null, pix: null, installment: null, cardTotal: null, warranty: '1 ano' },
  { model: 'iPhone 17 Air', screen: 'Original Remanufaturada', de: null, pix: null, installment: null, cardTotal: null, warranty: '1 ano' },
  { model: 'iPhone 17', screen: 'Premium', de: 1400, pix: 847, installment: 95, cardTotal: 950, warranty: '3 meses' },
  { model: 'iPhone 17', screen: 'Pro', de: 1900, pix: 1397, installment: 155, cardTotal: 1550, warranty: '1 ano' },
  { model: 'iPhone 17', screen: 'Original Remanufaturada', de: 2400, pix: 1920, installment: 266, cardTotal: 2660, warranty: '1 ano' },
  { model: 'iPhone 16 Pro Max', screen: 'Premium', de: 1300, pix: 997, installment: 110, cardTotal: 1100, warranty: '3 meses' },
  { model: 'iPhone 16 Pro Max', screen: 'Pro', de: 2200, pix: 1797, installment: 200, cardTotal: 2000, warranty: '1 ano' },
  { model: 'iPhone 16 Pro Max', screen: 'Original Remanufaturada', de: 2900, pix: 2320, installment: 322, cardTotal: 3220, warranty: '1 ano' },
  { model: 'iPhone 16 Pro', screen: 'Premium', de: 1100, pix: 887, installment: 100, cardTotal: 1000, warranty: '3 meses' },
  { model: 'iPhone 16 Pro', screen: 'Pro', de: 1850, pix: 1447, installment: 160, cardTotal: 1600, warranty: '1 ano' },
  { model: 'iPhone 16 Pro', screen: 'Original Remanufaturada', de: 2800, pix: 2240, installment: 310, cardTotal: 3100, warranty: '1 ano' },
  { model: 'iPhone 16 Plus', screen: 'Premium', de: 800, pix: 797, installment: 90, cardTotal: 900, warranty: '3 meses' },
  { model: 'iPhone 16 Plus', screen: 'Pro', de: 1850, pix: 1297, installment: 145, cardTotal: 1450, warranty: '1 ano' },
  { model: 'iPhone 16 Plus', screen: 'Original Remanufaturada', de: 2800, pix: 2240, installment: 310, cardTotal: 3100, warranty: '1 ano' },
  { model: 'iPhone 16', screen: 'Premium', de: 840, pix: 747, installment: 85, cardTotal: 850, warranty: '3 meses' },
  { model: 'iPhone 16', screen: 'Pro', de: 1400, pix: 1247, installment: 140, cardTotal: 1400, warranty: '1 ano' },
  { model: 'iPhone 16', screen: 'Original Remanufaturada', de: 2300, pix: 1840, installment: 255, cardTotal: 2550, warranty: '1 ano' },
  { model: 'iPhone 15 Pro Max', screen: 'Premium', de: 1200, pix: 947, installment: 105, cardTotal: 1050, warranty: '3 meses' },
  { model: 'iPhone 15 Pro Max', screen: 'Pro', de: 1600, pix: 1397, installment: 155, cardTotal: 1550, warranty: '1 ano' },
  { model: 'iPhone 15 Pro Max', screen: 'Original Remanufaturada', de: 2700, pix: 2160, installment: 299, cardTotal: 2990, warranty: '1 ano' },
  { model: 'iPhone 15 Pro', screen: 'Premium', de: 1000, pix: 897, installment: 100, cardTotal: 1000, warranty: '3 meses' },
  { model: 'iPhone 15 Pro', screen: 'Pro', de: 1500, pix: 1347, installment: 150, cardTotal: 1500, warranty: '1 ano' },
  { model: 'iPhone 15 Pro', screen: 'Original Remanufaturada', de: 2600, pix: 2080, installment: 288, cardTotal: 2880, warranty: '1 ano' },
  { model: 'iPhone 15 Plus', screen: 'Premium', de: 800, pix: 797, installment: 90, cardTotal: 900, warranty: '3 meses' },
  { model: 'iPhone 15 Plus', screen: 'Pro', de: 1380, pix: 1197, installment: 135, cardTotal: 1350, warranty: '1 ano' },
  { model: 'iPhone 15 Plus', screen: 'Original Remanufaturada', de: 1900, pix: 1520, installment: 211, cardTotal: 2110, warranty: '1 ano' },
  { model: 'iPhone 15', screen: 'Premium', de: 700, pix: 697, installment: 75, cardTotal: 750, warranty: '3 meses' },
  { model: 'iPhone 15', screen: 'Pro', de: null, pix: 1197, installment: 135, cardTotal: 1350, warranty: '1 ano' },
  { model: 'iPhone 15', screen: 'Original Remanufaturada', de: 1500, pix: 1200, installment: 166, cardTotal: 1660, warranty: '1 ano' },
  { model: 'iPhone 14 Pro Max', screen: 'Premium', de: 1080, pix: 997, installment: 110, cardTotal: 1100, warranty: '3 meses' },
  { model: 'iPhone 14 Pro Max', screen: 'Pro', de: 1300, pix: 1297, installment: 145, cardTotal: 1450, warranty: '1 ano' },
  { model: 'iPhone 14 Pro Max', screen: 'Original Remanufaturada', de: 1700, pix: 1360, installment: 188, cardTotal: 1880, warranty: '1 ano' },
  { model: 'iPhone 14 Pro', screen: 'Premium', de: 1020, pix: 897, installment: 100, cardTotal: 1000, warranty: '3 meses' },
  { model: 'iPhone 14 Pro', screen: 'Pro', de: 1320, pix: 1197, installment: 135, cardTotal: 1350, warranty: '1 ano' },
  { model: 'iPhone 14 Pro', screen: 'Original Remanufaturada', de: 1900, pix: 1520, installment: 211, cardTotal: 2110, warranty: '1 ano' },
  { model: 'iPhone 14 Plus', screen: 'Premium', de: 900, pix: 797, installment: 90, cardTotal: 900, warranty: '3 meses' },
  { model: 'iPhone 14 Plus', screen: 'Pro', de: 1100, pix: 1097, installment: 120, cardTotal: 1200, warranty: '1 ano' },
  { model: 'iPhone 14 Plus', screen: 'Original Remanufaturada', de: 1600, pix: 1280, installment: 177, cardTotal: 1770, warranty: '1 ano' },
  { model: 'iPhone 14', screen: 'Premium', de: 700, pix: 647, installment: 70, cardTotal: 700, warranty: '3 meses' },
  { model: 'iPhone 14', screen: 'Pro', de: 900, pix: 797, installment: 90, cardTotal: 900, warranty: '1 ano' },
  { model: 'iPhone 14', screen: 'Original Remanufaturada', de: 1200, pix: 960, installment: 133, cardTotal: 1330, warranty: '1 ano' },
  { model: 'iPhone 13 Pro Max', screen: 'Premium', de: 750, pix: 697, installment: 75, cardTotal: 750, warranty: '3 meses' },
  { model: 'iPhone 13 Pro Max', screen: 'Pro', de: 1368, pix: 1197, installment: 135, cardTotal: 1350, warranty: '1 ano' },
  { model: 'iPhone 13 Pro Max', screen: 'Original Remanufaturada', de: 1700, pix: 1360, installment: 188, cardTotal: 1880, warranty: '1 ano' },
  { model: 'iPhone 13 Pro', screen: 'Premium', de: 900, pix: 647, installment: 70, cardTotal: 700, warranty: '3 meses' },
  { model: 'iPhone 13 Pro', screen: 'Pro', de: 1260, pix: 1147, installment: 125, cardTotal: 1250, warranty: '1 ano' },
  { model: 'iPhone 13 Pro', screen: 'Original Remanufaturada', de: 1600, pix: 1280, installment: 177, cardTotal: 1770, warranty: '1 ano' },
  { model: 'iPhone 13 mini', screen: 'Premium', de: 708, pix: 597, installment: 65, cardTotal: 650, warranty: '3 meses' },
  { model: 'iPhone 13 mini', screen: 'Pro', de: 948, pix: 797, installment: 90, cardTotal: 900, warranty: '1 ano' },
  { model: 'iPhone 13 mini', screen: 'Original Remanufaturada', de: 1200, pix: 960, installment: 133, cardTotal: 1330, warranty: '1 ano' },
  { model: 'iPhone 13', screen: 'Premium', de: 600, pix: 497, installment: 55, cardTotal: 550, warranty: '3 meses' },
  { model: 'iPhone 13', screen: 'Pro', de: 828, pix: 697, installment: 75, cardTotal: 750, warranty: '1 ano' },
  { model: 'iPhone 13', screen: 'Original Remanufaturada', de: 1200, pix: 960, installment: 133, cardTotal: 1330, warranty: '1 ano' },
  { model: 'iPhone 12 Pro Max', screen: 'Premium', de: 720, pix: 697, installment: 75, cardTotal: 750, warranty: '3 meses' },
  { model: 'iPhone 12 Pro Max', screen: 'Pro', de: null, pix: 847, installment: 95, cardTotal: 950, warranty: '1 ano' },
  { model: 'iPhone 12 Pro Max', screen: 'Original Remanufaturada', de: 1300, pix: 1040, installment: 144, cardTotal: 1440, warranty: '1 ano' },
  { model: 'iPhone 12 Pro', screen: 'Premium', de: 500, pix: 497, installment: 55, cardTotal: 550, warranty: '3 meses' },
  { model: 'iPhone 12 Pro', screen: 'Pro', de: 756, pix: 647, installment: 70, cardTotal: 700, warranty: '1 ano' },
  { model: 'iPhone 12 Pro', screen: 'Original Remanufaturada', de: 900, pix: 720, installment: 100, cardTotal: 1000, warranty: '1 ano' },
  { model: 'iPhone 12 mini', screen: 'Premium', de: 600, pix: 597, installment: 65, cardTotal: 650, warranty: '3 meses' },
  { model: 'iPhone 12 mini', screen: 'Pro', de: 756, pix: 647, installment: 70, cardTotal: 700, warranty: '1 ano' },
  { model: 'iPhone 12 mini', screen: 'Original Remanufaturada', de: 900, pix: 720, installment: 100, cardTotal: 1000, warranty: '1 ano' },
  { model: 'iPhone 12', screen: 'Premium', de: 500, pix: 397, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 12', screen: 'Pro', de: 756, pix: 647, installment: 70, cardTotal: 700, warranty: '1 ano' },
  { model: 'iPhone 12', screen: 'Original Remanufaturada', de: 900, pix: 720, installment: 100, cardTotal: 1000, warranty: '1 ano' },
  { model: 'iPhone 11 Pro Max', screen: 'Premium', de: 500, pix: 427, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 11 Pro Max', screen: 'Pro', de: null, pix: 647, installment: 70, cardTotal: 700, warranty: '1 ano' },
  { model: 'iPhone 11 Pro Max', screen: 'Original Remanufaturada', de: 900, pix: 720, installment: 100, cardTotal: 1000, warranty: '1 ano' },
  { model: 'iPhone 11 Pro', screen: 'Premium', de: 460, pix: 397, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 11 Pro', screen: 'Pro', de: 636, pix: 597, installment: 65, cardTotal: 650, warranty: '1 ano' },
  { model: 'iPhone 11 Pro', screen: 'Original Remanufaturada', de: 900, pix: 720, installment: 100, cardTotal: 1000, warranty: '1 ano' },
  { model: 'iPhone 11', screen: 'Premium', de: 350, pix: 297, installment: 35, cardTotal: 350, warranty: '3 meses' },
  { model: 'iPhone 11', screen: 'Pro', de: 400, pix: 347, installment: 40, cardTotal: 400, warranty: '1 ano' },
  { model: 'iPhone 11', screen: 'Original Remanufaturada', de: 500, pix: 400, installment: 55, cardTotal: 550, warranty: '1 ano' },
  { model: 'iPhone XR', screen: 'Premium', de: null, pix: 297, installment: 35, cardTotal: 350, warranty: '3 meses' },
  { model: 'iPhone XR', screen: 'Pro', de: null, pix: 347, installment: 40, cardTotal: 400, warranty: '1 ano' },
  { model: 'iPhone XR', screen: 'Original Remanufaturada', de: null, pix: null, installment: null, cardTotal: null, warranty: '1 ano' },
];

export const SCREEN_CAMPAIGN_COUNT = SCREEN_CAMPAIGN_PRICES.length;

/** Menor e maior Pix da tabela (para priceRange do schema). */
export const SCREEN_PIX_MIN = 297;
export const SCREEN_PIX_MAX = 2560;

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

/** "Pix com desconto; no cartão, 10x de R$ X (total R$ Y)" — ou "Sob consulta". */
export function installmentLabel(price: ScreenCampaignPrice): string {
  if (price.pix === null || price.installment === null || price.cardTotal === null) {
    return 'Sob consulta';
  }
  return `Pix com desconto ${formatBRL(price.pix)}; no cartão, 10x de ${formatBRL(price.installment)} (total ${formatBRL(price.cardTotal)})`;
}
