// Ambiance sonore du Défi STMG : musique d'attente originale (synthétisée dans le navigateur)
// et compte à rebours « 3, 2, 1, GO ! ». Option : jouer un fichier audio choisi sur l'ordinateur du professeur
// (le fichier reste dans le navigateur, il n'est jamais mis en ligne).
let ctx = null, master = null, timer = null, nextT = 0, step = 0, playing = false, fileAudio = null;
const BPM = 112, SPB = 60 / BPM / 4; // durée d'une double-croche
// Progression épique : la mineur – fa – do – sol (i – VI – III – VII)
const CHORDS = [[57, 60, 64], [53, 57, 60], [48, 52, 55], [55, 59, 62]];
const BASS = [45, 41, 48, 43];
const hz = n => 440 * Math.pow(2, (n - 69) / 12);

function ac() {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0.55;
    const comp = ctx.createDynamicsCompressor(); comp.threshold.value = -14; comp.ratio.value = 4;
    master.connect(comp).connect(ctx.destination);
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}
let noiseBuf = null;
function noise() {
  if (!noiseBuf) { noiseBuf = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate); const d = noiseBuf.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ctx.createBufferSource(); s.buffer = noiseBuf; return s;
}
function env(g, t, a, peak, d) { g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a); g.gain.exponentialRampToValueAtTime(0.0001, t + a + d); }

function kick(t, v = 1) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(140, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.18);
  env(g, t, 0.003, 0.9 * v, 0.32); o.connect(g).connect(master); o.start(t); o.stop(t + 0.4);
}
function snare(t, v = 1) {
  const n = noise(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8;
  env(g, t, 0.002, 0.45 * v, 0.18); n.connect(f).connect(g).connect(master); n.start(t); n.stop(t + 0.25);
  const o = ctx.createOscillator(), g2 = ctx.createGain(); o.frequency.value = 190; env(g2, t, 0.002, 0.25 * v, 0.08); o.connect(g2).connect(master); o.start(t); o.stop(t + 0.12);
}
function hat(t, v = 1) {
  const n = noise(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  f.type = "highpass"; f.frequency.value = 8000; env(g, t, 0.001, 0.12 * v, 0.04);
  n.connect(f).connect(g).connect(master); n.start(t); n.stop(t + 0.06);
}
function tom(t, f0) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f0 * 0.55, t + 0.25);
  env(g, t, 0.003, 0.6, 0.3); o.connect(g).connect(master); o.start(t); o.stop(t + 0.35);
}
function bass(t, n, len) {
  const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  o.type = "sawtooth"; o.frequency.value = hz(n); f.type = "lowpass"; f.frequency.setValueAtTime(900, t); f.frequency.exponentialRampToValueAtTime(180, t + len);
  env(g, t, 0.005, 0.35, len); o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + len + 0.05);
}
function pad(t, notes, len) {
  notes.forEach(n => [-7, 7].forEach(det => {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = hz(n); o.detune.value = det; f.type = "lowpass"; f.frequency.value = 1400;
    g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.035, t + 0.4); g.gain.linearRampToValueAtTime(0.0001, t + len);
    o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + len + 0.05);
  }));
}
function pluck(t, n, v = 1) {
  const o = ctx.createOscillator(), g = ctx.createGain();
  o.type = "triangle"; o.frequency.value = hz(n); env(g, t, 0.003, 0.16 * v, 0.22);
  o.connect(g).connect(master); o.start(t); o.stop(t + 0.3);
}
function brass(t, notes, len) {
  notes.forEach(n => {
    const o = ctx.createOscillator(), f = ctx.createBiquadFilter(), g = ctx.createGain();
    o.type = "sawtooth"; o.frequency.value = hz(n + 12); f.type = "lowpass"; f.frequency.setValueAtTime(600, t); f.frequency.linearRampToValueAtTime(2600, t + 0.15);
    env(g, t, 0.04, 0.06, len); o.connect(f).connect(g).connect(master); o.start(t); o.stop(t + len + 0.1);
  });
}

// Boucle de 4 mesures (64 doubles-croches) qui se densifie au fil des tours
let loopCount = 0;
function schedule() {
  while (nextT < ctx.currentTime + 0.15) {
    const s = step % 64, bar = Math.floor(s / 16), b = s % 16, t = nextT;
    const lvl = Math.min(loopCount, 2);
    if (b === 0) { pad(t, CHORDS[bar], SPB * 16); if (lvl >= 1) brass(t, CHORDS[bar], SPB * 6); }
    if (b === 0 || b === 8 || (lvl >= 1 && (b === 6 || b === 14))) kick(t);
    if (b === 4 || b === 12) snare(t);
    if (b % 2 === 0) hat(t, b % 4 === 2 ? 1 : 0.6);
    if (b % 2 === 0) bass(t, BASS[bar] + (b === 14 ? 12 : 0), SPB * 1.8);
    if (lvl >= 1) { const arp = CHORDS[bar]; pluck(t, arp[b % 3] + 12 + (b >= 8 ? 12 : 0), 0.9); }
    if (lvl >= 2 && s >= 60) tom(t, 110 + (s - 60) * 30);
    nextT += SPB; step++;
    if (step % 64 === 0) loopCount++;
  }
}

