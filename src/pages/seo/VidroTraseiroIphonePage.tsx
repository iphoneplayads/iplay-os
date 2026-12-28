import { useMemo } from 'react';
import { SERVICE_SLUGS } from '@/config/constants';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { vidroTraseiroSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoCta, SeoEyebrow, SeoH2, SeoLead, Steps, ServiceRelatedLinks } from './components/SeoBlocks';
import { ServicePriceExplorer } from './ServicePriceExplorer';
import { StaticBackGlassPriceTable } from './components/StaticServicePriceTables';

const STEPS = [
  { n: '01', title: 'Escolha o modelo', text: 'Selecione a família e o modelo do seu iPhone.' },
  { n: '02', title: 'Veja o preço', text: 'Valor no Pix e no cartão antes de qualquer compromisso.' },
  { n: '03', title: 'Confira o atendimento', text: 'Do iPhone 14 em diante, no local. Do 11 ao 13, retirada e devolução.' },
  { n: '04', title: 'Agende', text: 'Dia e janela conforme a disponibilidade.' },
  { n: '05', title: 'Pronto', text: 'Traseira renovada, com garantia conforme o serviço.' },
];

export const FAQ = [
  {
    q: 'O atendimento é feito no local para qualquer modelo?',
    a: 'Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.',
  },
  {
    q: 'E se o meu modelo não tiver atendimento no local?',
    a: 'Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço, sem você precisar se deslocar.',
  },
  {
    q: 'A troca do vidro traseiro tem garantia?',
    a: 'Sim, com cobertura conforme o serviço contratado — o prazo aparece junto do preço antes da confirmação.',
  },
  {
    q: 'Vocês vão até minha casa?',
    a: 'Sim, no Rio de Janeiro, dentro da janela agendada. Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.',
  },
  {
    q: 'Posso pagar parcelado?',
    a: 'Sim. Pix com desconto; no cartão, parcelas de 2x a 9x conforme o modelo, com o valor total exibido antes da confirmação.',
  },
];

export function VidroTraseiroIphonePage() {
  const meta = SEO_ROUTES.vidroTraseiro;
  const schemas = useMemo(() => vidroTraseiroSchemas(meta, SEO_CONFIG.siteUrl, FAQ), [meta]);
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs
          items={[
            { label: 'Início', href: '/' },
            { label: 'Conserto de iPhone', href: '/conserto-iphone/' },
            { label: 'Vidro traseiro' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Troca de vidro traseiro de iPhone</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Troca de vidro traseiro de iPhone no Rio de Janeiro
          </h1>
          <p className="mt-4 max-w-xl text-lg text-nevoa">
            Vidro traseiro quebrado? Escolha seu modelo, veja o preço e a forma de atendimento do seu iPhone.
          </p>
          <div className="mt-7">
            <a
              href="#modelos"
              className="inline-block rounded-2xl bg-lima px-6 py-3.5 text-center font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Ver preço para meu iPhone
            </a>
          </div>
        </section>

        <section id="modelos" className="mt-14 scroll-mt-24">
          <SeoEyebrow>Preço por modelo</SeoEyebrow>
          <SeoH2>Quanto custa trocar o vidro traseiro?</SeoH2>
          <SeoLead>Valores reais, direto do nosso catálogo — iguais aos do agendamento.</SeoLead>
          <div className="mt-6">
            <StaticBackGlassPriceTable />
          </div>
          <div className="mt-6">
            <ServicePriceExplorer
              serviceSlug={SERVICE_SLUGS.backGlass}
              compareHeading="Confira o valor e a disponibilidade"
              ctaLabel="Agendar troca do vidro traseiro"
            />
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Atendimento</SeoEyebrow>
          <SeoH2>Como funciona o atendimento do vidro traseiro?</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.</p>
            <p>
              Nos dois casos você agenda pelo site ou pelo WhatsApp e não precisa se deslocar: o atendimento é
              delivery no Rio de Janeiro, de segunda a sábado, das 9h às 19h.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>O processo</SeoEyebrow>
          <SeoH2>Do modelo ao reparo</SeoH2>
          <Steps steps={STEPS} />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Dúvidas</SeoEyebrow>
          <SeoH2>Perguntas frequentes</SeoH2>
          <Faq items={FAQ} />
          <div className="mt-8 text-center">
            <SeoCta to={`/agendar?servico=${SERVICE_SLUGS.backGlass}`}>Agendar troca do vidro traseiro</SeoCta>
          </div>
        </section>
        <ServiceRelatedLinks guideHref="/orientacoes/vidro-traseiro-trincado-cuidados/" guideLabel="vidro traseiro do iPhone trincado: o que fazer" />
      </div>
    </>
  );
}
