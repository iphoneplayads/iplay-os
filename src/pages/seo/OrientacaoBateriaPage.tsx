import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/** Guia de bateria — portado do iplayrio.com (2026-12-08). */

export function OrientacaoBateriaPage() {
  const meta = SEO_ROUTES.orientacaoBateria;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/bateria-descarregando-rapido/',
        'Bateria descarregando rápido',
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
            { label: 'Bateria descarregando rápido' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Por que a bateria do iPhone descarrega rápido?
          </h1>
          <ArticleByline path="/orientacoes/bateria-descarregando-rapido/" />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Consumo</SeoEyebrow>
          <SeoH2>Consumo não é sempre defeito</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Brilho alto, atividade em segundo plano, jogos e sinal de rede fraco podem aumentar o consumo. Confira o
              uso por aplicativo em Ajustes e observe se o comportamento começou após alguma mudança.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Avaliação</SeoEyebrow>
          <SeoH2>Quando pedir uma avaliação</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Desligamentos inesperados, alertas do sistema ou autonomia insuficiente mesmo após revisar o uso
              justificam diagnóstico. Se houver estufamento, interrompa o uso e procure assistência; não pressione nem
              perfure a bateria.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Contratação</SeoEyebrow>
          <SeoH2>Como contratar o serviço no RJ</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Informe o modelo e os sintomas. A iPlay confirma disponibilidade da bateria, preço, prazo e cobertura do
              delivery antes do agendamento. Veja os valores na página de{' '}
              <Link to="/troca-bateria-iphone/" className="font-semibold text-lima hover:underline">
                troca de bateria de iPhone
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
