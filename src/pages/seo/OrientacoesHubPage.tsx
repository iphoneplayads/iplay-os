import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacoesHubSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoEyebrow, SeoH2 } from './components/SeoBlocks';

/**
 * Hub de orientações — portado do iplayrio.com (2026-12-08).
 * Lista os guias publicados no .com.br, incluindo o de vidro traseiro
 * trincado (etapa 2 do plano iPlay, 2026-12-23).
 */

const ARTICLES = [
  {
    href: '/orientacoes/bateria-descarregando-rapido/',
    title: 'Por que a bateria do iPhone descarrega rápido?',
    text: 'Consumo nem sempre é defeito: veja o que revisar e quando pedir uma avaliação.',
  },
  {
    href: '/orientacoes/tela-premium-pro-remanufaturada/',
    title: 'Tela Premium, Pro e Original Remanufaturada: como escolher?',
    text: 'Compare tecnologia, remanufatura e garantia antes de decidir.',
  },
  {
    href: '/orientacoes/assistencia-delivery-rj/',
    title: 'Como funciona a assistência de iPhone delivery no RJ?',
    text: 'Cobertura, orçamento grátis antes do reparo e retorno de garantia.',
  },
  {
    href: '/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/',
    title: 'Qual é o melhor conserto de iPhone delivery no RJ para visita no mesmo dia?',
    text: 'Visita no mesmo dia conforme agenda e cobertura, troca de tela em cerca de 30 minutos e preço antes de agendar.',
  },
  {
    href: '/orientacoes/vidro-traseiro-ou-carcaca-iphone/',
    title: 'Vale mais a pena trocar o vidro traseiro do iPhone ou a carcaça inteira?',
    text: 'Na maioria dos casos, só o vidro. Veja quando a carcaça inteira faz sentido.',
  },
  {
    href: '/orientacoes/vidro-traseiro-trincado-cuidados/',
    title: 'Vidro traseiro do iPhone trincado: o que fazer',
    text: 'Cuidados imediatos, o que verificar antes do reparo e como pedir o orçamento.',
  },
  {
    href: '/orientacoes/troca-tela-iphone-barra-da-tijuca/',
    title: 'Troca de tela de iPhone na Barra da Tijuca',
    text: 'Troca no seu endereço, a partir de R$ 297 no Pix, seg–sáb 9h–19h.',
  },
  {
    href: '/orientacoes/troca-bateria-iphone-13-rio/',
    title: 'Troca de bateria do iPhone 13 no Rio',
    text: 'Primeira linha R$ 387 ou Premium homologada R$ 397 no Pix, com delivery.',
  },
  {
    href: '/orientacoes/vidro-traseiro-iphone-14-zona-sul/',
    title: 'Vidro traseiro do iPhone 14 na Zona Sul: troca no local',
    text: 'Do iPhone 14 em diante, troca no seu endereço, a partir de R$ 260 no Pix.',
  },
  {
    href: '/orientacoes/bateria-iphone-inchada-o-que-fazer/',
    title: 'Bateria do iPhone inchada: o que fazer agora',
    text: 'A bateria inchou e levantou a tela? Veja o que fazer agora e o que evitar.',
    staticPage: true,
  },
  {
    href: '/orientacoes/iphone-nao-carrega-o-que-fazer/',
    title: 'iPhone não carrega: o que verificar e quando consertar',
    text: 'Verificações simples, causas mais comuns e quando pedir o conserto.',
    staticPage: true,
  },
  {
    href: '/orientacoes/tela-iphone-com-listras-ou-mancha/',
    title: 'Tela do iPhone com listras ou mancha: tem conserto?',
    text: 'Listras, mancha preta ou metade da tela apagada: causas e solução.',
    staticPage: true,
  },
  {
    href: '/orientacoes/assistencia-tecnica-iphone-rj-guia/',
    title: 'Assistência Técnica de iPhone no RJ: Como Escolher com Segurança',
    text: 'Checklist de 6 critérios verificáveis e perguntas frequentes.',
  },
];

export function OrientacoesHubPage() {
  const meta = SEO_ROUTES.orientacoes;
  const schemas = useMemo(() => orientacoesHubSchemas(meta, SEO_CONFIG.siteUrl), [meta]);
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs items={[{ label: 'Início', href: '/' }, { label: 'Orientações' }]} />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Orientações sobre reparos de iPhone
          </h1>
          <p className="mt-4 max-w-xl text-lg text-nevoa">
            Dúvidas sobre reparos, peças e atendimento no Rio de Janeiro.
          </p>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Guias</SeoEyebrow>
          <SeoH2>Orientações para cuidar do seu iPhone</SeoH2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {ARTICLES.map((article) => {
              const cardClass =
                'group rounded-3xl border border-linha bg-musgo p-6 transition hover:border-lima active:scale-[0.99]';
              const cardBody = (
                <>
                  <p className="font-display text-lg font-extrabold leading-snug text-gelo">{article.title}</p>
                  <p className="mt-2 text-sm text-cinza">{article.text}</p>
                  <span className="mt-3 block text-sm font-bold text-lima">Ler orientação →</span>
                </>
              );
              // Guias estáticos (public/orientacoes/<slug>/): link normal,
              // fora do router, para o servidor entregar o HTML do guia.
              return 'staticPage' in article && article.staticPage ? (
                <a key={article.href} href={article.href} className={cardClass}>
                  {cardBody}
                </a>
              ) : (
                <Link key={article.href} to={article.href} className={cardClass}>
                  {cardBody}
                </Link>
              );
            })}
          </div>
        </section>
      </div>
    </>
  );
}
