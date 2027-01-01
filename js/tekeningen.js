// Alle plaatjes: zelf getekende SVG's. Elke functie geeft een stukje HTML terug.
let teller = 0;
const uid = () => 'k' + ++teller;
const svg = (w, h, inhoud) => `<svg viewBox="0 0 ${w} ${h}" aria-hidden="true" focusable="false">${inhoud}</svg>`;
const oog = (x, y, r = 5) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#22160f"/><circle cx="${x - r * .3}" cy="${y - r * .35}" r="${r * .36}" fill="#fff"/>`;
const poot = (x, y, w, h, kleur, hoef) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${w * .3}" fill="${kleur}"/><path d="M${x} ${y + h - 10}h${w}v6q0 4-4 4h${-(w - 8)}q-4 0-4-4z" fill="${hoef}"/>`;
// Een vorm met iets erbinnen geknipt (vlekken, schaduw)
const vorm = (d, kleur, binnen) => { const i = uid(); return `<clipPath id="${i}"><path d="${d}"/></clipPath><path d="${d}" fill="${kleur}"/><g clip-path="url(#${i})">${binnen}</g>`; };
const schaduw = (cx, rx) => `<ellipse cx="${cx}" cy="172" rx="${rx}" ry="7" fill="#1d3a12" opacity=".22"/>`;

