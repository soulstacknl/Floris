// In de sloot! Mik met de bal op Floris, die op de trampoline springt.
// Je wijst een punt aan; de bal gaat die kant op maar zakt onderweg, dus je moet hoger en op tijd mikken.
// Hoofd geraakt: hij vliegt achteruit de sloot in en huilt. Lijf geraakt: hij valt om en kijkt sip.
const SIP = '<path d="M27 42l15 5M58 47l15-5" fill="none" stroke="#7d5835" stroke-width="3.500" stroke-linecap="round"/>' + ogenOpen(7, -2) + '<path d="M27 47h18v6q-9-3-18 0zM55 47h18v6q-9-3-18 0z" fill="#f3c3a0"/><path d="M39 80q11-10 22 0" fill="none" stroke="#a83a3a" stroke-width="4" stroke-linecap="round"/>';
const HUIL = OLIVIER_GEZICHT.huil.replaceAll('#a5763b', '#7d5835') + '<g class="tranen" fill="none" stroke="#5cc3f2" stroke-width="6" stroke-linecap="round"><path d="M31 58Q9 42-11 76"/><path d="M69 58q22-16 42 18"/><path d="M33 62Q19 58 9 94"/><path d="M67 62q14-4 24 32"/></g>';
const riet = x => `<path d="M${x} 100Q${x - 4} 50 ${x + 4} 14M${x + 12} 100q2-40-6-66" fill="none" stroke="#2f6f2c" stroke-width="5" stroke-linecap="round"/><rect x="${x}" y="4" width="9" height="28" rx="4.500" fill="#6b3f1f"/>`;

