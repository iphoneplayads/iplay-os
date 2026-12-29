import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SOCIAL_PROOF } from '@/config/app';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { simplePageSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoEyebrow, SeoH2 } from './components/SeoBlocks';

/** Etapa 7: /sobre/ e /politica-de-privacidade/ (textos do plano, 28/12/2026). */

const P = 'text-base leading-relaxed text-nevoa';
const UL = 'list-disc space-y-2 pl-6 text-base leading-relaxed text-nevoa';

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-12">
      <SeoH2>{title}</SeoH2>
      <div className="mt-4 max-w-3xl space-y-3">{children}</div>
    </section>
  );
}

export function SobrePage() {
  const meta = SEO_ROUTES.sobre;
  const schemas = useMemo(
    () => simplePageSchemas('/sobre/', 'Sobre a iPlay', meta, SEO_CONFIG.siteUrl),
    [meta],
  );
  return (
    <>
      <SeoHead meta={meta} schemas={schemas} />
      <div className="mx-auto w-full max-w-5xl">
        <Breadcrumbs items={[{ label: 'Início', href: '/' }, { label: 'Sobre a iPlay' }]} />
        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Sobre</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Sobre a iPlay
          </h1>
        </section>

        <Section title="Quem somos">
          <p className={P}>
            A iPlay conserta iPhone no Rio de Janeiro desde 2016. Somos uma assistência técnica
            independente e atendemos com hora marcada, em casa ou no trabalho do cliente.
          </p>
        </Section>

        <Section title="Como trabalhamos">
          <p className={P}>
            O preço aparece antes do agendamento. Cada serviço informa a garantia antes da
            confirmação. Quando o reparo precisa de bancada, retiramos e devolvemos o aparelho.
          </p>
        </Section>

        <Section title="Nossos números">
          <p className={P}>
            Mais de 6.800 iPhones consertados e nota 4,8 no Google.{' '}
            <a
              href={SOCIAL_PROOF.googleReviewsUrl}
              target="_blank"
              rel="noreferrer"
              className="font-semibold text-lima hover:underline"
            >
              Ver as avaliações no Google
            </a>
            .
          </p>
        </Section>

        <Section title="Dados da empresa">
          <p className={P}>
            CNPJ 23.683.100/0001-65. Telefone e WhatsApp (21) 98004-7779. Atendimento de segunda a
            sábado, das 9h às 19h, nos{' '}
            <a href="/bairros/" className="font-semibold text-lima hover:underline">
              bairros atendidos
            </a>{' '}
            do Rio de Janeiro.
          </p>
          <p className={P}>
            Veja também a{' '}
            <Link to="/politica-de-privacidade/" className="font-semibold text-lima hover:underline">
              Política de privacidade
            </Link>
            .
          </p>
        </Section>
      </div>
    </>
  );
}