const DIER = {
  koe: () => svg(210, 180, schaduw(112, 84) +
    `<path d="M184 66q16 14 10 46" fill="none" stroke="#f3ece0" stroke-width="6" stroke-linecap="round"/><path d="M188 106q12 2 10 20-10 2-14-4z" fill="#2b2523"/>` +
    poot(84, 112, 18, 58, '#cfc6b8', '#2b2523') + poot(150, 112, 18, 58, '#cfc6b8', '#2b2523') +
    `<path d="M126 122h30q0 18-15 18t-15-18z" fill="#f2a3a0"/><path d="M133 136v9M147 136v9" stroke="#e58884" stroke-width="5" stroke-linecap="round"/>` +
    vorm('M62 66q2-22 28-22h72q26 0 26 26v36q0 24-26 24H86q-24 0-24-24z', '#fffaf0', `<path d="M104 36q34 2 32 26t-26 22-26-20 20-28zM170 60q26-4 26 24t-22 22-20-22 16-24zM76 110q18-6 22 8t-14 18-20-8z" fill="#2b2523"/><path d="M50 116q70 14 144-10v40H50z" fill="#5a3b2a" opacity=".18"/>`) +
    poot(68, 116, 19, 54, '#fffaf0', '#2b2523') + poot(166, 114, 19, 56, '#fffaf0', '#2b2523') +
    `<g class="kop"><path d="M26 36q-8-12-2-20 4 12 14 14zM74 36q8-12 2-20-4 12-14 14z" fill="#e9d3a4"/><path d="M24 44Q4 34 2 48q8 14 24 8zM76 44q20-10 22 4-8 14-24 8z" fill="#2b2523"/>` +
    vorm('M22 48q0-20 28-20t28 20l-4 40q-4 20-24 20t-24-20z', '#fffaf0', `<path d="M56 20h30v52H70q-14-10-14-26z" fill="#2b2523"/>`) +
    `<ellipse cx="50" cy="90" rx="27" ry="18" fill="#f4b0aa"/><ellipse cx="41" cy="87" rx="4" ry="5" fill="#a8615f"/><ellipse cx="59" cy="87" rx="4" ry="5" fill="#a8615f"/><path d="M40 98q10 6 20 0" fill="none" stroke="#a8615f" stroke-width="3" stroke-linecap="round"/>${oog(38, 60)}<circle cx="64" cy="60" r="7" fill="#fff"/>${oog(64, 60)}</g>`),

  varken: () => svg(210, 180, schaduw(112, 80) +
    `<path d="M186 84q16-10 12 4t-12 4 14 8" fill="none" stroke="#e58a92" stroke-width="6" stroke-linecap="round"/>` +
    poot(86, 126, 20, 44, '#dd8790', '#7c3f48') + poot(148, 126, 20, 44, '#dd8790', '#7c3f48') +
    vorm('M50 96q0-52 70-52t70 52-70 50-70-50z', '#f7aeb2', `<path d="M40 112q80 30 158-14v60H40z" fill="#b8505e" opacity=".22"/><ellipse cx="120" cy="54" rx="46" ry="8" fill="#fff" opacity=".28"/>`) +
    poot(66, 128, 21, 42, '#f7aeb2', '#7c3f48') + poot(164, 126, 20, 44, '#f7aeb2', '#7c3f48') +
    `<g class="kop"><path d="M22 58Q14 30 30 28q16 4 20 22zM88 58q8-28-8-30-16 4-20 22z" fill="#e58a92"/><ellipse cx="55" cy="82" rx="41" ry="38" fill="#fbbfc1"/><ellipse cx="53" cy="94" rx="21" ry="16" fill="#ee929a"/><ellipse cx="46" cy="94" rx="4" ry="6" fill="#8c3f4b"/><ellipse cx="60" cy="94" rx="4" ry="6" fill="#8c3f4b"/><path d="M40 112q14 8 28-2" fill="none" stroke="#8c3f4b" stroke-width="3.5" stroke-linecap="round"/>${oog(36, 70)}${oog(72, 70)}</g>`),

  schaap: () => svg(210, 180, schaduw(114, 74) +
    [88, 146].map(x => poot(x, 124, 14, 46, '#33292a', '#191314')).join('') + [72, 162].map(x => poot(x, 124, 15, 46, '#4a3c3c', '#191314')).join('') +
    `<g fill="#e3d8c6"><circle cx="76" cy="112" r="25"/><circle cx="110" cy="120" r="27"/><circle cx="146" cy="118" r="26"/><circle cx="172" cy="100" r="22"/></g><g fill="#fffaf0"><circle cx="78" cy="82" r="29"/><circle cx="108" cy="66" r="29"/><circle cx="142" cy="66" r="29"/><circle cx="170" cy="84" r="25"/><circle cx="112" cy="98" r="33"/><circle cx="146" cy="96" r="28"/></g><path d="M100 74q10-10 20 0M134 90q10-10 20 0M100 106q10-10 20 0M144 60q8-8 16 0" fill="none" stroke="#d6c8b2" stroke-width="4" stroke-linecap="round"/>` +
    `<g class="kop"><path d="M24 72Q0 66 4 82q10 10 24 2zM76 72q24-6 20 10-10 10-24 2z" fill="#33292a"/><path d="M24 74q0-22 26-22t26 22l-6 34q-4 16-20 16t-20-16z" fill="#4a3c3c"/><g fill="#fffaf0"><circle cx="34" cy="54" r="13"/><circle cx="50" cy="46" r="15"/><circle cx="66" cy="54" r="13"/></g><circle cx="38" cy="80" r="8" fill="#fff"/><circle cx="62" cy="80" r="8" fill="#fff"/>${oog(39, 81)}${oog(61, 81)}<path d="M45 104l5 5 5-5M42 114q8 5 16 0" fill="none" stroke="#e9b7a6" stroke-width="3" stroke-linecap="round"/></g>`),

  kip: () => svg(210, 180, schaduw(108, 52) +
    `<path d="M96 136v28m-12 6l12-8 12 8M124 136v28m-12 6l12-8 12 8" fill="none" stroke="#ef9420" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>` +
    `<path d="M146 92q14-52 44-46-4 10 4 16 6 8-4 16 4 12-10 18-8 20-30 18z" fill="#8c3f1c"/>` +
    vorm('M52 60q0-28 26-28t30 30q22 16 60 18 4 62-56 64-60-2-60-56z', '#c9642b', `<path d="M40 122q70 18 134-18v50H40z" fill="#5d2410" opacity=".3"/><path d="M44 24h70v44q-34 20-70 0z" fill="#e58a45"/>`) +
    `<path d="M92 92q30-10 58 0-6 34-34 32-22-4-24-32z" fill="#a34c1f"/><path d="M106 104q8 8 18 6M122 100q8 6 16 2" fill="none" stroke="#7a3413" stroke-width="4" stroke-linecap="round"/>` +
    `<g class="kop"><path d="M62 36q-10-16 4-18 4-14 14-4 14-6 12 8 12 4 2 16z" fill="#d8261c"/><path d="M54 56L32 66l22 8z" fill="#f6b21c"/><path d="M54 74q-8 18 4 18t4-16z" fill="#d8261c"/>${oog(68, 56, 6)}</g>`),

  paard: () => svg(210, 180, schaduw(120, 76) +
    `<path d="M186 70q22 16 14 66-16-6-20-50z" fill="#3b2114"/>` +
    poot(98, 108, 15, 62, '#7c431f', '#23140c') + poot(156, 108, 15, 62, '#7c431f', '#23140c') +
    vorm('M46 24q22-6 34 14l18 26h68q26 2 26 28 0 34-30 34h-58q-28 0-32-30l-10-30q-20 0-22-14z', '#a9602c', `<path d="M70 108q70 14 126-14v50H70z" fill="#4c230c" opacity=".3"/>`) +
    poot(82, 110, 16, 60, '#a9602c', '#23140c') + poot(172, 106, 16, 64, '#a9602c', '#23140c') +
    `<path d="M56 16q22-8 36 14t22 38q-18 2-24-14-14-6-16-20-14-4-18-18z" fill="#3b2114"/>` +
    `<g class="kop"><path d="M52 26l2-20 14 16z" fill="#7c431f"/><path d="M40 28q18-12 32 2 6 14-2 26L36 90Q24 98 12 88q-8-10 2-22z" fill="#b96d35"/><path d="M14 66q10-2 22 24Q24 98 12 88q-8-10 2-22z" fill="#e5b98f"/><path d="M48 24l-22 32 10 4 20-28z" fill="#fffaf0"/><ellipse cx="16" cy="78" rx="3" ry="4" fill="#5b2f17"/>${oog(52, 44)}<path d="M18 90q8 0 12-6" fill="none" stroke="#5b2f17" stroke-width="3" stroke-linecap="round"/><path d="M56 14q-14 4-12 22 10-4 18-16z" fill="#3b2114"/></g>`),

  geit: () => svg(210, 180, schaduw(118, 70) +
    `<path d="M178 70q10-22 20-18 2 16-12 30z" fill="#d9d0c2"/>` +
    poot(94, 112, 13, 58, '#b9ae9e', '#3a302b') + poot(150, 112, 13, 58, '#b9ae9e', '#3a302b') +
    vorm('M66 62h96q24 2 24 28 0 34-30 34H92q-28 0-30-34z', '#ece4d8', `<path d="M130 50h70v84h-44q-32-30-26-84z" fill="#a27a55"/><path d="M50 108q70 14 140-10v40H50z" fill="#5a3b2a" opacity=".2"/>`) +
    poot(76, 112, 14, 58, '#ece4d8', '#3a302b') + poot(166, 110, 14, 60, '#a27a55', '#3a302b') +
    `<g class="kop"><path d="M40 36Q38 8 62 4q-10 12-8 32zM62 36q2-24 26-24-14 8-14 28z" fill="#6d5b4c"/><path d="M34 54Q10 52 8 66q14 10 30 0zM76 54q24-2 26 12-14 10-30 0z" fill="#c9bfae"/><path d="M32 52q2-18 24-18t24 18l-8 40q-4 14-16 14t-16-14z" fill="#f7f1e7"/><path d="M48 104q8 6 16 0l-6 26z" fill="#c9bfae"/><g><ellipse cx="44" cy="62" rx="8" ry="7" fill="#f3c33a"/><ellipse cx="68" cy="62" rx="8" ry="7" fill="#f3c33a"/><rect x="38.500" y="59.500" width="11" height="5" rx="2" fill="#22160f"/><rect x="62.500" y="59.500" width="11" height="5" rx="2" fill="#22160f"/></g><path d="M50 86l6 5 6-5M48 96q8 5 16 0" fill="none" stroke="#a8615f" stroke-width="3" stroke-linecap="round"/></g>`),

  eend: () => svg(210, 180, schaduw(112, 56) +
    `<path d="M104 142v22M130 142v22" stroke="#ef8420" stroke-width="7"/><path d="M106 160l-28 10h32zM132 160l-28 10h32z" fill="#ef8420"/>` +
    vorm('M58 104q30-14 56-12 38 4 72-26 14 78-64 80-60 2-64-42z', '#b8aa98', `<path d="M40 86h50q8 40-6 66H40z" fill="#7b4428"/><path d="M50 128q70 20 140-26v60H50z" fill="#3d2a1d" opacity=".25"/><path d="M168 60h30v50h-26z" fill="#2b2523"/>`) +
    `<path d="M98 104q34-6 58 2-8 28-34 26-20-4-24-28z" fill="#8d7c69"/><path d="M116 122l28-6-6 10-18 4z" fill="#2f62c9"/>` +
    `<g class="kop"><path d="M52 60q0-32 32-32t30 32q-2 14-8 22l-2 20q-22 10-44-2z" fill="#1f7a4b"/><path d="M60 94q22 10 45 0l-1 9q-22 8-44 0z" fill="#fffaf0"/><path d="M58 52Q30 52 18 66q18 14 42 6z" fill="#f6b21c"/><path d="M22 66q18 2 34-2" fill="none" stroke="#b8730c" stroke-width="3" stroke-linecap="round"/><path d="M64 38q14-10 30-4" fill="none" stroke="#5fc08a" stroke-width="5" stroke-linecap="round"/>${oog(76, 54, 6)}</g>`),

  poes: () => svg(210, 180, schaduw(110, 62) +
    `<path d="M156 150q44 6 36-36-4-20-16-14" fill="none" stroke="#e58a2f" stroke-width="15" stroke-linecap="round"/><path d="M190 122l-14 4M190 140l-12-6" stroke="#a9540f" stroke-width="6"/>` +
    vorm('M66 170q-6-70 34-78 62-4 66 78z', '#f39a3a', `<path d="M150 104l-22 12M160 126l-26 6M166 148l-28 2" stroke="#b85f14" stroke-width="8" stroke-linecap="round"/><path d="M80 100q34 10 24 80H70z" fill="#fff4e0"/><path d="M50 158q60 8 130-14v40H50z" fill="#7a3408" opacity=".2"/>`) +
    `<rect x="70" y="124" width="18" height="48" rx="9" fill="#f7ab52"/><rect x="94" y="124" width="18" height="48" rx="9" fill="#f7ab52"/><ellipse cx="78" cy="168" rx="12" ry="7" fill="#fff4e0"/><ellipse cx="104" cy="168" rx="12" ry="7" fill="#fff4e0"/>` +
    `<g class="kop"><path d="M46 52L44 10l32 22zM128 52l2-42-32 22z" fill="#e58a2f"/><path d="M52 40l-2-18 16 12zM122 40l2-18-16 12z" fill="#f4b0aa"/><ellipse cx="87" cy="66" rx="45" ry="39" fill="#f7ab52"/><path d="M87 28v16M72 30l4 13M102 30l-4 13" stroke="#b85f14" stroke-width="7" stroke-linecap="round"/><ellipse cx="87" cy="84" rx="23" ry="16" fill="#fff4e0"/><path d="M81 74h12l-6 7z" fill="#d9636b"/><path d="M87 81q-2 9-11 7M87 81q2 9 11 7" fill="none" stroke="#7a3408" stroke-width="3" stroke-linecap="round"/><path d="M58 80l-26-4M58 88l-26 5M116 80l26-4M116 88l26 5" stroke="#7a3408" stroke-width="2.500" stroke-linecap="round"/>${oog(68, 62, 7)}${oog(106, 62, 7)}</g>`)
};

