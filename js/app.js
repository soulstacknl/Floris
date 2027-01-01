// Pagina's: begin, dieren, trekkers, spelletjes, een weetjespagina per dier/machine en de spellen.
const app = document.getElementById('app');
const huis = document.getElementById('naarhuis'), stilknop = document.getElementById('stilknop');
const $ = s => app.querySelector(s), $$ = s => [...app.querySelectorAll(s)];
let opruimen = null; // stopt een lopend spel als je weggaat
document.title = NAAM ? `De boerderij van ${NAAM}` : 'De boerderij';

const beweeg = (el, klasse) => { el.classList.remove(klasse); void el.offsetWidth; el.classList.add(klasse); el.addEventListener('animationend', () => el.classList.remove(klasse), { once: true }); };
const feest = () => {
  KLANK.hoera();
  const f = document.getElementById('feest'), kleuren = ['#ffd23f', '#d8321f', '#8cc63f', '#fff', '#1f5fc2'];
  f.innerHTML = Array.from({ length: 50 }, (_, i) => `<i style="left:${Math.random() * 100}%;background:${kleuren[i % 5]};animation-delay:${Math.random() * .6}s"></i>`).join('');
  setTimeout(() => { f.innerHTML = ''; }, 3600);
};
const goedzo = () => NAAM ? `Goed zo, ${NAAM}!` : 'Goed zo!';

const thuis = () => {
  app.className = 'thuis';
  app.innerHTML = `
    <div class="lucht"><button class="zon" aria-label="Zon en maan"><span></span></button><i class="wolk a">${PLAAT.wolk()}</i><i class="wolk b">${PLAAT.wolk()}</i></div>
    <h1>${NAAM ? 'De boerderij van <b></b>' : 'De boerderij'}</h1>
    <div class="land">${PLAAT.achter()}</div>
    <button class="ding molen" aria-label="De molen">${PLAAT.molen()}</button>
    <button class="ding schuur" aria-label="De schuur">${PLAAT.schuur()}<span class="gluur">${DIER.varken()}</span></button>
    <button class="ding dpaard" data-dier="paard" aria-label="Het paard">${DIER.paard()}</button>
    <button class="ding dschaap" data-dier="schaap" aria-label="Het schaap">${DIER.schaap()}</button>
    <button class="ding dkoe" data-dier="koe" aria-label="De koe">${DIER.koe()}</button>
    <button class="ding dtrek" aria-label="De trekker">${MACHINE.trekker()}</button>
    <button class="ding dkip" data-dier="kip" aria-label="De kip">${DIER.kip()}</button>
    <button class="ding dboer" aria-label="De boer zwaait">${zwaaiBoer()}</button>
    <div class="borden">
      <a href="#dieren">${DIER.koe()}<span>Dieren</span></a>
      <a href="#trekkers">${MACHINE.trekker()}<span>Trekkers</span></a>
      <a href="#leren"><span class="stapel"><i><b>a</b></i><i><b>3</b></i></span><span>Leren</span></a>
      <a href="#spelletjes">${kaartjes()}<span>Spelletjes</span></a>
    </div>`;
  if (NAAM) $('h1 b').textContent = NAAM;
  $$('[data-dier]').forEach(b => b.onclick = () => { beweeg(b, 'hup'); ballon(b, DIEREN.find(d => d.id === b.dataset.dier)); });
  $('.dboer').onclick = e => { beweeg(e.currentTarget, 'hup'); ballon(e.currentTarget, { geluid: 'Hoi!', zeg: NAAM ? `Hoi! Ik ben boer ${NAAM}!` : 'Hoi! Ik ben de boer!' }); };
  $('.dtrek').onclick = e => { KLANK.motor(); beweeg(e.currentTarget, 'rij'); };
  $('.molen').onclick = e => { KLANK.plop(); beweeg(e.currentTarget, 'snel'); };
  $('.schuur').onclick = e => { const open = e.currentTarget.classList.toggle('open'); KLANK.plop(); if (open) zeg('Knor, knor!'); };
  $('.zon').onclick = () => { const nacht = app.classList.toggle('nacht'); KLANK.plop(); zeg(nacht ? 'Welterusten, dieren!' : 'Goedemorgen, dieren!'); };
};
const ballon = (b, d) => {
  b.querySelector('.ballon')?.remove();
  const s = document.createElement('span'); s.className = 'ballon'; s.textContent = d.geluid; b.append(s);
  setTimeout(() => s.remove(), 1600); zeg(d.zeg);
};
const kaartjes = () => `<span class="stapel"><i>${DIER.poes()}</i><i>${DIER.eend()}</i></span>`;

