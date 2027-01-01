// Trampoline springen. Elke tik geeft kracht; de kracht zakt vanzelf weer weg.
// Hoe meer kracht, hoe hoger de sprong, hoe blijer het gezicht en hoe rechter de haren.
const tussen = (a, b, t) => a + (b - a) * t;
const klem = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));

// Negen plukken haar, van links naar rechts. t = 0: over het voorhoofd, t = 1: recht omhoog.
const PLUKKEN = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => { const u = i / 8, b = Math.sin(Math.PI * u); return { x: 20 + 60 * u, y: 38 - 20 * b, rx: 14 + 72 * u + (i % 2 ? 5 : -2), ry: 58 - 14 * b + (i % 2 ? 0 : 4), ox: 50 + (u - .5) * 92, oy: -34 + Math.abs(u - .5) * 58 + (i % 2 ? 9 : 0) }; });
const pluk = (p, t) => {
  const tx = tussen(p.rx, p.ox, t), ty = tussen(p.ry, p.oy, t), dx = tx - p.x, dy = ty - p.y, l = Math.hypot(dx, dy) || 1, nx = -dy / l * 9, ny = dx / l * 9;
  const mx = p.x + dx * .55, my = p.y + dy * .55 - 7 * (1 - t);
  return `M${p.x + nx} ${p.y + ny}Q${mx + nx} ${my + ny} ${tx} ${ty}Q${mx - nx} ${my - ny} ${p.x - nx} ${p.y - ny}z`;
};
const plukLicht = (p, t) => `M${p.x} ${p.y}Q${p.x + (tussen(p.rx, p.ox, t) - p.x) * .5} ${p.y + (tussen(p.ry, p.oy, t) - p.y) * .5 - 5 * (1 - t)} ${tussen(p.x, tussen(p.rx, p.ox, t), .8)} ${tussen(p.y, tussen(p.ry, p.oy, t), .8)}`;

// Vijf gezichten, van rustig naar dolblij
const ogenOpen = (r, hoog) => [36, 64].map(x => `<ellipse cx="${x}" cy="54" rx="${r}" ry="${r}" fill="#fff"/><circle cx="${x}" cy="${54 - hoog}" r="${r * .7}" fill="#6f9bb0"/><circle cx="${x}" cy="${54 - hoog}" r="${r * .38}" fill="#22160f"/><circle cx="${x - 2}" cy="${52 - hoog}" r="1.600" fill="#fff"/>`).join('');
const brauwen = y => `<path d="M28 ${y}q8-5 15-1M57 ${y - 1}q7-4 15 1" fill="none" stroke="#7d5835" stroke-width="3" stroke-linecap="round"/>`;
const lach = (b, h) => `<path d="M${50 - b} 68q${b} ${b * .35} ${b * 2} 0-2 ${h}-${b} ${h}T${50 - b} 68z" fill="#8f2b2f"/><path d="M${52 - b} 69.500q${b - 2} ${b * .35} ${b * 2 - 4} 0l-2 5q-${b - 4} ${b * .3}-${b * 2 - 8} 0z" fill="#fff"/>${h > 18 ? `<ellipse cx="50" cy="${66 + h * .78}" rx="${b * .5}" ry="${h * .16}" fill="#e8767a"/>` : ''}`;
const GEZICHTEN = [
  brauwen(45) + ogenOpen(6.5, 0) + '<path d="M40 73q10 6 20 0" fill="none" stroke="#a83a3a" stroke-width="3.500" stroke-linecap="round"/>',
  brauwen(44) + ogenOpen(7, 0) + '<path d="M35 71q15 13 30 0" fill="none" stroke="#a83a3a" stroke-width="4" stroke-linecap="round"/>',
  brauwen(42) + ogenOpen(7.5, 1) + lach(17, 14),
  brauwen(39) + ogenOpen(8.5, 2) + lach(19, 20),
  brauwen(37) + '<path d="M27 56q9-13 18 0M55 56q9-13 18 0" fill="none" stroke="#22160f" stroke-width="4.500" stroke-linecap="round"/>' + lach(22, 25)
];
const gezichtBij = kracht => kracht > .85 ? 4 : kracht > .6 ? 3 : kracht > .35 ? 2 : kracht > .1 ? 1 : 0;

