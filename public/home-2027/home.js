{
  document.documentElement.classList.add('js');
  const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const calmo = matchMedia('(prefers-reduced-motion:reduce)').matches, prende = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

  /* Conserte com o dedo: o vidro trincado é um canvas que se apaga sobre o iPhone perfeito */
  const ap = $('#aparelho'), q = $('#i-q'), ok = $('#i-ok'), bt = $('#conserta'), est = $('#estado'), dedo = $('#dedo');
  ap.style.setProperty('--fone', `url("${ok.src}")`);
  const cv = document.createElement('canvas'), cx = cv.getContext('2d'); cv.width = 640; cv.height = 1251; cv.setAttribute('aria-hidden', 'true');
  let cel = new Set(), ult = null, feito = false, tocou = false;
  const quebra = () => { cx.globalCompositeOperation = 'source-over'; cx.clearRect(0, 0, 640, 1251); cx.drawImage(q, 0, 0, 640, 1251); cel = new Set(); feito = false; ap.classList.remove('ok'); est.textContent = 'Sem iPlay'; bt.textContent = 'Passe o dedo e conserte'; };
  const pronto = () => { if (feito) return; feito = true; ap.classList.add('ok'); est.textContent = '✓ Com iPlay'; bt.textContent = 'Quebrar de novo'; if (tocou && navigator.vibrate) try { navigator.vibrate(18); } catch {} };
  const limpa = (x, y) => {
    const a = ult || [x, y], n = Math.max(1, Math.ceil(Math.hypot(x - a[0], y - a[1]) / 22)); cx.globalCompositeOperation = 'destination-out';
    for (let i = 1; i <= n; i++) { const px = a[0] + (x - a[0]) * i / n, py = a[1] + (y - a[1]) * i / n, g = cx.createRadialGradient(px, py, 40, px, py, 104); g.addColorStop(0, '#000'); g.addColorStop(1, 'transparent'); cx.fillStyle = g; cx.fillRect(px - 104, py - 104, 208, 208);
      for (let c = Math.max(0, Math.floor((px - 80) / 64)); c <= Math.min(9, (px + 80) / 64); c++) for (let l = Math.max(0, Math.floor((py - 80) / 64)); l <= Math.min(18, (py + 80) / 64); l++) cel.add(c * 100 + l); }
    ult = [x, y]; if (cel.size > 84) pronto();
  };
  const ponto = e => { const r = ap.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * 640, (e.clientY - r.top) / r.height * 1251]; };
  let segura = false;
  ap.addEventListener('pointerdown', e => { if (e.target.closest('.dica')) return; tocou = segura = true; dedo.style.opacity = 0; ult = null; if (feito) return; if (e.pointerType === 'mouse') ap.setPointerCapture(e.pointerId); limpa(...ponto(e)); });
  ap.addEventListener('pointermove', e => { if (segura && !feito) limpa(...ponto(e)); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(t => ap.addEventListener(t, () => { segura = false; ult = null; }));
  const passa = (pts, ms, fim) => { const t0 = performance.now(), n = pts.length - 1; ult = null; dedo.style.opacity = 1;
    const vai = t => { if (fim.para()) { dedo.style.opacity = 0; ult = null; return; } const k = prende((t - t0) / ms), e = k * n, i = Math.min(n - 1, Math.floor(e)), f = e - i, x = pts[i][0] + (pts[i + 1][0] - pts[i][0]) * f, y = pts[i][1] + (pts[i + 1][1] - pts[i][1]) * f;
      dedo.style.transform = `translate(${x / 640 * ap.clientWidth}px,${y / 1251 * ap.clientHeight}px)`; limpa(x, y); if (k < 1) requestAnimationFrame(vai); else { dedo.style.opacity = 0; ult = null; fim.ok && fim.ok(); } };
    requestAnimationFrame(vai); };
  bt.addEventListener('click', () => { tocou = true; if (feito) { quebra(); return; } if (calmo) { pronto(); return; } passa([[60, 170], [590, 260], [60, 400], [590, 520], [60, 660], [590, 780], [60, 920], [590, 1080]], 1500, { para: () => feito, ok: pronto }); });
  const liga = () => { quebra(); q.parentNode.after(cv); q.style.opacity = 0; if (!calmo) { const demo = () => setTimeout(() => { if (!tocou) passa([[640, 250], [380, 300], [420, 470], [640, 520]], 1300, { para: () => tocou, ok: () => { if (innerWidth < 900) setTimeout(() => { if (!tocou) quebra(); }, 1200); } }); }, 1100);
    if (innerWidth >= 900) demo(); else { const o = new IntersectionObserver(l => { if (l[0].isIntersecting) { o.disconnect(); demo(); } }, { threshold: .6 }); o.observe(ap); } } };
  Promise.all([q.decode(), ok.decode()]).then(liga).catch(() => {});

  /* Roda de modelos. Preços iguais aos de /troca-tela-iphone/: [tela, Pix, parcela de 10x, garantia]; 0 = sob consulta */
  const T = {"17 Pro Max":[["Premium",1197,135,"3 meses"],["Pro",1997,220,"1 ano"],["Original Remanufaturada",2560,355,"1 ano"]],"17 Pro":[["Premium",897,100,"3 meses"],["Pro",1497,165,"1 ano"],["Original Remanufaturada",2160,299,"1 ano"]],"17 Air":[["Premium",0,0,"3 meses"],["Pro",0,0,"1 ano"],["Original Remanufaturada",0,0,"1 ano"]],"17":[["Premium",847,95,"3 meses"],["Pro",1397,155,"1 ano"],["Original Remanufaturada",1920,266,"1 ano"]],"16 Pro Max":[["Premium",997,110,"3 meses"],["Pro",1797,200,"1 ano"],["Original Remanufaturada",2320,322,"1 ano"]],"16 Pro":[["Premium",887,100,"3 meses"],["Pro",1447,160,"1 ano"],["Original Remanufaturada",2240,310,"1 ano"]],"16 Plus":[["Premium",797,90,"3 meses"],["Pro",1297,145,"1 ano"],["Original Remanufaturada",2240,310,"1 ano"]],"16":[["Premium",747,85,"3 meses"],["Pro",1247,140,"1 ano"],["Original Remanufaturada",1840,255,"1 ano"]],"15 Pro Max":[["Premium",947,105,"3 meses"],["Pro",1397,155,"1 ano"],["Original Remanufaturada",2160,299,"1 ano"]],"15 Pro":[["Premium",897,100,"3 meses"],["Pro",1347,150,"1 ano"],["Original Remanufaturada",2080,288,"1 ano"]],"15 Plus":[["Premium",797,90,"3 meses"],["Pro",1197,135,"1 ano"],["Original Remanufaturada",1520,211,"1 ano"]],"15":[["Premium",697,75,"3 meses"],["Pro",1197,135,"1 ano"],["Original Remanufaturada",1200,166,"1 ano"]],"14 Pro Max":[["Premium",997,110,"3 meses"],["Pro",1297,145,"1 ano"],["Original Remanufaturada",1360,188,"1 ano"]],"14 Pro":[["Premium",897,100,"3 meses"],["Pro",1197,135,"1 ano"],["Original Remanufaturada",1520,211,"1 ano"]],"14 Plus":[["Premium",797,90,"3 meses"],["Pro",1097,120,"1 ano"],["Original Remanufaturada",1280,177,"1 ano"]],"14":[["Premium",647,70,"3 meses"],["Pro",797,90,"1 ano"],["Original Remanufaturada",960,133,"1 ano"]],"13 Pro Max":[["Premium",697,75,"3 meses"],["Pro",1197,135,"1 ano"],["Original Remanufaturada",1360,188,"1 ano"]],"13 Pro":[["Premium",647,70,"3 meses"],["Pro",1147,125,"1 ano"],["Original Remanufaturada",1280,177,"1 ano"]],"13 mini":[["Premium",597,65,"3 meses"],["Pro",797,90,"1 ano"],["Original Remanufaturada",960,133,"1 ano"]],"13":[["Premium",497,55,"3 meses"],["Pro",697,75,"1 ano"],["Original Remanufaturada",960,133,"1 ano"]],"12 Pro Max":[["Premium",697,75,"3 meses"],["Pro",847,95,"1 ano"],["Original Remanufaturada",1040,144,"1 ano"]],"12 Pro":[["Premium",497,55,"3 meses"],["Pro",647,70,"1 ano"],["Original Remanufaturada",720,100,"1 ano"]],"12 mini":[["Premium",597,65,"3 meses"],["Pro",647,70,"1 ano"],["Original Remanufaturada",720,100,"1 ano"]],"12":[["Premium",397,45,"3 meses"],["Pro",647,70,"1 ano"],["Original Remanufaturada",720,100,"1 ano"]],"11 Pro Max":[["Premium",427,45,"3 meses"],["Pro",647,70,"1 ano"],["Original Remanufaturada",720,100,"1 ano"]],"11 Pro":[["Premium",397,45,"3 meses"],["Pro",597,65,"1 ano"],["Original Remanufaturada",720,100,"1 ano"]],"11":[["Premium",297,35,"3 meses"],["Pro",347,40,"1 ano"],["Original Remanufaturada",400,55,"1 ano"]],"XR":[["Premium",297,35,"3 meses"],["Pro",347,40,"1 ano"],["Original Remanufaturada",0,0,"1 ano"]]}, nomes = Object.keys(T).sort((a, b) => ordem(a) - ordem(b));
  function ordem(n) { const [g, ...s] = n.split(' '); return (g === 'XR' ? 10 : +g) * 10 + ['', 'mini', 'Air', 'Plus', 'Pro', 'Pro Max'].indexOf(s.join(' ')); }
  const giro = $('#giro'), ger = $('#ger'), reais = v => 'R$\u00a0' + v.toLocaleString('pt-BR');
  giro.innerHTML = nomes.map(n => { const [g, ...s] = n.split(' '); return `<button type="button" data-n="${n}" aria-label="iPhone ${n}"><b>${g}</b><span>${s.join(' ')}</span></button>`; }).join('');
  const itens = [...giro.children], gers = [...new Set(nomes.map(n => n.split(' ')[0]))];
  ger.innerHTML = gers.map(g => `<button type="button" data-g="${g}" aria-label="iPhone ${g}">${g}</button>`).join('');
  let sel = null, mexeu = false;
  const leva = (el, suave = true) => giro.scrollTo({ left: el.offsetLeft - (giro.clientWidth - el.offsetWidth) / 2, behavior: suave && !calmo ? 'smooth' : 'instant' });
  const escolhe = el => {
    if (el === sel) return; sel && sel.classList.remove('sel'); sel = el; el.classList.add('sel'); itens.forEach(i => i.setAttribute('aria-pressed', i === el));
    const n = el.dataset.n, g = n.split(' ')[0];
    [...ger.children].forEach(b => b.setAttribute('aria-pressed', b.dataset.g === g));
    $('#telas').innerHTML = T[n].map(([t, p, x, w]) => `<li><strong>Tela ${t}<small>${w} de garantia</small></strong>` + (p ? `<b>${reais(p)}</b><p>no Pix, ou em até 10x sem juros de ${reais(x)}</p>` : `<b class="c">Sob consulta</b>`) + '</li>').join('');
    const cp = T[n].filter(t => t[1]); $('#tot').textContent = cp.length ? 'Total no cartão: ' + cp.map(([t, , x]) => `${t} ${reais(x * 10)}`).join(', ') + '.' : '';
    $('#nome').textContent = 'iPhone ' + n; const pr = T[n][0][1]; $('#v-m').textContent = 'iPhone ' + n; $('#v-p').textContent = pr ? reais(pr) : 'Sob consulta'; $('#v-p').nextElementSibling.textContent = pr ? 'no Pix' : 'fale com a gente';
    $('#diz').textContent = `iPhone ${n} selecionado`;
  };
  const meio = () => { const m = giro.scrollLeft + giro.clientWidth / 2; return itens.reduce((a, b) => Math.abs(b.offsetLeft + b.offsetWidth / 2 - m) < Math.abs(a.offsetLeft + a.offsetWidth / 2 - m) ? b : a); };
  let esp = 0; giro.addEventListener('scroll', () => { if (!esp) esp = requestAnimationFrame(() => { esp = 0; escolhe(meio()); }); }, { passive: true });
  ['pointerdown', 'wheel', 'keydown'].forEach(t => $('#roda').addEventListener(t, () => mexeu = true, { passive: true }));
  itens.forEach(i => i.addEventListener('click', () => leva(i)));
  ger.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) leva(itens.find(i => i.dataset.n.split(' ')[0] === b.dataset.g)); });
  const passo = d => leva(itens[prende(itens.indexOf(sel) + d, 0, itens.length - 1)]);
  $('.ant').addEventListener('click', () => passo(-1)); $('.pro').addEventListener('click', () => passo(1));
  const inicio = itens.find(i => i.dataset.n === '13'); giro.style.position = 'relative'; leva(inicio, false); escolhe(inicio); addEventListener('resize', () => leva(sel, false));

  /* Números da prova: o texto real (+6.800, 10 anos) fica sempre na página;
     a animação é só visual e nunca troca o texto por zero. */
  if (innerWidth < 900 && !calmo) $$('.prova dd').forEach(d => {
    const o = new IntersectionObserver(l => { if (!l[0].isIntersecting) return; o.disconnect();
      d.animate([{ transform: 'translateY(10px)', opacity: .35 }, { transform: 'none', opacity: 1 }], { duration: 700, easing: 'cubic-bezier(.2,.7,.2,1)' }); }, { threshold: .7 }); o.observe(d); });

  /* Rio: a moto vai até onde você está */
  let motoX = -190;
  const vai = b => { const x = +b.dataset.x, cam = prende((innerWidth < 900 ? 400 : b.dataset.c > 1800 ? 550 : 590) - b.dataset.c, -1400, 66), rio = $('.rio'); rio.style.setProperty('--t', Math.min(2.6, 1.3 + Math.abs(x - motoX) / 1400) + 's'); if (x !== motoX) $('#vira').style.transform = x < motoX ? 'translate(150px,0) scale(-1,1)' : 'none'; motoX = x; $('#rua').style.transform = `translate(${cam}px,0)`; $('#morros').style.transform = `translate(${cam * .15}px,0)`; [...$('#onde').children].forEach(x => x.setAttribute('aria-pressed', x === b)); $$('.predio').forEach((p, i) => p.classList.toggle('lit', $('#onde').children[i] === b)); $('#moto').style.transform = `translate(${b.dataset.x}px,0)`; };
  $('#onde').addEventListener('click', e => { const b = e.target.closest('button'); if (b) vai(b); });
  const ver = new IntersectionObserver(l => { if (l[0].isIntersecting) { ver.disconnect(); vai($('#onde [aria-pressed=true]')); } }, { threshold: .3 }); ver.observe($('.rio'));

  /* Confiança: cada quadro se monta quando entra na tela */
  if (!calmo) { const monta = new IntersectionObserver(l => l.forEach(e => { if (e.isIntersecting) { monta.unobserve(e.target); e.target.classList.remove('espera'); } }), { threshold: .35 }); $$('.cenario').forEach(c => { c.classList.add('espera'); monta.observe(c); }); }

  /* Balão do WhatsApp: uma fala por vez no botão que estiver na tela, a cada 20 segundos; para depois de 12 falas ou do toque */
  if (!calmo) {
    const FALAS = ['Fale com um especialista agora', 'Quero um orçamento agora', 'Quero um orçamento grátis'], pausa = ms => new Promise(r => setTimeout(r, ms));
    let chega = false;
    const monta = a => { const i = document.createElement('i'); i.className = 'balao'; i.setAttribute('aria-hidden', 'true'); i.innerHTML = '<u><b></b><b></b><b></b></u>' + FALAS.map(f => `<em>${f}</em>`).join(''); a.append(i); a.addEventListener('click', () => { chega = true; i.classList.remove('on'); });
      const m = document.createRange(), [pontos, ...falas] = i.children;
      return { a, i, mostra(n) { [...i.children].forEach(e => e.classList.remove('on')); (n < 0 ? pontos : falas[n]).classList.add('on'); let w = 64; if (n >= 0) { m.selectNodeContents(falas[n]); w = Math.ceil(m.getBoundingClientRect().width / (i.classList.contains('on') ? 1 : .3)) + 34; } i.style.setProperty('--w', w + 'px'); } }; };
    const topo = monta($('.acao .b3')), barra = monta($('.doca .z')), fixo = monta($('#zapfixo'));
    const daVez = () => { if (document.hidden || chega) return null; if (innerWidth < 900 && $('#doca').classList.contains('on')) return barra; if ($('#zapfixo').classList.contains('on')) return innerWidth < 900 ? null : fixo; const r = topo.a.getBoundingClientRect(); return r.top > 60 && r.bottom < innerHeight - 50 ? topo : null; };
    (async () => { await pausa(2200);
      for (let n = 0; n < 12 && !chega;) { const b = daVez(); if (!b) { await pausa(500); continue; }
        b.a.classList.add('fala'); b.mostra(-1); b.i.classList.add('on'); await pausa(850); b.mostra(n % FALAS.length);
        let t = 0; while (t < 30 && !chega && daVez() === b) { await pausa(200); t++; }
        b.i.classList.remove('on'); b.a.classList.remove('fala'); if (t < 10) { await pausa(2500); continue; } n++; await pausa(13000); } })();
  }

  /* Rolagem: ondas em sentidos opostos, caminho da jornada, ilha e doca */
  const ondas = $$('.ondas').map(o => [o, [...o.children]]), via = $('#via'), ps = [...via.querySelectorAll('.p')], acao = $('#acao'), roda = $('#roda'), fim = $('#fim'), doca = $('#doca'), vivo = $('#vivo'), ilha = $('#ilha'), zapTopo = $('.acao .b3'), zapFixo = $('#zapfixo');
  let pede = 0;

  /* Carrinho: segue a pista da jornada junto com a rolagem e vira nas curvas */
  const carro = $('#carro'), pista = $('#pista'), comp = pista.getTotalLength(), pts = [...Array(241)].map((_, i) => pista.getPointAtLength(comp * i / 240));
  let alvoCarro = .03, posCarro = .03, dirige = 0;
  const naPista = y => { let i = pts.findIndex(p => p.y >= y); if (i < 1) i = i < 0 ? 240 : 1; const a = pts[i - 1], b = pts[i], k = prende((y - a.y) / (b.y - a.y || 1)); return a.x + (b.x - a.x) * k; };
  const guia = () => {
    posCarro += (alvoCarro - posCarro) * (calmo ? 1 : .16); if (Math.abs(alvoCarro - posCarro) < .0004) posCarro = alvoCarro;
    const cx = pista.ownerSVGElement, W = cx.clientWidth, H = cx.clientHeight, y = posCarro * 1000, x = naPista(y), dx = (naPista(Math.min(1070, y + 14)) - naPista(Math.max(2, y - 14))) / 100 * W, dy = 28 / 1000 * H;
    carro.style.transform = `translate(${(x / 100 * W + (innerWidth >= 900 ? -20 : -14)).toFixed(1)}px,${(posCarro * H).toFixed(1)}px) rotate(${(-Math.atan2(dx, dy) * 57.3).toFixed(1)}deg)`;
    via.style.setProperty('--a', posCarro.toFixed(4)); ps.forEach((p, i) => p.classList.toggle('foi', posCarro >= (i + .5) / ps.length - .01));
    dirige = posCarro === alvoCarro ? 0 : requestAnimationFrame(guia);
  };
  const planos = $$('.cena [data-v]');
  const rola = () => { pede = 0; if (!calmo && scrollY < innerHeight * 1.6) planos.forEach(p => p.style.transform = `translateY(${(scrollY * p.dataset.v).toFixed(1)}px)`); const h = innerHeight, per = innerWidth >= 900 ? 420 : 240;
    if (!calmo) for (const [o, f] of ondas) { const r = o.getBoundingClientRect(); if (r.bottom > -40 && r.top < h + 40) f.forEach((i, k) => { i.style.transform = `translate3d(${((r.top * (k % 2 ? .3 : -.3) + k * per * .37) % per).toFixed(1)}px,0,0)`; }); }
    const v = via.getBoundingClientRect(); alvoCarro = calmo ? 1.045 : prende((h * .58 - v.top) / v.height, .03, 1.045); if (v.bottom > -200 && v.top < h + 200 && !dirige) dirige = requestAnimationFrame(guia);
    const passou = acao.getBoundingClientRect().bottom < 4, f = fim.getBoundingClientRect(); const dd = passou && f.top > h * .55; doca.classList.toggle('on', dd); ilha.classList.toggle('mini', dd); const zt = zapTopo.getBoundingClientRect(); zapFixo.classList.toggle('on', h > 0 && innerWidth >= 900 && (zt.bottom < 100 || zt.top > h - 30));
    const vv = mexeu && roda.getBoundingClientRect().bottom < h * .5 && f.top > h * .55; vivo.classList.toggle('on', vv); ilha.classList.toggle('larga', vv); };
  addEventListener('scroll', () => { if (!pede) pede = requestAnimationFrame(rola); }, { passive: true }); addEventListener('resize', rola); rola();
}
