// Carnavalswagen: boer Floris bouwt in de schuur een wagen met lichtjes en rijdt ermee in de verlichte optocht.
const kaal = s => s.replace(/<\/?svg[^>]*>/g, '');
const LICHTEN = { Geel: '#ffe14d', Rood: '#ff4d3d', Groen: '#5dff7a', Blauw: '#4db8ff', Roze: '#ff7ad1', Wit: '#ffffff' };
const WAGENKLEUR = { Rood: '#d8321f', Geel: '#f7c325', Groen: '#2f9147', Blauw: '#1f5fc2', Paars: '#7d4bb3', Oranje: '#f58220' };

// De grote figuren op de wagen, elk in een vlak van 180 bij 180
const FIGUUR = {
  clown: { naam: 'Clown', p: () => `<path d="M30 180q4-34 60-34t60 34z" fill="#7d4bb3"/><path d="M44 158q12 14 24 0 11 14 22 0 11 14 22 0 12 14 24 0l-6-18H50z" fill="#fff"/>
    <g fill="#f58220"><circle cx="28" cy="84" r="20"/><circle cx="24" cy="108" r="16"/><circle cx="42" cy="62" r="18"/><circle cx="152" cy="84" r="20"/><circle cx="156" cy="108" r="16"/><circle cx="138" cy="62" r="18"/></g>
    <path d="M36 92q0-52 54-52t54 52-54 60-54-60z" fill="#ffe3cb"/><path d="M124 56q34 60-20 94 40-6 40-58 0-24-20-36z" fill="#d98f68" opacity=".3"/>
    <path d="M62 44L96 2l28 44q-30 12-62-2z" fill="#1f5fc2"/><circle cx="96" cy="8" r="9" fill="#ffd23f"/><circle cx="88" cy="32" r="5" fill="#ffd23f"/><circle cx="106" cy="36" r="5" fill="#ff7ad1"/>
    <path d="M52 84q12-22 24 0-12 16-24 0zM104 84q12-22 24 0-12 16-24 0z" fill="#fff"/>${oog(64, 84, 7)}${oog(116, 84, 7)}<path d="M52 114q38 20 76 0-4 32-38 32t-38-32z" fill="#fff"/><path d="M62 120q28 12 56 0-6 18-28 18t-28-18z" fill="#c8291b"/><circle cx="90" cy="102" r="14" fill="#d8321f"/><circle cx="85" cy="97" r="4" fill="#fff" opacity=".8"/>` },
  draak: { naam: 'Draak', p: () => `<path d="M126 104Q160 40 178 60q-4 30-16 36 14 2 10 14-22 24-46 20zM54 104Q20 40 2 60q4 30 16 36-14 2-10 14 22 24 46 20z" fill="#f58220"/>
    <path d="M44 180q-2-60 46-66 48 6 46 66z" fill="#2f9147"/><path d="M68 180q-2-46 22-50 24 4 22 50z" fill="#f7e08a"/><path d="M70 146h40M68 162h44" stroke="#d9b24a" stroke-width="4"/>
    <path d="M62 34L54 6l24 20zM118 34l8-28-24 20z" fill="#f7e08a"/><path d="M82 24l8-18 8 18z" fill="#f58220"/>
    ${vorm('M40 66q0-46 50-46t50 46q12 50-50 54-62-4-50-54z', '#3fae5a', '<path d="M118 10q20 70-30 114h70V10z" fill="#14532b" opacity=".3"/>')}<ellipse cx="90" cy="94" rx="40" ry="22" fill="#6fd088"/><circle cx="74" cy="86" r="5" fill="#14532b"/><circle cx="106" cy="86" r="5" fill="#14532b"/>
    <path d="M62 100q28 14 56 0" fill="none" stroke="#14532b" stroke-width="5" stroke-linecap="round"/><path d="M70 104l5 10 6-7zM110 104l-5 10-6-7z" fill="#fff"/><circle cx="66" cy="56" r="14" fill="#fff"/><circle cx="114" cy="56" r="14" fill="#fff"/>${oog(68, 58, 7)}${oog(112, 58, 7)}` },
  kikker: { naam: 'Kikker', p: () => `<path d="M30 180q-10-60 60-60t60 60z" fill="#4cae4a"/><path d="M52 180q0-42 38-42t38 42z" fill="#d6f0a8"/>
    <path d="M44 138q46 22 92 0l4 16q-50 20-100 0z" fill="#d8321f"/><path d="M108 150l22-4 8 34h-24z" fill="#fff"/><path d="M110 158l22-4M112 168l24-4" stroke="#d8321f" stroke-width="5"/>
    <circle cx="52" cy="52" r="25" fill="#5cc659"/><circle cx="128" cy="52" r="25" fill="#5cc659"/>${vorm('M18 94q0-46 72-46t72 46-72 46-72-46z', '#5cc659', '<path d="M130 40q30 60-50 104h90V40z" fill="#1d5a1c" opacity=".28"/>')}
    <circle cx="52" cy="50" r="15" fill="#fff"/><circle cx="128" cy="50" r="15" fill="#fff"/>${oog(54, 52, 8)}${oog(126, 52, 8)}<path d="M40 98q50 36 100 0" fill="none" stroke="#1d5a1c" stroke-width="6" stroke-linecap="round"/><circle cx="36" cy="92" r="8" fill="#ff8fa3" opacity=".7"/><circle cx="144" cy="92" r="8" fill="#ff8fa3" opacity=".7"/>
    <path d="M66 46L60 10l16 14L90 2l14 22 16-14-6 36q-24 8-48 0z" fill="#ffd23f"/><circle cx="90" cy="34" r="5" fill="#d8321f"/><circle cx="74" cy="38" r="4" fill="#1f5fc2"/><circle cx="106" cy="38" r="4" fill="#1f5fc2"/>` },
  koe: { naam: 'Koe', p: () => `<g transform="translate(-16 32) scale(.9)">${kaal(DIER.koe())}</g><g transform="translate(28 34) rotate(-8)"><path d="M-22 6L0-38 22 6q-22 8-44 0z" fill="#7d4bb3"/><path d="M-15-8l26-10M-8-22l14-6" stroke="#ffd23f" stroke-width="5"/><circle cy="-38" r="8" fill="#ff7ad1"/></g>` }
};
// Versieringen: achter = achter het figuur
const VERSIER = {
  vlaggen: { naam: 'Vlaggetjes', achter: 1, p: () => `<path d="M30 178V30M370 178V30" stroke="#8a5a30" stroke-width="8" stroke-linecap="round"/><path d="M30 34Q200 90 370 34" fill="none" stroke="#fff" stroke-width="3"/>${[1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => { const t = i / 10, x = 30 + 340 * t, y = 34 + 112 * t * (1 - t); return `<path d="M${x - 12} ${y - 1}h24l-12 26z" fill="${['#d8321f', '#ffd23f', '#5cc659', '#4db8ff', '#ff7ad1'][i % 5]}"/>`; }).join('')}` },
  ballonnen: { naam: 'Ballonnen', p: () => `<path d="M44 92L62 178M74 74L64 178M100 96L66 178" stroke="#fff" stroke-width="2.500" fill="none"/>${[[44, 76, '#d8321f'], [100, 80, '#4db8ff'], [74, 54, '#ffd23f']].map(([x, y, k]) => `<ellipse cx="${x}" cy="${y}" rx="19" ry="23" fill="${k}"/><path d="M${x + 8} ${y - 18}q12 18-6 36 16-4 17-18 0-12-11-18z" opacity=".16"/><path d="M${x - 11} ${y - 6}q1-8 7-11" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".8"/>`).join('')}` },
  muziek: { naam: 'Muziek', p: () => `<path d="M300 92h66v86h-66z" fill="#26262b"/><path d="M352 92h14v86h-14z" opacity=".4"/><circle cx="333" cy="148" r="23" fill="#5a5a62"/><circle cx="333" cy="148" r="15" fill="#17171a"/><circle cx="333" cy="148" r="6" fill="#8a8a94"/><circle cx="333" cy="109" r="11" fill="#5a5a62"/><circle cx="333" cy="109" r="5" fill="#17171a"/><g class="noten" fill="#ffd23f"><path d="M312 82V58l20-5v24" fill="none" stroke="#ffd23f" stroke-width="4"/><circle cx="308" cy="82" r="6"/><circle cx="328" cy="77" r="6"/></g>` },
  kanon: { naam: 'Confetti', p: () => `<path d="M92 176l-6-60 34-8 6 64z" fill="#f58220" transform="rotate(-18 104 170)"/><path d="M84 120l38-9 2 10-38 9z" fill="#ffd23f" transform="rotate(-18 104 170)"/>${[[66, 104, '#d8321f'], [82, 92, '#5cc659'], [58, 124, '#4db8ff'], [98, 98, '#ff7ad1'], [72, 78, '#ffd23f'], [50, 96, '#fff']].map(([x, y, k], i) => `<path d="M${x} ${y}h9v6h-9z" fill="${k}" transform="rotate(${i * 37} ${x} ${y})"/>`).join('')}` },
  bloemen: { naam: 'Bloemen', p: () => Array.from({ length: 9 }, (_, i) => `<g transform="translate(${36 + i * 41} 180)">${[0, 72, 144, 216, 288].map(a => `<circle cy="-8" r="7" fill="${['#ff7ad1', '#fff', '#ffd23f'][i % 3]}" transform="rotate(${a})"/>`).join('')}<circle r="5" fill="${i % 3 === 2 ? '#d8321f' : '#f58220'}"/></g>`).join('') },
  slinger: { naam: 'Slinger', p: () => `<path d="M22 196${'q21 30 44.500 0'.repeat(8)}" fill="none" stroke="#fff" stroke-width="9"/><path d="M22 196${'q21 30 44.500 0'.repeat(8)}" fill="none" stroke="#ff7ad1" stroke-width="9" stroke-dasharray="9 9"/>` }
};
const ONDERDEEL = {
  bodem: { naam: 'Bodem', p: '<path d="M16 236h368v20H16z" fill="#8a5a30"/><path d="M16 248h368v8H16z" fill="#5b3818"/><path d="M90 236v20M170 236v20M250 236v20M330 236v20" stroke="#5b3818" stroke-width="3"/>' },
  haak: { naam: 'Trekhaak', p: '<path d="M376 240h72v13h-72z" fill="#4b4744"/><circle cx="448" cy="246" r="11" fill="none" stroke="#4b4744" stroke-width="8"/>' },
  planken: { naam: 'Zijkant', p: '' },
  wiel1: { naam: 'Wiel', p: '' }, wiel2: { naam: 'Wiel', p: '' }
};
const nieuweWagen = () => ({ delen: [], figuur: '', kleur: '#c9a06a', versier: [], lampen: [], slinger: false });
// Wat er bewaard is kan oud of kapot zijn, dus alleen bekende dingen overnemen
const leesWagen = () => {
  const w = lees('boerderij-wagen', null), n = nieuweWagen(); if (!w || typeof w !== 'object') return n;
  const rij = x => Array.isArray(x) ? x : [];
  return { delen: Object.keys(ONDERDEEL).filter(d => rij(w.delen).includes(d)), figuur: Object.hasOwn(FIGUUR, w.figuur) ? w.figuur : '', kleur: Object.values(WAGENKLEUR).includes(w.kleur) ? w.kleur : n.kleur,
    versier: Object.keys(VERSIER).filter(d => rij(w.versier).includes(d)), slinger: w.slinger === true, lampen: rij(w.lampen).filter(l => Array.isArray(l) && Number.isFinite(l[0]) && Number.isFinite(l[1]) && Object.values(LICHTEN).includes(l[2])).slice(0, 90) };
};
const lamp = (x, y, k, i) => `<g class="lamp l${i % 3}" fill="${k}"><circle cx="${x}" cy="${y}" r="15" opacity=".3"/><circle cx="${x}" cy="${y}" r="6.500"/><circle cx="${x - 2}" cy="${y - 2}" r="2" fill="#fff"/></g>`;
// De lichtslinger loopt langs de rand van de wagen
const RANDLAMPEN = [...Array.from({ length: 15 }, (_, i) => [24 + i * 25.1, 176]), ...Array.from({ length: 15 }, (_, i) => [24 + i * 25.1, 236])];
const wagenDeel = (w, nieuw = '') => {
  const heeft = d => w.delen.includes(d), g = (id, html) => `<g class="${id === nieuw ? 'erbij' : ''}">${html}</g>`, v = achter => w.versier.filter(d => !!VERSIER[d].achter === achter && !['bloemen', 'slinger'].includes(d)).map(d => g(d, VERSIER[d].p())).join('');
  return v(true) + (heeft('haak') ? g('haak', ONDERDEEL.haak.p) : '') + (w.figuur ? g(w.figuur, `<g transform="translate(108 4)">${FIGUUR[w.figuur].p()}</g>`) : '') + v(false)
    + (heeft('bodem') ? g('bodem', ONDERDEEL.bodem.p) : '') + (heeft('wiel1') ? g('wiel1', wiel(104, 282, 38, 'wagenwiel')) : '') + (heeft('wiel2') ? g('wiel2', wiel(296, 282, 38, 'wagenwiel')) : '')
    + (heeft('planken') ? g('planken', vorm('M16 176h368v66q-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0-12 14-23 0-11 14-23 0z', w.kleur, '<path d="M10 176h380v9H10z" fill="#fff" opacity=".35"/><path d="M10 228h380v30H10z" opacity=".18"/><path d="M108 170v90M200 170v90M292 170v90" stroke="#000" stroke-width="3" opacity=".18"/>')) : '')
    + ['bloemen', 'slinger'].filter(d => w.versier.includes(d) && heeft('planken')).map(d => g(d, VERSIER[d].p())).join('')
    + (w.slinger ? g('lichtslinger', RANDLAMPEN.map(([x, y], i) => lamp(x, y, Object.values(LICHTEN)[i % 5], i)).join('')) : '') + w.lampen.map(([x, y, k], i) => lamp(x, y, k, i)).join('');
};
const wagenSvg = (w, nieuw) => `<svg class="wagen" viewBox="0 0 460 322" aria-hidden="true" focusable="false"><ellipse cx="204" cy="319" rx="180" ry="6" opacity=".3"/>${wagenDeel(w, nieuw)}</svg>`;
const stoetSvg = w => `<svg viewBox="0 0 680 330" aria-hidden="true" focusable="false"><ellipse cx="340" cy="324" rx="320" ry="7" opacity=".4"/><g class="deint">${wagenDeel(w)}</g><g transform="translate(452 130)">${trekkerDeel()}<path d="M200 102l150 44v44H206z" fill="#fff3b0" opacity=".3"/></g></svg>`;
const VOORBEELD = { delen: Object.keys(ONDERDEEL), figuur: 'clown', kleur: '#7d4bb3', versier: ['ballonnen', 'muziek'], lampen: [], slinger: true };

