// Trava de build das páginas de bairro (ordem Guilherme 28/12/2026).
// - Texto "Como funciona a visita" é obrigatório por bairro reescrito,
//   vem da lista única (bairros-dados.mjs); faltando, o build FALHA.
//   Nunca usar o texto de outro bairro.
// - Build FALHA se duas páginas reescritas tiverem o mesmo parágrafo da
//   visita depois de remover o nome do bairro.
// - Preposição dos links (/bairros/ e "bairros próximos") tem de bater
//   com a lista única.
import { readFileSync } from 'node:fs';
import { BAIRROS, REESCRITOS, REGIOES } from './bairros-dados.mjs';

const erros = [];
const paragrafos = new Map();

for (const slug of REESCRITOS) {
  const dados = BAIRROS[slug];
  if (!dados?.visita?.trim()) {
    erros.push(`${slug}: texto da visita obrigatório ausente na lista única`);
    continue;
  }
  const html = readFileSync(`public/bairros/conserto-iphone-${slug}.html`, 'utf8');
  const m = html.match(/Como funciona a visita[^<]*<\/h2><div class="prose"><p>(.*?)<\/p>/);
  if (!m) {
    erros.push(`${slug}: seção "Como funciona a visita" não encontrada na página`);
    continue;
  }
  if (m[1] !== dados.visita) {
    erros.push(`${slug}: parágrafo da visita difere da lista única (texto de outro bairro?)`);
  }
  const semNome = m[1].split(dados.nome).join('').replace(/\s+/g, ' ').trim().toLowerCase();
  if (paragrafos.has(semNome)) {
    erros.push(`${slug}: parágrafo da visita idêntico ao de ${paragrafos.get(semNome)} após remover o nome do bairro`);
  }
  paragrafos.set(semNome, slug);
}

for (const [slug, dados] of Object.entries(REGIOES)) {
  if (!dados?.visita?.trim()) {
    erros.push(`regiao ${slug}: texto da visita obrigatório ausente na lista única`);
    continue;
  }
  const html = readFileSync(`public/bairros/${slug}/index.html`, 'utf8');
  const m = html.match(/Como funciona a visita[^<]*<\/h2><div class="prose"><p>(.*?)<\/p>/);
  if (!m) {
    erros.push(`regiao ${slug}: seção "Como funciona a visita" não encontrada na página`);
    continue;
  }
  if (m[1] !== dados.visita) {
    erros.push(`regiao ${slug}: parágrafo da visita difere da lista única (texto de outra região?)`);
  }
  const semNome = m[1].split(dados.nome).join('').replace(/\s+/g, ' ').trim().toLowerCase();
  if (paragrafos.has(semNome)) {
    erros.push(`regiao ${slug}: parágrafo da visita idêntico ao de ${paragrafos.get(semNome)} após remover o nome`);
  }
  paragrafos.set(semNome, `regiao ${slug}`);
}

for (const arquivo of ['public/bairros/index.html', ...REESCRITOS.map((s) => `public/bairros/conserto-iphone-${s}.html`), ...Object.keys(REGIOES).map((s) => `public/bairros/${s}/index.html`)]) {
  const html = readFileSync(arquivo, 'utf8');
  for (const m of html.matchAll(/href="(?:\.\.\/)?conserto-iphone-([a-z0-9-]+)\.html">Conserto de iPhone (em|no|na) ([^<]+)<\/a>/g)) {
    const dados = BAIRROS[m[1]];
    if (!dados) { erros.push(`${arquivo}: bairro ${m[1]} fora da lista única`); continue; }
    if (m[2] !== dados.prep) erros.push(`${arquivo}: preposição errada p/ ${dados.nome}: "${m[2]}", esperado "${dados.prep}"`);
  }
}

if (erros.length) {
  console.error('check-bairros FALHOU:\n- ' + erros.join('\n- '));
  process.exit(1);
}
console.log(`check-bairros OK: ${REESCRITOS.length} reescritos + ${Object.keys(REGIOES).length} regiões com visita própria, preposições da lista única.`);
