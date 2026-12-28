import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/** Guia de delivery — portado do iplayrio.com (2026-12-08). */

export function OrientacaoDeliveryPage() {
  const meta = SEO_ROUTES.orientacaoDelivery;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/assistencia-delivery-rj/',
        'Assistência delivery no RJ',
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
            { label: 'Assistência delivery no RJ' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Como funciona a assistência de iPhone delivery no RJ?
          </h1>
          <ArticleByline path="/orientacoes/assistencia-delivery-rj/" />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Cobertura</SeoEyebrow>
          <SeoH2>Confirme a cobertura</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Informe seu bairro, modelo e defeito. A iPlay atende regiões do Rio de Janeiro com confirmação de
              disponibilidade, incluindo Centro, Zona Norte, Zona Sul, Barra, Recreio e Jacarepaguá. Veja a lista
              completa na página de{' '}
              <Link to="/bairros/" className="font-semibold text-lima hover:underline">
                bairros atendidos
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Orçamento</SeoEyebrow>
          <SeoH2>Aprove o orçamento antes do reparo</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              O orçamento é grátis. O técnico confirma a solução, a peça e o prazo. O atendimento no mesmo dia depende
              da agenda e das peças disponíveis.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Garantia</SeoEyebrow>
          <SeoH2>Delivery inicial e retorno de garantia</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              No atendimento inicial, o deslocamento é cortesia conforme cobertura. Para atendimento de garantia, pode
              haver taxa de deslocamento de até R$ 100, conforme o bairro. A garantia depende do serviço contratado.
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