// Armen en benen: a = armen omhoog (0..1), s = benen gespreid (0..1)
const ledematen = (a, s) => {
  const hl = [tussen(24, 14, a), tussen(168, 62, a)], hr = [tussen(137, 147, a), tussen(168, 62, a)];
  const vl = [tussen(63, 36, s), tussen(222, 212, s)], vr = [tussen(98, 125, s), tussen(222, 212, s)];
  return { hl, hr, vl, vr, armL: `M50 122Q${tussen(26, 14, a)} ${tussen(136, 112, a)} ${hl}`, armR: `M111 122Q${tussen(135, 147, a)} ${tussen(136, 112, a)} ${hr}`,
    beenL: `M66 184L${vl}`, beenR: `M95 184L${vr}`, hoekL: s * 28, hoekR: -s * 28 };
};
const laars = (v, h, k) => `<g class="${k}" transform="translate(${v}) rotate(${h})"><path d="M-13-10h26v22q0 5-5 5h-20q-5 0-3-7z" fill="#3f7d3a"/><path d="M-16 11h30v6h-30z" fill="#24501f"/></g>`;
const springBoer = (kracht, haar) => {
  const l = ledematen(kracht, kracht);
  return `<svg viewBox="0 0 161 240" aria-hidden="true" focusable="false">
    <path class="beenL" d="${l.beenL}" stroke="#2f62b5" stroke-width="30"/><path class="beenR" d="${l.beenR}" stroke="#28559e" stroke-width="30"/>${laars(l.vl, l.hoekL, 'laarsL')}${laars(l.vr, l.hoekR, 'laarsR')}
    ${boerLijf}
    <g fill="none" stroke="#26262b" stroke-width="19" stroke-linecap="round"><path class="armL" d="${l.armL}"/><path class="armR" d="${l.armR}"/></g>
    <circle class="handL" cx="${l.hl[0]}" cy="${l.hl[1]}" r="11" fill="#f8cfae"/><circle class="handR" cx="${l.hr[0]}" cy="${l.hr[1]}" r="11" fill="#f8cfae"/>
    <g transform="translate(27 2) scale(1.07)">${boerGezicht}<g class="gezicht">${GEZICHTEN[gezichtBij(kracht)]}</g>
      <path d="M17 50Q12 14 50 13q38 1 33 37-3-18-33-20-30 2-33 20z" fill="#85603c"/>
      <g class="haren" fill="#9a7048">${PLUKKEN.map(p => `<path d="${pluk(p, haar)}"/>`).join('')}</g><g class="glans" fill="none" stroke="#c79a68" stroke-width="3" stroke-linecap="round">${PLUKKEN.map(p => `<path d="${plukLicht(p, haar)}"/>`).join('')}</g></g></svg>`;
};
const ledenVan = bak => Object.fromEntries(['beenL', 'beenR', 'laarsL', 'laarsR', 'armL', 'armR', 'handL', 'handR', 'gezicht'].map(k => [k, bak.querySelector('.' + k)]));
const zetLeden = (el, l) => {
  for (const k of ['armL', 'armR', 'beenL', 'beenR']) el[k].setAttribute('d', l[k]);
  for (const [k, p] of [['handL', l.hl], ['handR', l.hr]]) { el[k].setAttribute('cx', p[0]); el[k].setAttribute('cy', p[1]); }
  el.laarsL.setAttribute('transform', `translate(${l.vl}) rotate(${l.hoekL})`); el.laarsR.setAttribute('transform', `translate(${l.vr}) rotate(${l.hoekR})`);
};
const trampolineSvg = (extra = '') => svg(360, 130, `<ellipse cx="180" cy="122" rx="160" ry="9" fill="#1d3a12" opacity=".28"/>
  <path d="M60 60v58M300 60v58M128 72v52M232 72v52" stroke="#4b4744" stroke-width="9" stroke-linecap="round"/>
  <path class="zak" d="M40 50Q180 76 320 50z" fill="#0c0c0e"/>
  <ellipse cx="180" cy="46" rx="172" ry="36" fill="#3a3a40"/><ellipse cx="180" cy="43" rx="172" ry="36" fill="#5a5a62"/><ellipse cx="180" cy="44" rx="152" ry="29" fill="#17171a"/>
  <path d="M34 36Q80 14 180 14" fill="none" stroke="#85858f" stroke-width="4" stroke-linecap="round"/><ellipse class="kuil" cx="180" cy="46" rx="60" ry="11" fill="#000" opacity=".55"/>${extra}`);

