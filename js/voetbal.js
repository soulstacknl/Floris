// Voetballen in de tuin: tik op Olivier, dan schiet Floris de bal daarheen.
// Raak: Olivier valt op zijn billen en huilt even. Daarna staat hij weer lachend op.
const olivierHaar = `<path d="M15 50Q4 28 20 16 24 4 42 5q8-6 18-1 20 0 24 15 12 12 2 32-1-12-7-18-4-10-15-13-12 5-26 3-10 1-13 10-6 5-8 17z" fill="#c08a45"/>
  <path d="M22 26q8-14 24-15M42 17q14-8 30 2M76 24q9 7 8 17M34 12q-6-6-1-10M60 8q8-7 13-2" fill="none" stroke="#e6ba74" stroke-width="3.500" stroke-linecap="round"/>`;
const olivierKop = gezicht => `<path d="M22 42Q10 58 20 70M80 42q12 16 2 28" fill="none" stroke="#b07a3a" stroke-width="8" stroke-linecap="round"/>
  <ellipse cx="17" cy="58" rx="6" ry="9" fill="#eab18a"/><ellipse cx="83" cy="58" rx="6" ry="9" fill="#eab18a"/>
  <path d="M18 44q0-32 32-32t32 32v14q0 32-32 34-32-2-32-34z" fill="#fbd5b3"/><path d="M82 46v12q0 32-32 34-8 0-15-4 34 0 38-44z" fill="#d98f68" opacity=".22"/>
  <ellipse cx="28" cy="68" rx="8" ry="6" fill="#f0897f" opacity=".55"/><ellipse cx="72" cy="68" rx="8" ry="6" fill="#f0897f" opacity=".55"/>
  ${gezicht}<path d="M46 63q4 5 9 0" fill="none" stroke="#d08a62" stroke-width="3" stroke-linecap="round"/>
  ${olivierHaar}`;
const OLIVIER_GEZICHT = {
  lach: `<path d="M29 43q7-4 13-1M58 42q7-3 13 1" fill="none" stroke="#a5763b" stroke-width="3" stroke-linecap="round"/>${oog(36, 54, 6)}${oog(64, 54, 6)}${lach(18, 18)}`,
  schater: `<path d="M28 41q7-5 14-1M58 40q7-4 14 1" fill="none" stroke="#a5763b" stroke-width="3" stroke-linecap="round"/><path d="M28 56q8-11 16 0M56 56q8-11 16 0" fill="none" stroke="#22160f" stroke-width="4" stroke-linecap="round"/>${lach(20, 23)}`,
  huil: `<path d="M27 47l14-7M59 40l14 7" fill="none" stroke="#a5763b" stroke-width="3.500" stroke-linecap="round"/><path d="M28 52q8 8 16 0M56 52q8 8 16 0" fill="none" stroke="#22160f" stroke-width="4" stroke-linecap="round"/><g class="mond"><path d="M34 86Q32 68 50 68t16 18q-7-5-16-5t-16 5z" fill="#8f2b2f"/><path d="M41 84q9-8 18 0-4-3-9-3t-9 3z" fill="#e8767a"/></g>`
};
const TRUI = 'M42 104q2-16 20-16h26q18 0 20 16l3 48H39z';
const trui = vorm(TRUI, '#c07a2c', '<path d="M30 84h90v14H30zM30 118h90v10H30zM30 146h90v10H30z" fill="#1f2438"/><path d="M30 108h90v10H30zM30 136h90v10H30z" fill="#e9e2cf"/><path d="M96 84h20v72H92z" fill="#000" opacity=".14"/>') + '<path d="M62 88q13 11 26 0" fill="none" stroke="#1f2438" stroke-width="5"/>';
const mouw = d => `<g fill="none" stroke-width="17"><path d="${d}" stroke="#c07a2c" stroke-linecap="round"/><path d="${d}" stroke="#1f2438" stroke-dasharray="8 20"/><path d="${d}" stroke="#e9e2cf" stroke-dasharray="8 20" stroke-dashoffset="-8"/></g>`;
const schoen = (x, y) => `<path d="M${x - 14} ${y}q0-12 13-12t15 12z" fill="#d8321f"/><path d="M${x - 15} ${y}h30v5h-30z" fill="#fff8ea"/>`;
const olivierStaat = () => `<svg viewBox="0 0 150 210" aria-hidden="true" focusable="false">
  <g class="beenl"><path d="M61 148v42" stroke="#35507a" stroke-width="22"/>${schoen(59, 203)}</g><g class="beenr"><path d="M89 148v42" stroke="#2a4065" stroke-width="22"/>${schoen(91, 203)}</g>
  ${mouw('M48 104Q26 114 26 142')}<circle cx="26" cy="148" r="9" fill="#fbd5b3"/><g class="zwaai o">${mouw('M102 104Q128 98 131 70')}<circle cx="131" cy="64" r="9.500" fill="#fbd5b3"/></g>
  ${trui}<g transform="translate(25 0)"><g class="g1">${olivierKop(OLIVIER_GEZICHT.lach)}</g><g class="g2">${olivierKop(OLIVIER_GEZICHT.schater)}</g></g></svg>`;
