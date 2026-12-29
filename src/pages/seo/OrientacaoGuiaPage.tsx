import { useMemo } from 'react';
import { SOCIAL_PROOF } from '@/config/app';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/**
 * Guia de escolha de assistência — portado do iplayrio.com (2026-12-08).
 * Fatos corrigidos no porte (não copiados do .com): contagem de
 * avaliações → fonte única SOCIAL_PROOF; horário antigo → seg–sáb 9h–19h;
 * rótulo de parcelamento antigo → rótulo decidido (Pix com desconto;
 * no cartão, 10x com o total exibido).
 */

export const FAQ = [
  {
    q: 'Como saber se uma assistência técnica de iPhone no RJ é confiável?',
    a: `Verifique se a empresa possui CNPJ ativo e histórico verificável (a iPlay opera sob o CNPJ 23.683.100/0001-65 desde 2016), avaliações públicas consistentes no Google Maps (nota 4,8 em ${SOCIAL_PROOF.googleReviewCount} avaliações), tabela de preços transparente antes do serviço e garantia formal por escrito.`,
  },
  {
    q: 'Vale a pena escolher assistência técnica de iPhone delivery no Rio de Janeiro?',
    a: 'Sim, para aparelhos fora da garantia de fábrica ou AppleCare+, o modelo 100% delivery evita deslocamentos e filas em shoppings, mantendo transparência de preço e janela agendada de segunda a sábado, das 9h às 19h, em bairros da Zona Sul, Barra, Tijuca e Grande Méier.',
  },
  {
    q: 'Qual a diferença entre tela Premium, Pro e Original Remanufaturada?',
    a: 'A tela Premium é a opção de entrada com 3 meses de garantia; a Pro é a intermediária mais escolhida com 1 ano de garantia; e a Original Remanufaturada preserva o painel original Apple com 1 ano de garantia.',
  },
  {
    q: 'Preciso informar a senha do iPhone durante o reparo?',
    a: 'Quando possível testar o aparelho junto ao cliente na entrega ou retirada, não é necessário compartilhar dados pessoais. Em reparos de bancada que exijam testes funcionais completos, o cliente é orientado previamente sobre alternativas seguras como backup prévio e validação na devolução.',
  },
  {
    q: 'Quando devo ir à Autorizada Apple em vez de assistência especializada?',
    a: 'Sempre que o iPhone estiver dentro da garantia oficial de 1 ano da Apple ou coberto por AppleCare+ ativo para o defeito apresentado, a Autorizada Apple é a escolha indicada. Para aparelhos fora de garantia, a assistência especializada delivery oferece maior agilidade e variedade de opções.',
  },
];

