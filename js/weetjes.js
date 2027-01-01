// Dieren en machines met hun weetjes. Een weetje toevoegen? Zet er gewoon een regel bij.
const DIEREN = [
  { id: 'koe', naam: 'De koe', geluid: 'Boe!', zeg: 'Boeoeoeoe!', kleur: '#8cc63f', weetjes: ['Een koe eet gras en maakt er melk van.', 'Een koe drinkt op een dag bijna een badkuip vol water.', 'Een babykoe heet een kalfje.'] },
  { id: 'varken', naam: 'Het varken', geluid: 'Knor knor!', zeg: 'Knor, knor, knor!', kleur: '#ffd23f', weetjes: ['Een varken rolt in de modder om lekker af te koelen.', 'Een varken kan heel goed ruiken met zijn snuit.', 'Een babyvarken heet een biggetje.'] },
  { id: 'schaap', naam: 'Het schaap', geluid: 'Bèèè!', zeg: 'Bèèèèè!', kleur: '#6fc3ea', weetjes: ['Van de wol van een schaap maak je een warme trui.', 'Een schaap gaat elk jaar naar de kapper. Dat heet scheren.', 'Een babyschaap heet een lammetje.'] },
  { id: 'kip', naam: 'De kip', geluid: 'Tok tok!', zeg: 'Tok, tok, tok, tok!', kleur: '#8cc63f', weetjes: ['Een kip legt bijna elke dag een ei.', 'Een kip neemt een bad in het zand. Zo blijven haar veren schoon.', 'Een babykip heet een kuikentje.'] },
  { id: 'paard', naam: 'Het paard', geluid: 'Hihihi!', zeg: 'Hihihihihi!', kleur: '#ffd23f', weetjes: ['Een paard kan slapen terwijl het staat.', 'Veel paarden dragen schoenen van ijzer. Dat zijn hoefijzers.', 'Een babypaard heet een veulen.'] },
  { id: 'geit', naam: 'De geit', geluid: 'Mèèè!', zeg: 'Mèèèèè!', kleur: '#6fc3ea', weetjes: ['Een geit kan heel goed klimmen.', 'In het oog van een geit zit een liggend streepje.', 'Van geitenmelk kun je kaas maken.'] },
  { id: 'eend', naam: 'De eend', geluid: 'Kwak kwak!', zeg: 'Kwak, kwak, kwak!', kleur: '#ffd23f', weetjes: ['Water glijdt zo van de veren van een eend af.', 'Een eend heeft vliezen tussen zijn tenen. Daarmee zwemt hij snel.', 'Deze eend is een mannetje. Zijn kop is glanzend groen.'] },
  { id: 'poes', naam: 'De poes', geluid: 'Miauw!', zeg: 'Miauw! Miauw!', kleur: '#8cc63f', weetjes: ['De poes vangt muizen in de schuur.', 'Met haar snorharen voelt een poes of ze ergens door past.', 'Een babypoes heet een kitten.'] }
];
const MACHINES = [
  { id: 'trekker', naam: 'De trekker', geluid: 'Broem!', kleur: '#ffd23f', weetjes: ['Een trekker is supersterk. Hij trekt zware dingen over het land.', 'Door de grote, brede wielen zakt hij niet weg in de modder.', 'Een achterwiel kan groter zijn dan een groot mens!'] },
  { id: 'ploeg', naam: 'De ploeg', geluid: 'Broem!', kleur: '#8cc63f', weetjes: ['Een ploeg keert de aarde om, zodat er weer iets kan groeien.', 'Vogels vliegen achter de ploeg aan. Ze zoeken wormen!', 'De strepen die een ploeg maakt heten voren.'] },
  { id: 'kiepwagen', naam: 'De kiepwagen', geluid: 'Broem!', kleur: '#6fc3ea', weetjes: ['In een kiepwagen passen heel veel aardappels.', 'De bak gaat schuin omhoog. Dan rolt alles eruit!', 'Een kiepwagen heeft geen motor. De trekker trekt hem.'] },
  { id: 'balenpers', naam: 'De balenpers', geluid: 'Broem!', kleur: '#8cc63f', weetjes: ['Een balenpers rolt hooi op tot een grote ronde baal.', 'Hooi is gedroogd gras. Koeien eten het in de winter.', 'Zo’n baal kan net zo zwaar zijn als een pony.'] },
  { id: 'giertank', naam: 'De giertank', geluid: 'Broem!', kleur: '#ffd23f', weetjes: ['In een giertank zit poep en plas van de koeien. Bah!', 'De boer brengt de mest naar het land.', 'Van mest groeit het gras extra goed.'] },
  { id: 'maaidorser', naam: 'De maaidorser', geluid: 'Broem!', kleur: '#6fc3ea', weetjes: ['Een maaidorser knipt het graan en haalt de korrels eruit.', 'Van die korrels maakt de bakker brood.', 'De draaiende haspel duwt het graan naar binnen.'] }
];
const SPELLEN = [
  { id: 'rijden', naam: 'Trekker rijden', uitleg: 'Tik om te springen. Pak de balen en de appels!' },
  { id: 'wie', naam: 'Wie zegt dat?', uitleg: 'Luister goed. Welk dier hoor je?' },
  { id: 'memory', naam: 'Zoek twee dezelfde', uitleg: 'Draai twee kaartjes om. Zijn ze hetzelfde?' },
  { id: 'eieren', groep: 'tellen', naam: 'Eieren tellen', uitleg: 'Hoeveel eieren zie je?' },
  { id: 'verven', naam: 'Trekker verven', uitleg: 'Kies een kleur en tik op de trekker.' },
  { id: 'trampoline', naam: 'Trampoline springen', uitleg: 'Druk heel vaak! Dan springt hij steeds hoger.' },
  { id: 'voetbal', naam: 'Voetballen', uitleg: `Tik op ${NAAM_BROERTJE || 'je broertje'} en schiet de bal!` },
  { id: 'sloot', naam: 'In de sloot!', uitleg: `Mik op ${NAAM || 'de boer'}, maar mik hoog! De bal zakt.` },
  { id: 'tikkertje', naam: 'Tikkertje', uitleg: `${NAAM || 'De boer'} rent naar je vinger. Tik iedereen!` },
  { id: 'carnaval', naam: 'Carnavalswagen', uitleg: 'Bouw een wagen met lichtjes!' },
  { id: 'letter', groep: 'lezen', naam: 'Eerste letter', uitleg: 'Met welke letter begint het woord?' },
  { id: 'maken', groep: 'lezen', naam: 'Woordjes maken', uitleg: 'Tik de letters aan, van voor naar achter.' },
  { id: 'lees', groep: 'lezen', naam: 'Lees en kies', uitleg: 'Lees het woord. Welk plaatje hoort erbij?' },
  { id: 'voeren', groep: 'tellen', naam: 'Dieren voeren', uitleg: 'Geef het dier genoeg appels.' },
  { id: 'trein', groep: 'tellen', naam: 'Getallentrein', uitleg: 'Welk getal hoort in de lege wagen?' }
];
// Woordjes om te leren lezen. Elk stukje is één klank, dus 'oe' en 'ei' blijven bij elkaar.
const WOORDEN = [
  { k: ['k', 'i', 'p'], p: () => DIER.kip() }, { k: ['k', 'oe'], p: () => DIER.koe() }, { k: ['p', 'oe', 's'], p: () => DIER.poes() },
  { k: ['g', 'ei', 't'], p: () => DIER.geit() }, { k: ['b', 'oe', 'r'], p: () => zwaaiBoer() }, { k: ['h', 'e', 'k'], p: () => PLAAT.hek() },
  { k: ['w', 'ie', 'l'], p: () => svg(120, 120, wiel(60, 60, 54, 'wagenwiel')) }, { k: ['b', 'oo', 'm'], p: () => PLAAT.boom() }, { k: ['m', 'aa', 'n'], p: () => PLAAT.maan() },
  { k: ['z', 'o', 'n'], p: () => PLAAT.zon() }, { k: ['v', 'i', 's'], p: () => PLAAT.vis() }, { k: ['k', 'aa', 's'], p: () => PLAAT.kaas() },
  { k: ['p', 'ee', 'r'], p: () => PLAAT.peer() }, { k: ['m', 'ui', 's'], p: () => PLAAT.muis() }, { k: ['b', 'a', 'l'], p: () => PLAAT.bal() }
].map(w => ({ ...w, woord: w.k.join('') }));
