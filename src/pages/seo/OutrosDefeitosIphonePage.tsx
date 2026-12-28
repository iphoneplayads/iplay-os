import { useMemo } from 'react';
import { APP_CONFIG } from '@/config/app';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { servicePageSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ServiceRelatedLinks } from './components/SeoBlocks';

/**
 * Outros defeitos — portado do iplayrio.com (2026-12-08).
 * Sem preço cadastrado: orçamento grátis via WhatsApp, como no .com.
 */

const WA_LINK = `https://wa.me/${APP_CONFIG.company.whatsapp}?text=${encodeURIComponent(
  'Olá! Meu iPhone tem outro defeito e quero um orçamento grátis.',
)}`;

export function OutrosDefeitosIphonePage() {
  const meta = SEO_ROUTES.outrosDefeitos;
  const schemas = useMemo(
    () =>
      servicePageSchemas('Outros defeitos de iPhone', '/outros-defeitos-iphone/', 'Outros defeitos', meta, SEO_CONFIG.siteUrl),
    [meta],
  );
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs
          items={[
            { label: 'Início', href: '/' },
            { label: 'Conserto de iPhone', href: '/conserto-iphone/' },
            { label: 'Outros defeitos' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Outros defeitos</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Outros defeitos de iPhone no RJ
          </h1>
          <p className="mt-4 max-w-xl text-lg text-nevoa">
            iPhone não carrega, não liga ou com falha de áudio e câmera? Veja como funciona o diagnóstico e solicite o
            orçamento grátis.
          </p>
          <div className="mt-7">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-2xl bg-lima px-6 py-3.5 text-center font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Descrever o problema no WhatsApp
            </a>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Diagnóstico</SeoEyebrow>
          <SeoH2>iPhone não carrega</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Informe se o aparelho reconhece o cabo e se o defeito começou depois de uma queda ou contato com líquido.
              A avaliação diferencia acessórios, conector, bateria e outras causas.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Diagnóstico</SeoEyebrow>
          <SeoH2>iPhone não liga</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Descreva o comportamento ao conectar o carregador, se houve impacto e se o aparelho apresenta sinais de
              funcionamento. O diagnóstico define o procedimento indicado.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Diagnóstico</SeoEyebrow>
          <SeoH2>Áudio, câmeras e outros sintomas</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Conte o que deixou de funcionar e o modelo do aparelho. A disponibilidade do reparo e da peça é confirmada
              após avaliação.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Orçamento</SeoEyebrow>
          <SeoH2>Quanto custa o diagnóstico e o reparo?</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Não há valor de reparo cadastrado para “Outro problema” no catálogo público. Solicite o orçamento grátis.
              O técnico informa a solução, o valor e o prazo antes da aprovação, conforme as condições do atendimento.
            </p>
          </div>
          <div className="mt-8 text-center">
            <SeoCta to="/agendar">Agendar atendimento</SeoCta>
          </div>
        </section>
        <ServiceRelatedLinks guideHref="/orientacoes/iphone-nao-carrega-o-que-fazer/" guideLabel="iPhone não carrega: o que verificar e quando consertar" guideStatic />
      </div>
    </>
  );
}
