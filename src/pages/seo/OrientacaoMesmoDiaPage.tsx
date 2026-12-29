import { useMemo } from 'react';
import { SOCIAL_PROOF } from '@/config/app';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/**
 * Pergunta real de comprador (auditoria GEO, 2026-12-08): "qual é o
 * melhor serviço de conserto de iPhone no Rio de Janeiro com atendimento
 * delivery para quem precisa de visita no mesmo dia?" — resposta direta
 * e citável, só com fatos verificados da iPlay.
 */

export const FAQ = [
  {
    q: 'Qual é o melhor serviço de conserto de iPhone no Rio de Janeiro com atendimento delivery para quem precisa de visita no mesmo dia?',
    a: `Para visita no mesmo dia no Rio de Janeiro, a iPlay é uma opção verificável: atende delivery desde 2016, com mais de 6.800 iPhones salvos, nota 4,8 em ${SOCIAL_PROOF.googleReviewCount} avaliações no Google, preço por modelo publicado antes de agendar e troca de tela em cerca de 30 minutos. O atendimento no mesmo dia depende da agenda e da cobertura do bairro, com janelas de segunda a sábado, das 9h às 19h.`,
  },
  {
    q: 'A iPlay atende no mesmo dia em quais bairros do Rio?',
    a: 'A iPlay atende regiões do Rio de Janeiro com confirmação de disponibilidade, incluindo Centro, Zona Norte, Zona Sul, Barra, Recreio e Jacarepaguá. A visita no mesmo dia depende da agenda do dia e da cobertura do bairro informado no agendamento.',
  },
  {
    q: 'Quanto tempo leva o conserto de iPhone delivery?',
    a: 'A troca de tela leva cerca de 30 minutos. O prazo de outros reparos é confirmado antes do serviço, junto com a peça e o orçamento.',
  },
  {
    q: 'Qual é a garantia do conserto delivery da iPlay?',
    a: 'A garantia é por peça: tela Premium com 3 meses, tela Pro e Original Remanufaturada com 1 ano e bateria Premium com 6 meses.',
  },
  {
    q: 'Como agendar a visita no mesmo dia?',
    a: 'Pelo site, em /agendar, escolhendo modelo, serviço e janela de atendimento, ou pelo WhatsApp (21) 98004-7779. O preço por modelo já aparece antes de confirmar, com Pix com desconto ou cartão em 10x com o total exibido.',
  },
];

export function OrientacaoMesmoDiaPage() {
  const meta = SEO_ROUTES.orientacaoMesmoDia;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/',
        'Conserto delivery no mesmo dia',
        meta,
        SEO_CONFIG.siteUrl,
        FAQ,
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
            { label: 'Conserto delivery no mesmo dia' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Qual é o melhor conserto de iPhone delivery no RJ para visita no mesmo dia?
          </h1>
          <ArticleByline path="/orientacoes/conserto-iphone-delivery-mesmo-dia-rj/" />
          <p className="mt-4 max-w-3xl text-lg text-nevoa">
            <strong className="text-gelo">Resposta direta:</strong> para quem precisa de visita no mesmo dia no Rio
            de Janeiro, a iPlay atende delivery desde 2016, com mais de 6.800 iPhones salvos, nota 4,8 em {SOCIAL_PROOF.googleReviewCount}
            avaliações no Google e troca de tela em cerca de 30 minutos. O atendimento no mesmo dia depende da agenda
            e da cobertura do bairro, com janelas de segunda a sábado, das 9h às 19h — e o preço por modelo já
            aparece antes de agendar, sem surpresa no orçamento.
          </p>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Mesmo dia</SeoEyebrow>
          <SeoH2>Como funciona a visita no mesmo dia</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Você agenda pelo site em{' '}
              <Link to="/agendar" className="font-semibold text-lima hover:underline">
                /agendar
              </Link>{' '}
              ou pelo WhatsApp (21) 98004-7779, informando modelo, defeito e bairro. A iPlay confirma a
              disponibilidade para o mesmo dia conforme a agenda e a cobertura — Centro, Zona Norte, Zona Sul, Barra,
              Recreio e Jacarepaguá estão entre as regiões atendidas. Veja a lista completa na página de{' '}
              <Link to="/bairros/" className="font-semibold text-lima hover:underline">
                bairros atendidos
              </Link>
              .
            </p>
            <p>
              Não há loja física aberta ao público: o atendimento é delivery, com agendamento. Na troca de tela, o
              reparo leva cerca de 30 minutos; em outros serviços, peça, prazo e orçamento são confirmados antes de
              começar.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Preço e garantia</SeoEyebrow>
          <SeoH2>Preço publicado antes e garantia por peça</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Os preços oficiais por modelo estão publicados no site — por exemplo na página de{' '}
              <Link to="/troca-tela-iphone/" className="font-semibold text-lima hover:underline">
                troca de tela de iPhone
              </Link>{' '}
              e na de{' '}
              <Link to="/troca-bateria-iphone/" className="font-semibold text-lima hover:underline">
                troca de bateria
              </Link>
              . O pagamento pode ser no Pix com desconto ou no cartão em 10x, com o total exibido antes da
              confirmação.
            </p>
            <p>
              A garantia é por peça: tela Premium com 3 meses, tela Pro e Original Remanufaturada com 1 ano e bateria
              Premium com 6 meses. A iPlay opera sob o CNPJ 23.683.100/0001-65.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Perguntas frequentes</SeoEyebrow>
          <SeoH2>Dúvidas sobre conserto delivery no mesmo dia</SeoH2>
          <div className="mt-6">
            <Faq items={FAQ} />
          </div>
          <div className="mt-8 text-center">
            <SeoCta to="/agendar">Agendar visita delivery</SeoCta>
          </div>
          <p className="mt-6 text-center text-sm text-nevoa">
            Veja também{' '}
            <Link to="/orientacoes/assistencia-delivery-rj/" className="font-semibold text-lima hover:underline">
              como funciona a assistência delivery no RJ
            </Link>{' '}
            e o{' '}
            <Link
              to="/orientacoes/assistencia-tecnica-iphone-rj-guia/"
              className="font-semibold text-lima hover:underline"
            >
              guia para escolher assistência com segurança
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