SPEL.trampoline = s => {
  app.innerHTML = kop(s) + `<button class="veld springveld" aria-label="Spring">
    <span class="hoog">${[[8, 62, 30], [62, 88, 24], [20, 118, 26], [70, 142, 32], [34, 172, 22]].map(([l, b, w]) => `<i style="left:${l}%;bottom:${b}cqh;width:${w}cqh">${PLAAT.wolk()}</i>`).join('')}<i style="right:8%;bottom:112cqh;width:24cqh">${PLAAT.zon()}</i></span>
    <span class="wereld"><span class="achter">${PLAAT.achter()}</span><span class="kijkt koe">${DIER.koe()}</span><span class="kijkt schaap">${DIER.schaap()}</span>
      <span class="tramp">${trampolineSvg()}</span><span class="springer">${springBoer(0, 0)}</span></span>
    <span class="kracht"><i></i></span></button>`;
  const veld = $('.veld'), springer = $('.springer'), figuur = springer.firstElementChild, wereld = $('.wereld'), hoog = $('.hoog'), balk = $('.kracht i'), zak = $('.zak'), kuil = $('.kuil');
  const el = ledenVan(springer);
  const haren = $$('.haren path'), glans = $$('.glans path');
  const G = 5; // zwaartekracht; hoogtes zijn in veldhoogtes
  let kracht = 0, y = 0, v = 0, veer = 0, veerV = 0, haar = 0, camera = 0, gezicht = 0, gejuicht = false, vorige = 0, raf;
  const afzet = () => { v = Math.sqrt(2 * G * (.05 + 1.1 * kracht ** 1.3)); toon(130 + kracht * 90, 280 + kracht * 420, .22, 'triangle', .22); };
  const druk = () => {
    kracht = Math.min(1, kracht + .065);
    if (y === 0 && !v) { veerV = 1.5; afzet(); }
    else toon(320 + kracht * 500, 420 + kracht * 600, .07, 'sine', .1);
  };
  const toets = e => { if (['Space', 'ArrowUp', 'Enter'].includes(e.code) && !e.target.closest?.('nav')) { e.preventDefault(); if (!e.repeat) druk(); } };
  veld.onpointerdown = e => { e.preventDefault(); druk(); };
  addEventListener('keydown', toets);
  const stap = nu => {
    const dt = Math.min((nu - (vorige || nu)) / 1000, .04); vorige = nu;
    kracht = Math.max(0, kracht - dt * (.07 + .07 * kracht));
    if (v || y > 0) {
      y += v * dt; v -= G * dt;
      if (y <= 0 && v < 0) { y = 0; veerV = Math.min(5, -v * 1.6); v = 0; if (kracht > .03) afzet(); }
    }
    // Het doek veert na als een gedempte veer
    veerV += (-260 * veer - 13 * veerV) * dt; veer += veerV * dt;
    const door = Math.max(-.1, Math.min(.3, veer)), grond = y < .02 ? door : 0;
    const lucht = klem(y / .3), a = kracht * tussen(.35, 1, lucht), sp = kracht * lucht;
    zetLeden(el, ledematen(a, sp));
    // Haren wapperen mee bij het vallen en staan op het laatst helemaal rechtop
    const doel = klem((kracht - .3) / .5 + (v < 0 ? -v * .12 * kracht : 0)); haar += (doel - haar) * Math.min(1, dt * 9);
    const tril = kracht > .8 ? Math.sin(nu / 45) * .03 : 0;
    haren.forEach((h, i) => h.setAttribute('d', pluk(PLUKKEN[i], haar + (i % 2 ? tril : -tril)))); glans.forEach((h, i) => h.setAttribute('d', plukLicht(PLUKKEN[i], haar + (i % 2 ? tril : -tril))));
    const g = gezichtBij(kracht + (kracht < gezicht * .25 ? 0 : .03)); if (g !== gezicht) { if (g > gezicht && g === 3) zeg('Hoger, hoger!'); gezicht = g; el.gezicht.innerHTML = GEZICHTEN[g]; }
    if (kracht > .95 && !gejuicht) { gejuicht = true; feest(); zeg('Joehoe! Superhoog!'); } else if (kracht < .5) gejuicht = false;
    const H = veld.clientHeight; camera += (Math.max(0, y - .1) - camera) * Math.min(1, dt * 10);
    springer.style.transform = `translate(-50%,${-(y - grond * .22) * H}px)`;
    figuur.style.transform = `scale(${1 + grond * .5},${1 - grond * .8})`;
    wereld.style.transform = `translateY(${camera * H}px)`; hoog.style.transform = `translateY(${camera * H * .8}px)`;
    zak.setAttribute('d', `M40 50Q180 ${76 + Math.max(0, door) * 190} 320 50z`); kuil.setAttribute('cy', 46 + Math.max(0, door) * 34);
    kuil.setAttribute('opacity', tussen(.55, .15, klem(y))); balk.style.height = kracht * 100 + '%';
    raf = requestAnimationFrame(stap);
  };
  raf = requestAnimationFrame(stap);
  opruimen = () => { cancelAnimationFrame(raf); removeEventListener('keydown', toets); };
};
