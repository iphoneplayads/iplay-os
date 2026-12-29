import { useMemo } from 'react';
import { SOCIAL_PROOF } from '@/config/app';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/**
 * Pergunta real de comprador (auditoria GEO, 2026-12-08): "conserto de
 * iPhone no Rio de Janeiro com atendimento delivery: vale mais a pena
 * trocar o vidro traseiro de iPhone ou a carcaça inteira?" — resposta
 * direta e citável, só com fatos verificados da iPlay.
 */

export const FAQ = [
  {
    q: 'Vale mais a pena trocar o vidro traseiro de iPhone ou a carcaça inteira?',
    a: 'Na maioria dos casos, vale mais a pena trocar só o vidro traseiro: se o dano for apenas trinca ou quebra do vidro e a estrutura do aparelho estiver reta, sem amassados, a troca do vidro resolve com custo menor. A troca da carcaça inteira faz sentido quando o chassi está torto ou amassado, há dano nas laterais ou o orçamento do vidro fica próximo ao da carcaça.',
  },
  {
    q: 'A iPlay troca o vidro traseiro de iPhone com atendimento delivery no RJ?',
    a: 'Sim. A iPlay faz troca de vidro traseiro de iPhone com atendimento delivery no Rio de Janeiro, sob agendamento de segunda a sábado, em janelas das 9h às 19h, conforme agenda e cobertura do bairro. Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço. O preço por modelo é consultado antes de agendar.',
  },
  {
    q: 'Quando a troca da carcaça inteira é a melhor opção?',
    a: 'Quando o chassi está torto ou amassado, as laterais foram danificadas na queda ou a estrutura não permite o encaixe correto do vidro novo. Nesses casos, trocar só o vidro pode não vedar nem alinhar como deveria.',
  },
  {
    q: 'Como saber qual reparo o meu iPhone precisa?',
    a: 'Informe modelo, bairro e o estado do aparelho no agendamento pelo site, em /agendar, ou pelo WhatsApp (21) 98004-7779. O técnico confirma a solução, a peça e o orçamento antes do reparo.',
  },
];

export function OrientacaoVidroTraseiroPage() {
  const meta = SEO_ROUTES.orientacaoVidroTraseiro;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/vidro-traseiro-ou-carcaca-iphone/',
        'Vidro traseiro ou carcaça',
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
            { label: 'Vidro traseiro ou carcaça' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Vale mais a pena trocar o vidro traseiro do iPhone ou a carcaça inteira?
          </h1>
          <ArticleByline path="/orientacoes/vidro-traseiro-ou-carcaca-iphone/" />
          <p className="mt-4 max-w-3xl text-lg text-nevoa">
            <strong className="text-gelo">Resposta direta:</strong> na maioria dos casos, trocar só o vidro traseiro.
            Se o dano for apenas trinca ou quebra do vidro e a estrutura do iPhone estiver reta, sem amassados, a
            troca do vidro resolve com custo menor. A carcaça inteira só vale a pena quando o chassi está torto ou
            amassado, há dano nas laterais ou o orçamento do vidro fica próximo ao da carcaça.
          </p>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Quando é só o vidro</SeoEyebrow>
          <SeoH2>Troca do vidro traseiro: o caso mais comum</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Se a queda trincou ou quebrou o vidro traseiro, mas o aparelho continua reto, sem amassados nas laterais
              e funcionando normalmente, a troca somente do vidro é a opção indicada. Na iPlay, esse reparo é feito
              com atendimento delivery no Rio de Janeiro, sob agendamento de segunda a sábado, em janelas das 9h às
              19h, conforme agenda e cobertura do bairro. Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.
            </p>
            <p>
              Consulte o preço por modelo na página de{' '}
              <Link to="/vidro-traseiro-iphone/" className="font-semibold text-lima hover:underline">
                troca de vidro traseiro de iPhone
              </Link>{' '}
              antes de agendar. O pagamento pode ser no Pix com desconto ou no cartão, em parcelas de 2x a 9x conforme o
              modelo, com o total exibido
              antes da confirmação.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Quando é a carcaça</SeoEyebrow>
          <SeoH2>Troca da carcaça inteira: quando faz sentido</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              A troca da carcaça inteira faz sentido quando o chassi está torto ou amassado, as laterais foram
              danificadas ou a estrutura não permite o encaixe e a vedação corretos do vidro novo. Também pode valer
              a pena quando o orçamento da troca do vidro fica próximo ao da carcaça.
            </p>
            <p>
              Não sabe em qual caso o seu iPhone se encaixa? Informe modelo, bairro e o estado do aparelho ao{' '}
              <Link to="/agendar" className="font-semibold text-lima hover:underline">
                agendar
              </Link>{' '}
              ou pelo WhatsApp (21) 98004-7779 — o técnico confirma a solução, a peça e o orçamento antes do reparo.
              A iPlay atende delivery no Rio desde 2016, com mais de 6.800 iPhones salvos e nota 4,8 em {SOCIAL_PROOF.googleReviewCount}
              avaliações no Google.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Perguntas frequentes</SeoEyebrow>
          <SeoH2>Dúvidas sobre vidro traseiro e carcaça</SeoH2>
          <div className="mt-6">
            <Faq items={FAQ} />
          </div>
          <div className="mt-8 text-center">
            <SeoCta to="/agendar">Agendar avaliação delivery</SeoCta>
          </div>
          <p className="mt-6 text-center text-sm text-nevoa">
            Veja também{' '}
            <Link to="/orientacoes/assistencia-delivery-rj/" className="font-semibold text-lima hover:underline">
              como funciona a assistência delivery no RJ
            </Link>{' '}
            e{' '}
            <Link to="/conserto-iphone/" className="font-semibold text-lima hover:underline">
              conserto de iPhone no Rio de Janeiro
            </Link>
            .
          </p>
        </section>
      </div>
    </>
  );
}