// ---- Machines ----
const wiel = (x, y, r, deel = 'velg', kleur = '#f7c325') => `<g class="wiel"><circle cx="${x}" cy="${y}" r="${r - 3}" fill="#2a2726" stroke="#2a2726" stroke-width="6" stroke-dasharray="${r * .2} ${r * .13}"/><circle cx="${x}" cy="${y}" r="${r - 4}" fill="#35312f"/><circle cx="${x}" cy="${y}" r="${r * .62}" fill="#1c1a19"/><circle data-deel="${deel}" cx="${x}" cy="${y}" r="${r * .56}" style="fill:var(--${deel},${kleur})"/><circle cx="${x}" cy="${y}" r="${r * .4}" fill="#000" opacity=".16" pointer-events="none"/>${[0, 72, 144, 216, 288].map(a => `<circle cx="${x}" cy="${y - r * .28}" r="${r * .065}" fill="#fff8e0" transform="rotate(${a} ${x} ${y})" pointer-events="none"/>`).join('')}<circle cx="${x}" cy="${y}" r="${r * .14}" fill="#fff8e0" pointer-events="none"/></g>`;
// Het hoofd van de boer: warrig lichtbruin haar, blauwgrijze ogen, blosjes en een brede lach
const boerGezicht = `<ellipse cx="17" cy="56" rx="6" ry="9" fill="#e9ad86"/><ellipse cx="83" cy="56" rx="6" ry="9" fill="#e9ad86"/>
  <path d="M18 46q0-30 32-30t32 30v12q0 32-32 34-32-2-32-34z" fill="#f8cfae"/><path d="M82 46v12q0 32-32 34-8 0-15-4 34 0 38-44z" fill="#d98f68" opacity=".25"/>
  <ellipse cx="28" cy="67" rx="8" ry="6" fill="#f0897f" opacity=".5"/><ellipse cx="72" cy="67" rx="8" ry="6" fill="#f0897f" opacity=".5"/>
  <path d="M46 62q4 5 9 0" fill="none" stroke="#d08a62" stroke-width="3" stroke-linecap="round"/>`;