const olivierZit = () => `<svg viewBox="0 0 150 210" aria-hidden="true" focusable="false">
  ${mouw('M48 152Q22 160 18 188')}${mouw('M102 152Q128 160 132 188')}<circle cx="17" cy="194" r="9" fill="#fbd5b3"/><circle cx="133" cy="194" r="9" fill="#fbd5b3"/>
  <g transform="translate(0 46)">${trui}</g>
  <path d="M62 188L36 197M88 188l26 9" stroke="#35507a" stroke-width="23" stroke-linecap="round"/>${[[27, -18], [123, 18]].map(([x, h]) => `<g transform="translate(${x} 194) rotate(${h})"><ellipse rx="11" ry="16" fill="#fff8ea"/><ellipse rx="8" ry="13" fill="#d8321f"/></g>`).join('')}
  <g class="snik"><g transform="translate(25 46)">${olivierKop(OLIVIER_GEZICHT.huil)}</g>
    <g class="tranen" fill="none" stroke="#5cc3f2" stroke-width="6" stroke-linecap="round"><path d="M56 104Q34 88 14 122"/><path d="M94 104q22-16 42 18"/><path d="M58 108Q44 104 34 140"/><path d="M92 108q14-4 24 32"/></g></g></svg>`;
// Floris van achteren, want hij kijkt de tuin in
const florisRug = () => `<svg viewBox="0 0 161 240" aria-hidden="true" focusable="false">
  <path d="M66 184L63 222" stroke="#2f62b5" stroke-width="30"/>${laars([63, 222], 0, 'l')}<g class="schopbeen"><path d="M95 184L98 222" stroke="#28559e" stroke-width="30"/>${laars([98, 222], 0, 'r')}</g>
  <path d="M50 122Q26 136 22 166M111 122q24 14 28 44" fill="none" stroke="#26262b" stroke-width="19" stroke-linecap="round"/><circle cx="22" cy="170" r="11" fill="#f8cfae"/><circle cx="139" cy="170" r="11" fill="#f8cfae"/>
  <path d="M42 124q2-18 22-18h32q20 0 22 18l-3 50H46z" fill="#26262b"/><path d="M46 156h69l1 36H45z" fill="#2f62b5"/><path d="M52 158l50-50M109 158l-50-50" stroke="#3a72cb" stroke-width="10"/><path d="M98 156h17l1 36h-14z" fill="#16336a" opacity=".35"/><path d="M54 170h18v14H54zM88 170h18v14H88z" fill="#24508f"/>
  <path d="M68 92h26v18q-13 7-26 0z" fill="#e9ad86"/><g transform="translate(27 2) scale(1.07)"><ellipse cx="15" cy="58" rx="6" ry="9" fill="#e9ad86"/><ellipse cx="85" cy="58" rx="6" ry="9" fill="#e9ad86"/>
  <path d="M16 62Q6 34 18 22q4-10 14-12l-2-6 12 4q8-8 18-4h10l-3 5q14 3 17 14 9 14 0 39l-6 12-6-3-5 12-8-5-7 9-7-8-8 7-6-10-7 4-4-13z" fill="#9a7048"/>
  <path d="M50 16q-20 4-24 30M50 16q22 2 26 30M50 16q-8 14-8 40M50 16q10 14 9 42M28 58l3 12M70 56l-2 14M50 62v14" fill="none" stroke="#c79a68" stroke-width="3.500" stroke-linecap="round"/></g></svg>`;
