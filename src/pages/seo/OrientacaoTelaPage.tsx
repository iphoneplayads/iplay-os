import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { SCREEN_CAMPAIGN_PRICES } from '@/data/prices/screen-campaign';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/**
 * Guia de telas — portado do iplayrio.com (2026-12-08); comparação
 * Premium × Pro × Original Remanufaturada com imagem, tabelas e preço
 * do iPhone 13 (2026-12-28). Preços vêm da mesma fonte da tabela
 * principal (src/data/prices/screen-campaign.ts) — nunca redigitar.
 */

const COMPARACAO: Array<{ rotulo: string; valores: [string, string, string] }> = [
  { rotulo: 'Tecnologia', valores: ['Incell (LCD)', 'Soft OLED', 'Peça original recuperada'] },
  { rotulo: 'Brilho', valores: ['Menor', 'Maior', 'Padrão original'] },
  { rotulo: 'Cores', valores: ['Mais suaves', 'Vivas', 'Padrão original'] },
  { rotulo: 'Preto', valores: ['Acinzentado', 'Profundo', 'Padrão original'] },
  { rotulo: 'Bateria', valores: ['Consome mais', 'Consome menos', 'Padrão original'] },
  { rotulo: 'Garantia', valores: ['3 meses', '1 ano', '1 ano'] },
  { rotulo: 'Preço', valores: ['O menor', 'Intermediário', 'O maior'] },
];

const QUANDO_ESCOLHER: Array<{ titulo: string; texto: string }> = [
  {
    titulo: 'Premium',
    texto:
      'Para gastar menos e voltar a usar o iPhone. As cores são mais suaves e o preto fica acinzentado, mas a tela atende bem ao uso do dia a dia.',
  },
  {
    titulo: 'Pro',
    texto:
      'Para ter cores vivas, preto profundo e 1 ano de garantia, pagando menos que na Original Remanufaturada.',
  },
  {
    titulo: 'Original Remanufaturada',
    texto:
      'Para manter o padrão da tela original do aparelho, com 1 ano de garantia. É a opção de maior preço.',
  },
];

/** Preços do iPhone 13 direto da fonte da tabela principal. */
const PRECOS_IPHONE_13 = SCREEN_CAMPAIGN_PRICES.filter((price) => price.model === 'iPhone 13');

