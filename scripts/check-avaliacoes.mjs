// Trava: contagem de avaliações Google tem fonte única (SOCIAL_PROOF em
// src/config/app.ts). Qualquer "N avaliações" literal divergente em src/
// ou public/ falha o build.
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join } from 'node:path';

const app = readFileSync('src/config/app.ts', 'utf8');
const m = app.match(/googleReviewCount:\s*(\d+)/);
if (!m) { console.error('check-avaliacoes FALHOU: googleReviewCount não encontrado'); process.exit(1); }
const esperado = m[1];
const erros = [];
function walk(dir) {
  for (const nome of readdirSync(dir)) {
    const p = join(dir, nome);
    if (statSync(p).isDirectory()) walk(p);
    else if (/\.(ts|tsx|html|txt|mjs)$/.test(nome)) {
      const s = readFileSync(p, 'utf8');
      for (const mm of s.matchAll(/(\d+)\s+avaliações/g)) {
        if (mm[1] !== esperado) erros.push(`${p}: "${mm[0]}" diverge da fonte única (${esperado})`);
      }
      for (const mm of s.matchAll(/"reviewCount":\s*"?(\d+)/g)) {
        if (mm[1] !== esperado) erros.push(`${p}: reviewCount ${mm[1]} diverge (${esperado})`);
      }
    }
  }
}
walk('src'); walk('public');
if (erros.length) { console.error('check-avaliacoes FALHOU:\n- ' + erros.join('\n- ')); process.exit(1); }
console.log(`check-avaliacoes OK: fonte única ${esperado}, nenhuma divergência.`);
