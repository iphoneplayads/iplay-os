import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { APP_CONFIG, SOCIAL_PROOF } from '@/config/app';
import { trackEvent } from '@/lib/analytics/events';
import { GoogleProof } from '@/components/brand/GoogleProof';
import {
  BackGlassIcon,
  BatteryIcon,
  CalendarIcon,
  CardIcon,
  PinIcon,
  ScreenIcon,
  ShieldIcon,
  SparkIcon,
  TabletIcon,
  TagIcon,
  WatchIcon,
  WhatsAppIcon,
} from '@/components/brand/icons';

/**
 * Home do .com.br com o DESIGN DA CAMPANHA (iplayrio.com/campanha/)
 * portado para o React — branch design-campanha-port (PRÉVIA, sem merge).
 *
 * O QUE FOI PORTADO (só estrutura/visual e textos da campanha):
 * - Hero: eyebrow "Conserto de iPhone no Rio de Janeiro", H1 "Assistência
 *   técnica especializada em iPhone", subtítulo, slogan "Conserto de iPhone.
 *   Onde você estiver.", CTAs WhatsApp + "Ver preços e agendar" e o
 *   comparador Sem iPlay / Com iPlay (assets /brand já existentes).
 * - Chips de confiança da campanha: Delivery cortesia*, Orçamento grátis,
 *   No mesmo dia*, Garantia até 1 ano*.
 * - Serviços: 5 cards da campanha (tela, bateria, vidro traseiro, vidro
 *   Apple Watch, tela de iPad) — antes eram 4.
 * - Faixa institucional: há 10 anos, desde 2016, mais de 6.800 iPhones salvos.
 * - Como funciona em 4 passos (texto da campanha).
 * - Cobertura: Centro, Zona Sul, Zona Norte, Barra, Recreio e Jacarepaguá.
 * - FAQ da campanha + CTA final "Conserte seu iPhone agora mesmo!".
 *
 * O QUE NÃO MUDOU (proteção do P0 — SEO/GEO):
 * - Título, descrição, canonical (/), robots e schema LocalBusiness: ficam
 *   em App.tsx / seo/routes.ts / seo/schemas.ts, intocados.
 * - Nenhum preço aqui: preços continuam nas páginas de serviço e no
 *   /agendar, a partir da tabela oficial da campanha (84 valores, P0).
 * - DIVERGÊNCIAS DA CAMPANHA CORRIGIDAS, não copiadas:
 *   (a) a campanha diz "10x sem juros" — o P0 decidiu NUNCA usar esse
 *       rótulo (Pix R$ 1.197 x 10x de R$ 135 = R$ 1.350 não fecha). Aqui:
 *       "Pix com desconto; cartão em 10x" com o total exibido.
 *   (b) a campanha mostra "113 avaliações no Google (nov/2026)" — aqui
 *       segue o SOCIAL_PROOF do P0 (4,8 / 126, screenshot de 04/12/2026).
 *   (c) CORREÇÃO 2026-12-08 (fix-hero-campanha): o hero da campanha USA
 *       sim a imagem Black November (assets/iplay-02.webp — iPhones
 *       trincados + "BLACK NOVEMBER / Descontos exclusivos") à direita
 *       do H1, confirmada por print do dono. O comparador Sem/Com iPlay
 *       do PR #8 estava errado e foi removido daqui.
 */

const WA_LINK = `https://wa.me/${APP_CONFIG.company.whatsapp}?text=${encodeURIComponent('Olá! Tenho dúvidas sobre o conserto do meu iPhone.')}`;

function Eyebrow({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-lima">
      <span aria-hidden="true" className="h-px w-8 bg-lima" />
      {children}
    </p>
  );
}

const TRUST_CHIPS = [
  { label: 'Delivery', strong: 'cortesia*' },
  { label: 'Orçamento', strong: 'grátis' },
  { label: 'No mesmo', strong: 'dia*' },
  { label: 'Garantia', strong: 'até 1 ano*' },
];

const SERVICES = [
  { label: 'Troca de tela', href: '/troca-tela-iphone/', Icon: ScreenIcon },
  { label: 'Troca de bateria', href: '/troca-bateria-iphone/', Icon: BatteryIcon },
  { label: 'Vidro traseiro', href: '/vidro-traseiro-iphone/', Icon: BackGlassIcon },
  { label: 'Troca de Vidro Watch', href: '/conserto-apple-watch/', Icon: WatchIcon },
  { label: 'Troca de tela iPad', href: '/conserto-ipad/', Icon: TabletIcon },
];

