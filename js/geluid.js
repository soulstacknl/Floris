// Voorlezen (stem van het apparaat) en korte geluidjes.
const lees = (k, d) => { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } };
const bewaar = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* geen opslag */ } };
let stil = lees('boerderij-stil', false);
let ac;
const synth = window.speechSynthesis;
synth?.getVoices();
const zeg = (tekst, klaar) => {
  if (!synth || !window.SpeechSynthesisUtterance) return;
  synth.cancel();
  if (stil) return;
  const u = new SpeechSynthesisUtterance(tekst);
  const stemmen = synth.getVoices().filter(v => /^nl/i.test(v.lang));
  const stem = stemmen.find(v => /^nl[-_]NL/i.test(v.lang)) || stemmen[0];
  if (stem) u.voice = stem;
  u.lang = 'nl-NL'; u.rate = .9; u.pitch = 1.1;
  if (klaar) u.onend = u.onerror = klaar;
  synth.speak(u);
};
const audio = () => {
  if (stil) return null;
  const C = window.AudioContext || window.webkitAudioContext;
  if (!C) return null;
  ac ||= new C();
  if (ac.state === 'suspended') ac.resume();
  return ac;
};
const toon = (f, naar, duur, vorm = 'sine', hard = .2, na = 0) => {
  const a = audio(); if (!a) return;
  const t = a.currentTime + na, o = a.createOscillator(), g = a.createGain();
  o.type = vorm; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(naar, t + duur);
  g.gain.setValueAtTime(hard, t); g.gain.exponentialRampToValueAtTime(.001, t + duur);
  o.connect(g).connect(a.destination); o.start(t); o.stop(t + duur);
};
const ruis = (duur, freq, hard) => {
  const a = audio(); if (!a) return;
  const b = a.createBuffer(1, a.sampleRate * duur, a.sampleRate), d = b.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / d.length);
  const s = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain();
  s.buffer = b; f.type = 'lowpass'; f.frequency.value = freq; g.gain.value = hard;
  s.connect(f).connect(g).connect(a.destination); s.start();
};
const KLANK = {
  plop: () => toon(320, 640, .12, 'sine', .25),
  mis: () => toon(260, 170, .25, 'triangle', .2),
  spring: () => toon(200, 520, .25, 'triangle', .2),
  plons: () => ruis(.4, 900, .5),
  hoera: () => [523, 659, 784, 1047].forEach((f, i) => toon(f, f, .3, 'triangle', .22, i * .12)),
  motor: () => { for (let i = 0; i < 14; i++) toon(85 + i * 3, 48, .1, 'sawtooth', .16, i * .085 - i * i * .0015); }
};
