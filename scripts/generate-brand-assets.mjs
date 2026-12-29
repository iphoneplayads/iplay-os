/**
 * Etapa 1 (2026-12-23): WebP otimizados do comparador + favicon.ico.
 * Os binários vivem como base64 em scripts/assets/ porque o caminho de
 * push usado (MCP push_files) só aceita UTF-8. Gerados a partir dos PNG
 * originais (iphone-broken.png ~2,2 MB -> .webp ~187 KB) e do logo
 * oficial (favicon, sem redesenhar). Escreve em dist/ e dist/site/.
 */
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const FILES = [
  ['iphone-broken.webp.b64', 'brand/iphone-broken.webp'],
  ['iphone-broken-640.webp.b64', 'brand/iphone-broken-640.webp'],
  ['iphone-repaired.webp.b64', 'brand/iphone-repaired.webp'],
  ['iphone-repaired-640.webp.b64', 'brand/iphone-repaired-640.webp'],
  ['favicon.ico.b64', 'favicon.ico'],
  // Guia de telas (2026-12-28): comparação Premium × Pro × Original
  // Remanufaturada, no local de assets do próprio guia.
  [
    'telas-iphone-comparacao-celular.webp.b64',
    'orientacoes/tela-premium-pro-remanufaturada/telas-iphone-comparacao-celular.webp',
  ],
  [
    'telas-iphone-comparacao-computador.webp.b64',
    'orientacoes/tela-premium-pro-remanufaturada/telas-iphone-comparacao-computador.webp',
  ],
  // Prévia home 2027 (2026-12-28): imagens da nova home.
  ...['logo-iplay','inteiro','quebrado','quebradoCel','telaDeitada','bateria','traseira','costas'].map(
    (n) => [`home2027-${n}.webp.b64`, `home-2027/img/${n}.webp`],
  ),
];

export function generateBrandAssets(dist) {
  for (const base of [dist, join(dist, 'site')]) {
    if (!existsSync(base)) continue;
    for (const [src, dest] of FILES) {
      const b64 = readFileSync(join(root, 'scripts', 'assets', src), 'utf8');
      const out = join(base, dest);
      mkdirSync(dirname(out), { recursive: true });
      writeFileSync(out, Buffer.from(b64.replace(/\s/g, ''), 'base64'));
    }
  }
  console.log('brand assets: webp otimizados + favicon.ico gerados');
}
