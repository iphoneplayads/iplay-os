import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES, type SeoRouteMeta } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, Faq, SeoCta, SeoEyebrow, SeoH2, type FaqItem } from './components/SeoBlocks';

/**
 * Páginas long-tail serviço+região/modelo (piloto em silo, leva 1 —
 * aprovado por Guilherme em 2026-12-24). Textos e preços do rascunho
 * aprovado; FAQ visível é a mesma fonte do FAQPage (arrays exportados).
 */

const WHATSAPP_HREF = 'https://wa.me/5521980047779';

function LongtailShell({
  meta,
  serviceName,
  path,
  crumb,
  h1,
  faq,
  children,
}: {
  meta: SeoRouteMeta;
  serviceName: string;
  path: string;
  crumb: string;
  h1: string;
  faq: FaqItem[];
  children: React.ReactNode;
}) {
  const schemas = useMemo(
    () => orientacaoSchemas(serviceName, path, crumb, meta, SEO_CONFIG.siteUrl, faq),
    [serviceName, path, crumb, meta, faq],
  );
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs
          items={[
            { label: 'Início', href: '/' },
            { label: 'Orientações', href: '/orientacoes/' },
            { label: crumb },
          ]}
        />
        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            {h1}
          </h1>
          {children}
        </section>
        <section className="mt-14">
          <SeoEyebrow>Dúvidas</SeoEyebrow>
          <SeoH2>Perguntas frequentes</SeoH2>
          <Faq items={faq} />
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <SeoCta to="/agendar/">Ver preço e agendar</SeoCta>
            <a
              href={WHATSAPP_HREF}
              className="inline-block rounded-2xl border border-linha bg-noite px-6 py-3.5 text-center font-semibold text-gelo transition hover:border-cinza"
            >
              Falar no WhatsApp (21) 98004-7779
            </a>
          </div>
        </section>
      </div>
    </>
  );
}

const P =
  'mt-4 max-w-3xl text-base leading-relaxed text-nevoa';
