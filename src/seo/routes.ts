/**
 * Metadados por rota (SEO MASTER — P0, 2026-12-06).
 * "iPlay OS" NÃO aparece na comunicação pública — a marca é "iPlay".
 * Domínio principal: https://iplayrio.com.br.
 */

export interface SeoRouteMeta {
  id: string;
  title: string;
  description: string;
  /** Path canônico (sem query). `null` = sem canonical nesta fase. */
  canonicalPath: string | null;
  robots: string;
  ogType: 'website' | 'article';
}

export const SEO_ROUTES = {
  home: {
    id: 'home',
    title: 'Conserto de iPhone RJ com Delivery | Assistência Técnica | iPlay',
    description:
      'Conserto de iPhone no Rio de Janeiro com atendimento delivery: escolha o modelo, veja o preço antes de agendar e receba o técnico onde você estiver.',
    canonicalPath: '/',
    robots: 'index,follow',
    ogType: 'website',
  },
  agendar: {
    id: 'agendar',
    title: 'Agendar conserto de iPhone — iPlay',
    description:
      'Agende o conserto do seu iPhone com a iPlay: escolha o modelo, confira o valor e selecione dia e janela de atendimento delivery.',
    // /agendar?servico=* canonicaliza para /agendar (sem query).
    canonicalPath: '/agendar',
    // Conversão, não aquisição: futuras landings SEO assumem o orgânico.
    robots: 'noindex,follow',
    ogType: 'website',
  },
  admin: {
    id: 'admin',
    title: 'iPlay — Admin',
    description: 'Área administrativa da iPlay.',
    canonicalPath: null,
    robots: 'noindex,nofollow',
    ogType: 'website',
  },
  notFound: {
    id: 'notFound',
    title: 'Página não encontrada — iPlay',
    description: 'A página que você procurou não foi encontrada. Volte ao início ou agende o conserto do seu iPhone.',
    canonicalPath: null,
    robots: 'noindex,follow',
    ogType: 'website',
  },
  conserto: {
    id: 'conserto',
    title: 'Conserto de iPhone no Rio de Janeiro | iPlay',
    description:
      'Seu iPhone deu problema? Veja o preço antes de agendar. A iPlay oferece conserto de iPhone com atendimento delivery no Rio de Janeiro.',
    canonicalPath: '/conserto-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  trocaTela: {
    id: 'trocaTela',
    title: 'Troca de Tela de iPhone no Rio de Janeiro | iPlay',
    description:
      'Quebrou a tela do iPhone? Escolha seu modelo, compare as opções de tela, veja o preço e agende seu atendimento com a iPlay no Rio de Janeiro.',
    canonicalPath: '/troca-tela-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  trocaBateria: {
    id: 'trocaBateria',
    title: 'Troca de Bateria de iPhone no Rio de Janeiro | iPlay',
    description:
      'A bateria do iPhone está descarregando rápido? Escolha seu modelo, veja o preço da troca de bateria e agende seu atendimento com a iPlay no Rio de Janeiro.',
    canonicalPath: '/troca-bateria-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  trocaVidro: {
    id: 'trocaVidro',
    title: 'Troca de Vidro de iPhone no Rio de Janeiro | iPlay',
    description:
      'Quebrou o vidro do iPhone, mas imagem e touch continuam funcionando? Veja como funciona a troca somente do vidro, consulte o preço e agende com a iPlay.',
    canonicalPath: '/troca-vidro-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  vidroTraseiro: {
    id: 'vidroTraseiro',
    title: 'Troca de Vidro Traseiro de iPhone no Rio de Janeiro | iPlay',
    description:
      'Quebrou o vidro traseiro do iPhone? Escolha seu modelo, consulte o preço e veja a disponibilidade do atendimento com a iPlay no Rio de Janeiro.',
    canonicalPath: '/vidro-traseiro-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  quantoCusta: {
    id: 'quantoCusta',
    title: 'Quanto Custa Consertar iPhone no RJ (2026): Tabela de Tela, Bateria e Vidro | iPlay',
    description:
      'Tabela atualizada de preços de conserto de iPhone no Rio de Janeiro em 2026: valores reais de troca de tela, bateria, vidro frontal e traseiro do iPhone 11 ao 17 Pro Max.',
    canonicalPath: '/quanto-custa-consertar-iphone-rj/',
    robots: 'index,follow',
    ogType: 'website',
  },
  appleWatch: {
    id: 'appleWatch',
    title: 'Conserto de Apple Watch no Rio de Janeiro | Assistência Delivery | iPlay',
    description:
      'Conserto de Apple Watch no Rio de Janeiro com logística delivery sob agendamento. Avaliação gratuita para troca de vidro, tela, bateria e falhas de touch.',
    canonicalPath: '/conserto-apple-watch/',
    robots: 'index,follow',
    ogType: 'website',
  },
  ipad: {
    id: 'ipad',
    title: 'Conserto de iPad no Rio de Janeiro | Tela, Vidro e Bateria | iPlay',
    description:
      'Assistência técnica de iPad no Rio de Janeiro com retirada e entrega sob agendamento. Orçamento gratuito para troca de vidro, display e bateria de iPad.',
    canonicalPath: '/conserto-ipad/',
    robots: 'index,follow',
    ogType: 'website',
  },
  bairros: {
    id: 'bairros',
    title: 'Conserto de iPhone nos Bairros do Rio de Janeiro | iPlay',
    description:
      'Encontre a página de conserto de iPhone da iPlay para bairros da Zona Sul, Barra, Jacarepaguá, Grande Méier e Grande Tijuca. Atendimento delivery sob agendamento.',
    canonicalPath: '/bairros/',
    robots: 'index,follow',
    ogType: 'website',
  },
} satisfies Record<string, SeoRouteMeta>;

/**
 * URLs públicas, canônicas e indexáveis que EXISTEM (sitemap desta fase).
 * /bairros/ NÃO entra aqui — já vive no sitemap próprio de bairros
 * (/bairros/sitemap-bairros.xml), para não duplicar.
 */
export const SEO_SITEMAP_PATHS: string[] = [
  '/',
  '/conserto-iphone/',
  '/troca-tela-iphone/',
  '/troca-bateria-iphone/',
  '/troca-vidro-iphone/',
  '/vidro-traseiro-iphone/',
  '/quanto-custa-consertar-iphone-rj/',
  '/conserto-apple-watch/',
  '/conserto-ipad/',
];