const voetbal = () => svg(80, 80, vorm('M40 2a38 38 0 1 1 0 76 38 38 0 0 1 0-76z', '#fff', '<path d="M40 26l13 10-5 15H32l-5-15zM40-6l16 10-5 12H29L24 4zM78 24l8 18-12 14-11-7 2-17zM2 24l-8 18L6 56l11-7-2-17zM62 82l-14-4-1-14 13-5 12 8zM18 82l14-4 1-14-13-5-12 8z" fill="#22222a"/><path d="M40 16v10M53 36l12-4M48 51l0 13M32 51v13M27 36l-12-4" stroke="#22222a" stroke-width="2.500"/><path d="M72 10q8 50-50 64l20 14h50V10z" fill="#000" opacity=".16"/>'));
const bloem = (x, k) => `<path d="M${x} 60V30" stroke="#2f7a2c" stroke-width="5"/><path d="M${x} 50q10-10 14-4-4 8-14 8z" fill="#2f7a2c"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="16" r="7" fill="${k}" transform="rotate(${a} ${x} 25)"/>`).join('')}<circle cx="${x}" cy="25" r="6" fill="#ffd23f"/>`;
const tuin = () => `<svg class="heg" viewBox="0 0 1600 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true"><path d="M0 160V60${Array.from({ length: 20 }, (_, i) => `q40-${34 + i % 3 * 12} 80 0`).join('')}V160z" fill="#3f8a34"/><path d="M0 160V96${Array.from({ length: 20 }, () => 'q40-22 80 0').join('')}V160z" fill="#2f6f2c"/></svg>
  <span class="huisje">${svg(220, 200, '<path d="M24 84h172v116H24z" fill="#fff0d6"/><path d="M150 84h46v116h-46z" fill="#b98d5e" opacity=".3"/><path d="M4 92L60 20h100l56 72z" fill="#b8402a"/><path d="M160 20l56 72h-50z" fill="#7d2415" opacity=".5"/><path d="M150 8h20v36h-20z" fill="#7d2415"/><path d="M50 112h48v40H50z" fill="#cfeaf5" stroke="#fff" stroke-width="7"/><path d="M74 112v40M50 132h48" stroke="#fff" stroke-width="5"/><path d="M122 116h40v84h-40z" fill="#2f7a46"/><circle cx="154" cy="160" r="4" fill="#ffd23f"/>')}</span><span class="boompje">${PLAAT.boom()}</span>
  <span class="hekken">${PLAAT.hek().repeat(8)}</span><span class="gras"></span><span class="bloemen a">${svg(140, 60, bloem(16, '#f27ba5') + bloem(52, '#fff') + bloem(88, '#d8321f') + bloem(122, '#f27ba5'))}</span><span class="bloemen b">${svg(140, 60, bloem(16, '#fff') + bloem(52, '#7d4bb3') + bloem(88, '#f58220') + bloem(122, '#fff'))}</span>`;

const GEHUIL = () => { for (let i = 0; i < 4; i++) { toon(520, 760, .22, 'triangle', .16, i * .62); toon(760, 380, .36, 'triangle', .18, i * .62 + .2); } };
const GELACH = () => { for (let i = 0; i < 5; i++) toon(560 - i * 25, 400 - i * 20, .1, 'triangle', .09, i * .14); };

SPEL.voetbal = s => {
  app.innerHTML = kop(s) + `<button class="veld tuinveld" aria-label="Schiet de bal">${tuin()}
    <span class="olivier loopt"><span class="schim"></span><span class="lijf"><span class="staat">${olivierStaat()}</span><span class="zit">${olivierZit()}</span></span><span class="ballon"></span></span>
    <span class="floris"><span class="rug">${florisRug()}</span><span class="juich">${springBoer(.9, .06)}</span></span>
    <span class="bal">${voetbal()}</span><span class="stand">${voetbal()}<b>0</b></span></button>`;
  const veld = $('.veld'), ol = $('.olivier'), lijf = $('.lijf'), flo = $('.floris'), bal = $('.bal'), balSvg = bal.firstElementChild, tekst = $('.olivier .ballon'), beenl = $('.beenl'), beenr = $('.beenr');
  // Plaats van Olivier: ox in veldbreedtes. Bal: 'klaar', 'vlucht', 'weg' (stuitert) of 'terug' (rolt naar Floris).
  let ox = .72, kant = -1, tempo = 1, keer = 2, staat = 'loopt', klok = 0, praat = 1, raak = 0, balStaat = 'klaar', bt = 0, van = null, naar = null, opHem = false, draai = 0, vorige = 0, raf;
  const maat = () => { const W = veld.clientWidth, H = veld.clientHeight, f = Math.min(H * .42, W * .6), o = f * .66; return { W, H, f, o, olY: H * .47, bal: f * .2, start: { x: W * .5 + f * .3, y: H * .04 + f * .1, g: 1 } }; };
  const zegt = t => { tekst.textContent = t; tekst.style.display = t ? '' : 'none'; };
  const zet = n => { staat = n; klok = 0; ol.className = 'olivier ' + n; };
  const schiet = doel => {
    if (balStaat !== 'klaar' || staat !== 'loopt') return;
    const m = maat();
    van = m.start; naar = { x: Math.max(m.o * .2, Math.min(m.W - m.o * .2, doel)), y: m.olY + m.o * .38, g: .6 };
    opHem = Math.abs(doel - ox * m.W) < m.o * .4;
    balStaat = 'vlucht'; bt = 0; beweeg(flo, 'schop'); ruis(.09, 500, .7); toon(150, 60, .14, 'sine', .4);
  };
  veld.onpointerdown = e => { e.preventDefault(); schiet(e.clientX - veld.getBoundingClientRect().left); };
  const toets = e => { if (['Space', 'Enter', 'ArrowUp'].includes(e.code) && !e.target.closest?.('nav')) { e.preventDefault(); if (!e.repeat) schiet(ox * maat().W + kant * maat().o * .3); } };
  addEventListener('keydown', toets);
  const geraakt = () => {
    raak++; $('.stand b').textContent = raak; zet('valt'); zegt('Au!'); toon(180, 70, .2, 'square', .15);
    flo.classList.add('blij'); zeg(raak === 1 ? 'Raak!' : `Raak! ${raak} keer!`);
    if (raak % 5 === 0) feest();
  };
  const stap = nu => {
    const dt = Math.min((nu - (vorige || nu)) / 1000, .05); vorige = nu; klok += dt;
    const m = maat(); let hup = 0, kantel = 0;
    if (staat === 'loopt') {
      // Heen en weer lopen, springerig en schaterend
      ox += kant * (.7 + Math.min(.5, raak * .04)) * tempo * m.o / m.W * dt; keer -= dt;
      const rand = m.o * .5 / m.W;
      if (ox < rand) { ox = rand; kant = 1; } else if (ox > 1 - rand) { ox = 1 - rand; kant = -1; } else if (keer < 0) { kant = Math.random() < .5 ? -1 : 1; tempo = .7 + Math.random() * .6; keer = 1.5 + Math.random() * 2.5; }
      hup = Math.abs(Math.sin(klok * 7)) * .11; kantel = Math.sin(klok * 7) * 5;
      const pas = Math.sin(klok * 7) * 9; beenl.setAttribute('transform', `translate(0 ${Math.min(0, pas)})`); beenr.setAttribute('transform', `translate(0 ${Math.min(0, -pas)})`);
      praat -= dt; if (praat < 0) { if (tekst.textContent) { zegt(''); praat = 1.6; } else { zegt('Ha ha ha!'); GELACH(); praat = 1.5; } }
    } else if (staat === 'valt') {
      const t = Math.min(1, klok / .4); hup = Math.sin(t * Math.PI) * .22; kantel = -22 * Math.sin(t * Math.PI);
      if (t === 1) { zet('huilt'); zegt('Whèèè!'); ruis(.15, 300, .6); GEHUIL(); }
    } else if (staat === 'huilt') { if (klok > 1.3) flo.classList.remove('blij'); if (klok > 2.8) { zet('op'); zegt(''); } }
    else if (staat === 'op') { const t = Math.min(1, klok / .45); hup = Math.sin(t * Math.PI) * .2; if (t === 1) { zet('loopt'); praat = .3; keer = 1.5; } }
    ol.style.transform = `translate(${ox * m.W - m.o * .357}px,0)`; lijf.style.transform = `translateY(${-hup * m.o}px) rotate(${kantel}deg)`;

    tekst.classList.toggle('links', ox > .6);
    let p = m.start; bt += dt;
    if (balStaat === 'vlucht') {
      const t = Math.min(1, bt / .55); draai += dt * 900;
      if (opHem) naar.x += (ox * m.W - naar.x) * Math.min(1, dt * 4); // op Olivier getikt? Dan buigt de bal een beetje mee
      p = { x: tussen(van.x, naar.x, t), y: tussen(van.y, naar.y, t) + Math.sin(t * Math.PI) * m.H * .1, g: tussen(van.g, naar.g, t) };
      if (t === 1) {
        const mis = naar.x - ox * m.W; bt = 0; balStaat = 'weg'; van = p;
        if (Math.abs(mis) < m.o * .52) { naar = { x: p.x + (mis >= 0 ? 1 : -1) * m.o * .7, y: m.olY - m.o * .25, g: .66 }; geraakt(); }
        else { naar = { x: p.x + (Math.random() - .5) * m.o * .5, y: m.olY - m.o * .05, g: .62 }; ruis(.12, 700, .5); zegt('Ha ha! Mis!'); GELACH(); praat = 1.6; }
      }
    } else if (balStaat === 'weg') {
      const t = Math.min(1, bt / .6); draai += dt * 360; p = { x: tussen(van.x, naar.x, t), y: tussen(van.y, naar.y, t) + Math.abs(Math.sin(t * Math.PI * 2)) * (1 - t) * m.o * .5, g: tussen(van.g, naar.g, t) };
      if (t === 1) { balStaat = 'terug'; bt = -.1; van = p; }
    } else if (balStaat === 'terug') {
      const t = klem(bt / .7); draai -= dt * 500; p = { x: tussen(van.x, m.start.x, t), y: tussen(van.y, m.start.y, t), g: tussen(van.g, 1, t) };
      if (t === 1) balStaat = 'klaar';
    }
    bal.style.width = m.bal + 'px'; bal.style.transform = `translate(${p.x - m.bal / 2}px,${-p.y + m.bal / 2}px) scale(${p.g})`; balSvg.style.transform = `rotate(${draai}deg)`;
    veld.classList.toggle('klaarvoor', balStaat === 'klaar' && staat === 'loopt');
    raf = requestAnimationFrame(stap);
  };
  zegt(''); raf = requestAnimationFrame(stap);
  opruimen = () => { cancelAnimationFrame(raf); removeEventListener('keydown', toets); };
  return `Tik op ${NAAM_BROERTJE || 'je broertje'}, dan schiet je de bal.`;
};