const lijst = (soort, titel, dingen, plaat) => {
  app.className = 'lijst ' + soort;
  app.innerHTML = `<h1>${titel}</h1><div class="rij">${dingen.map(d => `<a href="#${d.id}">${plaat(d)}<span>${d.naam}</span></a>`).join('')}</div>`;
  zeg(titel);
};
const spelplaat = s => ({ rijden: () => MACHINE.balenpers(), wie: () => `<span class="vraag">${DIER.schaap()}<b>?</b></span>`, memory: kaartjes, eieren: () => `<span class="drie">${PLAAT.ei()}${PLAAT.ei('#e9b98c')}${PLAAT.ei()}</span>`, 
  letter: () => `<span class="proef"><i>k</i>${DIER.kip()}</span>`, maken: () => '<span class="proef"><i>v</i><i>i</i><i>s</i></span>', lees: () => `<span class="proef"><em>vis</em>${PLAAT.vis()}</span>`,
  voeren: () => `<span class="proef">${DIER.varken()}${PLAAT.appel()}</span>`, trein: () => `<span class="proef">${[1, 2].map(n => `<span class="wagon">${PLAAT.wagen()}<b>${n}</b></span>`).join('')}${MACHINE.trekker()}</span>`,
  voetbal: () => `<span class="olithumb">${voetbal()}${olivierStaat()}</span>`,
  sloot: () => `<span class="mik">${voetbal()}<span class="mini">${springBoer(.5, .05)}${trampolineSvg()}</span></span>`,
  tikkertje: () => `<span class="ren">${mens('boer', 'ren1', 'schater')}${mens('olivier', 'ren2', 'schater')}</span>`,
  carnaval: () => wagenSvg(VOORBEELD),
  trampoline: () => `<span class="mini">${springBoer(1, 1)}${trampolineSvg()}</span>`,
  verven: () => `<span style="--kap:#d8321f;--spatbord:#ffd23f;--velg:#8cc63f;--dak:#1f5fc2">${MACHINE.trekker()}</span>` })[s.id]();

const leren = () => {
  app.className = 'lijst leren';
  app.innerHTML = '<h1>Wat gaan we leren?</h1>' + [['lezen', 'Lezen'], ['tellen', 'Tellen']].map(([g, titel]) => `<h2>${titel}</h2><div class="rij">${SPELLEN.filter(s => s.groep === g).map(s => `<a href="#spel-${s.id}">${spelplaat(s)}<span>${s.naam}</span></a>`).join('')}</div>`).join('');
  zeg('Wat gaan we leren?');
};

const weetje = (d, groep, terug) => {
  const i = groep.indexOf(d), dier = groep === DIEREN, naast = n => groep[(i + n + groep.length) % groep.length];
  app.className = 'weet ' + (dier ? 'dier' : 'machine');
  app.style.setProperty('--vlak', d.kleur);
  app.innerHTML = `
    <button class="held" aria-label="Geluid van ${d.naam.toLowerCase()}">${(DIER[d.id] || MACHINE[d.id])()}<span class="ballon">${d.geluid}</span></button>
    <section><h1>${d.naam}</h1>${d.weetjes.map(w => `<button class="feit">${ICOON.geluid}<span>${w}</span></button>`).join('')}</section>
    <div class="blader"><a href="#${naast(-1).id}" aria-label="Vorige">${ICOON.terug}</a><a class="alles" href="#${terug}">${dier ? 'Alle dieren' : 'Alle trekkers'}</a><a href="#${naast(1).id}" aria-label="Volgende">${ICOON.verder}</a></div>`;
  $('.held').onclick = e => { if (dier) { beweeg(e.currentTarget, 'hup'); zeg(d.zeg); } else { KLANK.motor(); beweeg(e.currentTarget, 'tril'); } };
  $$('.feit').forEach(b => b.onclick = () => { $$('.feit').forEach(x => x.classList.toggle('aan', x === b)); zeg(b.textContent, () => b.classList.remove('aan')); if (stil) setTimeout(() => b.classList.remove('aan'), 1500); });
  zeg(d.naam);
};

const toonPagina = () => {
  opruimen?.(); opruimen = null; synth?.cancel(); app.removeAttribute('style');
  const p = location.hash.slice(1) || 'thuis';
  const dier = DIEREN.find(d => d.id === p), machine = MACHINES.find(d => d.id === p), spel = SPELLEN.find(d => 'spel-' + d.id === p);
  if (dier) weetje(dier, DIEREN, 'dieren');
  else if (machine) weetje(machine, MACHINES, 'trekkers');
  else if (spel) { app.className = 'spel ' + spel.id; const vraag = SPEL[spel.id](spel); zeg(`${spel.naam}. ${vraag || spel.uitleg}`); }
  else if (p === 'dieren') lijst('dieren', 'Welk dier kies jij?', DIEREN, d => DIER[d.id]());
  else if (p === 'trekkers') lijst('trekkers', 'Welke trekker kies jij?', MACHINES, d => MACHINE[d.id]());
  else if (p === 'spelletjes') lijst('spelletjes', 'Wat gaan we spelen?', SPELLEN.filter(s => !s.groep).map(s => ({ ...s, id: 'spel-' + s.id, s })), d => spelplaat(d.s));
  else if (p === 'leren') leren();
  else thuis();
  document.body.classList.toggle('begin', app.classList.contains('thuis'));
  huis.setAttribute('href', spel ? (spel.groep ? '#leren' : '#spelletjes') : '#thuis');
  huis.setAttribute('aria-label', spel ? 'Terug' : 'Naar het begin');
  huis.innerHTML = spel ? ICOON.terug : ICOON.huis;
  scrollTo(0, 0);
};
const toonStil = () => { document.body.classList.toggle('stil', stil); stilknop.setAttribute('aria-pressed', stil); stilknop.setAttribute('aria-label', stil ? 'Geluid aan' : 'Geluid uit'); };
stilknop.innerHTML = ICOON.geluid;
stilknop.onclick = () => { stil = !stil; bewaar('boerderij-stil', stil); synth?.cancel(); toonStil(); KLANK.plop(); };
verfToepassen();
toonStil();
addEventListener('hashchange', toonPagina);
toonPagina();