SPEL.carnaval = s => {
  const w = leesWagen(), af = () => w.delen.length === 5; let stapNu = af() ? 1 : 0, lichtkleur = LICHTEN.Geel, aan = true, t;
  const STAPPEN = [['bouwen', 'Bouwen', 'Zet de wagen in elkaar!'], ['figuur', 'Figuur', 'Kies een groot figuur.'], ['kleur', 'Kleur', 'Welke kleur krijgt de wagen?'], ['versier', 'Versieren', 'Maak de wagen mooi!'], ['licht', 'Lichtjes', 'Tik op de wagen en hang er lampjes aan!']];
  app.innerHTML = kop(s) + `<div class="veld schuurveld"><span class="raam">${svg(100, 100, '<path d="M4 4h92v92H4z" fill="#1d2660"/><path d="M66 20a22 22 0 1 0 14 32 20 20 0 0 1-14-32z" fill="#ffe27a"/><circle cx="26" cy="26" r="2.500" fill="#fff"/><circle cx="30" cy="74" r="2" fill="#fff"/><circle cx="82" cy="76" r="2.500" fill="#fff"/><path d="M4 4h92v92H4zM50 4v92M4 50h92" fill="none" stroke="#3a1f10" stroke-width="8"/>')}</span><span class="peer"></span><span class="hooi">${svg(150, 120, baal(40, 84, 36) + baal(110, 84, 36) + baal(75, 36, 36))}</span><span class="duister"></span>
    <button class="bouwplek" aria-label="De wagen"></button><span class="bouwer">${mens('boer')}<span class="hamer">${svg(60, 90, '<path d="M26 26h9v62h-9z" fill="#c98a3c"/><path d="M6 6h44v22H6z" fill="#7d858b"/><path d="M6 20h44v8H6z" fill="#4b4f54"/>')}</span></span></div>
    <div class="stappen">${STAPPEN.map(([id, naam], i) => `<button data-i="${i}">${naam}</button>`).join('')}</div><div class="bouwrij"></div>`;
  const plek = $('.bouwplek'), rij = $('.bouwrij'), bouwer = $('.bouwer'), veld = $('.veld');
  const teken = nieuw => { plek.innerHTML = wagenSvg(w, nieuw); bewaar('boerderij-wagen', w); veld.classList.toggle('donker', stapNu === 4 && aan); plek.classList.toggle('uit', !aan); };
  const timmer = () => { beweeg(bouwer, 'timmert'); [0, .16, .32].forEach(n => toon(900, 300, .06, 'square', .09, n)); };
  const knop = (html, naam, doe, gekozen) => { const b = document.createElement('button'); b.innerHTML = html; b.setAttribute('aria-label', naam); if (gekozen !== undefined) b.setAttribute('aria-pressed', gekozen); b.onclick = doe; rij.append(b); return b; };
  const verder = (tekst, doe) => { const b = knop(tekst, tekst, doe); b.className = 'verder'; return b; };
  const naar = i => { stapNu = i; toonStap(); zeg(STAPPEN[i][2]); };
  const toonStap = () => {
    const id = STAPPEN[stapNu][0]; rij.innerHTML = ''; rij.className = 'bouwrij ' + id;
    $$('.stappen button').forEach((b, i) => { b.disabled = i > 0 && !af(); b.setAttribute('aria-current', i === stapNu); b.onclick = () => naar(i); });
    $('header p').textContent = STAPPEN[stapNu][2];
    const LOS = { bodem: '<path d="M4 30h92v18H4z" fill="#8a5a30"/><path d="M4 41h92v7H4z" fill="#5b3818"/>', haak: '<path d="M6 34h62v12H6z" fill="#4b4744"/><circle cx="78" cy="40" r="12" fill="none" stroke="#4b4744" stroke-width="9"/>', planken: '<path d="M6 18h88v40q-7 9-15 0-7 9-14 0-8 9-15 0-7 9-15 0-7 9-14 0-8 9-15 0z" fill="#c9a06a"/><path d="M6 18h88v7H6z" fill="#fff" opacity=".35"/>', wiel1: wiel(50, 40, 34, 'wagenwiel'), wiel2: wiel(50, 40, 34, 'wagenwiel') };
    if (id === 'bouwen') {
      for (const d of ['bodem', 'wiel1', 'wiel2', 'haak', 'planken']) {
        const b = knop(svg(100, 80, LOS[d]), ONDERDEEL[d].naam, () => { w.delen.push(d); b.disabled = true; timmer(); teken(d); if (af()) { KLANK.hoera(); zeg('De wagen staat! Nu een figuur erop.'); clearTimeout(t); t = setTimeout(() => { stapNu = 1; toonStap(); }, 1500); } else zeg(ONDERDEEL[d].naam); });
        b.disabled = w.delen.includes(d);
      }
      if (af()) { verder('Nieuwe wagen', () => { Object.assign(w, nieuweWagen()); naar(0); }).classList.add('wit'); verder('Verder', () => naar(1)); }
    } else if (id === 'figuur') {
      for (const [k, f] of Object.entries(FIGUUR)) knop(svg(180, 180, f.p()), f.naam, () => { w.figuur = k; timmer(); teken(k); zeg(f.naam + '!'); toonStap(); }, w.figuur === k);
      verder('Verder', () => naar(2));
    } else if (id === 'kleur') {
      for (const [k, c] of Object.entries(WAGENKLEUR)) knop(`<i style="background:${c}"></i>`, k, () => { w.kleur = c; KLANK.plons(); teken('planken'); zeg(k); toonStap(); }, w.kleur === c);
      verder('Verder', () => naar(3));
    } else if (id === 'versier') {
      const KADER = { vlaggen: '20 20 360 130', ballonnen: '14 24 110 150', muziek: '286 44 92 138', kanon: '38 64 96 116', bloemen: '14 160 130 40', slinger: '14 180 150 50' };
      for (const [k, v] of Object.entries(VERSIER)) knop(`<svg viewBox="${KADER[k]}" aria-hidden="true">${v.p()}</svg>`, v.naam, () => { const weg = w.versier.includes(k); w.versier = weg ? w.versier.filter(d => d !== k) : [...w.versier, k]; if (weg) KLANK.mis(); else { timmer(); zeg(v.naam + '!'); } teken(k); toonStap(); }, w.versier.includes(k));
      verder('Verder', () => naar(4));
    } else {
      for (const [k, c] of Object.entries(LICHTEN)) knop(`<i class="bol" style="--k:${c}"></i>`, k + ' lampje', () => { lichtkleur = c; KLANK.plop(); zeg(k); toonStap(); }, lichtkleur === c);
      knop(svg(100, 60, `<path d="M4 16q46 50 92 0" fill="none" stroke="#2b1a12" stroke-width="4"/>${[[14, 26], [38, 39], [62, 39], [86, 26]].map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="10" fill="${Object.values(LICHTEN)[i]}"/>`).join('')}`), 'Lichtslinger', () => { w.slinger = !w.slinger; aan = true; if (w.slinger) { KLANK.hoera(); zeg('Wat een lichtjes!'); } else KLANK.plop(); teken('lichtslinger'); toonStap(); }, w.slinger);
      if (w.lampen.length) { const b = knop('Wis', 'Haal het laatste lampje weg', () => { w.lampen.pop(); KLANK.mis(); teken(); toonStap(); }); b.classList.add('wis'); }
      verder('Naar de optocht!', () => { clearTimeout(t); optocht(s, w); });
    }
    teken();
  };
  plek.onpointerdown = e => {
    if (stapNu !== 4) { if (stapNu) timmer(); return; }
    const el = plek.querySelector('svg'), m = el.getScreenCTM(); if (!m) return;
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse()), x = Math.round(p.x), y = Math.round(p.y);
    if (x < 8 || x > 392 || y < 4 || y > 300) return;
    const al = w.lampen.findIndex(l => Math.hypot(l[0] - x, l[1] - y) < 9);
    if (al >= 0) { w.lampen.splice(al, 1); KLANK.mis(); } else { if (w.lampen.length >= 90) return zeg('De wagen zit vol lampjes!'); w.lampen.push([x, y, lichtkleur]); toon(600 + Math.random() * 500, 1400, .12, 'sine', .15); }
    aan = true; if (w.lampen.length <= 1) toonStap(); else teken();
  };
  opruimen = () => clearTimeout(t);
  toonStap();
  return STAPPEN[stapNu][2];
};

// De verlichte optocht: houd Rijden ingedrukt, toeter, gooi snoep en zwaai naar het publiek
const optocht = (s, w) => {
  opruimen?.(); app.className = 'spel carnaval stoet';
  const FEESTMUTS = ['#d8321f', '#ffd23f', '#4db8ff', '#5cc659'].map(k => svg(60, 60, `<path d="M10 54L32 4l18 46q-20 9-40 4z" fill="${k}"/><circle cx="32" cy="7" r="7" fill="#fff"/><circle cx="28" cy="36" r="4" fill="#fff"/><circle cx="38" cy="42" r="4" fill="#fff"/>`));
  const WIE = [() => mens('mama', 'juicht'), () => mens('olivier', 'juicht', 'schater'), () => DIER.varken(), () => mens('papa', 'zwaait'), () => mens('chill', 'juicht', 'schater'), () => DIER.kip(), () => DIER.schaap(), () => mens('olivier', 'zwaait'), () => mens('mama', 'zwaait', 'schater'), () => DIER.poes(), () => mens('chill', 'zwaait'), () => mens('papa', 'juicht', 'schater'), () => DIER.geit(), () => mens('olivier', 'juicht')];
  const HUIS = [['#8a4a5e', '#3b2130'], ['#47618f', '#1f2c49'], ['#7a5a3a', '#35230f'], ['#4a7360', '#1c3329']].map(([m, d]) => `<svg viewBox="0 0 200 260" aria-hidden="true"><path d="M14 92h172v168H14z" fill="${m}"/><path d="M140 92h46v168h-46z" opacity=".22"/><path d="M4 96L40 40h20V14h16v26h84l36 56z" fill="${d}"/><path d="M36 118h44v46H36zM120 118h44v46h-44zM120 190h44v40h-44z" fill="#ffd97a"/><path d="M58 118v46M36 140h44M142 118v46M120 140h44M142 190v40M120 210h44" stroke="${d}" stroke-width="5"/><path d="M36 184h44v76H36z" fill="${d}"/><circle cx="72" cy="224" r="4" fill="#ffd23f"/></svg>`);
  app.innerHTML = `<header><h1>De verlichte optocht</h1><p>Houd Rijden ingedrukt en gooi snoep!</p></header><div class="route"><i></i><b>${PLAAT.schuur()}</b></div><div class="veld nachtveld"><span class="sterren"></span><span class="maantje"></span><span class="huizen"></span><span class="straat"></span><span class="publiek"></span><span class="stoetwagen">${stoetSvg(w)}</span><span class="gooi"></span><span class="ballon"></span></div>
    <div class="stuur"><button class="gas">Rijden</button><button class="toet">Toeter</button><button class="snoep">Snoep</button><button class="flits">Lichtjes</button></div>`;
  const veld = $('.veld'), huizen = $('.huizen'), publiek = $('.publiek'), straat = $('.straat'), wagen = $('.stoetwagen'), gooi = $('.gooi'), balk = $('.route i'), merk = $('.route b'), roep = $('.nachtveld > .ballon'), wielen = [...wagen.querySelectorAll('.wiel')], deint = $('.deint');
  merk.innerHTML = MACHINE.trekker();
  const LENGTE = 9.5; // lengte van de route, in wagens
  const huisEl = Array.from({ length: 16 }, (_, i) => { const el = document.createElement('i'); el.innerHTML = HUIS[i % 4]; huizen.append(el); return el; });
  const mensen = Array.from({ length: 26 }, (_, i) => { const el = document.createElement('i'); el.innerHTML = WIE[i % WIE.length]() + `<em>${FEESTMUTS[i % 4]}</em><u>${svg(30, 30, '<path d="M15 27Q0 14 4 6t11 1q7-7 11-1t-11 21z" fill="#ff5c7a"/>')}</u>`; const dier = el.firstElementChild.classList.length === 0; el.className = dier ? 'beest' : ''; publiek.append(el); return { el, x: .75 + i * .37 + (i % 3) * .04, f: i * 1.7, blij: 0, had: false }; });
  let tel2 = 0, x = 0, v = 0, gas = false, klaar = false, snoepjes = [], tik = 0, tijd = 0, stand = 0, praat = 0, tpraat;
  const zegt = tekst => { roep.textContent = tekst; roep.style.display = tekst ? '' : 'none'; praat = 1.2; };
  const zetGas = a => { if (a && !gas && !klaar) KLANK.motor(); gas = a; $('.gas').classList.toggle('in', a); };
  const druk = $('.gas'); druk.onpointerdown = e => { e.preventDefault(); try { druk.setPointerCapture(e.pointerId); } catch { /* geen echte vinger */ } zetGas(true); };
  druk.onpointerup = druk.onpointercancel = () => zetGas(false); druk.oncontextmenu = e => e.preventDefault();
  const toeter = () => { [0, .22].forEach(n => { toon(392, 388, .18, 'sawtooth', .1, n); toon(494, 490, .18, 'sawtooth', .08, n); }); zegt('Toet toet!'); mensen.forEach(m => { if (Math.abs(m.x - x) < .6) m.blij = Math.max(m.blij, .8); }); };
  const strooi = () => {
    if (snoepjes.length > 60) return; KLANK.spring();
    for (let i = 0; i < 9; i++) { const el = document.createElement('i'); el.style.background = Object.values(LICHTEN)[i % 5]; gooi.append(el); snoepjes.push({ el, x: 0, y: .3, vx: (Math.random() - .5) * 1.1, vy: .55 + Math.random() * .4, t: 0 }); }
    mensen.forEach(m => { if (Math.abs(m.x - x) < .55) { m.blij = 2.2; if (!m.had) { m.had = true; m.el.classList.add('hart'); } } }); zegt('Alaaf!');
  };
  const flits = () => { stand = (stand + 1) % 3; wagen.className = 'stoetwagen stand' + stand; KLANK.plop(); };
  $('.toet').onclick = toeter; $('.snoep').onclick = strooi; $('.flits').onclick = flits;
  veld.onpointerdown = e => { e.preventDefault(); strooi(); };
  const los1 = toetsen(['ArrowRight', 'ArrowUp'], () => { if (!gas) zetGas(true); }), los2 = toetsen(['Space'], e => { if (!e.repeat) strooi(); }), los3 = e => { if (['ArrowRight', 'ArrowUp'].includes(e.code)) zetGas(false); };
  addEventListener('keyup', los3);
  // Een eigen hoempamuziekje: bas op de tel, akkoord erna en een wijsje erboven
  const BAS = [131, 196, 131, 196, 175, 131, 196, 131], WIJS = [523, 659, 784, 659, 523, 587, 659, 0, 698, 880, 784, 659, 587, 698, 523, 0];
  const muziek = dt => { tik += dt; if (tik < .24) return; tik = 0; const i = tel2++ % 16, b = BAS[i >> 1]; if (i % 2 === 0) toon(b, b * .97, .18, 'triangle', .16); else { toon(b * 2, b * 2, .09, 'square', .025); toon(b * 2.5, b * 2.5, .09, 'square', .025); } if (WIJS[i]) toon(WIJS[i], WIJS[i], .2, 'square', .035); };
  const einde = () => {
    klaar = true; zetGas(false); feest(); zeg(`Wat een mooie wagen! ${goedzo()}`);
    tpraat = setTimeout(() => {
      opruimen?.(); opruimen = null;
      const d = document.createElement('div'); d.className = 'klaar';
      d.innerHTML = `<span class="prijs">${wagenSvg(w)}</span><p>De mooiste wagen!</p><div><button type="button">Nog een rondje</button><button type="button" class="wit">Wagen verbouwen</button><a href="#spelletjes">Ander spelletje</a></div>`;
      const [a, b] = d.querySelectorAll('button'); a.onclick = () => optocht(s, w); b.onclick = () => { app.className = 'spel carnaval'; zeg(SPEL.carnaval(s)); }; app.append(d); a.focus({ preventScroll: true });
    }, 2600);
  };
  const stop = lus((dt, nu) => {
    tijd += dt; const W = veld.clientWidth, H = veld.clientHeight, br = Math.min(W * .92, H * .72 * 680 / 330), mid = W / 2;
    v += ((gas ? .42 : 0) - v) * Math.min(1, dt * (gas ? 2.2 : 3)); if (!klaar) x = Math.min(LENGTE, x + v * dt);
    if (!klaar && x >= LENGTE) einde();
    balk.style.width = x / LENGTE * 100 + '%'; merk.style.left = x / LENGTE * 100 + '%';
    wagen.style.width = br + 'px'; wagen.style.left = mid - br / 2 + 'px'; wielen.forEach(k => { k.style.transform = `rotate(${x * 700}deg)`; }); deint.setAttribute('transform', `translate(0 ${Math.sin(tijd * 9) * Math.min(1, v * 4) * 1.5})`);
    const hb = br * .42, omloop = hb * 16; huisEl.forEach((h, i) => { h.style.width = hb + 'px'; h.style.transform = `translateX(${((i * hb - x * br * .6) % omloop + omloop) % omloop - hb}px)`; });
    straat.style.backgroundPositionX = -x * br + 'px';
    mensen.forEach((m, i) => {
      const px = mid + (m.x - x) * br, zicht = px > -br * .3 && px < W + br * .3; m.el.style.display = zicht ? '' : 'none'; if (!zicht) return;
      m.blij = Math.max(0, m.blij - dt); const hup = Math.abs(Math.sin(tijd * (m.blij ? 9 : 3.5) + m.f)) * (m.blij ? .05 : .014) * br;
      m.el.style.width = br * (m.el.className.includes('beest') ? .17 : .15) + 'px'; m.el.style.transform = `translate(${px}px,${-hup}px) translateX(-50%)`;
    });
    snoepjes = snoepjes.filter(c => { c.t += dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vy -= 1.3 * dt; if (c.t > 1.3) { c.el.remove(); return false; } c.el.style.transform = `translate(${mid - br * .2 + c.x * br}px,${-c.y * br}px) rotate(${c.t * 500}deg)`; return true; });
    if (praat > 0 && (praat -= dt) <= 0) zegt('');
    if (v > .08 || klaar) muziek(dt);
  });
  zegt(''); zeg('De optocht begint! Houd rijden ingedrukt.');
  opruimen = () => { stop(); los1(); los2(); removeEventListener('keyup', los3); clearTimeout(tpraat); };
};
