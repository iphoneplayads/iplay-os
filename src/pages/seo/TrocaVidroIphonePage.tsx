import { Link } from 'react-router-dom';
import { useMemo } from 'react';
import { APP_CONFIG } from '@/config/app';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { vidroSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoEyebrow, SeoH2, SeoLead, Steps, ServiceRelatedLinks } from './components/SeoBlocks';

/**
 * Vidro frontal (etapa 4.5, 2026-12-28): sem preço publicado e sem garantia
 * adicional — orçamento pelo WhatsApp. Nunca escrever apenas "sem garantia":
 * a garantia legal (CDC) continua valendo.
 */

const WA_LINK = `https://wa.me/${APP_CONFIG.company.whatsapp}?text=${encodeURIComponent(
  'Olá! Quebrou o vidro do meu iPhone, mas imagem e touch continuam funcionando. Pode me passar o orçamento da troca somente do vidro?',
)}`;

const STEPS = [
  { n: '01', title: 'Confira os sinais', text: 'Vidro quebrado com imagem e touch normais? Pode ser só o vidro.' },
  { n: '02', title: 'Peça o orçamento', text: 'Envie o modelo do seu iPhone pelo WhatsApp.' },
  { n: '03', title: 'Receba o valor', text: 'O orçamento é passado antes de qualquer compromisso.' },
  { n: '04', title: 'Agende a avaliação', text: 'Dia e janela de atendimento delivery.' },
  { n: '05', title: 'Pronto', text: 'Técnico confirma o escopo e executa o reparo.' },
];

export const FAQ = [
  {
    q: 'Como sei se é só o vidro?',
    a: 'Quando o dano está concentrado no vidro externo e imagem, brilho e touch seguem funcionando normalmente, há boa chance de ser somente o vidro. A confirmação acontece na avaliação do técnico.',
  },
  {
    q: 'E se a imagem ou o touch estiverem com problema?',
    a: 'Aí o caso muda: falhas de imagem, linhas, manchas ou touch defeituoso costumam pedir a troca completa da tela, com opções e preços próprios.',
  },
  {
    q: 'Quanto custa trocar só o vidro?',
    a: 'Trocar só o vidro preserva a tela original do seu iPhone. O valor depende do modelo e da avaliação; peça o orçamento pelo WhatsApp.',
  },
  {
    q: 'A troca do vidro tem garantia?',
    a: 'A iPlay não oferece garantia adicional na troca somente do vidro frontal. Continuam valendo os direitos previstos no Código de Defesa do Consumidor.',
  },
  {
    q: 'Vocês vão até minha casa?',
    a: 'Sim. O atendimento é delivery no Rio de Janeiro, dentro da janela agendada — em casa, no trabalho ou onde for mais conveniente.',
  },
];

export function TrocaVidroIphonePage() {
  const meta = SEO_ROUTES.trocaVidro;
  const schemas = useMemo(() => vidroSchemas(meta, SEO_CONFIG.siteUrl, FAQ), [meta]);
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs
          items={[
            { label: 'Início', href: '/' },
            { label: 'Conserto de iPhone', href: '/conserto-iphone/' },
            { label: 'Troca de vidro' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Troca de vidro de iPhone</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Troca de vidro de iPhone no Rio de Janeiro
          </h1>
          <p className="mt-4 max-w-xl text-lg text-nevoa">
            Quebrou o vidro, mas a imagem e o touch continuam funcionando normalmente? Em alguns casos é possível
            substituir somente o vidro, preservando o display.
          </p>
          <div className="mt-7">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-2xl bg-lima px-6 py-3.5 text-center font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Vidro ou tela</SeoEyebrow>
          <SeoH2>Trocar somente o vidro ou a tela completa?</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              A troca somente do vidro pode ser uma possibilidade quando o dano está concentrado no vidro externo e
              display, imagem e touch permanecem funcionando adequadamente.
            </p>
            <p>
              Se houver falhas de imagem, linhas, manchas, ausência de imagem ou touch defeituoso, pode ser necessária
              avaliação para a{' '}
              <Link to="/troca-tela-iphone/" className="font-semibold text-lima hover:underline">
                troca completa da tela do iPhone
              </Link>
              , que tem opções e preços próprios por modelo.
            </p>
            <p>Nada aqui substitui a avaliação: o técnico confirma o escopo correto no atendimento.</p>
          </div>
        </section>

        <section id="orcamento" className="mt-14 scroll-mt-24">
          <SeoEyebrow>Orçamento</SeoEyebrow>
          <SeoH2>Quanto custa trocar só o vidro?</SeoH2>
          <SeoLead>
            Trocar só o vidro preserva a tela original do seu iPhone. O valor depende do modelo e da avaliação; peça o
            orçamento pelo WhatsApp.
          </SeoLead>
          <div className="mt-6">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-2xl bg-lima px-6 py-3.5 text-center font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>O processo</SeoEyebrow>
          <SeoH2>Como funciona com a iPlay?</SeoH2>
          <Steps steps={STEPS} />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Dúvidas</SeoEyebrow>
          <SeoH2>Perguntas frequentes</SeoH2>
          <Faq items={FAQ} />
          <div className="mt-8 text-center">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block rounded-2xl bg-lima px-6 py-3.5 text-center font-bold text-noite transition hover:brightness-110 active:scale-[0.99]"
            >
              Pedir orçamento no WhatsApp
            </a>
          </div>
        </section>
        <ServiceRelatedLinks guideHref="/orientacoes/tela-premium-pro-remanufaturada/" guideLabel="tela Premium, Pro e Original Remanufaturada: como escolher" />
      </div>
    </>
  );
}