const boerHaar = `<path d="M14 56Q6 34 16 22q4-10 14-12l-2-6 12 4q8-8 18-4l10 0-3 5q14 3 17 14 8 12 3 33l-6-4-1-12-8 4-3-7-9 8-5-7-9 9-6-7-8 9-5-6-6 6z" fill="#9a7048"/>
  <path d="M20 34q2-16 16-20M34 38q0-14 12-22M50 38q4-10 2-22M66 38q2-12-6-22M77 36q0-10-6-16" fill="none" stroke="#c79a68" stroke-width="3.500" stroke-linecap="round"/>`;
const boerHoofd = () => `${boerGezicht}
  ${[36, 64].map(x => `<ellipse cx="${x}" cy="54" rx="7.500" ry="7" fill="#fff"/><circle cx="${x}" cy="54" r="5.200" fill="#6f9bb0"/><circle cx="${x}" cy="54" r="2.800" fill="#22160f"/><circle cx="${x - 2}" cy="52" r="1.600" fill="#fff"/>`).join('')}
  <path d="M32 70q18 7 36 0-3 15-18 15T32 70z" fill="#a83a3a"/><path d="M35 71.500q15 5 30 0l-2 5q-13 4-26 0z" fill="#fff"/>
  ${boerHaar}`;
const boer = `<g pointer-events="none"><path d="M56 90q0-22 24-22t24 22z" fill="#26262b"/><path d="M68 90V74M92 90V74" stroke="#2f62b5" stroke-width="7"/><g transform="translate(52.500 26) scale(.52)">${boerHoofd()}</g></g>`;
const broekspijpen = `<path d="M46 180h70v32H84l-3-28-4 28H45z" fill="#2f62b5"/><path d="M101 180h14l1 32h-14z" fill="#16336a" opacity=".35"/>`;
const boerLijf = `<path d="M42 124q2-18 22-18h32q20 0 22 18l-3 50H46z" fill="#26262b"/><path d="M66 106q14 12 28 0l-4 -8H70z" fill="#f8cfae"/>
  <path d="M46 156h69l1 36H45z" fill="#2f62b5"/><path d="M56 128h49v32H56z" fill="#3a72cb"/><path d="M58 130l-6-20M103 130l6-20" stroke="#2f62b5" stroke-width="9" stroke-linecap="round"/><path d="M98 128h7v28h10v36h-13z" fill="#16336a" opacity=".35"/><path d="M68 140h25v13q-12 7-25 0z" fill="#2f62b5"/><circle cx="59" cy="132" r="4" fill="#ffd23f"/><circle cx="102" cy="132" r="4" fill="#ffd23f"/><circle cx="80.500" cy="120" r="2.500" fill="#e9e2d6"/>`;
