// De vijf spelletjes. Je kunt nooit verliezen: fout is gewoon nog een keer proberen.
const hussel = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const kies = a => a[Math.floor(Math.random() * a.length)];
const kop = s => `<header><h1>${s.naam}</h1><p>${s.uitleg}</p></header>`;
const klaarbord = opnieuw => {
  feest(); zeg(goedzo());
  const d = document.createElement('div'); d.className = 'klaar';
  d.innerHTML = '<p></p><button type="button">Nog een keer</button>';
  d.firstChild.textContent = goedzo(); d.lastChild.onclick = opnieuw;
  app.append(d); d.lastChild.focus({ preventScroll: true });
};

// De kleuren van de geverfde trekker gelden op de hele site
const VERF = { delen: ['kap', 'spatbord', 'dak', 'velg'], kleuren: { Rood: '#d8321f', Oranje: '#f58220', Geel: '#ffd23f', Groen: '#3f9b3a', Blauw: '#1f5fc2', Paars: '#7d4bb3', Roze: '#f27ba5', Wit: '#fff8ea' } };
const verfToepassen = () => {
  const v = lees('boerderij-verf', {}) || {};
  VERF.delen.forEach(d => /^#[0-9a-f]{6}$/i.test(v[d]) ? document.documentElement.style.setProperty('--' + d, v[d]) : document.documentElement.style.removeProperty('--' + d));
};

const SPEL = {
  rijden(s) {
    const DOEL = 10;
    app.innerHTML = kop(s) + `<div class="tel">${`<i>${PLAAT.baal()}</i>`.repeat(DOEL)}</div><button class="veld" aria-label="Spring"><span class="lap heuvels"></span><span class="lap akker"></span><span class="weg"></span><span class="dingen"></span><span class="rijder">${MACHINE.trekker()}</span></button>`;
    const veld = $('.veld'), rijder = $('.rijder'), bak = $('.dingen'), akker = $('.akker'), heuvels = $('.heuvels'), wielen = $$('.rijder .wiel');
    let y = 0, vy = 0, x = 0, volgende = 1.2, punten = 0, vorige = 0, raf, bezig = true, dingen = [], laatste = '';
    // Alle maten in "eenheden": 1 = de hoogte van het veld
    const spring = () => { if (bezig && y === 0) { vy = 1.55; KLANK.spring(); } };
    const toets = e => { if (['Space', 'ArrowUp'].includes(e.code) && bezig) { e.preventDefault(); if (!e.repeat) spring(); } };
    veld.onpointerdown = e => { e.preventDefault(); spring(); };
    addEventListener('keydown', toets);
    const stap = nu => {
      const dt = Math.min((nu - (vorige || nu)) / 1000, .05); vorige = nu;
      const H = veld.clientHeight, breed = veld.clientWidth / H, maat = Math.min(.42, breed * .38), neus = breed * .06 + maat;
      x += dt * .55;
      if (vy || y) { y += vy * dt; vy -= 3.6 * dt; if (y <= 0) { y = 0; vy = 0; } }
      if (x > volgende) {
        const soort = laatste === 'baal' ? kies(['appel', 'plas', 'baal']) : 'baal'; laatste = soort;
        const el = document.createElement('i'); el.className = soort; el.innerHTML = PLAAT[soort](); bak.append(el);
        dingen.push({ soort, el, x: x + breed + .1 }); volgende = x + .75 + Math.random() * .3;
      }
      dingen = dingen.filter(d => {
        const px = d.x - x; d.el.style.transform = `translateX(${px * H}px)`;
        const raak = px < neus - .06 && px > breed * .06;
        if (d.soort === 'plas') { if (raak && !d.op && y < .02 && px < neus - maat * .25) { d.op = 1; KLANK.plons(); beweeg(rijder.firstElementChild, 'plons'); } }
        else if (raak && (d.soort === 'baal' ? y < .22 : y > .1)) {
          d.el.remove(); $$('.tel i')[punten]?.classList.add('ja'); punten++; KLANK.plop();
          if (punten >= DOEL) { bezig = false; klaarbord(() => { opruimen?.(); SPEL.rijden(s); }); }
          return false;
        }
        if (px < -.5) { d.el.remove(); return false; }
        return true;
      });
      rijder.style.width = maat * H + 'px'; rijder.style.transform = `translateY(${-y * H}px) rotate(${-vy * 5}deg)`;
      wielen.forEach(w => { w.style.transform = `rotate(${x * 300}deg)`; });
      akker.style.transform = `translateX(${-(x * H * .5) % 240}px)`; heuvels.style.transform = `translateX(${-(x * H * .15) % 480}px)`;
      if (bezig) raf = requestAnimationFrame(stap);
    };
    raf = requestAnimationFrame(stap);
    opruimen = () => { bezig = false; cancelAnimationFrame(raf); removeEventListener('keydown', toets); };
  },

  wie(s) {
    let ronde = 0, goed, wacht;
    const zeker = hussel(DIEREN).slice(0, 5);
    app.innerHTML = kop(s) + `<div class="tel">${'<i class="ster"></i>'.repeat(5)}</div><button class="roep"><b></b>${ICOON.geluid}</button><div class="keuze"></div>`;
    const vraag = praat => {
      goed = zeker[ronde];
      $('.roep b').textContent = goed.geluid;
      $('.keuze').innerHTML = hussel([goed, ...hussel(DIEREN.filter(d => d !== goed && !(['schaap', 'geit'].includes(d.id) && ['schaap', 'geit'].includes(goed.id)))).slice(0, 2)]).map(d => `<button data-id="${d.id}" aria-label="${d.naam}">${DIER[d.id]()}</button>`).join('');
      $$('.keuze button').forEach(b => b.onclick = () => {
        if (wacht) return;
        if (b.dataset.id !== goed.id) { KLANK.mis(); beweeg(b, 'nee'); b.classList.add('weg'); zeg('Probeer nog eens. ' + goed.zeg); return; }
        b.classList.add('goed'); $$('.tel i')[ronde].classList.add('ja'); ronde++; KLANK.hoera(); wacht = true;
        zeg(`Ja! ${goed.naam} zegt ${goed.zeg}`);
        const t = setTimeout(() => { wacht = false; ronde < 5 ? vraag(true) : klaarbord(() => SPEL.wie(s)); }, 2600);
        opruimen = () => clearTimeout(t);
      });
      if (praat) zeg(goed.zeg);
    };
    $('.roep').onclick = () => zeg(goed.zeg);
    vraag(false);
  },

  memory(s, paren = 4) {
    const set = hussel([...DIEREN.map(d => ({ id: d.id, naam: d.naam, p: DIER[d.id] })), ...MACHINES.slice(0, 1).map(d => ({ id: d.id, naam: d.naam, p: MACHINE[d.id] }))]).slice(0, paren);
    app.innerHTML = kop(s) + `<div class="hoeveel">${[3, 4, 6].map(n => `<button data-n="${n}" aria-pressed="${n === paren}">${n * 2} kaartjes</button>`).join('')}</div><div class="tafel n${paren}">${hussel([...set, ...set]).map((k, i) => `<button class="kaart" data-id="${k.id}" aria-label="Kaartje ${i + 1}"><span class="rug">${PLAAT.schuur()}</span><span class="voor">${k.p()}</span></button>`).join('')}</div>`;
    let open = [], over = paren, t;
    opruimen = () => clearTimeout(t);
    const opnieuw = n => { opruimen?.(); SPEL.memory(s, n); };
    $$('.hoeveel button').forEach(b => b.onclick = () => opnieuw(+b.dataset.n));
    $$('.kaart').forEach(b => b.onclick = () => {
      if (open.length === 2 || b.classList.contains('om')) return;
      const k = set.find(d => d.id === b.dataset.id);
      b.classList.add('om'); b.setAttribute('aria-label', k.naam); open.push(b); KLANK.plop(); zeg(k.naam);
      if (open.length < 2) return;
      const [a, c] = open;
      if (a.dataset.id === c.dataset.id) {
        open = []; over--; a.classList.add('goed'); c.classList.add('goed');
        t = setTimeout(() => over ? KLANK.hoera() : klaarbord(() => opnieuw(paren)), 500);
      } else t = setTimeout(() => { [a, c].forEach(x => { x.classList.remove('om'); x.setAttribute('aria-label', 'Dicht kaartje'); }); open = []; }, 1300);
    });
  },

  eieren(s) {
    let ronde = 0, vorig = 0;
    app.innerHTML = kop(s) + `<div class="tel">${'<i class="ster"></i>'.repeat(5)}</div><div class="hok"><div class="hen">${DIER.kip()}</div><div class="nest"></div></div><div class="cijfers"></div>`;
    const vraag = praat => {
      const max = 4 + ronde; let n; do n = 1 + Math.floor(Math.random() * max); while (n === vorig); vorig = n;
      let geteld = 0;
      $('.nest').innerHTML = Array.from({ length: n }, (_, i) => `<button aria-label="Ei">${PLAAT.ei(['#fff4e2', '#e9b98c', '#f6d9b8'][i % 3])}<b></b></button>`).join('');
      $$('.nest button').forEach(b => b.onclick = () => { if (b.classList.contains('ja')) return; b.classList.add('ja'); b.lastChild.textContent = ++geteld; KLANK.plop(); zeg(String(geteld)); });
      const opties = hussel([1, 2, 3, 4, 5, 6, 7, 8, 9].filter(c => c !== n && Math.abs(c - n) <= 3)).slice(0, 2);
      $('.cijfers').innerHTML = [n, ...opties].sort((a, b) => a - b).map(c => `<button>${c}</button>`).join('');
      $$('.cijfers button').forEach(b => b.onclick = () => {
        if (+b.textContent !== n) { KLANK.mis(); beweeg(b, 'nee'); b.classList.add('weg'); zeg('Bijna! Tel nog eens. Tik op de eieren.'); return; }
        $$('.cijfers button').forEach(x => { x.disabled = true; }); b.classList.add('goed');
        $$('.tel i')[ronde].classList.add('ja'); ronde++; KLANK.hoera(); beweeg($('.hen'), 'hup'); zeg(n === 1 ? 'Ja! Eén ei!' : `Ja! ${n} eieren!`);
        const t = setTimeout(() => ronde < 5 ? vraag(true) : klaarbord(() => SPEL.eieren(s)), 2000);
        opruimen = () => clearTimeout(t);
      });
      if (praat) zeg('Hoeveel eieren zie je nu?');
    };
    vraag(false);
  },

  verven(s) {
    let kleur = 'Rood';
    app.innerHTML = kop(s) + `<div class="doek">${MACHINE.trekker()}</div><div class="potten">${Object.entries(VERF.kleuren).map(([n, k]) => `<button data-k="${n}" aria-label="${n}" aria-pressed="${n === kleur}" style="--k:${k}"><i></i></button>`).join('')}</div><div class="acties"><button class="start">Rijden!</button><button class="wis">Opnieuw verven</button></div>`;
    $$('.potten button').forEach(b => b.onclick = () => { kleur = b.dataset.k; $$('.potten button').forEach(x => x.setAttribute('aria-pressed', x === b)); KLANK.plop(); zeg(kleur); });
    $$('.doek [data-deel]').forEach(d => d.onclick = () => { const v = lees('boerderij-verf', {}) || {}; v[d.dataset.deel] = VERF.kleuren[kleur]; bewaar('boerderij-verf', v); document.documentElement.style.setProperty('--' + d.dataset.deel, VERF.kleuren[kleur]); KLANK.plons(); });
    $('.start').onclick = () => { KLANK.motor(); beweeg($('.doek'), 'rij'); };
    $('.wis').onclick = () => { bewaar('boerderij-verf', {}); verfToepassen(); KLANK.plop(); };
  }
};