const HOW_IT_WORKS = [
  {
    n: '1',
    title: 'Escolha o reparo',
    text: 'Informe o modelo do seu iPhone e o serviço desejado.',
  },
  {
    n: '2',
    title: 'Agende o atendimento',
    text: 'Escolha o melhor horário de acordo com a disponibilidade.',
  },
  {
    n: '3',
    title: 'Vamos até você',
    text: 'Nosso time vai até o local, após confirmar a cobertura.',
  },
  {
    n: '4',
    title: 'Seu iPhone pronto',
    text: 'Reparo com qualidade e garantia, conforme as condições.',
  },
];

const REGIONS = ['Centro', 'Zona Sul', 'Zona Norte', 'Barra', 'Recreio', 'Jacarepaguá'];

const BENEFIT_ROWS = [
  {
    text: 'Agende sem precisar falar com ninguém',
    desc: 'Escolha o serviço, veja o valor e agende direto pelo site.',
    Icon: CalendarIcon,
  },
  {
    text: 'Delivery sem custos',
    desc: 'Nós vamos até você sem cobrança de deslocamento.',
    Icon: PinIcon,
  },
  {
    text: 'Serviços com até 1 ano de garantia',
    desc: 'Garantia conforme o serviço realizado.',
    Icon: ShieldIcon,
  },
  {
    text: 'Pix com desconto; cartão em 10x',
    desc: 'No cartão, 10x com o valor total exibido antes da confirmação.',
    Icon: CardIcon,
  },
];

export const HOME_FAQ_ITEMS = [
  {
    q: 'O delivery realmente não tem custo?',
    a: 'Para novos reparos, o deslocamento é uma cortesia da iPlay, sujeito à área de cobertura e à disponibilidade. Em atendimentos de garantia, pode haver taxa de deslocamento de até R$ 100, conforme o bairro.',
  },
  {
    q: 'O conserto é feito no mesmo dia?',
    a: 'Em muitos casos, sim. O prazo depende do modelo, do defeito, da disponibilidade de peças e da agenda. Um especialista confirma tudo antes do atendimento.',
  },
  {
    q: 'Quais formas de pagamento posso usar?',
    a: 'Pix com desconto; no cartão, em 10x, com o valor total exibido antes da confirmação. Consulte o valor para seu modelo antes de agendar.',
  },
  {
    q: 'Vocês oferecem garantia?',
    a: 'Sim, conforme o reparo: tela Premium, 3 meses; tela Pro ou Original Remanufaturada, 1 ano; bateria Premium, 6 meses; vidro de Apple Watch, 90 dias contra defeitos de fabricação. Vidro traseiro: garantia vitalícia exclusivamente contra descolamento da peça. Não cobre trincas, quebras, quedas ou danos provocados por impactos. Danos físicos, umidade e violação do aparelho podem invalidar a cobertura.',
  },
  {
    q: 'Quanto tempo demora a troca de tela?',
    a: 'A troca de tela é feita no mesmo dia, dentro da janela agendada, em cerca de 30 minutos para os modelos compatíveis.',
  },
  {
    q: 'O delivery realmente não tem custo?',
    a: 'Para novos reparos, o deslocamento é uma cortesia da iPlay, sujeito à área de cobertura e à disponibilidade. Em atendimentos de garantia, pode haver taxa de deslocamento de até R$ 100, conforme o bairro.',
  },
  {
    q: 'Qual é a garantia de cada reparo?',
    a: 'Conforme o reparo: tela Premium, 3 meses; tela Pro ou Original Remanufaturada, 1 ano; bateria Premium, 6 meses; vidro de Apple Watch, 90 dias contra defeitos de fabricação. Vidro traseiro: garantia vitalícia exclusivamente contra descolamento da peça. Não cobre trincas, quebras, quedas ou danos provocados por impactos. Danos físicos, umidade e violação do aparelho podem invalidar a cobertura.',
  },
  {
    q: 'Qual o telefone e o CNPJ da iPlay?',
    a: 'Telefone e WhatsApp (21) 98004-7779. CNPJ 23.683.100/0001-65.',
  },
];

