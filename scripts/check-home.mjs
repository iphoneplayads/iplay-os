/** Trava: home de produção é EXATAMENTE home-nova/index.html (pacote
 *  unificado autorizado 29/12/2026), com index,follow, canonical da raiz e
 *  contagem ativa; prévia sempre com noindex; /admin com arquivo próprio.
 *  Roda no fim do build:hostinger — build que troque a home nova falha. */
import { readFileSync, existsSync } from 'node:fs';
const fail=(m)=>{console.error('check-home FALHOU: '+m);process.exit(1)};
const home=readFileSync('dist/index.html');
const fonte=readFileSync('home-nova/index.html');
if(!home.equals(fonte)) fail('dist/index.html difere de home-nova/index.html (home nova trocada?)');
const html=home.toString('utf8');
if(/name="robots"[^>]*noindex/i.test(html)) fail('dist/index.html (home produção) tem noindex');
if(!/name="robots" content="index,follow"/.test(html)) fail('home produção sem index,follow');
if(!html.includes('<link rel="canonical" href="https://iplayrio.com.br/"')) fail('home produção sem canonical da raiz');
if(!html.includes('/iplay-contagem.js')) fail('home produção sem script de contagem');
const prev='dist/previa-home/index.html';
if(!existsSync(prev)) fail('prévia ausente');
if(!/name="robots"[^>]*noindex/i.test(readFileSync(prev,'utf8'))) fail('prévia sem noindex');
if(!existsSync('dist/admin/index.html')) fail('dist/admin/index.html ausente');
if(!existsSync('dist/agendar/index.html')) fail('dist/agendar/index.html ausente');
if(!existsSync('dist/home-2027/home.css')) fail('home-2027 css ausente');
if(!existsSync('dist/home-2027/home.js')) fail('home-2027 js ausente');
console.log('check-home ok: home nova exata index,follow canonical contagem, prévia noindex, admin/agendar próprios');