SPEL.sloot = s => {
  app.innerHTML = kop(s) + `<button class="veld slootveld" aria-label="Mik en schiet de bal">
    <i class="wolkje a">${PLAAT.wolk()}</i><i class="wolkje b">${PLAAT.wolk()}</i><span class="achter">${PLAAT.achter()}</span><span class="wei"></span>
    <svg class="water" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M44 0H300V100H0Q34 50 44 0z" fill="#2f6f2c"/><path d="M58 6H300V100H20Q50 50 58 6z" fill="#2b86b8"/></svg>
    <span class="rietje">${svg(60, 100, riet(8) + riet(32))}</span>
    <span class="tramp">${trampolineSvg()}</span><span class="springer">${springBoer(.3, 0)}</span>
    <svg class="water voor" viewBox="0 0 300 100" preserveAspectRatio="none" aria-hidden="true"><path d="M57 20q20-7 40 0t40 0 40 0 40 0 40 0 43 0V100H20Q48 58 57 20z" fill="#3aa0d4"/><path d="M80 44q14-6 28 0M170 38q14-6 28 0M110 70q16-6 32 0M214 66q16-6 32 0" fill="none" stroke="#a8e0f5" stroke-width="3" stroke-linecap="round"/></svg>
    <span class="spat">${'<i></i>'.repeat(9)}</span>
    <span class="schutter">${olivierStaat()}</span><span class="punten">${'<i></i>'.repeat(7)}</span><span class="vizier"></span>
    <span class="bal">${voetbal()}</span><span class="ballon"></span><span class="stand">${voetbal()}<b>0</b></span></button>`;
  const veld = $('.veld'), springer = $('.springer'), figuur = springer.firstElementChild, bal = $('.bal'), balSvg = bal.firstElementChild, tekst = $('.slootveld > .ballon'), zak = $('.zak'), kuil = $('.kuil'), vizier = $('.vizier'), punten = $$('.punten i');
  const el = ledenVan(springer), haren = $$('.springer .haren path'), glans = $$('.springer .glans path');
  const T = 1, ZAK = .6, G = 3.4; // vluchttijd tot het gemikte punt, hoe hard de bal zakt, zwaartekracht voor Floris
  let staat = 'springt', klok = 0, y = 0, v = 0, veer = 0, veerV = 0, haar = 0, raak = 0, van = null, plonsde = false;
  let balStaat = 'klaar', b = { x: 0, y: 0, vx: 0, vy: 0 }, balKlok = 0, draai = 0, mik = null, mikt = false, vorige = 0, raf;
  const maat = () => {
    const W = veld.clientWidth, H = veld.clientHeight, f = Math.min(H * .27, W * .33), smal = W < H * 1.2, r = f * .1;
    return { W, H, f, r, tx: W * (smal ? .6 : .68), grond: H * .05 + f * 1.25 * 84 / 360, slootX: W * (smal ? .88 : .9), slootY: H * .16 - f * .5, start: { x: W * .05 + f * .5, y: H * .07 + r } };
  };
  const gezicht = g => { el.gezicht.innerHTML = g; };
  const zegt = t => { tekst.textContent = t; tekst.style.display = t ? '' : 'none'; };
  const zet = n => { staat = n; klok = 0; };
  const spring = m => { v = Math.sqrt(2 * G * (.15 + Math.random() * .33)); toon(150, 330, .18, 'triangle', .08); };

  const lijn = (m, t) => ({ x: m.start.x + (mik.x - m.start.x) / T * t, y: m.start.y + ((mik.y - m.start.y) / T) * t - ZAK * m.H * t * t / 2 });
  const wijs = e => { const r = veld.getBoundingClientRect(), m = maat(); mik = { x: Math.max(m.start.x + m.r, e.clientX - r.left), y: Math.max(m.start.y, r.bottom - e.clientY) }; };
  const schiet = () => {
    mikt = false;
    if (balStaat !== 'klaar' || staat !== 'springt' || !mik) return;
    const m = maat(); balStaat = 'vlucht'; balKlok = 0;
    b = { ...m.start, vx: (mik.x - m.start.x) / T, vy: (mik.y - m.start.y) / T };
    beweeg($('.schutter'), 'leunt'); ruis(.09, 500, .7); toon(150, 60, .14, 'sine', .4);
  };
  veld.onpointerdown = e => { e.preventDefault(); try { veld.setPointerCapture(e.pointerId); } catch { /* kan niet altijd */ } mikt = true; wijs(e); };
  veld.onpointermove = e => { if (mikt) wijs(e); };
  veld.onpointerup = e => { if (mikt) { wijs(e); schiet(); } };
  veld.onpointercancel = () => { mikt = false; };
  // Toetsenbord: pijltjes om te mikken, spatie om te schieten
  const toets = e => {
    if (e.target.closest?.('nav')) return;
    const m = maat(), pijl = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.code];
    if (pijl) { e.preventDefault(); mik ||= { x: m.tx, y: m.H * .6 }; mikt = true; mik = { x: Math.max(m.start.x + m.r, mik.x + pijl[0] * m.H * .03), y: Math.max(m.start.y, mik.y + pijl[1] * m.H * .03) }; }
    else if (['Space', 'Enter'].includes(e.code)) { e.preventDefault(); mik ||= { x: m.tx, y: m.H * .6 }; if (!e.repeat) schiet(); }
  };
  addEventListener('keydown', toets);

  const geraakt = (m, hoofd) => {
    raak++; $('.stand b').textContent = raak; toon(180, 70, .2, 'square', .15);
    b.vx *= -.35; b.vy = m.H * .35; balStaat = 'los';
    van = { x: m.tx, y: m.grond + y * m.H }; plonsde = false; zet(hoofd ? 'vliegt' : 'valt');
    zegt(hoofd ? 'Aaah!' : 'Oef!'); gezicht(hoofd ? HUIL : SIP);
    if (hoofd) toon(500, 1100, .7, 'triangle', .14);
    zeg(hoofd ? 'Raak! De sloot in!' : 'Raak! Hij valt om!');
    if (raak % 5 === 0) feest();
  };
  const spat = (m, x) => { const p = $('.spat'); p.style.left = x + 'px'; p.style.bottom = m.H * .15 + 'px'; beweeg(p, 'nat'); setTimeout(() => p.classList.remove('nat'), 900); };

  const stap = nu => {
    const dt = Math.min((nu - (vorige || nu)) / 1000, .04); vorige = nu; klok += dt;
    const m = maat(); let px = m.tx, py = 0, hoek = 0, arm = .3, been = 0, doek = 0;
    // Floris
    if (staat === 'springt') {
      y += v * dt; v -= G * dt;
      if (y <= 0) { y = 0; veerV = 2.4; spring(m); }
      arm = .35 + .5 * klem(y / .25); been = .5 * klem(y / .25);
      py = m.grond + y * m.H;
    } else if (staat === 'vliegt') {
      const t = Math.min(1, klok / .95); hoek = t * 400; arm = 1; been = 1;
      px = tussen(van.x, m.slootX, t); py = tussen(van.y, m.slootY, t) + Math.sin(t * Math.PI) * m.H * .16;
      if (t > .88 && !plonsde) { plonsde = true; KLANK.plons(); ruis(.7, 500, .7); spat(m, m.slootX); }
      if (t === 1) { zet('sloot'); zegt('Whèèè!'); GEHUIL(); }
    } else if (staat === 'sloot') {
      px = m.slootX; py = m.slootY + Math.sin(klok * 5) * m.f * .02; hoek = Math.sin(klok * 9) * 3; arm = .75 + Math.sin(klok * 14) * .2;
      if (klok > 3) { zet('eruit'); zegt(''); gezicht(SIP); toon(200, 600, .3, 'triangle', .18); }
    } else if (staat === 'eruit') {
      const t = Math.min(1, klok / .8); px = tussen(m.slootX, m.tx, t); py = tussen(m.slootY, m.grond, t) + Math.sin(t * Math.PI) * m.H * .3; arm = 1; been = .5;
      if (t === 1) { zet('springt'); y = 0; v = 0; gezicht(GEZICHTEN[3]); }
    } else if (staat === 'valt') {
      // Omvallen op het doek, nog even nadeinen en dan blijven liggen
      const t = Math.min(1, klok / .5); hoek = 90 * t * t; px = m.tx - m.f * .42 * t * t; arm = tussen(.8, .15, t); been = .4 * (1 - t);
      py = tussen(van.y, m.grond, t * t) + m.f * .13 * t * t;
      if (t === 1) { zet('ligt'); veerV = 3; toon(130, 60, .25, 'sine', .35); zegt('Hmpf...'); }
    } else if (staat === 'ligt') {
      hoek = 90; px = m.tx - m.f * .42; arm = .15; py = m.grond + m.f * .13 + Math.abs(Math.sin(klok * 7)) * Math.max(0, .5 - klok) * m.f * .3;
      if (klok > 2.3) { zet('op'); zegt(''); }
    } else if (staat === 'op') {
      const t = Math.min(1, klok / .45); hoek = 90 * (1 - t); px = m.tx - m.f * .42 * (1 - t); py = m.grond + m.f * .13 * (1 - t);
      if (t === 1) { zet('springt'); y = 0; v = 0; gezicht(GEZICHTEN[3]); }
    }
    veerV += (-260 * veer - 13 * veerV) * dt; veer += veerV * dt; doek = Math.max(0, Math.min(.3, veer));
    zak.setAttribute('d', `M40 50Q180 ${76 + doek * 190} 320 50z`); kuil.setAttribute('cy', 46 + doek * 34);
    zetLeden(el, ledematen(klem(arm), been));
    const doel = staat === 'vliegt' ? 1 : staat === 'springt' ? klem(v < 0 ? -v * .5 : 0) : 0; haar += (doel - haar) * Math.min(1, dt * 8);
    haren.forEach((h, i) => h.setAttribute('d', pluk(PLUKKEN[i], haar))); glans.forEach((h, i) => h.setAttribute('d', plukLicht(PLUKKEN[i], haar)));
    springer.style.transform = `translate(${px - m.f * .335}px,${-py}px)`;
    // Draaien om het midden in de lucht, om de voeten bij het omvallen
    figuur.style.transformOrigin = staat === 'vliegt' ? '50% 55%' : '50% 100%'; figuur.style.transform = `rotate(${hoek}deg)`;
    tekst.classList.toggle('links', px > m.W * .6); tekst.style.left = px > m.W * .6 ? 'auto' : px + m.f * .2 + 'px'; tekst.style.right = px > m.W * .6 ? m.W - px + m.f * .15 + 'px' : 'auto';
    tekst.style.bottom = (staat === 'ligt' || staat === 'valt' ? m.grond + m.f * .5 : py + m.f * .95) + 'px';

    // Bal
    if (balStaat === 'klaar') { b.x = m.start.x; b.y = m.start.y; }
    else {
      balKlok += dt; draai += dt * (balStaat === 'los' ? -400 : 800);
      for (let i = 0; i < 3 && (balStaat === 'vlucht' || balStaat === 'los'); i++) {
        const d = dt / 3; b.x += b.vx * d; b.y += b.vy * d; b.vy -= (balStaat === 'los' ? 1.6 : ZAK) * m.H * d;
        if (balStaat === 'vlucht' && staat === 'springt') {
          const dx = b.x - m.tx, dy = b.y - (m.grond + y * m.H);
          if (Math.hypot(dx, dy - m.f * .765) < m.f * .17 + m.r) geraakt(m, true);
          else if (Math.abs(dx) < m.f * .16 + m.r * .8 && dy > -m.r * .3 && dy < m.f * .6) geraakt(m, false);
        }
        if (b.y < m.start.y && b.vy < 0) {
          if (b.x > m.W * .8) { if (balKlok < 5 && b.x < m.W) { KLANK.plons(); if (staat === 'springt') spat(m, b.x); } balStaat = 'weg'; balKlok = 0; }
          else { b.y = m.start.y; b.vy *= -.5; b.vx *= .7; }
        }
      }
      if (balStaat === 'weg' ? balKlok > .5 : balKlok > 2.4 || b.x > m.W * 1.05 || b.x < -m.r) { if (staat === 'springt') { balStaat = 'klaar'; KLANK.plop(); } else if (balStaat !== 'weg') balStaat = 'weg'; }
    }
    bal.style.width = m.r * 2 + 'px'; bal.style.opacity = balStaat === 'weg' ? 0 : 1; bal.style.transform = `translate(${b.x - m.r}px,${-b.y + m.r}px)`; balSvg.style.transform = `rotate(${draai}deg)`;
    const klaar = balStaat === 'klaar' && staat === 'springt', toonMik = mikt && mik && balStaat === 'klaar';
    veld.classList.toggle('klaarvoor', klaar); veld.classList.toggle('mikt', !!toonMik);
    if (toonMik) {
      vizier.style.transform = `translate(${mik.x}px,${-mik.y}px)`;
      // Alleen het begin van de baan is te zien; de rest moet je zelf inschatten
      punten.forEach((p, i) => { const q = lijn(m, .07 + i * .055); p.style.transform = `translate(${q.x}px,${-q.y}px)`; });
    }
    raf = requestAnimationFrame(stap);
  };
  gezicht(GEZICHTEN[3]); zegt(''); raf = requestAnimationFrame(stap);
  opruimen = () => { cancelAnimationFrame(raf); removeEventListener('keydown', toets); };
};