const LEAD = 'mt-4 max-w-3xl text-lg text-nevoa';
const A = 'font-semibold text-lima hover:underline';
const LI =
  'flex gap-3 rounded-3xl border border-linha bg-musgo p-5 text-base leading-relaxed text-nevoa';

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 max-w-3xl space-y-3">
      {items.map((item) => (
        <li key={item} className={LI}>
          <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-lima" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/* ------------------------------------------------------------------ */
/* Página 1 — Troca de tela na Barra da Tijuca                         */
/* ------------------------------------------------------------------ */

export const FAQ_TELA_BARRA: FaqItem[] = [
  {
    q: 'Vocês atendem toda a Barra da Tijuca?',
    a: 'Sim, atendimento delivery na Barra e nas demais regiões prioritárias: Zona Sul, Recreio, Jacarepaguá, Centro, Grande Tijuca e Grande Méier.',
  },
  {
    q: 'Preciso sair de casa ou deixar o iPhone?',
    a: 'Não. A troca é feita no seu endereço, na janela agendada, seg–sáb 9h–19h.',
  },
  {
    q: 'Quanto custa trocar a tela do meu iPhone?',
    a: 'A partir de R$ 297 no Pix, conforme modelo e opção. Preço exato na tabela antes de agendar.',
  },
  {
    q: 'E se só o vidro trincou e a imagem está perfeita?',
    a: 'Pode ser caso de troca só do vidro, com orçamento pelo WhatsApp.',
  },
];

export function TrocaTelaBarraPage() {
  return (
    <LongtailShell
      meta={SEO_ROUTES.longtailTelaBarra}
      serviceName="Troca de tela de iPhone na Barra da Tijuca"
      path="/orientacoes/troca-tela-iphone-barra-da-tijuca/"
      crumb="Troca de tela na Barra da Tijuca"
      h1="Troca de tela de iPhone na Barra da Tijuca"
      faq={FAQ_TELA_BARRA}
    >
      <p className={LEAD}>
        <strong className="text-gelo">Resposta direta:</strong> na Barra da Tijuca, a iPlay troca a tela do
        iPhone no seu endereço — casa, trabalho ou condomínio — de segunda a sábado, das 9h às 19h, a partir
        de R$ 297 no Pix conforme o modelo e a opção de tela (Premium, Pro ou Original). Você vê o preço exato
        do seu iPhone antes de agendar.
      </p>

      <section className="mt-10">
        <SeoH2>Como funciona na Barra</SeoH2>
        <Bullets
          items={[
            'Veja o preço do seu modelo na página de troca de tela ou em quanto custa consertar iPhone no RJ.',
            'Agende a janela de duas horas no agendamento ou pelo WhatsApp (21) 98004-7779.',
            'O técnico vai até você na Barra da Tijuca e faz a troca no local, nos modelos compatíveis, em cerca de 30 minutos dentro da janela escolhida.',
          ]}
        />
        <p className={P}>
          Veja o preço em{' '}
          <Link to="/troca-tela-iphone/" className={A}>
            troca de tela de iPhone
          </Link>{' '}
          ou em{' '}
          <Link to="/quanto-custa-consertar-iphone-rj/" className={A}>
            quanto custa consertar iPhone no RJ
          </Link>
          . Atendimento também na página de{' '}
          <a href="/bairros/conserto-iphone-barra-da-tijuca.html" className={A}>
            conserto de iPhone na Barra da Tijuca
          </a>{' '}
          e nos demais{' '}
          <Link to="/bairros/" className={A}>
            bairros atendidos
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <SeoH2>Preço</SeoH2>
        <p className={P}>
          Tela a partir de R$ 297 no Pix (ex.: iPhone 11 Premium). Pix com desconto; no cartão, 10x com o total
          informado antes de fechar. O valor exato por modelo e opção está na tabela da página de troca de tela
          — sem surpresa no endereço. Se só o vidro trincou, veja{' '}
          <Link to="/troca-vidro-iphone/" className={A}>
            troca de vidro de iPhone
          </Link>
          .
        </p>
      </section>
    </LongtailShell>
  );
}

/* ------------------------------------------------------------------ */
/* Página 2 — Troca de bateria do iPhone 13 no Rio                     */
/* ------------------------------------------------------------------ */

export const FAQ_BATERIA_13: FaqItem[] = [
  {
    q: 'Qual a diferença entre Primeira linha e Premium?',
    a: 'Primeira linha: R$ 387 no Pix, 3 meses de garantia. Premium homologada: R$ 397 no Pix. As duas devolvem a autonomia; a escolha é sua, com preço fechado antes.',
  },
  {
    q: 'Vocês vão até minha casa?',
    a: 'Sim, delivery no Rio — Zona Sul, Barra, Recreio, Jacarepaguá, Centro, Grande Tijuca e Grande Méier, seg–sáb 9h–19h.',
  },
  {
    q: 'Perco meus dados?',
    a: 'A troca de bateria não apaga o aparelho; backup antes é sempre recomendado.',
  },
  {
    q: 'E o iPhone 13 Pro/Pro Max/mini?',
    a: 'Também atendemos; preço por modelo na página de troca de bateria.',
  },
];

export function TrocaBateria13RioPage() {
  return (
    <LongtailShell
      meta={SEO_ROUTES.longtailBateria13}
      serviceName="Troca de bateria do iPhone 13 no Rio de Janeiro"
      path="/orientacoes/troca-bateria-iphone-13-rio/"
      crumb="Bateria do iPhone 13 no Rio"
      h1="Troca de bateria do iPhone 13 no Rio de Janeiro"
      faq={FAQ_BATERIA_13}
    >
      <p className={LEAD}>
        <strong className="text-gelo">Resposta direta:</strong> trocar a bateria do iPhone 13 na iPlay custa
        R$ 387 no Pix na opção Primeira linha (3 meses de garantia) ou R$ 397 no Pix na Premium homologada, com
        atendimento delivery no Rio de Janeiro, de segunda a sábado, das 9h às 19h. No cartão, a Primeira
        linha sai em 10x de R$ 45 (total R$ 450).
      </p>

      <section className="mt-10">
        <SeoH2>Sinais de que é a bateria</SeoH2>
        <Bullets
          items={[
            'Saúde da bateria abaixo de 80% ou mensagem de manutenção.',
            'Descarrega rápido, desliga com carga sobrando ou esquenta no uso.',
            'Tela levantando: pode ser bateria inchada — desligue e peça a troca.',
          ]}
        />
        <p className={P}>
          Veja também{' '}
          <Link to="/orientacoes/bateria-descarregando-rapido/" className={A}>
            por que a bateria do iPhone descarrega rápido
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <SeoH2>Como é a troca</SeoH2>
        <p className={P}>
          Você agenda a janela no agendamento ou pelo WhatsApp (21) 98004-7779 e o serviço é feito no seu
          endereço, nos modelos compatíveis. Preços de todos os modelos em{' '}
          <Link to="/troca-bateria-iphone/" className={A}>
            troca de bateria de iPhone
          </Link>{' '}
          e{' '}
          <Link to="/quanto-custa-consertar-iphone-rj/" className={A}>
            quanto custa consertar iPhone no RJ
          </Link>
          .
        </p>
      </section>
    </LongtailShell>
  );
}

/* ------------------------------------------------------------------ */
/* Página 3 — Vidro traseiro do iPhone 14 na Zona Sul                  */
/* ------------------------------------------------------------------ */

export const FAQ_VIDRO14_ZONA_SUL: FaqItem[] = [
  {
    q: 'A troca do iPhone 14 é feita na minha casa mesmo?',
    a: 'Sim. Do iPhone 14 em diante, no local. Do 11 ao 13, retirada e devolução no seu endereço.',
  },
  {
    q: 'Vocês atendem quais bairros da Zona Sul?',
    a: 'Copacabana, Ipanema, Leblon, Botafogo, Flamengo e demais bairros da Zona Sul, além de Barra, Recreio, Jacarepaguá, Centro, Grande Tijuca e Grande Méier.',
  },
  {
    q: 'Quanto custa?',
    a: 'A partir de R$ 440 no Pix: iPhone 14 e 14 Plus, R$ 440; 14 Pro e 14 Pro Max, R$ 530. Preço exato na tabela antes de agendar.',
  },
  {
    q: 'A câmera e o carregamento sem fio continuam funcionando?',
    a: 'A avaliação verifica antes do serviço e confirma solução, prazo e garantia antes da sua aprovação.',
  },
];

export function VidroTraseiro14ZonaSulPage() {
  return (
    <LongtailShell
      meta={SEO_ROUTES.longtailVidro14ZonaSul}
      serviceName="Troca do vidro traseiro do iPhone 14 na Zona Sul"
      path="/orientacoes/vidro-traseiro-iphone-14-zona-sul/"
      crumb="Vidro traseiro iPhone 14 na Zona Sul"
      h1="Troca do vidro traseiro do iPhone 14 na Zona Sul"
      faq={FAQ_VIDRO14_ZONA_SUL}
    >
      <p className={LEAD}>
        <strong className="text-gelo">Resposta direta:</strong> do iPhone 14 em diante, a troca do vidro
        traseiro é feita no local, onde você estiver na Zona Sul — sem deixar o aparelho. A iPlay atende de
        segunda a sábado, das 9h às 19h, com vidro traseiro a partir de R$ 440 no Pix (iPhone 14 e 14 Plus, R$ 440; 14 Pro e 14 Pro Max, R$ 530). Do
        iPhone 11 ao 13, retiramos o aparelho e devolvemos no seu endereço.
      </p>

      <section className="mt-10">
        <SeoH2>Cuidados até a troca</SeoH2>
        <Bullets
          items={[
            'Não passe o dedo sobre a trinca: fragmentos soltos cortam.',
            'Mantenha longe de água e umidade.',
            'Não tente tirar o vidro em casa.',
          ]}
        />
        <p className={P}>
          Detalhes em{' '}
          <Link to="/orientacoes/vidro-traseiro-trincado-cuidados/" className={A}>
            vidro traseiro trincado: cuidados
          </Link>
          .
        </p>
      </section>

      <section className="mt-10">
        <SeoH2>Preço e agendamento</SeoH2>
        <p className={P}>
          A partir de R$ 440 no Pix — iPhone 14 e 14 Plus, R$ 440; 14 Pro e 14 Pro Max, R$ 530; o valor exato está em{' '}
          <Link to="/vidro-traseiro-iphone/" className={A}>
            troca de vidro traseiro de iPhone
          </Link>{' '}
          e em{' '}
          <Link to="/quanto-custa-consertar-iphone-rj/" className={A}>
            quanto custa consertar iPhone no RJ
          </Link>
          . Pix com desconto; no cartão, parcelas com o total informado antes de fechar. Agende no agendamento
          ou pelo WhatsApp (21) 98004-7779. Veja os{' '}
          <Link to="/bairros/" className={A}>
            bairros atendidos
          </Link>
          .
        </p>
      </section>
    </LongtailShell>
  );
}
