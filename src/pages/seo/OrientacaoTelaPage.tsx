import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/** Guia de telas — portado do iplayrio.com (2026-12-08). */

export function OrientacaoTelaPage() {
  const meta = SEO_ROUTES.orientacaoTela;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/tela-premium-pro-remanufaturada/',
        'Tela Premium, Pro e Original',
        meta,
        SEO_CONFIG.siteUrl,
      ),
    [meta],
  );
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs
          items={[
            { label: 'Início', href: '/' },
            { label: 'Orientações', href: '/orientacoes/' },
            { label: 'Tela Premium, Pro e Original' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Tela Premium, Pro e Original Remanufaturada: como escolher?
          </h1>
          <ArticleByline path="/orientacoes/tela-premium-pro-remanufaturada/" />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Antes de decidir</SeoEyebrow>
          <SeoH2>Compare o que você utiliza</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Pergunte sobre tecnologia da tela, brilho, cores, toque e recursos compatíveis com o modelo. Os nomes
              comerciais não substituem a descrição técnica da peça.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Remanufatura</SeoEyebrow>
          <SeoH2>Entenda a remanufatura</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Uma peça remanufaturada passou por recuperação. Solicite as características e condições do componente
              disponível; não confunda a categoria com uma tela nova fornecida pela Apple.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Garantia</SeoEyebrow>
          <SeoH2>Compare também a garantia</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Na iPlay, a Premium tem 3 meses; Pro e Original Remanufaturada, 1 ano, conforme as condições do serviço.
              Consulte as opções específicas para seu iPhone na página de{' '}
              <Link to="/troca-tela-iphone/" className="font-semibold text-lima hover:underline">
                troca de tela de iPhone
              </Link>
              .
            </p>
          </div>
          <div className="mt-8 text-center">
            <SeoCta to="/conserto-iphone/">Conheça o atendimento da iPlay</SeoCta>
          </div>
        </section>
      </div>
    </>
  );
}
