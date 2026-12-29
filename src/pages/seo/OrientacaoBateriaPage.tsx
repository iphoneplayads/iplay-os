import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoCta, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/** Guia de bateria — portado do iplayrio.com (2026-12-08). */

export function OrientacaoBateriaPage() {
  const meta = SEO_ROUTES.orientacaoBateria;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/bateria-descarregando-rapido/',
        'Bateria descarregando rápido',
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
            { label: 'Bateria descarregando rápido' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Por que a bateria do iPhone descarrega rápido?
          </h1>
          <ArticleByline path="/orientacoes/bateria-descarregando-rapido/" />
        </section>

        <section className="mt-14">
          <SeoEyebrow>Consumo</SeoEyebrow>
          <SeoH2>Consumo não é sempre defeito</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Brilho alto, atividade em segundo plano, jogos e sinal de rede fraco podem aumentar o consumo. Confira o
              uso por aplicativo em Ajustes e observe se o comportamento começou após alguma mudança.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Passo a passo</SeoEyebrow>
          <SeoH2>Veja a Saúde da Bateria no seu iPhone</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <ol className="list-decimal space-y-2 pl-6">
              <li>Abra <strong>Ajustes</strong> e toque em <strong>Bateria</strong>.</li>
              <li>Toque em <strong>Saúde da Bateria e Carregamento</strong>.</li>
              <li>
                Veja a <strong>Capacidade Máxima</strong>: ela compara a carga atual da bateria com
                a de quando ela era nova. Quanto menor o percentual, menos tempo o iPhone fica longe
                da tomada.
              </li>
              <li>
                Se aparecer um aviso de que a bateria precisa de manutenção, ou se o iPhone já
                desliga sozinho, peça uma avaliação antes de trocar qualquer peça.
              </li>
            </ol>
            <p>
              Na mesma tela de Bateria, o iPhone mostra quais aplicativos mais consumiram energia.
              Se um aplicativo que você quase não usa aparece no topo, o problema pode ser consumo,
              e não a bateria.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Sinais</SeoEyebrow>
          <SeoH2>Sinais de que chegou a hora de trocar</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <ul className="list-disc space-y-2 pl-6">
              <li>A carga não dura o dia, mesmo com o uso de sempre.</li>
              <li>O iPhone desliga sozinho com carga ainda aparecendo na tela.</li>
              <li>O percentual cai de repente, por exemplo de 40% para 10%.</li>
              <li>A Saúde da Bateria mostra capacidade máxima bem abaixo de 100% ou aviso de manutenção.</li>
              <li>A traseira está estufando: nesse caso, interrompa o uso e procure assistência.</li>
            </ul>
            <p>
              Na iPlay, a troca de bateria custa a partir de R$ 247 no Pix, conforme o modelo e a
              opção: a bateria Premium homologada Anatel tem 6 meses de garantia e a Primeira
              linha, 3 meses. O preço do seu modelo aparece antes do agendamento, na página de{' '}
              <Link to="/troca-bateria-iphone/" className="font-semibold text-lima hover:underline">
                troca de bateria de iPhone
              </Link>
              .
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Avaliação</SeoEyebrow>
          <SeoH2>Quando pedir uma avaliação</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Desligamentos inesperados, alertas do sistema ou autonomia insuficiente mesmo após revisar o uso
              justificam diagnóstico. Se houver estufamento, interrompa o uso e procure assistência; não pressione nem
              perfure a bateria.
            </p>
          </div>
        </section>

        <section className="mt-14">
          <SeoEyebrow>Contratação</SeoEyebrow>
          <SeoH2>Como contratar o serviço no RJ</SeoH2>
          <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed text-nevoa">
            <p>
              Informe o modelo e os sintomas. A iPlay confirma disponibilidade da bateria, preço, prazo e cobertura do
              delivery antes do agendamento. Veja os valores na página de{' '}
              <Link to="/troca-bateria-iphone/" className="font-semibold text-lima hover:underline">
                troca de bateria de iPhone
              </Link>
              .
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
