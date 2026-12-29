/** Trava: home de produção nunca com noindex; prévia sempre com noindex;
 *  /admin com arquivo próprio. Roda no fim do build:hostinger. */
import { readFileSync, existsSync } from 'node:fs';
const fail=(m)=>{console.error('check-home FALHOU: '+m);process.exit(1)};
const home=readFileSync('dist/index.html','utf8');
if(/name="robots"[^>]*noindex/i.test(home)) fail('dist/index.html (home produção) tem noindex');
const prev='dist/previa-home/index.html';
if(!existsSync(prev)) fail('prévia ausente');
if(!/name="robots"[^>]*noindex/i.test(readFileSync(prev,'utf8'))) fail('prévia sem noindex');
if(!existsSync('dist/admin/index.html')) fail('dist/admin/index.html ausente');
if(!existsSync('dist/home-2027/home.css')) fail('home-2027 css ausente');
console.log('check-home ok: produção sem noindex, prévia com noindex, admin próprio');
