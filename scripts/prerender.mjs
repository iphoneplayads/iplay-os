/**
 * Prerender estático das rotas SEO (SEO MASTER — FASE 2A/2B).
 *
 * Uso: npm run build && npm run prerender
 * Gera dist/index.html (home), dist/conserto-iphone/index.html e
 * dist/troca-tela-iphone/index.html com o HTML das páginas + metas e JSON-LD.
 * O cliente hidrata normalmente (createRoot); Supabase/preços continuam CSR.
 *
 * Hospedagem: servir /conserto-iphone/ pelo arquivo da pasta e manter
 * fallback SPA (todas as demais rotas → index.html da raiz).
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const { renderTargetBody, targetSchemas, PRERENDER_TARGETS, AGENDAR_META } = require('../dist-prerender/prerender-entry.cjs');
const { generateOgImage } = await import('./generate-og-image.mjs');
const { generateBrandAssets } = await import('./generate-brand-assets.mjs');
const dist = join(root, 'dist');

function siteUrl() {
  const raw = (process.env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');
  if (!raw || !/^https:\/\/[^/]+$/i.test(raw)) return undefined;
  if (/localhost|127\.0\.0\.1|\.local$/i.test(raw)) return undefined;
  return raw;
}

function escapeHtml(text) {
  return text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

const base = readFileSync(join(dist, 'index.html'), 'utf8');
// Idempotência segura: nunca reprocessar saída já prerenderizada (duplicaria
// JSON-LD e preservaria marcadores errados). Ordem correta: build → prerender.
if (base.includes('data-prerendered=')) {
  throw new Error('prerender: dist/index.html já contém markup prerenderizado. Rode "vite build" antes de "prerender".');
}
const url = siteUrl();
// og:image 1200x630 gerado do logo oficial (dist/brand/og-iplay.png).
generateOgImage(dist);
generateBrandAssets(dist);

for (const target of PRERENDER_TARGETS) {
  const body = renderTargetBody(target.routeId);
  // Marcador explícito de hidratação: o cliente só usa hydrateRoot quando
  // este path coincide com o pathname atual (ver src/main.tsx).
  const outFile = target.outFile;
  const markerPath = outFile === 'index.html' ? '/' : `/${outFile.replace(/\/index\.html$/, '/')}`;
  let html = base.replace(
    '<div id="root"></div>',
    `<div id="root" data-prerendered="1" data-prerendered-path="${markerPath}">${body}</div>`,
  );
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(target.meta.title)}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${escapeHtml(target.meta.description)}" />`,
  );
  const canonical = url && target.meta.canonicalPath ? `${url}${target.meta.canonicalPath}` : null;
  const image = url ? `${url}/brand/og-iplay.png` : null;
  const extra = [
    `<meta name="robots" content="${target.meta.robots}" />`,
    canonical ? `<link rel="canonical" href="${canonical}" />` : null,
    // Open Graph + Twitter Card estáticos (sem depender de JS): título e
    // descrição próprios de cada rota; url/imagem absolutos só com
    // VITE_SITE_URL válido, como o canonical.
    `<meta property="og:title" content="${escapeHtml(target.meta.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(target.meta.description)}" />`,
    `<meta property="og:type" content="${target.meta.ogType}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="iPlay" />`,
    canonical ? `<meta property="og:url" content="${canonical}" />` : null,
    image ? `<meta property="og:image" content="${image}" />` : null,
    image ? `<meta property="og:image:width" content="1200" />` : null,
    image ? `<meta property="og:image:height" content="630" />` : null,
    image ? `<meta property="og:image:type" content="image/png" />` : null,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(target.meta.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(target.meta.description)}" />`,
    image ? `<meta name="twitter:image" content="${image}" />` : null,
    ...targetSchemas(target.routeId, url).map(
      (schema) =>
        `<script type="application/ld+json" data-seo-schema="prerender">${JSON.stringify(schema)}</script>`,
    ),
  ]
    .filter((tag) => tag !== null)
    .join('\n    ');
  html = html.replace('</head>', `    ${extra}\n  </head>`);
  const outPath = join(dist, target.outFile);
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log(`prerender: ${target.outFile} (${body.length} chars de HTML)`);
}

// /agendar: shell estático com head PRÓPRIO (title/description/noindex/
// canonical /agendar/), sem o head da home que o fallback SPA servia.
// Sem markup prerenderizado: o cliente monta o agendamento via CSR
// (createRoot, pois não há data-prerendered-path). O Apache serve
// /agendar/ por DirectoryIndex e redireciona /agendar -> /agendar/.
{
  let html = base;
  html = html.replace(/<title>.*?<\/title>/, `<title>${escapeHtml(AGENDAR_META.title)}</title>`);
  html = html.replace(
    /<meta name="description" content=".*?" \/>/,
    `<meta name="description" content="${escapeHtml(AGENDAR_META.description)}" />`,
  );
  const canonical = url && AGENDAR_META.canonicalPath ? `${url}${AGENDAR_META.canonicalPath}` : null;
  const image = url ? `${url}/brand/og-iplay.png` : null;
  const extra = [
    `<meta name="robots" content="${AGENDAR_META.robots}" />`,
    canonical ? `<link rel="canonical" href="${canonical}" />` : null,
    `<meta property="og:title" content="${escapeHtml(AGENDAR_META.title)}" />`,
    `<meta property="og:description" content="${escapeHtml(AGENDAR_META.description)}" />`,
    `<meta property="og:type" content="${AGENDAR_META.ogType}" />`,
    `<meta property="og:locale" content="pt_BR" />`,
    `<meta property="og:site_name" content="iPlay" />`,
    canonical ? `<meta property="og:url" content="${canonical}" />` : null,
    image ? `<meta property="og:image" content="${image}" />` : null,
    image ? `<meta property="og:image:width" content="1200" />` : null,
    image ? `<meta property="og:image:height" content="630" />` : null,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${escapeHtml(AGENDAR_META.title)}" />`,
    `<meta name="twitter:description" content="${escapeHtml(AGENDAR_META.description)}" />`,
    image ? `<meta name="twitter:image" content="${image}" />` : null,
  ]
    .filter((tag) => tag !== null)
    .join('\n    ');
  html = html.replace('</head>', `    ${extra}\n  </head>`);
  const outPath = join(dist, 'agendar', 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log('prerender: agendar/index.html (shell com head próprio, noindex)');
}

// /admin: shell próprio (separado do index.html da home, 2026-12-28).
// A troca da home não pode derrubar o painel: .htaccess reescreve
// /admin/* para admin/index.html, nunca para a home.
{
  let html = base;
  html = html.replace(/<title>.*?<\/title>/, '<title>iPlay OS — Admin</title>');
  html = html.replace('</head>', '    <meta name="robots" content="noindex,nofollow" />\n  </head>');
  const outPath = join(dist, 'admin', 'index.html');
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, html);
  console.log('prerender: admin/index.html (shell próprio, noindex)');
}

// Páginas estáticas que reusam o CSS do app (watch/iPad/tabela de preços)
// apontam para /assets/index-<hash>.css de um build antigo; sem reescrever
// para o hash DESTE build, o deploy entrega essas páginas sem estilo.
// Reescrita só no dist/ — o public/ do repo não é tocado.
{
  const css = readdirSync(join(dist, 'assets')).find((f) => /^index-.*\.css$/.test(f));
  if (css) {
    for (const rel of [
      'conserto-apple-watch/index.html',
      'conserto-ipad/index.html',
      'quanto-custa-consertar-iphone-rj/index.html',
    ]) {
      const file = join(dist, rel);
      if (!existsSync(file)) continue;
      const html = readFileSync(file, 'utf8');
      const fixed = html.replace(/\/assets\/index-[^"/]+\.css/g, `/assets/${css}`);
      if (fixed !== html) {
        writeFileSync(file, fixed);
        console.log(`prerender: CSS atualizado em ${rel} -> /assets/${css}`);
      }
    }
  }
}

// Home nova em produção (aprovada 28/12/2026): dist/index.html passa a ser
// a página estática da prévia, com index,follow. /previa-home/ continua
// noindex até o dono conferir. Rollback: reverter este commit (home React
// anterior volta) — versão guardada fora do repo pelo agente.
{
  const nova = readFileSync(join(root, 'public', 'previa-home', 'index.html'), 'utf8')
    .replace('<meta name="robots" content="noindex,nofollow" />', '<meta name="robots" content="index,follow" />');
  if (!nova.includes('content="index,follow"')) throw new Error('prerender: home nova sem index,follow');
  writeFileSync(join(dist, 'index.html'), nova);
  console.log('prerender: index.html = home nova (index,follow, canonical raiz, contagem v3)');
}