function reais(value: number | null): string {
  return value === null ? 'Sob consulta' : `R$ ${value.toLocaleString('pt-BR')}`;
}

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
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-nevoa">
            A iPlay trabalha com três opções de tela para iPhone: Premium, Pro e Original Remanufaturada. Elas mudam
            em tecnologia, imagem, garantia e preço. Veja a diferença e escolha a que combina com o seu uso.
          </p>
        </section>

        <section className="mt-14">
          <SeoH2>Qual a diferença entre as telas?</SeoH2>
          <picture>
            <source
              media="(max-width: 700px)"
              srcSet="/orientacoes/tela-premium-pro-remanufaturada/telas-iphone-comparacao-celular.webp"
              width={1080}
              height={1886}
            />
            <img
              src="/orientacoes/tela-premium-pro-remanufaturada/telas-iphone-comparacao-computador.webp"
              width={1600}
              height={1511}
              loading="lazy"
              alt="Comparação das telas de iPhone Premium (Incell), Pro (Soft OLED) e Original Remanufaturada, com diferença de brilho, cores, preto, consumo de bateria e garantia."
              className="mt-6 h-auto w-full rounded-3xl border border-linha"
            />
          </picture>

          <div className="mt-8 overflow-hidden rounded-3xl border border-linha bg-musgo">
            <table className="w-full table-fixed border-collapse text-left text-[12.5px] leading-snug [hyphens:auto] sm:text-sm sm:leading-normal">
              <colgroup>
                <col className="w-[24%]" />
                <col className="w-[24.5%]" />
                <col className="w-[24.5%]" />
                <col className="w-[27%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-linha text-gelo">
                  <th scope="col" className="px-2.5 py-3 sm:px-5">
                    <span className="sr-only">Característica</span>
                  </th>
                  <th scope="col" className="px-2 py-3 font-display font-extrabold sm:px-4">
                    Premium
                  </th>
                  <th scope="col" className="px-2 py-3 font-display font-extrabold sm:px-4">
                    Pro
                  </th>
                  <th scope="col" className="px-2 py-3 font-display font-extrabold sm:px-4">
                    Original Remanufaturada
                  </th>
                </tr>
              </thead>
              <tbody>
                {COMPARACAO.map((linha) => (
                  <tr key={linha.rotulo} className="border-b border-linha last:border-b-0">
                    <th scope="row" className="px-2.5 py-3 font-semibold text-cinza sm:px-5">
                      {linha.rotulo}
                    </th>
                    {linha.valores.map((valor, i) => (
                      <td key={`${linha.rotulo}-${i}`} className="px-2 py-3 text-nevoa sm:px-4">
                        {valor}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-cinza">
            Simulação ilustrativa: a diferença real varia conforme o modelo e a peça. O iPhone XR e o iPhone 11 usam
            tela LCD de fábrica. Garantia conforme as condições do serviço.
          </p>
        </section>

        <section className="mt-14">
          <SeoH2>Quando escolher cada uma</SeoH2>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {QUANDO_ESCOLHER.map((item) => (
              <article key={item.titulo} className="rounded-3xl border border-linha bg-musgo p-5">
                <h3 className="font-display text-lg font-extrabold text-gelo">{item.titulo}</h3>
                <p className="mt-2 text-sm leading-relaxed text-nevoa">{item.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="mt-14">
          <SeoH2>Quanto custa no iPhone 13</SeoH2>
          <div className="mt-6 overflow-hidden rounded-3xl border border-linha bg-musgo">
            <table className="w-full table-fixed border-collapse text-left text-[12.5px] leading-snug [hyphens:auto] sm:text-sm sm:leading-normal">
              <colgroup>
                <col className="w-[30%]" />
                <col className="w-[17%]" />
                <col className="w-[31%]" />
                <col className="w-[22%]" />
              </colgroup>
              <thead>
                <tr className="border-b border-linha text-[10.5px] uppercase tracking-normal text-cinza sm:text-xs sm:tracking-wide">
                  <th scope="col" className="px-2.5 py-3 sm:px-5">
                    Tela
                  </th>
                  <th scope="col" className="px-2 py-3 sm:px-4">
                    Pix
                  </th>
                  <th scope="col" className="px-2 py-3 sm:px-4">
                    Cartão
                  </th>
                  <th scope="col" className="px-2 py-3 sm:px-4">
                    Garantia
                  </th>
                </tr>
              </thead>
              <tbody>
                {PRECOS_IPHONE_13.map((price) => (
                  <tr key={price.screen} className="border-b border-linha last:border-b-0">
                    <th scope="row" className="px-2.5 py-3 font-semibold text-gelo sm:px-5">
                      {price.screen}
                    </th>
                    <td className="px-2 py-3 font-semibold text-lima sm:px-4">{reais(price.pix)}</td>
                    <td className="px-2 py-3 text-nevoa sm:px-4">
                      {price.installment === null || price.cardTotal === null
                        ? 'Sob consulta'
                        : `10x de ${reais(price.installment)} (total ${reais(price.cardTotal)})`}
                    </td>
                    <td className="px-2 py-3 text-nevoa sm:px-4">{price.warranty}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-nevoa">
            O preço muda conforme o modelo. Veja o valor do seu iPhone na{' '}
            <Link to="/troca-tela-iphone/" className="font-semibold text-lima hover:underline">
              tabela completa de troca de tela
            </Link>
            .
          </p>
        </section>

        <section className="mt-14">
          <SeoH2>O que é uma tela remanufaturada?</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              É uma peça original que passou por recuperação. Não é uma tela nova fornecida pela Apple. A iPlay é uma
              assistência técnica independente, sem vínculo com a Apple.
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
