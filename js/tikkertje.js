// Tikkertje op het erf: boer Floris rent naar je vinger en tikt iedereen, in vijf rondes.
// Hetzelfde spel als op de site van zijn broertje, maar nu is Floris de tikker.
const lus = stap => {
  let raf, vorige = 0, aan = true;
  const f = nu => { const dt = Math.min((nu - (vorige || nu)) / 1000, .04); vorige = nu; stap(dt, nu); if (aan) raf = requestAnimationFrame(f); };
  raf = requestAnimationFrame(f);
  return () => { aan = false; cancelAnimationFrame(raf); };
};
const toetsen = (codes, doe) => {
  const f = e => { if (codes.includes(e.code) && !e.target.closest?.('nav,.klaar')) { e.preventDefault(); doe(e); } };
  addEventListener('keydown', f); return () => removeEventListener('keydown', f);
};
const boog = 'fill="none" stroke="#a5763b" stroke-width="3" stroke-linecap="round"';
const GEZICHT = {
  lach: `<path d="M29 43q7-4 13-1M58 42q7-3 13 1" ${boog}/>${oog(36, 54, 6)}${oog(64, 54, 6)}${lach(18, 18)}`,
  schater: `<path d="M28 41q7-5 14-1M58 40q7-4 14 1" ${boog}/><path d="M28 56q8-11 16 0M56 56q8-11 16 0" fill="none" stroke="#22160f" stroke-width="4" stroke-linecap="round"/>${lach(20, 23)}`
};
// Floris heeft blauwgrijze ogen; zijn gezichten komen uit het trampolinespel
const smoel = (wie, g) => wie === 'boer' ? GEZICHTEN[g === 'schater' ? 4 : 2] : GEZICHT[g];
const stap = (k, t) => `<g class="${k}" transform="${t}"><path d="M-14 0q0-13 14-13T14 0z" fill="#d8321f"/><path d="M-15 0h30v6h-30z" fill="#fff8ea"/></g>`;
// Een houding is waar handen en voeten zijn, in een vlak van 150 bij 230. h = hoek van de schoenen.
const HOUDING = {
  staat: { hl: [24, 146], hr: [126, 146], vl: [60, 204], vr: [90, 204], h: 0 },
  zwaait: { hl: [24, 146], hr: [138, 58], vl: [60, 204], vr: [90, 204], h: 0 },
  zit: { hl: [16, 78], hr: [134, 78], vl: [56, 192], vr: [94, 192], h: 8 },
  juicht: { hl: [10, 50], hr: [140, 50], vl: [34, 194], vr: [116, 194], h: 26 },
  ren1: { hl: [14, 122], hr: [128, 88], vl: [54, 180], vr: [98, 206], h: 8 },
  ren2: { hl: [22, 88], hr: [136, 122], vl: [52, 206], vr: [96, 180], h: 8 },
  moe: { hl: [44, 156], hr: [106, 156], vl: [52, 204], vr: [98, 204], h: 0 },
  klimt: { hl: [22, 34], hr: [134, 60], vl: [46, 186], vr: [100, 204], h: 6 }
};
const lijnen = p => {
  const arm = (sx, h, kant) => `M${sx} 105Q${(sx + h[0]) / 2 + kant * 14} ${(105 + h[1]) / 2 + 6} ${h[0]} ${h[1]}`;
  return { armL: arm(49, p.hl, -1), armR: arm(101, p.hr, 1), beenL: `M61 150L${p.vl[0]} ${p.vl[1] - 10}`, beenR: `M89 150L${p.vr[0]} ${p.vr[1] - 10}`, schoenL: `translate(${p.vl}) rotate(${p.h})`, schoenR: `translate(${p.vr}) rotate(${-p.h})` };
};
const zetHouding = (el, p) => {
  const l = lijnen(p), zoek = k => el.querySelector('.' + k);
  for (const k of ['armL', 'armR', 'beenL', 'beenR']) el.querySelectorAll('.' + k).forEach(x => x.setAttribute('d', l[k]));
  for (const k of ['schoenL', 'schoenR']) zoek(k).setAttribute('transform', l[k]);
  for (const [k, h] of [['handL', p.hl], ['handR', p.hr]]) { zoek(k).setAttribute('cx', h[0]); zoek(k).setAttribute('cy', h[1]); }
};
// De familie
const MENS = {
  // Boer Floris zelf, met zijn tuinbroek en laarzen
  boer: { huid: '#f8cfae', schaduw: '#e9ad86', broek: ['#2f62b5', '#28559e'], schoen: ['#3f7d3a', '#24501f'], mouw: '#26262b', lang: 1, shirt: vorm(TRUI, '#26262b', '<path d="M36 132h80v24H36z" fill="#2f62b5"/><path d="M53 112h44v30H53z" fill="#3a72cb"/><path d="M98 84h18v72H95z" fill="#000" opacity=".16"/>') + '<path d="M55 114l-4-22M95 114l4-22" stroke="#2f62b5" stroke-width="8" stroke-linecap="round"/><path d="M64 122h22v11q-11 6-22 0z" fill="#2f62b5"/><circle cx="56" cy="115" r="3.500" fill="#ffd23f"/><circle cx="94" cy="115" r="3.500" fill="#ffd23f"/>', voor: boerHaar },
  // Olivier, met zijn gestreepte trui
  olivier: { huid: '#fbd5b3', schaduw: '#eab18a', broek: ['#35507a', '#2a4065'], schoen: ['#d8321f', '#fff8ea'], mouw: '#c07a2c', lang: 1, strepen: ['#1f2438', '#e9e2cf'], shirt: trui,
    achter: '<path d="M22 42Q10 58 20 70M80 42q12 16 2 28" fill="none" stroke="#b07a3a" stroke-width="8" stroke-linecap="round"/>', voor: olivierHaar },
  chill: { huid: '#f8cfae', schaduw: '#e9ad86', broek: ['#a3ab87', '#8b9371'], schoen: ['#1f6f78', '#ffd23f'], mouw: '#5fa595', shirt: vorm(TRUI, '#f6efe2', '<path d="M36 84h26L46 122l-10 4zM114 84H88l16 38 10 4z" fill="#5fa595"/><path d="M98 122h18v34H94z" fill="#000" opacity=".08"/>') + '<path d="M62 88q13 11 26 0" fill="none" stroke="#2f7f78" stroke-width="5"/><path d="M60 110h30M64 118h22" stroke="#2f7f78" stroke-width="4.500" stroke-linecap="round"/><path d="M56 134h8v6h-8zM72 134h8v6h-8zM88 134h6v6h-6zM64 140h8v6h-8zM80 140h8v6h-8z" fill="#2f7f78"/>',
    voor: '<path d="M15 52Q8 24 24 14 38 2 58 6q22 2 27 20 4 14 0 26l-5-2q0-14-6-20-14 4-26 0 2 5-2 8-10-6-20-4-6 6-6 17z" fill="#54361f"/><path d="M28 22q12-12 28-9M50 24q10 2 22-1M26 30q6-5 12-5" fill="none" stroke="#7d5535" stroke-width="3.500" stroke-linecap="round"/>' },
  mama: { groot: 1, vrouw: 1, huid: '#f9d3b8', schaduw: '#e6a98a', broek: ['#8fb4da', '#7299c2'], schoen: ['#c9a3ad', '#fff'], mouw: '#fff', streep: '#25305c', shirt: '<path d="M52 98q23-12 46 0l4 14H48z" fill="#f9d3b8"/>' + vorm('M40 104q35 10 70 0l3 48H39z', '#fff', '<path d="M34 114q40 10 82 0M34 124q40 10 82 0M34 134q40 10 82 0M34 144q40 10 82 0" fill="none" stroke="#25305c" stroke-width="5"/>'),
    achter: '<path d="M50 2Q84 0 92 34q12 10 6 26 10 14 0 28 2 16-14 22-12 6-20-4H36q-10 10-20 4-16-6-14-22-10-14 0-28-6-16 6-26Q16 0 50 2z" fill="#3b231a"/><path d="M6 44q6 8 0 16M2 70q8 8 2 18M94 44q-6 8 0 16M98 70q-8 8-2 18M14 98q8 0 10 8M86 98q-8 0-10 8" fill="none" stroke="#6b4331" stroke-width="4" stroke-linecap="round"/>',
    voor: '<path d="M14 58Q8 16 50 9q42 7 36 49-4-22-20-34-8-6-14-8-8 14-22 20-12 8-16 22z" fill="#3b231a"/><path d="M22 34q8-14 24-18M60 16q14 6 20 20" fill="none" stroke="#6b4331" stroke-width="3.500" stroke-linecap="round"/>' },
  papa: { groot: 1, huid: '#f3c5a0', schaduw: '#d99e78', broek: ['#27407c', '#1c3063'], schoen: ['#eceff1', '#ff6a3d'], mouw: '#a9c1d6', shirt: vorm(TRUI, '#a9c1d6', '<path d="M98 84h18v72H94z" fill="#000" opacity=".1"/>') + '<path d="M62 88q13 11 26 0" fill="none" stroke="#8ba6bf" stroke-width="5"/>',
    baard: '<path d="M18 56q4 8 8 8 10-6 24-4 14-2 24 4 4 0 8-8-1 36-32 38Q20 92 18 56z" fill="#6a5040" opacity=".72"/>',
    voor: '<path d="M17 48Q12 24 26 14q10-9 26-7 24 0 30 18 4 12 0 23-3-14-8-20-6-8-24-8t-24 8q-6 6-9 20z" fill="#4c3526"/><path d="M30 19q10-7 22-6M56 14q12 1 18 8" fill="none" stroke="#745540" stroke-width="3.500" stroke-linecap="round"/>' }
};
const mens = (wie, houding = 'staat', gezicht = 'lach') => {
  const m = MENS[wie], p = HOUDING[houding] || houding, l = lijnen(p), kop = m.groot ? 'translate(31 10) scale(.88)' : 'translate(25 0)';
  const mouw = k => m.lang ? `<path class="${k}" d="${l[k]}" stroke="${m.mouw}" stroke-width="17"/>${(m.strepen || []).map((c, i) => `<path class="${k}" d="${l[k]}" stroke="${c}" stroke-width="17" stroke-linecap="butt" stroke-dasharray="8 20" stroke-dashoffset="${-8 * i}"/>`).join('')}` : m.streep ? `<path class="${k}" d="${l[k]}" stroke="#fff" stroke-width="16"/><path class="${k}" d="${l[k]}" stroke="${m.streep}" stroke-width="16" stroke-linecap="butt" stroke-dasharray="4 5"/>` : `<path class="${k}" d="${l[k]}" stroke="${m.huid}" stroke-width="14"/><path class="${k}" d="${l[k]}" stroke="${m.mouw}" stroke-width="19" stroke-linecap="butt" stroke-dasharray="25 300"/><circle cx="${k === 'armL' ? 49 : 101}" cy="105" r="9.500" fill="${m.mouw}"/>`;
  return `<svg class="oli" viewBox="0 0 150 212" aria-hidden="true" focusable="false">${m.achter ? `<g transform="${kop}">${m.achter}</g>` : ''}${['L', 'R'].map((k, i) => `<path class="been${k}" d="${l['been' + k]}" stroke="${m.broek[i]}" stroke-width="${m.vrouw ? 26 : 23}" stroke-linecap="round"/>`).join('')}${['L', 'R'].map(k => stap('schoen' + k, l['schoen' + k]).replace('#d8321f', m.schoen[0]).replace('#fff8ea', m.schoen[1])).join('')}
    ${m.shirt}<g transform="${kop}"><ellipse cx="17" cy="58" rx="6" ry="9" fill="${m.schaduw}"/><ellipse cx="83" cy="58" rx="6" ry="9" fill="${m.schaduw}"/><path d="M18 44q0-32 32-32t32 32v14q0 32-32 34-32-2-32-34z" fill="${m.huid}"/>${m.baard || ''}<ellipse cx="28" cy="67" rx="8" ry="6" fill="#f0897f" opacity=".45"/><ellipse cx="72" cy="67" rx="8" ry="6" fill="#f0897f" opacity=".45"/><g class="gezicht">${smoel(wie, gezicht)}</g><path d="M46 63q4 5 9 0" fill="none" stroke="${m.schaduw}" stroke-width="3" stroke-linecap="round"/>${m.voor}</g>
    <g fill="none" stroke-linecap="round">${mouw('armL')}${mouw('armR')}</g><circle class="handL" cx="${p.hl[0]}" cy="${p.hl[1]}" r="9.500" fill="${m.huid}"/><circle class="handR" cx="${p.hr[0]}" cy="${p.hr[1]}" r="9.500" fill="${m.huid}"/></svg>`;
};

  SPEL.tikkertje = (s, ronde = klem(lees('boerderij-tikronde', 0) | 0, 0, 4)) => {
    // snel = tempo van de anderen, vrij = hoe vaak ze elkaar vrijmaken, duur/rust = seconden met en zonder schoenen
    const RONDES = [{ snel: .85, tijd: 60 }, { snel: .89, tijd: 60 }, { snel: 1.02, tijd: 95, duur: 8, rust: .5 }, { snel: 1.13, tijd: 90, vrij: 1, duur: 7.5, rust: 1 }, { snel: 1.3, tijd: 100, vrij: 4, duur: 6.5, rust: 1.5 }];
    const R = { vrij: 0, duur: 3.5, rust: 12, ...RONDES[ronde] }, schoenRonde = ronde >= 2, TEMPO = 3.1; // vakjes per seconde
    // sprint = hoeveel harder als Floris dichtbij is, adem = hoe lang ze dat volhouden, slinger = zigzaggen
    const WIE = [{ id: 'mama', naam: 'Mama', maat: 1.16, v: .95, sprint: 1.2, adem: 1.8, slinger: .3 }, { id: 'papa', naam: 'Papa', maat: 1.26, v: 1, sprint: 1.42, adem: 1, slinger: 0 }, { id: 'chill', naam: NAAM_MEESPELER, maat: 1.06, v: 1.02, sprint: 1.3, adem: 1.7, slinger: .2 }, { id: 'olivier', naam: NAAM_BROERTJE || 'Broertje', maat: .9, v: 1, sprint: 1.22, adem: 1.5, slinger: .9 }];
    app.innerHTML = kop(s) + `<div class="tikstand"><b>Ronde ${ronde + 1}/5</b><span class="klok"><i></i></span><span class="tikwie">${WIE.map(w => `<i>${mens(w.id)}</i>`).join('')}</span></div><div class="veld tikveld"><span class="vinger" hidden></span><span class="melding"></span></div>`;
    const veld = $('.veld'), vinger = $('.vinger'), melding = $('.melding'), klok = $('.klok'), wijzer = $('.klok i');
    const MODDER = svg(160, 60, '<path d="M6 32Q14 6 50 12 90-4 122 12q36 4 32 22-8 24-50 20-40 8-66-2-34 0-32-20z" fill="#8a5a30"/><path d="M34 26q18-9 40-5M98 22q16 0 26 6" fill="none" stroke="#b98555" stroke-width="6" stroke-linecap="round"/>');
    const DINGEN = [{ x: .24, y: .4, r: .42, b: 1.5, p: PLAAT.boom() }, { x: .74, y: .34, r: .42, b: 1.5, p: PLAAT.boom() }, { x: .5, y: .68, r: .55, b: 1.2, p: PLAAT.baal() }, { x: .16, y: .84, r: .4, b: .9, p: PLAAT.baal() }, { x: .86, y: .82, r: .42, b: 1.4, p: PLAAT.boom() }];
    const PLASSEN = [{ x: .5, y: .3 }, { x: .3, y: .7 }, { x: .73, y: .62 }, { x: .12, y: .6 }, { x: .64, y: .9 }].slice(0, ronde + 1);
    const zet = (klasse, html) => { const el = document.createElement('span'); el.className = klasse; el.innerHTML = html; veld.append(el); return el; };
    DINGEN.forEach(d => { d.el = zet('obstakel', d.p); }); PLASSEN.forEach(d => { d.el = zet('modder', MODDER); });
    const schoenen = zet('bonus', svg(110, 80, (schoenRonde ? '<circle cx="55" cy="44" r="62" fill="#fff36b" opacity=".55"/>' : '') + '<path d="M8 30h26q6 14 22 16l34 6q14 4 12 18H8z" fill="#ffd23f"/><path d="M6 66h98v10H6z" fill="#fff"/><path d="M40 38l10-8M50 44l10-8" stroke="#d8321f" stroke-width="5" stroke-linecap="round"/><path d="M8 30L-8 14q12-2 20 6-2-10 4-18 10 8 10 26z" fill="#fff"/>')); schoenen.hidden = true;
    const maak = (html, d) => { const el = zet('renner', html + '<b></b>'); return { ...d, el, oli: el.querySelector('.oli'), bord: el.querySelector('b'), vx: 0, vy: 0, stap: 0, pose: '' }; };
    let b = 0, h = 0, u = 1;
    // Het veld is altijd 60 vakjes groot, dus op elk scherm even moeilijk
    const meet = () => { const W = veld.clientWidth, H = veld.clientHeight; u = Math.sqrt(W * H / 60); b = W / u; h = H / u; };
    meet();
    const ol = maak(mens('boer'), { x: b / 2, y: h * .5, maat: 1 });
    const lopers = WIE.map((w, i) => maak(mens(w.id), { ...w, x: b * [.12, .88, .1, .9][i], y: h * [.34, .4, .95, .95][i], lucht: 1, moe: 0, fase: i * 2, praat: 0 }));
    let doel = null, id = null, over = R.tijd, tijd = 0, bezig = false, vrij = R.vrij, bonus = 0, bonusIn = schoenRonde ? 2 : 9, t, tik = 0;
    const afstand = (p, q) => Math.hypot(p.x - q.x, (p.y - q.y) * 1.15);
    const roep = w => { melding.textContent = w; beweeg(melding, 'roep'); };
    const zegt = (l, w, duur = 1.3) => { l.bord.textContent = w; l.praat = duur; };
    // Vinger of muis: Floris rent naar de plek waar je drukt en volgt als je schuift
    const naar = e => { const r = veld.getBoundingClientRect(); doel = { x: (e.clientX - r.left) / u, y: (e.clientY - r.top) / u + .35 }; vinger.hidden = false; vinger.style.transform = `translate(${e.clientX - r.left}px,${e.clientY - r.top}px)`; };
    veld.onpointerdown = e => { e.preventDefault(); id = e.pointerId; try { veld.setPointerCapture(id); } catch { /* geen echte vinger */ } naar(e); };
    veld.onpointermove = e => { if (e.pointerId === id) naar(e); };
    veld.onpointerup = veld.onpointercancel = e => { if (e.pointerId === id) { id = null; vinger.hidden = true; } }; // hij loopt nog door naar de laatste plek
    veld.oncontextmenu = e => e.preventDefault();
    const knoppen = new Set(), PIJL = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    const los1 = toetsen(Object.keys(PIJL), e => knoppen.add(e.code)), los2 = e => { knoppen.delete(e.code); if (PIJL[e.code] && !knoppen.size) doel = null; };
    addEventListener('keyup', los2);
    const binnen = p => { p.x = klem(p.x, .4, b - .4); p.y = klem(p.y, 1.4, h - .12); };
    const botst = p => DINGEN.forEach(d => { const dx = p.x - d.x * b, dy = (p.y - d.y * h) * 1.5, a = Math.hypot(dx, dy) || .01, m = d.r + .22; if (a < m) { p.x += dx / a * (m - a); p.y += dy / a * (m - a) / 1.5; } });
    const inModder = p => PLASSEN.some(d => Math.hypot((p.x - d.x * b) / .85, (p.y - d.y * h) / .36) < 1);
    const teken = (p, dt) => {
      const v = Math.hypot(p.vx, p.vy), w = p.maat * u * .8, stil = v < .25; p.stap += dt * (3 + v * 2.6);
      const pose = p.getikt ? 'juicht' : p.moe > 0 ? 'moe' : stil ? 'staat' : p.stap % 2 < 1 ? 'ren1' : 'ren2';
      if (pose !== p.pose) { p.pose = pose; zetHouding(p.oli, HOUDING[pose]); }
      p.el.style.cssText = `width:${w}px;z-index:${10 + Math.round(p.y * 60)};transform:translate(${p.x * u - w / 2}px,${p.y * u - w * 1.4}px)`;
      p.oli.style.transform = `rotate(${klem(p.vx * 2.2, -9, 9)}deg)`;
      if (p.praat > 0 && (p.praat -= dt) <= 0) p.bord.textContent = p.getikt ? '✓' : '';
    };
    // Kies uit 16 richtingen de beste vluchtweg: weg van Floris, niet tegen een muur, boom of modder
    const vlucht = (l, bang) => {
      let beste = -1e9, bx = 0, by = 0; const vv = Math.hypot(l.vx, l.vy) || 1;
      const redden = vrij > 0 && !bang && lopers.find(o => o.getikt > 1.5 && afstand(o, ol) > 2.6);
      for (let i = 0; i < 16; i++) {
        const a = i / 16 * Math.PI * 2, dx = Math.cos(a), dy = Math.sin(a); let score = (dx * l.vx + dy * l.vy) / vv * .35;
        for (const ver of [.6, 1.7]) {
          const p = { x: l.x + dx * ver, y: l.y + dy * ver }, q = { ...p }; binnen(q);
          score += Math.min(afstand(q, ol), 5) * (bang ? 1.3 : .5) - Math.hypot(p.x - q.x, p.y - q.y) * .9;
          if (DINGEN.some(d => Math.hypot(p.x - d.x * b, (p.y - d.y * h) * 1.5) < d.r + .3)) score -= 1.6;
          if (inModder(p)) score -= .8;
          lopers.forEach(o => { if (o !== l && !o.getikt && afstand(o, q) < .9) score -= .4; });
          score -= (Math.abs(q.x / b - .5) + Math.abs(q.y / h - .55)) * .9; // blijf uit de hoeken
          if (redden) score -= afstand(q, redden) * 1.6;
        }
        if (score > beste) { beste = score; bx = dx; by = dy; }
      }
      const z = Math.sin(tijd * 5 + l.fase) * l.slinger * (bang ? 1 : .4); return [bx - by * z, by + bx * z];
    };
    const einde = (titel, knop, doe, terug) => {
      bezig = false; opruimen(); opruimen = null;
      const d = document.createElement('div'); d.className = 'klaar'; d.innerHTML = `<span>${mens('boer', 'zwaait')}</span><p>${titel}</p><div><button type="button">${knop}</button>${terug ? '<button type="button" class="wit">Vanaf ronde 1</button>' : ''}<a href="#spelletjes">Ander spelletje</a></div>`;
      d.querySelector('button').onclick = doe; if (terug) d.querySelector('.wit').onclick = () => { bewaar('boerderij-tikronde', 0); SPEL.tikkertje(s, 0); }; app.append(d); d.querySelector('button').focus({ preventScroll: true });
    };
    const klaar = () => { bezig = false; ol.vx = ol.vy = 0; ol.oli.querySelector('.gezicht').innerHTML = smoel('boer', 'schater'); feest(); roep('Iedereen getikt!'); t = setTimeout(() => {
      bewaar('boerderij-tikronde', (ronde + 1) % 5);
      if (ronde === 4) return klaarbord(() => SPEL.tikkertje(s, 0));
      const w = ['nu rennen ze harder!', 'ze zijn sneller dan jij! Pak de schoenen!', 'ze maken elkaar weer vrij!', 'de allersnelste ronde!'][ronde];
      zeg(`Ronde ${ronde + 2}: ${w}`); einde(`Ronde ${ronde + 2}: ${w}`, 'Rennen!', () => SPEL.tikkertje(s, ronde + 1));
    }, 1800); };
    const stop = lus(dt => {
      meet(); tijd += dt;
      DINGEN.forEach(d => { const w = d.b * u; d.el.style.cssText = `width:${w}px;z-index:${10 + Math.round(d.y * h * 60)};transform:translate(${d.x * b * u - w / 2}px,${d.y * h * u}px) translateY(-94%)`; });
      PLASSEN.forEach(d => { d.el.style.cssText = `width:${1.8 * u}px;z-index:1;transform:translate(${d.x * b * u}px,${d.y * h * u}px) translate(-50%,-50%)`; });
      if (bezig) {
        over -= dt; wijzer.style.transform = `scaleX(${klem(over / R.tijd)})`; klok.classList.toggle('kort', over < 10);
        if (over < 5 && Math.ceil(over) !== tik) { tik = Math.ceil(over); KLANK.plop(); }
        if (knoppen.size) { const [kx, ky] = [...knoppen].reduce((a, c) => [a[0] + PIJL[c][0], a[1] + PIJL[c][1]], [0, 0]); doel = { x: ol.x + kx * 2, y: ol.y + ky * 2 }; }
        const dx = doel ? doel.x - ol.x : 0, dy = doel ? doel.y - ol.y : 0, a = Math.hypot(dx, dy), v = a < .12 ? 0 : TEMPO * (bonus > 0 ? schoenRonde ? 2.2 : 1.45 : 1) * (inModder(ol) ? .5 : 1) * klem(a / .5, .35, 1), w = Math.min(1, dt * 11);
        ol.vx += ((a ? dx / a : 0) * v - ol.vx) * w; ol.vy += ((a ? dy / a : 0) * v - ol.vy) * w;
        if (bonus > 0) { bonus -= dt; ol.bord.textContent = bonus > 0 ? Math.ceil(bonus) : ''; if (bonus <= 0) ol.el.classList.remove('snel'); }
        // Af en toe liggen er supersnelle schoenen
        if (schoenen.hidden && bonus <= 0 && (bonusIn -= dt) <= 0) { schoenen.hidden = false; if (schoenRonde) { KLANK.spring(); zeg('Pak de schoenen!'); } schoenen.p = { x: b * (.2 + Math.random() * .6), y: h * (.35 + Math.random() * .55) }; botst(schoenen.p); }
        if (!schoenen.hidden && afstand(schoenen.p, ol) < .6) { schoenen.hidden = true; bonusIn = R.rust; bonus = R.duur; ol.el.classList.add('snel'); toon(300, 1100, .4, 'triangle', .14); zeg('Supersnel!'); }
        lopers.forEach(l => {
          if (l.getikt) { l.vx = l.vy = 0; l.getikt += dt; return; }
          const d = afstand(l, ol), bang = d < (bonus > 0 ? 3.2 : 2.5); let v = TEMPO * R.snel * (schoenRonde ? 1 + (l.v - 1) * .5 : l.v);
          if (l.moe > 0) { v *= .5; l.moe -= dt; if (l.moe <= 0) l.lucht = 1; }
          else if (schoenRonde && bonus <= 0 && d < 1.7) v *= 1.5; // zonder schoenen glippen ze net weg
          else if (bang && !schoenRonde) { v *= l.sprint; l.lucht -= dt / l.adem; if (l.lucht <= 0) { l.moe = 1.5 - ronde * .2; zegt(l, 'Pff...', 1.2); } }
          else if (!bang) { l.lucht = Math.min(1, l.lucht + dt * .5); v *= d < 4 ? .7 : .4; if (Math.random() < dt * .12) zegt(l, kies(['Pak me dan!', 'Hier ben ik!', 'Joehoe!'])); }
          if (inModder(l)) v *= .6;
          const [fx, fy] = vlucht(l, bang), n = Math.hypot(fx, fy) || 1, w = Math.min(1, dt * 7);
          l.vx += (fx / n * v - l.vx) * w; l.vy += (fy / n * v - l.vy) * w;
          if (vrij > 0) { const vast = lopers.find(o => o.getikt > 1.5 && afstand(o, l) < .7); if (vast) { vrij--; vast.getikt = 0; vast.lucht = 1; vast.el.classList.remove('getikt'); $$('.tikstand .tikwie i')[lopers.indexOf(vast)].classList.remove('ja'); zegt(vast, 'Vrij!'); KLANK.mis(); zeg(`O nee! ${vast.naam} is weer vrij!`); } }
          if (d < (schoenRonde && bonus > 0 ? .85 : .62)) {
            l.getikt = .01; l.moe = 0; l.el.classList.add('getikt'); zegt(l, 'Getikt!', 1.4); $$('.tikstand .tikwie i')[lopers.indexOf(l)].classList.add('ja'); (toon(1500, 1200, .18, 'triangle', .2), toon(2100, 1900, .25, 'sine', .1, .05));
            if (lopers.every(o => o.getikt)) klaar(); else zeg(`${l.naam} getikt!`);
          }
        });
        [ol, ...lopers].forEach(p => { if (p.getikt) return; p.x += p.vx * dt; p.y += p.vy * dt; botst(p); binnen(p); });
        if (bezig && over <= 0) { const n = lopers.filter(l => !l.getikt).length; bezig = false; KLANK.mis(); zeg(`De tijd is om! Nog ${n} te gaan. Probeer het nog eens!`); return einde(`Bijna! Nog ${n} te tikken.`, 'Nog een keer', () => SPEL.tikkertje(s, ronde), ronde > 0); }
      }
      if (!schoenen.hidden) schoenen.style.cssText = `width:${.75 * u}px;z-index:${10 + Math.round(schoenen.p.y * 60)};transform:translate(${schoenen.p.x * u}px,${schoenen.p.y * u + Math.sin(tijd * 5) * 5}px) translate(-50%,-90%)`;
      teken(ol, dt); lopers.forEach(l => teken(l, dt));
    });
    lopers.forEach(l => zegt(l, l.naam, 3.4)); // eerst even zien wie wie is
    t = setTimeout(() => { roep('Rennen!'); KLANK.spring(); bezig = true; }, 2600);
    opruimen = () => { stop(); los1(); removeEventListener('keyup', los2); clearTimeout(t); };
  };