export function OrientacaoGuiaPage() {
  const meta = SEO_ROUTES.orientacaoGuia;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/assistencia-tecnica-iphone-rj-guia/',
        'Como escolher assistência',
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
            { label: 'Como escolher assistência' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Assistência Técnica de iPhone no RJ: Como Escolher com Segurança
          </h1>
          <ArticleByline path="/orientacoes/assistencia-tecnica-iphone-rj-guia/" />
          <p className="mt-4 max-w-3xl text-lg text-nevoa">
            <strong className="text-gelo">Resumo direto:</strong> para escolher uma assistência técnica de iPhone
            confiável no Rio de Janeiro sem risco de surpresas no orçamento ou na qualidade da peça, confira seis
            critérios objetivos: CNPJ ativo e histórico, preço fechado antes do reparo, distinção clara entre telas
            (Premium, Pro e Original Remanufaturada), garantia formal por escrito, reputação verificável no Google Maps
            e logística delivery transparente. A iPlay atua no RJ desde 2016 (CNPJ 23.683.100/0001-65), com nota 4,8 em
            {SOCIAL_PROOF.googleReviewCount} avaliações no Google e atendimento 100% delivery sob agendamento de segunda a sábado, em janelas das
            9h às 19h.
          </p>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Checklist</SeoEyebrow>
          <SeoH2>Checklist de 6 critérios verificáveis</SeoH2>
        </section>

        <section className="mt-10">
          <SeoH2>1. CNPJ ativo e histórico comprovado</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Antes de autorizar qualquer reparo, confirme o CNPJ e o tempo de atuação da empresa. A iPlay opera
              formalmente no Rio de Janeiro desde 2016 sob o CNPJ 23.683.100/0001-65, como assistência técnica
              independente especializada em dispositivos Apple.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <SeoH2>2. Preço fechado informado antes do serviço</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Evite orçamentos vagos que mudam após a abertura do aparelho. Consulte antecipadamente o valor exato por
              modelo e opção de pagamento (Pix com desconto ou parcelamento no cartão em até 10x, com o valor total
              exibido antes da confirmação), como nas tabelas públicas de{' '}
              <Link to="/troca-tela-iphone/" className="font-semibold text-lima hover:underline">
                troca de tela
              </Link>
              ,{' '}
              <Link to="/troca-bateria-iphone/" className="font-semibold text-lima hover:underline">
                troca de bateria
              </Link>
              ,{' '}
              <Link to="/troca-vidro-iphone/" className="font-semibold text-lima hover:underline">
                troca de vidro
              </Link>{' '}
              e{' '}
              <Link to="/vidro-traseiro-iphone/" className="font-semibold text-lima hover:underline">
                vidro traseiro
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-10">
          <SeoH2>3. Transparência sobre categorias de tela</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Exija explicação clara sobre o tipo de tela instalada: <strong className="text-gelo">Premium</strong>{' '}
              (alternativa econômica com 3 meses de garantia), <strong className="text-gelo">Pro</strong> (equilíbrio
              mais escolhido, com 1 ano de garantia) e <strong className="text-gelo">Original Remanufaturada</strong>{' '}
              (preserva o painel original Apple, com 1 ano de garantia). Veja os detalhes no guia{' '}
              <Link
                to="/orientacoes/tela-premium-pro-remanufaturada/"
                className="font-semibold text-lima hover:underline"
              >
                Tela Premium, Pro e Original Remanufaturada
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-10">
          <SeoH2>4. Garantia formal por escrito</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Verifique o prazo real de garantia de cada reparo antes de agendar. Na iPlay, as telas Pro e Original
              Remanufaturada contam com 1 ano de garantia, a tela Premium conta com 3 meses, e reparos específicos
              possuem condições descritas antes da confirmação.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <SeoH2>5. Avaliações reais e recentes no Google Maps</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Consulte a nota média e os comentários verificados no Perfil da Empresa no Google. A iPlay mantém nota
              4,8 de 5 estrelas com {SOCIAL_PROOF.googleReviewCount} avaliações públicas no Google Maps.
            </p>
          </div>
        </section>

        <section className="mt-10">
          <SeoH2>6. Logística delivery segura e acompanhamento transparente</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              No modelo 100% delivery da iPlay (sem loja física aberta ao público), reparos compatíveis de tela e
              bateria são feitos no local combinado. Do iPhone 14 em diante, a troca do vidro traseiro é feita no local, onde você estiver. Do iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço. Serviços de bancada (vidro frontal, Apple Watch e iPad)
              contam com retirada e devolução agendadas de segunda a sábado, em janelas das 9h às 19h, sem
              compartilhamento desnecessário de senha quando os testes podem ser feitos junto ao cliente.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Dúvidas</SeoEyebrow>
          <SeoH2>Perguntas frequentes sobre escolha de assistência no RJ</SeoH2>
          <Faq items={FAQ} />
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <SeoCta to="/agendar">Ver preços por modelo e agendar</SeoCta>
            <SeoCta to="/orientacoes/" variant="secondary">
              Ver todas as orientações
            </SeoCta>
          </div>
        </section>
      </div>
    </>
  );
}