// De hele boer, die zwaait
const zwaaiBoer = () => svg(170, 250, `<ellipse cx="80" cy="240" rx="52" ry="8" fill="#1d3a12" opacity=".25"/>
  <path d="M50 206h27v30H42q-2-12 8-14zM84 206h27v16q10 2 8 14H84z" fill="#3f7d3a"/><path d="M42 232h35v6H42zM84 232h35v6H84z" fill="#24501f"/>
  <path d="M46 118q-18 10-20 44" fill="none" stroke="#26262b" stroke-width="19" stroke-linecap="round"/><circle cx="26" cy="172" r="10" fill="#f8cfae"/>
  <g class="zwaai"><path d="M112 120q24-4 32-38" fill="none" stroke="#26262b" stroke-width="19" stroke-linecap="round"/><path d="M137 66l-5-13M144 63v-16M151 64l5-14M136 73l-10-5" stroke="#f8cfae" stroke-width="7" stroke-linecap="round"/><circle cx="145" cy="70" r="11" fill="#f8cfae"/></g>
  ${broekspijpen}${boerLijf}
  <g class="kop" transform="translate(27 2) scale(1.07)">${boerHoofd()}</g>`);
// De trekker rijdt naar rechts; grond op y = 190
const trekkerDeel = () => `<g class="trekker">
  <rect x="148" y="30" width="9" height="50" rx="3" fill="#4b4744"/><path d="M146 30q0-8 14-10v12h-14z" fill="#35312f"/>
  <path d="M46 28h66l10 62H42z" fill="#cfeaf5"/>${boer}<path d="M96 28h16l10 62h-12z" fill="#fff" opacity=".5" pointer-events="none"/>
  <path d="M46 26v66M113 26l10 66" stroke="#35312f" stroke-width="6" stroke-linecap="round"/>
  <path data-deel="dak" d="M36 26q0-14 14-14h60q12 0 14 14z" style="fill:var(--dak,#fff8ea)"/>
  <path d="M60 128h140v22H60z" fill="#4b4744"/>
  <path data-deel="kap" d="M108 78h72q28 2 30 26v32h-102z" style="fill:var(--kap,#1f5fc2)"/>
  <g pointer-events="none"><path d="M108 78h72q14 1 21 8h-93z" fill="#fff" opacity=".28"/><path d="M108 118h102v18H108z" fill="#000" opacity=".2"/><path d="M130 98h36M130 106h36M130 114h36" stroke="#000" stroke-width="4" opacity=".35" stroke-linecap="round"/><path d="M196 94h14v32h-14z" fill="#2a2726"/><circle cx="203" cy="102" r="6" fill="#fff3b0"/></g>
  <path data-deel="spatbord" d="M6 122q6-48 62-48 44 0 50 46l-14 2q-8-30-38-30-38 0-46 32z" style="fill:var(--spatbord,#1f5fc2)"/>
  ${wiel(66, 136, 54)}${wiel(178, 157, 33)}</g>`;
const grond = (cx, rx) => `<ellipse cx="${cx}" cy="191" rx="${rx}" ry="7" fill="#3a2410" opacity=".25"/>`;
const metTrekker = (b, werktuig) => svg(b + 220, 200, grond((b + 220) / 2, (b + 200) / 2) + werktuig + `<g transform="translate(${b} 0)">${trekkerDeel()}</g>`);
const baal = (x, y, r) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#e2ae35"/><path d="M${x} ${y - r}a${r} ${r} 0 0 1 0 ${2 * r}a${r * 1.3} ${r * 1.3} 0 0 0 0-${2 * r}" fill="#a8741a" opacity=".5"/><path d="M${x} ${y}m-4 0a5 5 0 1 1 6 5a${r * .4} ${r * .4} 0 1 1 ${r * .3}-${r * .5}a${r * .65} ${r * .65} 0 1 1-${r * .9} ${r * .3}" fill="none" stroke="#a8741a" stroke-width="${r * .1}" stroke-linecap="round"/>`;

