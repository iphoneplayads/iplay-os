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
              Informe seu bairro, modelo e defeito. A iPlay atende 69 bairros do Rio de Janeiro:
              Zona Sul, Barra, Recreio, Jacarepaguá, Centro, Grande Tijuca e Grande Méier, com
              confirmação de disponibilidade no agendamento. Veja a lista completa na página de{' '}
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
          <SeoEyebrow>Passo a passo</SeoEyebrow>
          <SeoH2>Antes, durante e depois da visita</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              <strong>Antes:</strong> você escolhe o modelo e o serviço, vê o preço e agenda uma
              janela de atendimento de segunda a sábado, das 9h às 19h. Informe o endereço completo
              e, se for prédio ou condomínio, como o técnico entra: portaria, interfone ou
              autorização na recepção.
            </p>
            <p>
              <strong>Durante:</strong> o técnico vai ao endereço combinado — sua casa, seu trabalho
              ou outro local combinado — e faz o reparo no local nos serviços compatíveis. A troca
              de tela, por exemplo, leva cerca de 30 minutos nos modelos compatíveis, dentro da
              janela escolhida.
            </p>
            <p>
              <strong>Depois:</strong> você testa o iPhone com o técnico, recebe a garantia do
              serviço contratado e paga pelo meio combinado. Se precisar acionar a garantia, é só
              chamar no WhatsApp (21) 98004-7779.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Prepare-se</SeoEyebrow>
          <SeoH2>O que ter em mãos</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <ul className="list-disc space-y-2 pl-6">
              <li>O iPhone com defeito, de preferência com alguma carga para os testes.</li>
              <li>Um backup feito antes do atendimento, sempre que possível.</li>
              <li>O endereço completo, com complemento e ponto de referência, se houver.</li>
              <li>Em prédio ou condomínio, a autorização de entrada do técnico na portaria.</li>
            </ul>
            <p>
              Não precisamos acessar suas fotos, mensagens ou aplicativos para fazer o reparo:
              sempre que possível, os testes são feitos com você, sem que precise informar a senha.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Retirada</SeoEyebrow>
          <SeoH2>Quando há retirada do aparelho</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Nem todo reparo é feito no local. Do iPhone 14 em diante, a troca do vidro traseiro é
              feita onde você estiver; do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu
              endereço. Apple Watch e iPad também são atendidos com retirada e devolução. Quando o
              reparo precisa de bancada, isso é confirmado antes da aprovação, junto com o prazo e
              a garantia.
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
