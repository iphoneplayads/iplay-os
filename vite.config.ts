import { fileURLToPath } from 'node:url';
import path from 'node:path';
import type { Plugin } from 'vite';
import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { buildSitemapXml, isProductionUrl, sitemapUrl } from './src/seo/sitemap';

const dirname = path.dirname(fileURLToPath(import.meta.url));

function readSiteUrl(env: Record<string, string | undefined>): string | undefined {
  const raw = (env.VITE_SITE_URL ?? '').trim().replace(/\/+$/, '');
  return isProductionUrl(raw) ? raw : undefined;
}

/**
 * SEO MASTER FASE 1: emite robots.txt (sempre) e sitemap.xml no dist.
 * A linha `Sitemap:` e o próprio sitemap existem SOMENTE com VITE_SITE_URL
 * de produção válida. Sem domínio: robots sem Sitemap, nenhum sitemap.
 * (robots.txt intencionalmente NÃO está em public/ para não duplicar.)
 */
function seoFiles(): Plugin {
  let siteUrl: string | undefined;
  return {
    name: 'iplay-seo-files',
    config(_config, { mode }) {
      siteUrl = readSiteUrl(loadEnv(mode, dirname, 'VITE_'));
    },
    generateBundle() {
      const sitemap = sitemapUrl(siteUrl);
      // Preserva o robots.txt ao vivo: liberação explícita dos crawlers de IA
      // e as duas linhas Sitemap (principal + bairros). Sem VITE_SITE_URL,
      // cai para o robots mínimo (sem Sitemap), como antes.
      const robots = sitemap
        ? [
            'User-agent: OAI-SearchBot',
            'Allow: /',
            '',
            'User-agent: ChatGPT-User',
            'Allow: /',
            '',
            'User-agent: PerplexityBot',
            'Allow: /',
            '',
            'User-agent: Perplexity-User',
            'Allow: /',
            '',
            'User-agent: Claude-SearchBot',
            'Allow: /',
            '',
            'User-agent: Claude-User',
            'Allow: /',
            '',
            'User-agent: Google-Extended',
            'Allow: /',
            '',
            'User-agent: Applebot-Extended',
            'Allow: /',
            '',
            'User-agent: Bingbot',
            'Allow: /',
            '',
            'User-agent: *',
            'Allow: /',
            '',
            `Sitemap: ${sitemap}`,
            `Sitemap: ${siteUrl}/bairros/sitemap-bairros.xml`,
            '',
          ].join('\n')
        : 'User-agent: *\nAllow: /\n';
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: robots,
      });
      const xml = buildSitemapXml(siteUrl);
      if (xml) {
        this.emitFile({ type: 'asset', fileName: 'sitemap.xml', source: xml });
      }
    },
  };
}

// https://vite.dev/config/
/** Generate an isolated copy under /site/ from the very same React/Vite source. */
const mirrorFiles = (): Plugin => ({
  name: 'iplay-mirror-files',
  transformIndexHtml(html) {
    return html.replace('</head>', '    <meta name="robots" content="noindex,nofollow" />\n  </head>');
  },
  generateBundle() {
    this.emitFile({
      type: 'asset',
      fileName: '.htaccess',
      source: [
        'DirectoryIndex index.html',
        '<IfModule mod_rewrite.c>',
        '  RewriteEngine On',
        '  RewriteBase /site/',
        '  RewriteCond %{REQUEST_FILENAME} !-f',
        '  RewriteCond %{REQUEST_FILENAME} !-d',
        '  RewriteRule ^ index.html [L]',
        '</IfModule>',
        '',
      ].join('\n'),
    });
  },
});

export default defineConfig(() => {
  const mirror = process.env.VITE_MIRROR_BUILD === '1';
  return {
  base: mirror ? '/site/' : process.env.GITHUB_ACTIONS ? '/iplay-os/' : '/',
  plugins: [react(), tailwindcss(), ...(mirror ? [mirrorFiles()] : [seoFiles()])],
  resolve: {
    alias: {
      '@': path.resolve(dirname, 'src'),
    },
  },
  build: {
    outDir: mirror ? 'dist/site' : 'dist',
    emptyOutDir: true,
    rollupOptions: {
      // FASE 4.1 §26: code splitting simples e seguro — supabase-js em chunk
      // separado (só carrega o peso quando o módulo é importado).
      output: {
        manualChunks: {
          supabase: ['@supabase/supabase-js'],
        },
      },
    },
  },
  };
});
