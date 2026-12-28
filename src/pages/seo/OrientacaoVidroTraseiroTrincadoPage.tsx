import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { SEO_CONFIG } from '@/seo/config';
import { SEO_ROUTES } from '@/seo/routes';
import { SeoHead } from '@/seo/SeoHead';
import { orientacaoSchemas } from '@/seo/schemas';
import { Breadcrumbs, SeoEyebrow, SeoH2, ArticleByline } from './components/SeoBlocks';

/**
 * Guia de cuidados com o vidro traseiro trincado — etapa 2 do plano
 * iPlay (2026-12-23): conteúdo que só existia no iplayrio.com, criado
 * no .com.br com os textos aprovados no documento da etapa.
 */

const CUIDADOS = [
  'Fragmentos soltos cortam. Não passe o dedo sobre a trinca.',
  'Mantenha o aparelho longe de água e umidade, porque a trinca pode abrir passagem para dentro.',
  'Não tente remover o vidro em casa.',
  'Faça um backup se o aparelho estiver funcionando.',
];

const VERIFICAR = [
  'As câmeras focam e abrem normalmente?',
  'O carregamento com cabo e sem fio funciona?',
  'O corpo do aparelho está reto, sem amassados?',
];

export function OrientacaoVidroTraseiroTrincadoPage() {
  const meta = SEO_ROUTES.orientacaoVidroTraseiroTrincado;
  const schemas = useMemo(
    () =>
      orientacaoSchemas(
        
        '/orientacoes/vidro-traseiro-trincado-cuidados/',
        'Vidro traseiro trincado',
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
            { label: 'Vidro traseiro trincado' },
          ]}
        />

        <section className="mt-6 rounded-3xl border border-linha bg-musgo p-8 sm:p-12">
          <SeoEyebrow>Orientações</SeoEyebrow>
          <h1 className="mt-4 font-display text-4xl font-extrabold leading-tight tracking-tight text-gelo sm:text-5xl">
            Vidro traseiro do iPhone trincado: o que fazer
          </h1>
          <ArticleByline path="/orientacoes/vidro-traseiro-trincado-cuidados/" />
          <p className="mt-4 max-w-3xl text-lg text-nevoa">
            <strong className="text-gelo">Resposta direta:</strong> evite mexer na área quebrada, mantenha o iPhone
            longe de líquidos e não tente tirar o vidro em casa. Depois, verifique se a câmera e o carregamento
            funcionam e{' '}
            <Link
              to="/agendar?servico=troca-de-vidro-traseiro"
              className="font-semibold text-lima hover:underline"
            >
              peça uma avaliação
            </Link>.
          </p>
        </section>

        <section className="mt-14">
          <SeoH2>Cuidados imediatos</SeoH2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {CUIDADOS.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-3xl border border-linha bg-musgo p-5 text-base leading-relaxed text-nevoa"
              >
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-lima" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <SeoH2>O que verificar antes de pedir o orçamento</SeoH2>
          <ul className="mt-6 max-w-3xl space-y-3">
            {VERIFICAR.map((item) => (
              <li
                key={item}
                className="flex gap-3 rounded-3xl border border-linha bg-musgo p-5 text-base leading-relaxed text-nevoa"
              >
                <span aria-hidden="true" className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-lima" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-nevoa">
            Se só o vidro quebrou e a estrutura está reta, a{' '}
            <Link to="/vidro-traseiro-iphone/" className="font-semibold text-lima hover:underline">
              troca do vidro
            </Link>{' '}
            costuma resolver. Se o corpo está torto, veja o{' '}
            <Link
              to="/orientacoes/vidro-traseiro-ou-carcaca-iphone/"
              className="font-semibold text-lima hover:underline"
            >
              guia sobre vidro traseiro ou carcaça
            </Link>.
          </p>
        </section>

        <section className="mt-14">
          <SeoH2>Como pedir o orçamento</SeoH2>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-nevoa">
            Envie o modelo e fotos pelo WhatsApp (21) 98004-7779. A solução, o prazo e a garantia são confirmados
            antes da aprovação.
          </p>
        </section>
      </div>
    </>
  );
}