export function PrivacidadePage() {
  const meta = SEO_ROUTES.privacidade;
  const schemas = useMemo(
    () =>
      simplePageSchemas(
        '/politica-de-privacidade/',
        'Política de privacidade',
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
          items={[{ label: 'Início', href: '/' }, { label: 'Política de privacidade' }]}
        />
        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Privacidade</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Política de privacidade
          </h1>
          <p className="mt-4 text-sm text-cinza">Última atualização: 28 de dezembro de 2026.</p>
        </section>

        <Section title="Como usamos os seus dados">
          <p className={P}>
            Esta política explica como a iPlay usa os dados de quem visita o site, agenda um reparo
            ou fala com a equipe.
          </p>
        </Section>

        <Section title="Quem é responsável pelos seus dados">
          <p className={P}>
            iPlay, CNPJ 23.683.100/0001-65. Para falar sobre privacidade, use o WhatsApp (21)
            98004-7779.
          </p>
        </Section>

        <Section title="Quais dados coletamos">
          <ul className={UL}>
            <li>
              No agendamento: nome, telefone ou WhatsApp, CPF, endereço do atendimento (incluindo
              CEP, número, complemento e ponto de referência, se informados), se há estacionamento
              sem custo no local, data e horário escolhidos, observações que você escrever para o
              técnico e, se você quiser informar, e-mail.
            </li>
            <li>Sobre o reparo: modelo do aparelho, defeito, serviço, peça e valor.</li>
            <li>Nas conversas pelo WhatsApp: as mensagens e fotos que você enviar.</li>
            <li>
              Na navegação: dados técnicos do acesso, como endereço IP, tipo de aparelho e páginas
              visitadas, registrados pelos servidores que entregam o site.
            </li>
            <li>
              Origem do agendamento: a página do site de onde você clicou para agendar e, quando
              você chega por um anúncio, os parâmetros da campanha (utm_source, utm_medium,
              utm_campaign, utm_content e utm_term) e o identificador do clique no anúncio
              (gclid). Esses dados ficam guardados na sessão do seu navegador durante o
              agendamento e são gravados junto com ele, para sabermos de onde veio o atendimento.
            </li>
          </ul>
          <p className={P}>
            Contamos, de forma agregada, os cliques nos botões de WhatsApp e de agendamento e os
            agendamentos concluídos, registrando apenas a data, o tipo de evento e a página de
            origem — sem endereço IP, sem cookie e sem identificar você. Ao clicar para o WhatsApp,
            a mensagem já preenchida inclui a página de origem (por exemplo, “[site: home]”), e os
            links para o agendamento carregam essa origem no endereço.
          </p>
        </Section>

        <Section title="Para que usamos e por quê">
          <ul className={UL}>
            <li>
              Agendar, fazer o atendimento e cumprir a garantia: necessário para executar o serviço
              que você pediu.
            </li>
            <li>
              CPF: usado para registrar a garantia no seu nome e localizar o atendimento se você
              precisar dela.
            </li>
            <li>
              Guardar registros fiscais e do atendimento: obrigação legal e defesa de direitos.
            </li>
            <li>
              Enviar a confirmação do agendamento e, depois do atendimento, um pedido de avaliação
              pelo WhatsApp.
            </li>
            <li>
              Entender de quais páginas e anúncios vêm os agendamentos, usando a origem e os
              parâmetros de campanha descritos acima.
            </li>
          </ul>
          <p className={P}>
            Não vendemos seus dados. Não os usamos para enviar promoções sem o seu consentimento.
          </p>
        </Section>

        <Section title="Com quem compartilhamos">
          <p className={P}>
            Somente com quem ajuda a prestar o serviço: o técnico que faz o atendimento, a
            hospedagem do site (Hostinger), o banco de dados do agendamento (Supabase), o WhatsApp
            e a YCloud, empresa que envia as mensagens automáticas de confirmação e de pedido de
            avaliação pelo WhatsApp a partir de uma fila de notificações — para isso, ela recebe o
            seu número de telefone e os dados do agendamento que entram na mensagem. Também podemos
            informar dados a autoridades quando a lei exigir.
          </p>
          <p className={P}>
            Ao preencher o CEP no agendamento, o CEP digitado é enviado ao serviço ViaCEP para
            completar rua, bairro, cidade e estado automaticamente. As fontes do site são
            carregadas do Google Fonts, que recebe dados técnicos do acesso, como o endereço IP,
            para entregar os arquivos das fontes.
          </p>
          <p className={P}>
            Alguns desses fornecedores podem guardar dados fora do Brasil. Nesses casos, a
            transferência segue as regras da Lei Geral de Proteção de Dados.
          </p>
        </Section>

        <Section title="Por quanto tempo guardamos">
          <ul className={UL}>
            <li>Agendamentos não concluídos: até 6 meses.</li>
            <li>
              Atendimentos realizados: até 5 anos após o serviço, ou por prazo maior quando a lei
              exigir.
            </li>
          </ul>
          <p className={P}>Depois disso, os dados são apagados ou deixam de identificar você.</p>
        </Section>

        <Section title="Dados dentro do seu iPhone">
          <p className={P}>
            Não precisamos acessar suas fotos, mensagens ou aplicativos para fazer o reparo. Sempre
            que possível, os testes são feitos com você, sem que precise informar a senha.
            Recomendamos fazer um backup antes do atendimento.
          </p>
        </Section>

        <Section title="Seus direitos">
          <p className={P}>
            Você pode pedir a confirmação do uso dos seus dados, acesso, correção, portabilidade,
            exclusão, informação sobre compartilhamento e a retirada do consentimento. O pedido é
            gratuito e pode ser feito pelo WhatsApp (21) 98004-7779. Você também pode reclamar à
            Autoridade Nacional de Proteção de Dados (ANPD).
          </p>
        </Section>

        <Section title="Segurança">
          <p className={P}>
            Limitamos o acesso aos dados a quem precisa deles para o atendimento. O site usa conexão
            segura (HTTPS).
          </p>
        </Section>

        <Section title="Cookies e armazenamento no navegador">
          <p className={P}>
            Não usamos cookies para medir audiência nem para publicidade. O navegador guarda apenas o
            necessário para o site funcionar: os parâmetros de origem e de campanha durante a
            sessão do agendamento e, na área administrativa da iPlay, a sessão de login de quem
            trabalha na empresa.
          </p>
        </Section>

        <Section title="Mudanças nesta política">
          <p className={P}>
            Quando houver mudança, a nova versão será publicada nesta página com a data atualizada.
          </p>
        </Section>
      </div>
    </>
  );
}