export function musicStart() {
  if (playing) return;
  if (fileAudio) { fileAudio.currentTime = 0; fileAudio.loop = true; fileAudio.volume = 0.8; fileAudio.play().catch(() => {}); playing = true; return; }
  ac(); master.gain.cancelScheduledValues(ctx.currentTime); master.gain.setValueAtTime(0.55, ctx.currentTime);
  step = 0; loopCount = 0; nextT = ctx.currentTime + 0.05; playing = true;
  timer = setInterval(schedule, 40);
}
export function musicStop(fade = 0.6) {
  if (!playing) return; playing = false;
  if (fileAudio) { const a = fileAudio, v0 = a.volume; let k = 0; const iv = setInterval(() => { k++; a.volume = Math.max(0, v0 * (1 - k / 10)); if (k >= 10) { clearInterval(iv); a.pause(); a.volume = v0; } }, fade * 100); return; }
  clearInterval(timer);
  if (ctx) { master.gain.setValueAtTime(master.gain.value, ctx.currentTime); master.gain.linearRampToValueAtTime(0.0001, ctx.currentTime + fade); setTimeout(() => master.gain.setValueAtTime(0.55, ctx.currentTime), fade * 1000 + 100); }
}
export const isPlaying = () => playing;

// Compte à rebours sonore : 3 – 2 – 1 – GO
export function countdownSound() {
  ac(); const t0 = ctx.currentTime + 0.05;
  [0, 1, 2].forEach(i => {
    const t = t0 + i;
    const o = ctx.createOscillator(), g = ctx.createGain(); o.type = "square"; o.frequency.value = 660;
    env(g, t, 0.005, 0.18, 0.25); o.connect(g).connect(master); o.start(t); o.stop(t + 0.3); kick(t, 0.8);
  });
  // montée (riser) pendant le décompte
  const n = noise(), f = ctx.createBiquadFilter(), g = ctx.createGain(); f.type = "bandpass"; f.Q.value = 2;
  f.frequency.setValueAtTime(300, t0); f.frequency.exponentialRampToValueAtTime(6000, t0 + 3);
  g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.25, t0 + 2.95); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 3.05);
  n.connect(f).connect(g).connect(master); n.start(t0); n.stop(t0 + 3.1);
  // GO : accord puissant + grosse caisse + cymbale
  const tg = t0 + 3;
  kick(tg, 1.2); snare(tg, 1.2); brass(tg, [57, 64, 69], 1.2); pad(tg, [45, 57, 64, 69], 1.6);
  const c = noise(), cf = ctx.createBiquadFilter(), cg = ctx.createGain(); cf.type = "highpass"; cf.frequency.value = 5000;
  env(cg, tg, 0.002, 0.3, 1.4); c.connect(cf).connect(cg).connect(master); c.start(tg); c.stop(tg + 1.6);
}

// Musique personnelle : fichier choisi par le professeur, gardé dans ce navigateur (IndexedDB)
function idb() { return new Promise((res, rej) => { const r = indexedDB.open("defi-son", 1); r.onupgradeneeded = () => r.result.createObjectStore("f"); r.onsuccess = () => res(r.result); r.onerror = rej; }); }
export async function setCustomFile(file) {
  const db = await idb(); await new Promise(r => { const tx = db.transaction("f", "readwrite"); tx.objectStore("f").put(file, "musique"); tx.oncomplete = r; });
  fileAudio = new Audio(URL.createObjectURL(file)); return file.name;
}
export async function clearCustomFile() {
  const db = await idb(); await new Promise(r => { const tx = db.transaction("f", "readwrite"); tx.objectStore("f").delete("musique"); tx.oncomplete = r; });
  if (fileAudio) fileAudio.pause(); fileAudio = null;
}
export async function loadCustomFile() {
  try { const db = await idb(); const f = await new Promise(r => { const q = db.transaction("f").objectStore("f").get("musique"); q.onsuccess = () => r(q.result); q.onerror = () => r(null); });
    if (f) { fileAudio = new Audio(URL.createObjectURL(f)); return f.name || "ma musique"; } } catch (e) {}
  return null;
}
