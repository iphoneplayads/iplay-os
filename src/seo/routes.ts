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
    title: 'Conserto de iPhone RJ com Delivery | Assistência | iPlay',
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
    canonicalPath: '/agendar/',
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
      'Quebrou o vidro do iPhone, mas imagem e touch continuam funcionando? Veja quando dá para trocar só o vidro e peça o orçamento à iPlay no Rio de Janeiro.',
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
  outrosDefeitos: {
    id: 'outrosDefeitos',
    title: 'Outros defeitos de iPhone no RJ | iPlay',
    description:
      'iPhone não carrega, não liga ou com falha de áudio e câmera? Veja como funciona o diagnóstico e solicite o orçamento grátis com a iPlay no Rio de Janeiro.',
    canonicalPath: '/outros-defeitos-iphone/',
    robots: 'index,follow',
    ogType: 'website',
  },
  orientacoes: {
    id: 'orientacoes',
    title: 'Orientações sobre reparos de iPhone | iPlay',
    description:
      'Dúvidas sobre reparos, peças e atendimento no Rio de Janeiro: bateria, telas, vidro traseiro e delivery.',
    canonicalPath: '/orientacoes/',
    robots: 'index,follow',
    ogType: 'website',
  },
  orientacaoTela: {
    id: 'orientacaoTela',
    title: 'Tela Premium, Pro e Original Remanufaturada: como escolher? | iPlay',
    description:
      'Entenda a diferença entre tela Premium, Pro e Original Remanufaturada: tecnologia, remanufatura e garantia antes de escolher o reparo.',
    canonicalPath: '/orientacoes/tela-premium-pro-remanufaturada/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoBateria: {
    id: 'orientacaoBateria',
    title: 'Por que a bateria do iPhone descarrega rápido? | iPlay',
    description:
      'Brilho alto, apps em segundo plano e sinal fraco podem aumentar o consumo. Saiba quando pedir uma avaliação da bateria do iPhone no RJ.',
    canonicalPath: '/orientacoes/bateria-descarregando-rapido/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoDelivery: {
    id: 'orientacaoDelivery',
    title: 'Como funciona a assistência de iPhone delivery no RJ? | iPlay',
    description:
      'Confirme a cobertura, aprove o orçamento grátis antes do reparo e entenda o delivery inicial e o retorno de garantia da iPlay no Rio de Janeiro.',
    canonicalPath: '/orientacoes/assistencia-delivery-rj/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoGuia: {
    id: 'orientacaoGuia',
    title: 'Assistência Técnica de iPhone no RJ: Como Escolher com Segurança | iPlay',
    description:
      'Guia prático para escolher assistência técnica de iPhone no Rio de Janeiro: critérios de garantia, CNPJ, tipos de tela, avaliação no Google e funcionamento do delivery.',
    canonicalPath: '/orientacoes/assistencia-tecnica-iphone-rj-guia/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoMesmoDia: {
    id: 'orientacaoMesmoDia',
    title: 'Conserto de iPhone delivery no mesmo dia no RJ | iPlay',
    description:
      'Precisa de conserto de iPhone delivery no mesmo dia no Rio de Janeiro? Veja como funciona a visita, prazos, garantia por peça e como agendar com a iPlay.',
    canonicalPath: '/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoVidroTraseiro: {
    id: 'orientacaoVidroTraseiro',
    title: 'Vidro traseiro ou carcaça do iPhone: qual trocar? | iPlay',
    description:
      'Vale mais a pena trocar o vidro traseiro do iPhone ou a carcaça inteira? Entenda quando cada reparo faz sentido e agende atendimento delivery no RJ.',
    canonicalPath: '/orientacoes/vidro-traseiro-ou-carcaca-iphone/',
    robots: 'index,follow',
    ogType: 'article',
  },
  orientacaoVidroTraseiroTrincado: {
    id: 'orientacaoVidroTraseiroTrincado',
    title: 'Vidro traseiro do iPhone trincado: o que fazer | iPlay',
    description:
      'O vidro traseiro do iPhone trincou? Veja os cuidados imediatos, o que verificar antes do reparo e como pedir o orçamento no Rio de Janeiro.',
    canonicalPath: '/orientacoes/vidro-traseiro-trincado-cuidados/',
    robots: 'index,follow',
    ogType: 'article',
  },
  longtailTelaBarra: {
    id: 'longtailTelaBarra',
    title: 'Troca de tela de iPhone na Barra da Tijuca com delivery | iPlay',
    description:
      'Tela do iPhone trincou na Barra da Tijuca? A iPlay troca no seu endereço, seg–sáb 9h–19h, a partir de R$ 297 no Pix. Veja o preço do seu modelo antes de agendar.',
    canonicalPath: '/orientacoes/troca-tela-iphone-barra-da-tijuca/',
    robots: 'index,follow',
    ogType: 'article',
  },
  longtailBateria13: {
    id: 'longtailBateria13',
    title: 'Troca de bateria do iPhone 13 no Rio: preço e delivery | iPlay',
    description:
      'Bateria do iPhone 13 descarregando rápido? Troca com delivery no Rio a partir de R$ 387 no Pix, seg–sáb 9h–19h. Veja as opções e agende.',
    canonicalPath: '/orientacoes/troca-bateria-iphone-13-rio/',
    robots: 'index,follow',
    ogType: 'article',
  },
  longtailVidro14ZonaSul: {
    id: 'longtailVidro14ZonaSul',
    title: 'Vidro traseiro do iPhone 14 trincado na Zona Sul: troca no local | iPlay',
    description:
      'Vidro traseiro do iPhone 14 trincou? Na Zona Sul a iPlay troca no seu endereço, a partir de R$ 440 no Pix, seg–sáb 9h–19h. Peça o orçamento.',
    canonicalPath: '/orientacoes/vidro-traseiro-iphone-14-zona-sul/',
    robots: 'index,follow',
    ogType: 'article',
  },
  quantoCusta: {
    id: 'quantoCusta',
    title: 'Quanto Custa Consertar iPhone no RJ (2026): Tabela de Tela, Bateria e Vidro | iPlay',
    description:
      'Tabela atualizada de preços de conserto de iPhone no Rio de Janeiro em 2026: valores reais de troca de tela, bateria e vidro traseiro do iPhone 11 ao 17 Pro Max.',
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
  sobre: {
    id: 'sobre',
    title: 'Sobre a iPlay | Conserto de iPhone delivery no Rio',
    description:
      'Conheça a iPlay, assistência técnica independente de iPhone que atende em casa ou no trabalho no Rio de Janeiro desde 2016.',
    canonicalPath: '/sobre/',
    robots: 'index,follow',
    ogType: 'website',
  },
  privacidade: {
    id: 'privacidade',
    title: 'Política de privacidade | iPlay',
    description:
      'Veja quais dados a iPlay coleta no agendamento, para que usa, com quem compartilha e como pedir acesso, correção ou exclusão.',
    canonicalPath: '/politica-de-privacidade/',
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
  '/outros-defeitos-iphone/',
  '/orientacoes/',
  '/orientacoes/tela-premium-pro-remanufaturada/',
  '/orientacoes/bateria-descarregando-rapido/',
  '/orientacoes/assistencia-delivery-rj/',
  '/orientacoes/assistencia-tecnica-iphone-rj-guia/',
  '/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/',
  '/orientacoes/vidro-traseiro-ou-carcaca-iphone/',
  '/orientacoes/vidro-traseiro-trincado-cuidados/',
  '/orientacoes/troca-tela-iphone-barra-da-tijuca/',
  '/orientacoes/troca-bateria-iphone-13-rio/',
  '/orientacoes/vidro-traseiro-iphone-14-zona-sul/',
  // Guias estáticos recuperados (public/orientacoes/<slug>/index.html).
  '/orientacoes/bateria-iphone-inchada-o-que-fazer/',
  '/orientacoes/iphone-nao-carrega-o-que-fazer/',
  '/orientacoes/tela-iphone-com-listras-ou-mancha/',
  '/quanto-custa-consertar-iphone-rj/',
  '/dados-conserto-iphone-rio/',
  '/conserto-apple-watch/',
  '/conserto-ipad/',
  '/sobre/',
  '/politica-de-privacidade/',
];
