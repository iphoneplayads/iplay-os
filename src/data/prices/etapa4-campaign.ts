/**
 * Preços oficiais da campanha — etapa 4 (2026-12-28): bateria, vidro
 * traseiro, vidro de Apple Watch e vidro de iPad.
 * GERADO a partir dos CSVs etapa4-precos-{bateria,vidro-traseiro,
 * vidro-apple-watch,vidro-ipad}.csv do plano iPlay (não redigitar à mão —
 * regenere a partir dos CSVs). Valores conferidos contra a campanha em
 * 23/12/2026 (135 itens, nenhuma diferença). Parcela do vidro traseiro:
 * migration 0021 (mesmos totais do CSV; 2x-9x por modelo, nunca 10x).
 * Rótulo: "Pix com desconto; no cartão, Nx de R$ X (total R$ Y)".
 * Nunca "10x sem juros". null = "Sob consulta".
 */

export const PRECOS_ATUALIZADOS_EM = '23/12/2026';

export interface BatteryCampaignPrice {
  model: string;
  option: 'Premium' | 'Primeira linha';
  pix: number | null;
  installment: number | null;
  cardTotal: number | null;
  warranty: '6 meses' | '3 meses';
}

export const BATTERY_CAMPAIGN_PRICES: BatteryCampaignPrice[] = [
  { model: 'iPhone 15 Pro Max', option: 'Premium', pix: 647, installment: 70, cardTotal: 700, warranty: '6 meses' },
  { model: 'iPhone 15 Pro Max', option: 'Primeira linha', pix: 547, installment: 60, cardTotal: 600, warranty: '3 meses' },
  { model: 'iPhone 15 Pro', option: 'Premium', pix: 647, installment: 70, cardTotal: 700, warranty: '6 meses' },
  { model: 'iPhone 15 Pro', option: 'Primeira linha', pix: 547, installment: 60, cardTotal: 600, warranty: '3 meses' },
  { model: 'iPhone 15 Plus', option: 'Premium', pix: 597, installment: 65, cardTotal: 650, warranty: '6 meses' },
  { model: 'iPhone 15 Plus', option: 'Primeira linha', pix: 547, installment: 60, cardTotal: 600, warranty: '3 meses' },
  { model: 'iPhone 15', option: 'Premium', pix: 597, installment: 65, cardTotal: 650, warranty: '6 meses' },
  { model: 'iPhone 15', option: 'Primeira linha', pix: 547, installment: 60, cardTotal: 600, warranty: '3 meses' },
  { model: 'iPhone 14 Pro Max', option: 'Premium', pix: 497, installment: 55, cardTotal: 550, warranty: '6 meses' },
  { model: 'iPhone 14 Pro Max', option: 'Primeira linha', pix: 447, installment: 50, cardTotal: 500, warranty: '3 meses' },
  { model: 'iPhone 14 Pro', option: 'Premium', pix: 487, installment: 55, cardTotal: 550, warranty: '6 meses' },
  { model: 'iPhone 14 Pro', option: 'Primeira linha', pix: 437, installment: 50, cardTotal: 500, warranty: '3 meses' },
  { model: 'iPhone 14 Plus', option: 'Premium', pix: 487, installment: 55, cardTotal: 550, warranty: '6 meses' },
  { model: 'iPhone 14 Plus', option: 'Primeira linha', pix: 437, installment: 50, cardTotal: 500, warranty: '3 meses' },
  { model: 'iPhone 14', option: 'Premium', pix: 447, installment: 50, cardTotal: 500, warranty: '6 meses' },
  { model: 'iPhone 14', option: 'Primeira linha', pix: 397, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 13 Pro Max', option: 'Premium', pix: 447, installment: 50, cardTotal: 500, warranty: '6 meses' },
  { model: 'iPhone 13 Pro Max', option: 'Primeira linha', pix: 397, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 13 Pro', option: 'Premium', pix: 427, installment: 45, cardTotal: 450, warranty: '6 meses' },
  { model: 'iPhone 13 Pro', option: 'Primeira linha', pix: 397, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 13 mini', option: 'Premium', pix: 397, installment: 45, cardTotal: 450, warranty: '6 meses' },
  { model: 'iPhone 13 mini', option: 'Primeira linha', pix: 387, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 13', option: 'Premium', pix: 397, installment: 45, cardTotal: 450, warranty: '6 meses' },
  { model: 'iPhone 13', option: 'Primeira linha', pix: 387, installment: 45, cardTotal: 450, warranty: '3 meses' },
  { model: 'iPhone 12 Pro Max', option: 'Premium', pix: 397, installment: 45, cardTotal: 450, warranty: '6 meses' },
  { model: 'iPhone 12 Pro Max', option: 'Primeira linha', pix: 347, installment: 40, cardTotal: 400, warranty: '3 meses' },
  { model: 'iPhone 12 Pro', option: 'Premium', pix: 387, installment: 45, cardTotal: 450, warranty: '6 meses' },
  { model: 'iPhone 12 Pro', option: 'Primeira linha', pix: 347, installment: 40, cardTotal: 400, warranty: '3 meses' },
  { model: 'iPhone 12 mini', option: 'Premium', pix: 347, installment: 40, cardTotal: 400, warranty: '6 meses' },
  { model: 'iPhone 12 mini', option: 'Primeira linha', pix: 317, installment: 35, cardTotal: 350, warranty: '3 meses' },
  { model: 'iPhone 12', option: 'Premium', pix: 347, installment: 40, cardTotal: 400, warranty: '6 meses' },
  { model: 'iPhone 12', option: 'Primeira linha', pix: 317, installment: 35, cardTotal: 350, warranty: '3 meses' },
  { model: 'iPhone 11 Pro Max', option: 'Premium', pix: 377, installment: 40, cardTotal: 400, warranty: '6 meses' },
  { model: 'iPhone 11 Pro Max', option: 'Primeira linha', pix: 347, installment: 40, cardTotal: 400, warranty: '3 meses' },
  { model: 'iPhone 11 Pro', option: 'Premium', pix: 367, installment: 40, cardTotal: 400, warranty: '6 meses' },
  { model: 'iPhone 11 Pro', option: 'Primeira linha', pix: 347, installment: 40, cardTotal: 400, warranty: '3 meses' },
  { model: 'iPhone 11', option: 'Premium', pix: 297, installment: 35, cardTotal: 350, warranty: '6 meses' },
  { model: 'iPhone 11', option: 'Primeira linha', pix: 247, installment: 25, cardTotal: 250, warranty: '3 meses' },
  { model: 'iPhone XR', option: 'Premium', pix: 297, installment: 35, cardTotal: 350, warranty: '6 meses' },
  { model: 'iPhone XR', option: 'Primeira linha', pix: 247, installment: 25, cardTotal: 250, warranty: '3 meses' },
  { model: 'Linhas iPhone 16 e 17', option: 'Premium', pix: null, installment: null, cardTotal: null, warranty: '6 meses' },
  { model: 'Linhas iPhone 16 e 17', option: 'Primeira linha', pix: null, installment: null, cardTotal: null, warranty: '3 meses' },
];

export interface BackGlassCampaignPrice {
  model: string;
  pix: number | null;
  installments: number | null;
  installment: number | null;
  cardTotal: number | null;
  attendance: 'No local' | 'Retirada e devolução';
  warranty: 'Vitalícia contra descolamento';
}

export const BACK_GLASS_CAMPAIGN_PRICES: BackGlassCampaignPrice[] = [
  { model: 'iPhone 16 Pro Max', pix: 890, installments: 9, installment: 109.99, cardTotal: 989.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 16 Pro', pix: 890, installments: 9, installment: 109.99, cardTotal: 989.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 16 Plus', pix: 800, installments: 8, installment: 111.24, cardTotal: 889.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 16', pix: 800, installments: 8, installment: 111.24, cardTotal: 889.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 15 Pro Max', pix: 710, installments: 7, installment: 112.84, cardTotal: 789.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 15 Pro', pix: 710, installments: 7, installment: 112.84, cardTotal: 789.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 15 Plus', pix: 620, installments: 6, installment: 114.98, cardTotal: 689.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 15', pix: 620, installments: 6, installment: 114.98, cardTotal: 689.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 14 Pro Max', pix: 530, installments: 5, installment: 117.98, cardTotal: 589.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 14 Pro', pix: 530, installments: 5, installment: 117.98, cardTotal: 589.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 14 Plus', pix: 440, installments: 4, installment: 122.47, cardTotal: 489.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 14', pix: 440, installments: 4, installment: 122.47, cardTotal: 489.9, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 13 Pro Max', pix: 440, installments: 4, installment: 122.47, cardTotal: 489.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 13 Pro', pix: 440, installments: 4, installment: 122.47, cardTotal: 489.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 13 mini', pix: 350, installments: 3, installment: 129.97, cardTotal: 389.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 13', pix: 350, installments: 3, installment: 129.97, cardTotal: 389.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 12 Pro Max', pix: 390, installments: 4, installment: 109.97, cardTotal: 439.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 12 Pro', pix: 390, installments: 4, installment: 109.97, cardTotal: 439.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 12 mini', pix: 390, installments: 4, installment: 97.47, cardTotal: 389.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 12', pix: 300, installments: 3, installment: 113.3, cardTotal: 339.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 11 Pro Max', pix: 290, installments: 3, installment: 106.63, cardTotal: 319.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 11 Pro', pix: 300, installments: 3, installment: 113.3, cardTotal: 339.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'iPhone 11', pix: 260, installments: 2, installment: 144.95, cardTotal: 289.9, attendance: 'Retirada e devolução', warranty: 'Vitalícia contra descolamento' },
  { model: 'Linha iPhone 17', pix: null, installments: null, installment: null, cardTotal: null, attendance: 'No local', warranty: 'Vitalícia contra descolamento' },
];

export interface GlassCampaignPrice {
  model: string;
  pix: number;
  /** Nº de parcelas quando a fonte informa (iPad); null = só o total (Watch). */
  installments: number | null;
  cardTotal: number;
}

export const WATCH_GLASS_PRICES: GlassCampaignPrice[] = [
  { model: 'Apple Watch 3', pix: 440, installments: null, cardTotal: 489.9 },
  { model: 'Apple Watch 4', pix: 390, installments: null, cardTotal: 429.9 },
  { model: 'Apple Watch 5', pix: 390, installments: null, cardTotal: 429.9 },
  { model: 'Apple Watch 6', pix: 560, installments: null, cardTotal: 624.9 },
  { model: 'Apple Watch 7', pix: 630, installments: null, cardTotal: 699.9 },
  { model: 'Apple Watch 8', pix: 630, installments: null, cardTotal: 699.9 },
  { model: 'Apple Watch 9', pix: 670, installments: null, cardTotal: 749.9 },
  { model: 'Apple Watch 10', pix: 900, installments: null, cardTotal: 999.9 },
  { model: 'Apple Watch SE', pix: 390, installments: null, cardTotal: 429.9 },
  { model: 'Apple Watch SE (2ª geração)', pix: 560, installments: null, cardTotal: 624.9 },
  { model: 'Apple Watch Ultra (1ª geração)', pix: 990, installments: null, cardTotal: 1099.9 },
  { model: 'Apple Watch Ultra (2ª geração)', pix: 1170, installments: null, cardTotal: 1299.9 },
];

export const IPAD_GLASS_PRICES: GlassCampaignPrice[] = [
  { model: 'iPad mini 1', pix: 180, installments: 1, cardTotal: 199.9 },
  { model: 'iPad mini 2', pix: 180, installments: 1, cardTotal: 199.9 },
  { model: 'iPad mini 3', pix: 220, installments: 2, cardTotal: 249.9 },
  { model: 'iPad mini 4', pix: 410, installments: 4, cardTotal: 459.9 },
  { model: 'iPad mini 5', pix: 410, installments: 4, cardTotal: 459.9 },
  { model: 'iPad mini 6', pix: 450, installments: 4, cardTotal: 499.9 },
  { model: 'iPad mini 7', pix: 540, installments: 5, cardTotal: 599.9 },
  { model: 'iPad Pro 9.7', pix: 810, installments: 8, cardTotal: 899.9 },
  { model: 'iPad Pro 10.5', pix: 810, installments: 8, cardTotal: 899.9 },
  { model: 'iPad Pro 11 (1ª geração)', pix: 900, installments: 9, cardTotal: 999.9 },
  { model: 'iPad Pro 11 (2ª geração)', pix: 900, installments: 9, cardTotal: 1199.9 },
  { model: 'iPad Pro 11 (3ª geração)', pix: 1080, installments: 10, cardTotal: 1199.9 },
  { model: 'iPad Pro 11 (4ª geração)', pix: 1170, installments: 10, cardTotal: 1290.9 },
  { model: 'iPad Pro 12.9 (1ª geração)', pix: 990, installments: 10, cardTotal: 1099.9 },
  { model: 'iPad Pro 12.9 (2ª geração)', pix: 990, installments: 10, cardTotal: 1099.9 },
  { model: 'iPad Pro 12.9 (3ª geração)', pix: 1170, installments: 10, cardTotal: 1290.9 },
  { model: 'iPad Pro 12.9 (4ª geração)', pix: 1170, installments: 10, cardTotal: 1290.9 },
  { model: 'iPad Pro 12.9 (5ª geração)', pix: 1170, installments: 10, cardTotal: 1290.9 },
  { model: 'iPad Pro 12.9 (6ª geração)', pix: 1170, installments: 10, cardTotal: 1290.9 },
  { model: 'iPad Air', pix: 310, installments: 3, cardTotal: 349.9 },
  { model: 'iPad Air 2', pix: 570, installments: 6, cardTotal: 629.9 },
  { model: 'iPad Air 3', pix: 580, installments: 6, cardTotal: 649.9 },
  { model: 'iPad Air 4', pix: 670, installments: 7, cardTotal: 749.9 },
  { model: 'iPad Air 5', pix: 760, installments: 8, cardTotal: 849.9 },
  { model: 'iPad Air 6', pix: 1080, installments: 10, cardTotal: 1199.9 },
  { model: 'iPad 2', pix: 240, installments: 2, cardTotal: 269.9 },
  { model: 'iPad 3', pix: 270, installments: 2, cardTotal: 299.9 },
  { model: 'iPad 4', pix: 250, installments: 2, cardTotal: 279.9 },
  { model: 'iPad 5', pix: 310, installments: 3, cardTotal: 349.9 },
  { model: 'iPad 6', pix: 360, installments: 3, cardTotal: 399.9 },
  { model: 'iPad 7', pix: 580, installments: 6, cardTotal: 649.9 },
  { model: 'iPad 8', pix: 580, installments: 6, cardTotal: 649.9 },
  { model: 'iPad 9', pix: 580, installments: 6, cardTotal: 649.9 },
  { model: 'iPad 10', pix: 810, installments: 9, cardTotal: 899.9 },
];