const MACHINE = {
  trekker: () => svg(220, 200, grond(112, 104) + trekkerDeel()),
  ploeg: () => metTrekker(170, `<path d="M20 112h170v12H20z" fill="#d8321f"/><path d="M20 124h170v4H20z" fill="#8f1d10"/>${[24, 72, 120].map(x => `<path d="M${x + 14} 122h12l4 34h-14z" fill="#8f1d10"/><path d="M${x} 188q4-34 34-38l14 6q-12 30-36 34z" fill="#c9ced2"/><path d="M${x} 188q14-4 48-32-12 30-36 34z" fill="#7d858b"/>`).join('')}<path d="M0 196q10-16 24-6 12-14 26-2 12-14 26-2 12-14 26-2 12-12 26 0 10-8 20 4v6H0z" fill="#6b3f1f"/>`),
  kiepwagen: () => metTrekker(180, `<path d="M120 142h82v9h-82z" fill="#4b4744"/><path d="M22 140h134v12H22z" fill="#4b4744"/><path d="M28 70q14-22 30-12 14-20 32-4 20-14 34 4 18-6 26 14z" fill="#c98a3c"/>${[[48, 62], [74, 54], [100, 60], [126, 60], [62, 70], [88, 68], [114, 70]].map(([x, y]) => `<ellipse cx="${x}" cy="${y}" rx="11" ry="9" fill="#e0ab62"/>`).join('')}<path d="M8 68h164l-12 74H20z" fill="#2f9147"/><path d="M12 92h156M16 116h148" stroke="#1d6a30" stroke-width="5"/><path d="M50 68v74M90 68v74M130 68v74" stroke="#1d6a30" stroke-width="6"/><path d="M8 68h164v8H8z" fill="#5dbb72"/>${wiel(62, 162, 28, 'wagenwiel')}${wiel(120, 162, 28, 'wagenwiel')}`),
  balenpers: () => metTrekker(200, `<path d="M140 138h80v9h-80z" fill="#4b4744"/>${baal(28, 162, 28)}<path d="M66 148V82q0-42 44-42 48 0 54 46v62z" fill="#d8321f"/><path d="M66 126h98v22H66z" fill="#000" opacity=".2"/><path d="M80 78q4-26 30-26 32 0 38 32" fill="none" stroke="#f58a75" stroke-width="7" stroke-linecap="round"/>${baal(112, 100, 27)}<path d="M150 148l26 34M140 150l22 36" stroke="#f7c325" stroke-width="6" stroke-linecap="round"/>${wiel(108, 160, 30, 'wagenwiel')}`),
  giertank: () => metTrekker(200, `<path d="M130 138h90v9h-90z" fill="#4b4744"/><path d="M6 122l16-10v16z" fill="#4b4744"/>${vorm('M20 96q0-40 40-40h86q40 0 40 40t-40 42H60q-40-2-40-42z', '#eceff0', `<path d="M10 104h190v40H10z" fill="#5c6a70" opacity=".35"/><path d="M58 50h12v96H58zM136 50h12v96h-12z" fill="#2f9147"/>`)}<rect x="92" y="44" width="26" height="14" rx="4" fill="#4b4744"/><path d="M50 70h100" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity=".8"/><path d="M8 124q-10 24-6 62h30q-2-40-20-62z" fill="#7a4a22"/><circle cx="8" cy="150" r="5" fill="#5b3414"/><circle cx="20" cy="170" r="6" fill="#5b3414"/>${wiel(76, 158, 32, 'wagenwiel')}${wiel(134, 158, 32, 'wagenwiel')}`),
  maaidorser: () => svg(360, 200, grond(180, 170) +
    `<path d="M34 60l-26-22 8-8 32 22z" fill="#8f1d10"/><path d="M196 40h54l18 58h-72z" fill="#cfeaf5"/><g transform="translate(142 12)">${boer}</g><path d="M196 38v62M249 38l20 62" stroke="#35312f" stroke-width="6" stroke-linecap="round"/><path d="M186 38q0-12 12-12h54q10 0 12 12z" fill="#fff8ea"/>` +
    `<path d="M60 50q30-26 60-10 30-16 58 10z" fill="#e9b93c"/>` +
    vorm('M26 62q0-14 14-14h148v48h84v52H40q-14 0-14-14z', '#d8321f', `<path d="M20 116h260v40H20z" fill="#000" opacity=".2"/><path d="M26 48h170v10H26z" fill="#fff" opacity=".3"/>`) +
    `<path d="M50 78h110" stroke="#f7c325" stroke-width="10" stroke-linecap="round"/><path d="M52 98h50M52 108h50M52 118h50" stroke="#8f1d10" stroke-width="5" stroke-linecap="round"/>` +
    `<path d="M256 118l50 34-10 18-60-34z" fill="#8f1d10"/>${[322, 332, 342, 352].map(x => `<path d="M${x} 194v-56" stroke="#d99b24" stroke-width="4"/><ellipse cx="${x}" cy="134" rx="5" ry="12" fill="#f0bf45"/>`).join('')}<path d="M286 154h34v32h-46z" fill="#f7c325"/><g class="wiel"><circle cx="318" cy="156" r="27" fill="none" stroke="#8f1d10" stroke-width="5"/><path d="M291 156h54M318 129v54M299 137l38 38M337 137l-38 38" stroke="#8f1d10" stroke-width="5"/></g>` +
    wiel(212, 142, 48, 'wagenwiel') + wiel(76, 160, 30, 'wagenwiel'))
};

