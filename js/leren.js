// Leren lezen en tellen. Vijf vragen per keer; bij een fout krijg je hulp en probeer je het nog eens.

// Gemeenschappelijk: sterren, volgende vraag en het eindbord.
// 'stel(ronde, goed)' zet een vraag neer en geeft de tekst terug die wordt voorgelezen.
const les = (s, binnen, stel, opnieuw = () => SPEL[s.id](s)) => {
  let ronde = 0, tekst = '';
  app.innerHTML = kop(s) + `<div class="tel">${'<i class="ster"></i>'.repeat(5)}</div>` + binnen;
  const goed = lof => {
    app.classList.add('dicht');
    $$('.tel i')[ronde].classList.add('ja'); ronde++; KLANK.hoera(); zeg(lof);
    const t = setTimeout(() => {
      app.classList.remove('dicht');
      if (ronde < 5) { tekst = stel(ronde, goed); zeg(tekst); } else klaarbord(() => zeg(opnieuw()));
    }, 2600);
    opruimen = () => clearTimeout(t);
  };
  app.classList.remove('dicht');
  tekst = stel(0, goed);
  $$('.herhaal').forEach(b => b.onclick = () => zeg(tekst));
  return tekst;
};
const mis = (b, tekst) => { KLANK.mis(); beweeg(b, 'nee'); zeg(tekst); };
const niveaus = (s, sleutel, opties) => {
  let nu = lees('boerderij-' + sleutel, opties[0]); if (!opties.includes(nu)) nu = opties[0];
  return { nu, html: `<div class="hoeveel">${opties.map(n => `<button data-n="${n}" aria-pressed="${n === nu}">Tot ${n}</button>`).join('')}</div>`,
    koppel: () => $$('.hoeveel button').forEach(b => b.onclick = () => { opruimen?.(); bewaar('boerderij-' + sleutel, +b.dataset.n); zeg(SPEL[s.id](s)); }) };
};
const fotoknop = `<button class="foto herhaal" aria-label="Zeg het nog eens"><span></span>${ICOON.geluid}</button>`;
// Letters die op elkaar lijken staan niet samen in één vraag
const LIJKT = [['v', 'w', 'f'], ['b', 'p', 'd'], ['m', 'n'], ['z', 's'], ['g', 'h']];
const verschilt = (a, b) => a !== b && !LIJKT.some(r => r.includes(a) && r.includes(b));