export function HomePage() {
  useEffect(() => {
    trackEvent('page_view', { page: 'home' });
  }, []);

  return (
    <div>
      {/* ============ HERO (design da campanha) ============ */}
      <section
        className="relative -mt-6 overflow-hidden px-8 pb-8 pt-5 sm:-mt-6 sm:p-12 lg:-mt-6 lg:p-16"
        style={{ background: 'radial-gradient(1100px 520px at 85% 20%, #1c3013 0, transparent 60%), radial-gradient(800px 500px at 10% 100%, #101a13 0, transparent 55%), #0A0F0D' }}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(560px 480px at 78% 45%, rgba(180,240,0,0.16) 0, transparent 62%), radial-gradient(120% 120% at 50% 45%, transparent 55%, #0A0F0D 100%)',
          }}
        />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
          <div>
            <Eyebrow>Conserto de iPhone no Rio de Janeiro</Eyebrow>
            <h1 className="mt-4 font-display text-5xl font-extrabold leading-[0.94] tracking-tight text-gelo sm:mt-5 sm:text-6xl sm:leading-[1.04] xl:text-7xl">
              Assistência técnica
              <br />
              especializada em iPhone
            </h1>
            <p className="mt-4 max-w-xl text-lg leading-snug text-nevoa">
              Conserto rápido, com qualidade premium e na praticidade do delivery, onde você estiver
              no Rio.
            </p>
            <p className="mt-3 font-display text-2xl font-extrabold text-gelo">
              Conserto de iPhone. <span className="text-lima">Onde você estiver.</span>
            </p>
            <div className="mt-5 flex flex-col gap-2 sm:flex-row">
              <a
                href={WA_LINK}
                target="_blank"
                rel="noreferrer"
                aria-label="Falar no WhatsApp"
                className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-linha bg-noite px-7 py-4 text-center text-base font-semibold text-white transition hover:border-cinza sm:text-lg"
              >
                <WhatsAppIcon className="h-5 w-5" />
                Falar no WhatsApp
              </a>
              <Link
                to="/agendar"
                onClick={() => trackEvent('booking_started', { entry: 'home_cta' })}
                className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl bg-lima px-7 py-4 text-center text-base font-bold text-noite transition hover:brightness-110 active:scale-[0.99] sm:text-lg"
              >
                <CalendarIcon className="h-5 w-5" />
                Ver preços e agendar
              </Link>
            </div>
            <ul className="mt-6 flex flex-wrap gap-2">
              {TRUST_CHIPS.map(({ label, strong }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-full border border-linha bg-noite px-3 py-1.5 text-xs font-bold text-gelo"
                >
                  <SparkIcon className="h-3.5 w-3.5 text-lima" />
                  {label} <span className="text-lima">{strong}</span>
                </li>
              ))}
            </ul>
            <p className="mt-6 max-w-xl text-sm leading-snug text-nevoa">
              *Delivery cortesia e atendimento no mesmo dia conforme cobertura, agenda e condições
              do serviço.
            </p>
          </div>
          {/* Imagem do hero da campanha: Black November (assets/iplay-02.webp) */}
          <img
            src={`${import.meta.env.BASE_URL}assets/iplay-02.webp`}
            alt="Black November iPlay: descontos exclusivos, com iPhones, iPad e Apple Watch"
            className="w-full rounded-3xl"
            loading="eager"
          />
        </div>
      </section>

      {/* ============ SERVIÇOS (5 cards da campanha) ============ */}
      <section className="mt-10 sm:mt-14">
        <Eyebrow>Nossos serviços</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-gelo sm:text-4xl">
          Soluções completas para o seu iPhone
        </h2>
        <p className="mt-2 text-base text-cinza">
          Com peças de qualidade e garantia conforme o reparo.
        </p>
        <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ label, href, Icon }) => (
            <Link
              key={label}
              to={href}
              onClick={() => trackEvent('booking_started', { entry: 'home_service', serviceSlug: label })}
              className="group flex min-h-[104px] items-center gap-4 rounded-3xl border border-linha bg-musgo p-5 transition hover:border-lima active:scale-[0.99]"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-2xl border border-linha bg-noite text-lima"
              >
                <Icon className="h-8 w-8" />
              </span>
              <span className="min-w-0">
                <span className="block font-display text-lg font-extrabold text-gelo">{label}</span>
                <span className="mt-0.5 block text-sm font-bold text-lima">Ver preço →</span>
              </span>
            </Link>
          ))}
          <Link
            to="/agendar"
            onClick={() => trackEvent('booking_started', { entry: 'home_service_all' })}
            className="group flex min-h-[104px] items-center gap-4 rounded-3xl border border-lima/40 bg-musgo p-5 transition hover:border-lima active:scale-[0.99]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-2xl border border-lima bg-lima text-noite"
            >
              <TagIcon className="h-8 w-8" />
            </span>
            <span className="min-w-0">
              <span className="block font-display text-lg font-extrabold text-gelo">
                Ver todos os serviços
              </span>
              <span className="mt-0.5 block text-sm font-bold text-lima">Ver preços e agendar →</span>
            </span>
          </Link>
        </div>
        <p className="mt-8 flex flex-wrap items-baseline gap-x-3 gap-y-1 text-base text-nevoa">
          <span className="font-display text-3xl font-extrabold text-lima">Há 10 anos</span>
          <span>, desde 2016, mais de</span>
          <span className="font-display text-3xl font-extrabold text-lima">6.800</span>
          <span>iPhones salvos</span>
        </p>
      </section>

      {/* ============ COMO FUNCIONA (4 passos da campanha) ============ */}
      <section className="mt-20 sm:mt-24">
        <Eyebrow>Como funciona</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-gelo sm:text-4xl">
          Pra que gastar com gasolina e enfrentar esse trânsito caótico do Rio de Janeiro, se
          podemos ir até você?
        </h2>
        <p className="mt-2 text-base text-cinza">É simples, rápido e sem complicação.</p>
        <div className="relative mt-10">
          <div aria-hidden="true" className="absolute bottom-4 left-[31px] top-4 w-px bg-linha lg:bottom-auto lg:left-10 lg:right-10 lg:top-[31px] lg:h-px lg:w-auto" />
          <ol className="relative grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-4">
            {HOW_IT_WORKS.map(({ n, title, text }) => (
              <li key={n} className="flex gap-5 lg:block">
                <span
                  aria-hidden="true"
                  className="inline-flex h-16 w-16 flex-none items-center justify-center rounded-2xl border border-linha bg-musgo font-display text-base font-extrabold text-lima"
                >
                  {n}
                </span>
                <div className="lg:mt-4">
                  <p className="font-display text-lg font-extrabold text-gelo">{title}</p>
                  <p className="mt-1 text-sm text-cinza">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div className="mt-8">
          <Link
            to="/agendar"
            onClick={() => trackEvent('booking_started', { entry: 'home_how' })}
            className="inline-block rounded-2xl bg-lima px-6 py-3.5 font-bold text-noite transition hover:brightness-110"
          >
            Fale com um especialista agora
          </Link>
        </div>
      </section>

      {/* ============ COBERTURA + CONFIANÇA ============ */}
      <section className="mt-20 sm:mt-24">
        <Eyebrow>Atendimento</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-gelo sm:text-4xl">
          Atendemos no Rio de Janeiro
        </h2>
        <p className="mt-3 max-w-3xl text-base text-nevoa">
          Conserto de iPhone com delivery nas principais regiões da cidade. Consulte a
          disponibilidade no seu bairro.
        </p>
        <div className="mt-5 flex flex-wrap gap-2">
          {REGIONS.map((region) => (
            <span key={region} className="inline-flex items-center gap-1.5 rounded-full border border-linha bg-noite px-3 py-1.5 text-xs font-bold text-gelo">
              <PinIcon className="h-3.5 w-3.5 text-lima" />
              {region}
            </span>
          ))}
          <a href="/bairros/" className="inline-flex items-center gap-1.5 rounded-full border border-lima/40 bg-noite px-3 py-1.5 text-xs font-bold text-lima transition hover:brightness-110">
            Ver os 68 bairros →
          </a>
        </div>
        <p className="mt-3 max-w-3xl text-base text-nevoa">
          Telefone e WhatsApp <a href="tel:+5521980047779" className="font-semibold text-gelo hover:text-lima">(21) 98004-7779</a>
          {' '}· CNPJ 23.683.100/0001-65 · Atendimento de segunda a sábado, em janelas das 9h às 19h.
        </p>

        <div className="mt-10 grid gap-3 lg:grid-cols-2">
          <div className="rounded-3xl border border-lima/40 bg-musgo p-8 sm:p-10">
            <p className="font-display text-2xl font-extrabold text-gelo sm:text-3xl">
              Atendimento onde você estiver
            </p>
            <p className="mt-2 text-base text-cinza">
              Casa, trabalho ou escritório. Você chama, nós cuidamos do resto.
            </p>
            <GoogleProof
              rating={SOCIAL_PROOF.googleRating}
              count={SOCIAL_PROOF.googleReviewCount}
              url={SOCIAL_PROOF.googleReviewsUrl}
            />
            <div className="mt-5 border-t border-linha pt-4">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-cinza">Instagram</p>
              <a href="https://www.instagram.com/iplay.rio/" target="_blank" rel="noreferrer" className="mt-2 inline-flex items-center gap-2 whitespace-nowrap text-base font-bold text-gelo transition hover:text-lima">
                <span aria-hidden="true" className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-cinza text-[10px] font-black">IG</span>
                @iplay.rio
              </a>
            </div>
          </div>
          <ul className="rounded-3xl border border-linha bg-musgo px-6 py-2 sm:px-8">
            {BENEFIT_ROWS.map(({ text, desc, Icon }) => (
              <li key={text} className="flex items-center gap-5 border-t border-linha py-6 first:border-t-0">
                <span
                  aria-hidden="true"
                  className="inline-flex h-[52px] w-[52px] flex-none items-center justify-center rounded-2xl border border-linha bg-noite text-lima"
                >
                  <Icon className="h-6 w-6" />
                </span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-extrabold text-gelo">{text}</p>
                  <p className="mt-0.5 text-sm text-cinza">{desc}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ FAQ (da campanha, com pagamento no padrão P0) ============ */}
      <section className="mt-20 sm:mt-24">
        <Eyebrow>Dúvidas frequentes</Eyebrow>
        <h2 className="mt-3 font-display text-3xl font-extrabold text-gelo sm:text-4xl">
          Dúvidas frequentes (FAQ)
        </h2>
        <div className="mt-4 divide-y divide-linha rounded-3xl border border-linha bg-musgo px-6 sm:px-8">
          {HOME_FAQ_ITEMS.map((item) => (
            <details key={item.q} className="group py-5">
              <summary className="cursor-pointer list-none font-display text-base font-extrabold text-gelo marker:hidden [&::-webkit-details-marker]:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.q}
                  <span aria-hidden="true" className="font-bold text-lima transition group-open:rotate-45">+</span>
                </span>
              </summary>
              <p className="mt-2 text-sm leading-relaxed text-nevoa">{item.a}</p>
            </details>
          ))}
        </div>
        <div className="mt-5">
          <Link to="/orientacoes/" className="text-sm font-bold text-lima hover:underline">
            Ver orientações sobre reparos de iPhone →
          </Link>
        </div>
      </section>

      {/* ============ CTA FINAL (campanha) ============ */}
      <section
        className="relative mt-20 overflow-hidden rounded-3xl border border-linha p-8 text-center sm:mt-24 sm:p-14"
        style={{ background: 'radial-gradient(700px 320px at 50% 0%, #1a2b12 0, transparent 65%), #0A0F0D' }}
      >
        <div className="relative">
          <h2 className="font-display text-3xl font-extrabold tracking-tight text-gelo sm:text-5xl">
            Conserte seu iPhone <span className="text-lima">agora mesmo!</span>
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-base text-nevoa">
            Agendamento rápido, delivery cortesia* e garantia conforme o serviço.
          </p>
          <div className="mt-7 flex flex-col items-center justify-center gap-2 sm:flex-row">
            <a
              href={WA_LINK}
              target="_blank"
              rel="noreferrer"
              className="inline-block min-h-[52px] rounded-2xl border border-linha bg-noite px-8 py-4 text-base font-semibold text-white transition hover:border-cinza sm:text-lg"
            >
              Falar no WhatsApp
            </a>
            <Link
              to="/agendar"
              onClick={() => trackEvent('booking_started', { entry: 'home_final' })}
              className="inline-block min-h-[52px] rounded-2xl bg-lima px-8 py-4 text-base font-bold text-noite transition hover:brightness-110 active:scale-[0.99] sm:text-lg"
            >
              Ver preços e agendar
            </Link>
          </div>
          <p className="mx-auto mt-6 max-w-2xl text-xs leading-relaxed text-cinza">
            *Delivery cortesia e atendimento no mesmo dia conforme cobertura, agenda e condições do
            serviço. Garantia de até 1 ano nas telas Pro e Original Remanufaturada; demais reparos
            têm prazos e condições próprios.
          </p>
        </div>
      </section>
    </div>
  );
}