const PLAAT = {
  baal: () => svg(80, 80, baal(40, 40, 38)),
  appel: () => svg(80, 80, `<path d="M40 24q2-14 14-18" fill="none" stroke="#6b3f1f" stroke-width="6" stroke-linecap="round"/><path d="M44 16q14-14 26-4-10 12-26 4z" fill="#3f9b3a"/><path d="M40 26q-32-12-32 18 4 32 24 32 8-4 16 0 20 0 24-32 0-30-32-18z" fill="#dc2f22"/><path d="M58 28q18 4 14 18-4 26-20 30 14-22 6-48z" fill="#8f1d10" opacity=".45"/><path d="M18 40q2-8 10-8" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`),
  plas: () => svg(160, 40, `<path d="M4 24q6-14 34-12Q60 0 92 8q40-4 60 12 10 16-30 16-40 6-70 0-46 2-48-12z" fill="#6b3f1f"/><path d="M34 20q20-8 46-4M96 24q18 0 28-4" fill="none" stroke="#a5744a" stroke-width="5" stroke-linecap="round"/>`),
  ei: (k = '#fff4e2') => svg(60, 76, vorm('M30 4C46 4 55 28 55 45S45 72 30 72 5 62 5 45 14 4 30 4z', k, `<path d="M52 20q0 40-44 44v16h60V20z" fill="#8c4a2b" opacity=".2"/>`) + `<path d="M17 32q2-9 7-14" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`),
  schuur: () => svg(300, 260, `<path d="M20 116h260v140H20z" fill="#c8291b"/><path d="M196 116h84v140h-60z" fill="#7d130b" opacity=".35"/>${[48, 76, 104, 196, 224, 252].map(x => `<path d="M${x} 116v140" stroke="#9c1c10" stroke-width="3"/>`).join('')}<path d="M20 118L64 50l86-40 86 40 44 68z" fill="#c8291b"/><path d="M150 10l86 40 44 68h-60z" fill="#7d130b" opacity=".35"/><path d="M6 122L56 44l94-42 94 42 50 78-18 8-46-72-80-36-80 36-46 72z" fill="#4c2a20"/><path d="M6 122L56 44l94-42v12L64 52 22 118z" fill="#7a4838"/><path d="M124 62h52v44h-52z" fill="#3a1c14"/><path d="M124 106q8-20 20-14 12-14 32 14z" fill="#e2ae35"/><path d="M120 58h60v52h-60z" fill="none" stroke="#fff4e2" stroke-width="7"/><path d="M96 148h108v108H96z" fill="#3a1c14"/><path d="M96 256q20-22 40-10 20-16 40 0 18-10 28 10z" fill="#e2ae35"/><g class="deur l"><path d="M92 144h58v112H92z" fill="#a92013" stroke="#fff4e2" stroke-width="7"/><path d="M96 148l50 104M146 148L96 252" stroke="#fff4e2" stroke-width="7"/></g><g class="deur r"><path d="M150 144h58v112h-58z" fill="#a92013" stroke="#fff4e2" stroke-width="7"/><path d="M154 148l50 104M204 148l-50 104" stroke="#fff4e2" stroke-width="7"/></g>`),
  molen: () => svg(200, 260, `<path d="M74 110h52l22 146H52z" fill="#8a4a2e"/><path d="M106 110h20l22 146h-34z" fill="#4c2415" opacity=".4"/><path d="M44 200h112v9H44z" fill="#fff4e2"/><path d="M88 256v-30q12-14 24 0v30z" fill="#2f7a46"/><rect x="90" y="150" width="20" height="24" rx="3" fill="#cfeaf5" stroke="#fff4e2" stroke-width="4"/><path d="M68 112q2-34 32-36 30 2 32 36z" fill="#3b2a24"/><g class="wieken">${[0, 90, 180, 270].map(a => `<g transform="rotate(${a} 100 100)"><path d="M100 100V4" stroke="#5b3414" stroke-width="6"/><path d="M103 10h22v66h-22z" fill="#fff4e2"/><path d="M103 26h22M103 43h22M103 60h22M114 10v66" stroke="#b9a68c" stroke-width="2.500"/></g>`).join('')}<circle cx="100" cy="100" r="8" fill="#d8321f"/></g>`),
  wolk: () => svg(200, 80, `<g fill="#fff"><circle cx="50" cy="52" r="26"/><circle cx="90" cy="38" r="34"/><circle cx="134" cy="48" r="28"/><rect x="24" y="50" width="152" height="28" rx="14"/></g>`),
  achter: () => `<svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMin slice" aria-hidden="true"><path d="M0 60q200-70 420-20t460-14 720 20v254H0z" fill="#a9d06a"/>${[90, 130, 480, 520, 555, 1010, 1050, 1420, 1470].map((x, i) => `<path d="M${x} 62v-16" stroke="#6b4a2a" stroke-width="6"/><ellipse cx="${x}" cy="${30 + i % 3 * 4}" rx="${18 + i % 2 * 5}" ry="24" fill="#5f9f45"/><path d="M${x + 4} ${8 + i % 3 * 4}q22 20 0 46z" fill="#2f6f2c" opacity=".4"/>`).join('')}<path d="M0 100q400-50 800-10t800-20v230H0z" fill="#f3c02e"/>${Array.from({ length: 22 }, (_, i) => `<path d="M${800 + (i - 10.500) * 34} 84L${800 + (i - 10.500) * 190} 300" stroke="#d79a17" stroke-width="7" opacity=".6"/>`).join('')}<path d="M0 150q420-46 860 0t740-20v170H0z" fill="#5fae3b"/><path d="M0 196q500-40 900 6t700-20v118H0z" fill="#4c9a30"/></svg>`,
  boom: () => svg(120, 120, `<path d="M52 70h16l5 44H47z" fill="#6b4a2a"/><path d="M61 70h7l5 44H62z" fill="#3f2914" opacity=".4"/><g fill="#4f9a3d"><circle cx="38" cy="56" r="24"/><circle cx="82" cy="56" r="24"/><circle cx="60" cy="34" r="28"/><circle cx="60" cy="62" r="24"/></g><path d="M74 10a28 28 0 0 1 14 23a24 24 0 0 1 0 46q-14 6-24 6 26-34 10-75z" fill="#245c22" opacity=".35"/>`),
  maan: () => svg(120, 120, `<circle cx="60" cy="60" r="56" fill="#1d2660"/><path d="M74 16a46 46 0 1 0 28 64A40 40 0 0 1 74 16z" fill="#ffe27a"/><g fill="#fff"><circle cx="88" cy="38" r="3"/><circle cx="98" cy="58" r="2"/><circle cx="80" cy="60" r="2"/></g>`),
  zon: () => svg(120, 120, `<g stroke="#f5a51c" stroke-width="9" stroke-linecap="round">${[0, 45, 90, 135, 180, 225, 270, 315].map(a => `<path d="M60 14V7" transform="rotate(${a} 60 60)"/>`).join('')}</g><circle cx="60" cy="60" r="36" fill="#ffd23f"/><path d="M84 33a36 36 0 0 1-50 52 44 44 0 0 0 50-52z" fill="#f5a51c" opacity=".55"/>${oog(49, 56, 4)}${oog(71, 56, 4)}<path d="M48 68q12 11 24 0" fill="none" stroke="#a85a08" stroke-width="4" stroke-linecap="round"/>`),
  vis: () => svg(130, 100, `<path d="M92 50l32-28q-8 28 0 56z" fill="#d65a12"/><path d="M46 24q18-22 36-4l-4 12z" fill="#d65a12"/>${vorm('M6 52q24-36 60-30 26 6 36 28-12 26-38 30Q28 84 6 52z', '#ff8a2b', `<path d="M0 62q50 24 110-10v50H0z" fill="#a83c06" opacity=".3"/><path d="M40 10q14 40 0 84M62 10q14 40 0 84" fill="none" stroke="#fff4e2" stroke-width="8"/>`)}${oog(26, 46, 5)}<path d="M8 56q8 5 14 1" fill="none" stroke="#8a2f04" stroke-width="3" stroke-linecap="round"/>`),
  kaas: () => svg(130, 100, `<path d="M8 50L84 14q34 8 38 36z" fill="#ffe07a"/>${vorm('M8 50h114v40H8z', '#fbc02d', `<circle cx="34" cy="70" r="9" fill="#d9930f"/><circle cx="74" cy="62" r="7" fill="#d9930f"/><circle cx="96" cy="80" r="10" fill="#d9930f"/><circle cx="58" cy="86" r="7" fill="#d9930f"/>`)}`),
  peer: () => svg(100, 120, `<path d="M50 24q0-12 8-18" fill="none" stroke="#6b3f1f" stroke-width="6" stroke-linecap="round"/><path d="M56 16q14-12 26-2-10 12-26 2z" fill="#3f9b3a"/>${vorm('M50 20q18 0 20 26 22 14 20 38-4 30-40 30T10 84q-2-24 20-38 2-26 20-26z', '#c9d63a', `<path d="M66 14q30 60-22 106h60V14z" fill="#6f8a12" opacity=".4"/>`)}<path d="M26 74q2-12 12-18" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6"/>`),
  muis: () => svg(140, 100, `<path d="M112 78q26 6 22-16t-14-14" fill="none" stroke="#e0949a" stroke-width="5" stroke-linecap="round"/><circle cx="52" cy="30" r="17" fill="#8b8a93"/><circle cx="52" cy="30" r="10" fill="#f0b0b4"/>${vorm('M6 68q18-32 56-34 50-2 56 36 0 18-20 18H40Q14 88 6 68z', '#a9a8b2', `<path d="M0 74q60 16 124-6v30H0z" fill="#4b4a55" opacity=".25"/>`)}<circle cx="74" cy="34" r="17" fill="#a9a8b2"/><circle cx="74" cy="34" r="10" fill="#f0b0b4"/><circle cx="7" cy="67" r="6" fill="#e0787f"/>${oog(34, 58, 5)}<path d="M20 72l-14 8M24 76l-10 12" stroke="#5e5d68" stroke-width="2.500" stroke-linecap="round"/><path d="M42 88h16M84 88h16" stroke="#f0b0b4" stroke-width="7" stroke-linecap="round"/>`),
  bal: () => svg(110, 110, `${vorm('M55 5a50 50 0 1 1 0 100 50 50 0 0 1 0-100z', '#d8321f', `<path d="M55 0Q20 55 55 110 90 55 55 0z" fill="#fff8ea"/><path d="M55 0q35 55 0 110h60V0z" fill="#1f5fc2"/><path d="M96 10q6 80-70 90l30 20h60V10z" fill="#000" opacity=".18"/>`)}<path d="M24 38q5-12 14-17" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".7"/>`),
  wagen: () => svg(100, 90, `<path d="M90 64h14v6H90z" fill="#4b4744"/><path d="M4 14h92l-7 52H11z" fill="#2f9147"/><path d="M4 14h92v8H4z" fill="#5dbb72"/><path d="M10 58h80l-1 8H11z" fill="#1d6a30"/>${wiel(28, 74, 15, 'wagenwiel')}${wiel(72, 74, 15, 'wagenwiel')}`),
  hek: () => svg(300, 70, `${[14, 74, 134, 194, 254].map(x => `<path d="M${x} 70V14l12-10 12 10v56z" fill="#fff4e2"/><path d="M${x + 14} 6l10 8v56h-10z" fill="#b9a68c" opacity=".6"/>`).join('')}<path d="M0 22h300v10H0zM0 46h300v10H0z" fill="#fff4e2"/><path d="M0 30h300v3H0zM0 54h300v3H0z" fill="#b9a68c"/>`)
};
const ICOON = {
  huis: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3L2 12h3v9h5v-6h4v6h5v-9h3z" fill="currentColor"/></svg>',
  terug: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4l-8 8 8 8M7 12h14" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  verder: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M10 4l8 8-8 8M17 12H3" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  geluid: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor"/><path class="golf" d="M16 8q3 4 0 8M19 5q6 7 0 14" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/><path class="kruis" d="M16 9l6 6M22 9l-6 6" fill="none" stroke="currentColor" stroke-width="2.500" stroke-linecap="round"/></svg>'
};