Object.assign(SPEL, {
  letter(s) {
    const woorden = hussel(WOORDEN).slice(0, 5);
    return les(s, `<div class="stuk">${fotoknop}<div class="vakken"></div></div><div class="cijfers"></div>`, (r, goed) => {
      const w = woorden[r], eerste = w.k[0];
      $('.foto span').innerHTML = w.p();
      $('.vakken').innerHTML = w.k.map((k, i) => `<i class="${i ? 'vol' : ''}">${i ? k : ''}</i>`).join('');
      const keus = [eerste];
      hussel(['k', 'p', 'g', 'b', 'h', 'w', 'm', 'z', 'v', 'r', 't', 'l', 's']).forEach(l => { if (keus.length < 3 && keus.every(k => verschilt(k, l))) keus.push(l); });
      $('.cijfers').innerHTML = hussel(keus).map(l => `<button>${l}</button>`).join('');
      $$('.cijfers button').forEach(b => b.onclick = () => {
        if (b.textContent !== eerste) { mis(b, `Nee, die niet. Luister goed: ${w.woord}.`); b.classList.add('weg'); return; }
        b.classList.add('goed'); const vak = $('.vakken i'); vak.textContent = eerste; vak.className = 'vol nieuw'; goed(`Ja! ${w.woord}!`);
      });
      return `Waar begint ${w.woord} mee?`;
    });
  },

  maken(s) {
    // Korte woordjes eerst; daarna komt er een letter bij die niet past
    const woorden = hussel(WOORDEN).slice(0, 5).sort((a, b) => a.k.length - b.k.length);
    return les(s, `<div class="stuk">${fotoknop}<div class="vakken"></div></div><div class="letters"></div>`, (r, goed) => {
      const w = woorden[r]; let plek = 0;
      $('.foto span').innerHTML = w.p();
      $('.vakken').innerHTML = w.k.map(() => '<i></i>').join('');
      const extra = r > 1 ? hussel(['t', 'l', 'f', 'r', 'u']).filter(l => !w.k.includes(l)).slice(0, 1) : [];
      let steentjes; do steentjes = hussel([...w.k, ...extra]); while (steentjes.join('').startsWith(w.woord));
      $('.letters').innerHTML = steentjes.map(l => `<button>${l}</button>`).join('');
      $$('.letters button').forEach(b => b.onclick = () => {
        if (b.textContent !== w.k[plek]) { mis(b, `Luister goed: ${w.woord}.`); return; }
        const vak = $$('.vakken i')[plek]; vak.textContent = w.k[plek]; vak.className = 'vol nieuw'; b.disabled = true; plek++;
        if (plek === w.k.length) goed(`Goed zo! ${w.woord}!`); else KLANK.plop();
      });
      return `Maak het woord: ${w.woord}.`;
    });
  },

  lees(s) {
    const woorden = hussel(WOORDEN).slice(0, 5);
    return les(s, `<button class="roep"><b></b>${ICOON.geluid}</button><div class="keuze"></div>`, (r, goed) => {
      const w = woorden[r];
      $('.roep b').textContent = w.woord; $('.roep').setAttribute('aria-label', 'Lees het woord voor');
      $('.roep').onclick = () => zeg(w.woord);
      $('.keuze').innerHTML = hussel([w, ...hussel(WOORDEN.filter(x => x !== w)).slice(0, 2)]).map(x => `<button data-id="${x.woord}" aria-label="Plaatje">${x.p()}</button>`).join('');
      $$('.keuze button').forEach(b => b.onclick = () => {
        if (b.dataset.id !== w.woord) { mis(b, `Dat is ${b.dataset.id}. Kijk nog eens naar het woord.`); b.classList.add('weg'); return; }
        b.classList.add('goed'); goed(`Ja! Daar staat ${w.woord}!`);
      });
      return 'Welk plaatje hoort bij dit woord?';
    });
  },

  voeren(s) {
    const n = niveaus(s, 'voeren', [5, 10]), dieren = hussel(DIEREN.filter(d => ['varken', 'paard', 'geit', 'koe', 'schaap'].includes(d.id)));
    let vorig = 0;
    const tekst = les(s, n.html + `<div class="stuk eet"><div class="gast"><span></span><button class="wens herhaal" aria-label="Zeg het nog eens"></button></div><div class="bak" aria-label="De voerbak"></div></div><div class="voorraad"></div><div class="acties"><button class="start">Klaar!</button></div>`, (r, goed) => {
      const d = dieren[r]; let wil; do wil = 1 + Math.floor(Math.random() * n.nu); while (wil === vorig); vorig = wil;
      $('.gast span').innerHTML = DIER[d.id](); $('.wens').innerHTML = `<b>${wil}</b>${PLAAT.appel()}`;
      $('.bak').innerHTML = ''; $('.voorraad').innerHTML = `<button aria-label="Appel">${PLAAT.appel()}</button>`.repeat(n.nu + 2);
      $$('.voorraad button').forEach(b => b.onclick = () => {
        if (app.classList.contains('dicht')) return;
        const erin = b.parentNode === $('.voorraad');
        $(erin ? '.bak' : '.voorraad').append(b); KLANK.plop();
        const aantal = $$('.bak button').length; if (erin) zeg(String(aantal));
      });
      $('.start').onclick = e => {
        if (app.classList.contains('dicht')) return;
        const aantal = $$('.bak button').length;
        if (aantal !== wil) { mis(e.currentTarget, `${aantal ? (aantal === 1 ? 'Er ligt één appel in de bak' : `Er liggen ${aantal} appels in de bak`) : 'De bak is nog leeg'}. ${d.naam} wil er ${wil === 1 ? 'één' : wil}.`); return; }
        beweeg($('.gast span'), 'hup'); goed(`Mjam! ${wil === 1 ? 'Eén appel' : `${wil} appels`}! ${d.zeg}`);
      };
      return `${d.naam} wil ${wil === 1 ? 'één appel' : `${wil} appels`}.`;
    });
    n.koppel();
    return tekst;
  },

  trein(s) {
    const n = niveaus(s, 'trein', [10, 20]);
    const tekst = les(s, n.html + '<div class="trein"></div><div class="cijfers"></div>', (r, goed) => {
      const start = 1 + Math.floor(Math.random() * (n.nu - 3)), leeg = r === 0 ? 3 : Math.floor(Math.random() * 4), mist = start + leeg;
      $('.trein').innerHTML = [0, 1, 2, 3].map(i => `<span class="wagon">${PLAAT.wagen()}<b class="${i === leeg ? 'leeg' : ''}">${i === leeg ? '?' : start + i}</b></span>`).join('') + `<span class="loc">${MACHINE.trekker()}</span>`;
      const rest = hussel([-3, -2, -1, 1, 2, 3].map(v => mist + v).filter(v => v > 0 && v <= n.nu && (v < start || v > start + 3)));
      while (rest.length < 2) rest.push(mist + 4 + rest.length);
      $('.cijfers').innerHTML = [mist, ...rest.slice(0, 2)].sort((a, b) => a - b).map(c => `<button>${c}</button>`).join('');
      $$('.cijfers button').forEach(b => b.onclick = () => {
        if (+b.textContent !== mist) { mis(b, 'Bijna! Tel de wagens nog eens.'); b.classList.add('weg'); return; }
        b.classList.add('goed'); const vak = $('.leeg'); vak.textContent = mist; vak.className = 'nieuw';
        beweeg($('.trein'), 'tril'); goed(`Ja! ${[0, 1, 2, 3].map(i => start + i).join(', ')}!`);
      });
      return 'Welk getal hoort in de lege wagen?';
    });
    n.koppel();
    return tekst;
  }
});
