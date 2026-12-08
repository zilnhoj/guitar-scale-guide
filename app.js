// ================= Scale Guide: what each scale is, how it sounds, and when to use it =================
const OPEN_STRINGS = [64, 59, 55, 50, 45, 40]; // string 1 (high E) ... string 6 (low E), as MIDI numbers
const STRING_LABELS = ['e', 'B', 'G', 'D', 'A', 'E'];
const FRETS = 15;

// Keys offered in the menu, with the usual spelling for each
const KEYS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'F#', 'G', 'Ab', 'A', 'Bb', 'B'];
const LETTERS = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const LETTER_PITCH = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
const SHARP_NAMES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLAT_NAMES = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];

// Each scale: degrees (as labels compared with the major scale), the semitones of each degree,
// the "character" note that gives it its sound, and plain-English guidance.
// parent: how many semitones to move from the root to find the major scale with the same notes.
const SCALES = {
  major: {
    name: 'Major (Ionian)', degrees: ['1', '2', '3', '4', '5', '6', '7'], semis: [0, 2, 4, 5, 7, 9, 11],
    char: '7', parent: 0, family: 'Major',
    mood: 'Happy, bright and settled. Every other scale here is described by how it differs from this one.',
    useOver: 'Major chords and major 7 chords, and songs in a major key (the I, IV and V chords).',
    styles: 'Pop, folk, country, hymns, most nursery rhymes.',
    tip: 'Land on 1, 3 or 5 when the chord changes and it will always sound "right". The 7 pulls strongly back up to the root.'
  },
  minor: {
    name: 'Natural minor (Aeolian)', degrees: ['1', '2', 'b3', '4', '5', 'b6', 'b7'], semis: [0, 2, 3, 5, 7, 8, 10],
    char: 'b6', parent: 3, family: 'Minor',
    mood: 'Sad, serious or epic. The b3 makes it minor; the b6 gives it its darker, emotional colour.',
    useOver: 'Minor chords, and songs in a minor key (i, iv, v, bVI, bVII chords such as Am–F–G).',
    styles: 'Rock ballads, metal, film music, lots of pop.',
    tip: 'It uses the same notes as the major scale three frets higher (A minor = C major). Lean on the b6 for a mournful sound.'
  },
  dorian: {
    name: 'Dorian', degrees: ['1', '2', 'b3', '4', '5', '6', 'b7'], semis: [0, 2, 3, 5, 7, 9, 10],
    char: '6', parent: -2, family: 'Minor',
    mood: 'Minor but cool and hopeful, rather than sad. The natural 6 brightens the minor sound.',
    useOver: 'Minor 7 chords, especially one- or two-chord minor grooves (e.g. Am7 to D, or Dm7 to G).',
    styles: 'Funk, soul, jazz, Latin rock, folk.',
    tip: 'Think "minor scale with a raised 6th". Play minor pentatonic, then add the 6 to hear the Dorian flavour instantly.'
  },
  phrygian: {
    name: 'Phrygian', degrees: ['1', 'b2', 'b3', '4', '5', 'b6', 'b7'], semis: [0, 1, 3, 5, 7, 8, 10],
    char: 'b2', parent: -4, family: 'Minor',
    mood: 'Dark, tense and exotic. The b2 sitting a single fret above the root gives a Spanish or heavy sound.',
    useOver: 'Minor chords where the chord a fret above the root is used (e.g. E5 to F5, or Em to F).',
    styles: 'Metal, flamenco-style playing, film tension.',
    tip: 'Chug the open low E, then hit the 1st fret (the b2) and back. That half-step move is the whole sound.'
  },
  lydian: {
    name: 'Lydian', degrees: ['1', '2', '3', '#4', '5', '6', '7'], semis: [0, 2, 4, 6, 7, 9, 11],
    char: '#4', parent: -5, family: 'Major',
    mood: 'Dreamy, floating and magical. Major with a raised 4th that never quite settles.',
    useOver: 'Major 7 chords, and major chords that are held for a long time or move up a whole step (e.g. C to D).',
    styles: 'Film and game music, instrumental rock, jazz.',
    tip: 'Play a major scale but raise the 4th by one fret. Hold the #4 over the chord to hear the shimmer.'
  },
  mixolydian: {
    name: 'Mixolydian', degrees: ['1', '2', '3', '4', '5', '6', 'b7'], semis: [0, 2, 4, 5, 7, 9, 10],
    char: 'b7', parent: -7, family: 'Major',
    mood: 'Major but bluesy and laid-back. The b7 takes the "too sweet" edge off the major scale.',
    useOver: 'Dominant 7 chords (G7, A7, E7) and rock progressions using the bVII chord (e.g. D–C–G or A–G–D).',
    styles: 'Classic rock, blues, country, jam bands, Celtic folk.',
    tip: 'Major scale with a lowered 7th. Over a 12-bar blues, switch to the Mixolydian of each chord as it changes.'
  },
  locrian: {
    name: 'Locrian', degrees: ['1', 'b2', 'b3', '4', 'b5', 'b6', 'b7'], semis: [0, 1, 3, 5, 6, 8, 10],
    char: 'b5', parent: 1, family: 'Diminished',
    mood: 'Unstable and uneasy. The b5 means the root chord is diminished, so it never feels at rest.',
    useOver: 'Half-diminished chords (m7b5, e.g. Bm7b5), usually as a passing chord in jazz.',
    styles: 'Jazz passing chords, extreme metal riffs.',
    tip: 'You will rarely play a whole song in Locrian. Use it for a bar over a m7b5 chord, then move on.'
  },
  minorPent: {
    name: 'Minor pentatonic', degrees: ['1', 'b3', '4', '5', 'b7'], semis: [0, 3, 5, 7, 10],
    char: 'b3', parent: null, family: 'Minor',
    mood: 'Gritty and strong. Five notes with no "wrong" ones, so it is the most-used soloing scale on guitar.',
    useOver: 'Minor chords, power chords, and over the whole of a blues or rock progression in that key.',
    styles: 'Rock, blues, metal, funk.',
    tip: 'Start here. Bend the 4 up to the 5, or the b7 up to the root, for an instant rock sound.'
  },
  majorPent: {
    name: 'Major pentatonic', degrees: ['1', '2', '3', '5', '6'], semis: [0, 2, 4, 7, 9],
    char: '6', parent: null, family: 'Major',
    mood: 'Sweet, open and happy. The major scale with the two "tension" notes (4 and 7) removed.',
    useOver: 'Major chords and major-key songs, and for a sweeter sound over a blues.',
    styles: 'Country, Southern rock, pop, soul.',
    tip: 'It is the same shape as the minor pentatonic three frets lower (C major pentatonic = A minor pentatonic).'
  },
  blues: {
    name: 'Blues', degrees: ['1', 'b3', '4', 'b5', '5', 'b7'], semis: [0, 3, 5, 6, 7, 10],
    char: 'b5', parent: null, family: 'Minor',
    mood: 'Minor pentatonic plus the "blue note" (b5), which adds a crying, gritty tension.',
    useOver: 'A 12-bar blues, dominant 7 chords and minor chords.',
    styles: 'Blues, rock, jazz, funk.',
    tip: 'Use the b5 as a passing note between 4 and 5. Do not sit on it, or it sounds like a mistake.'
  },
  harmonicMinor: {
    name: 'Harmonic minor', degrees: ['1', '2', 'b3', '4', '5', 'b6', '7'], semis: [0, 2, 3, 5, 7, 8, 11],
    char: '7', parent: null, family: 'Minor',
    mood: 'Dramatic, classical and Middle-Eastern-sounding, because of the big gap between the b6 and 7.',
    useOver: 'Minor-key songs, especially over the major V chord (e.g. E7 in A minor).',
    styles: 'Classical, neoclassical metal, flamenco, Eastern European folk.',
    tip: 'Natural minor with a raised 7th. That 7th leads strongly up to the root, which is why it sounds so classical.'
  },
  melodicMinor: {
    name: 'Melodic minor', degrees: ['1', '2', 'b3', '4', '5', '6', '7'], semis: [0, 2, 3, 5, 7, 9, 11],
    char: '6', parent: null, family: 'Minor',
    mood: 'Smooth and sophisticated. A major scale with only the 3rd lowered.',
    useOver: 'Minor 6 and minor-major 7 chords (e.g. Am6), mainly in jazz.',
    styles: 'Jazz, fusion, film.',
    tip: 'This is the jazz version, which stays the same going up and down. Try it over a static minor chord after Dorian.'
  }
};

// "Which scale?" helper: suggestions for each kind of chord or situation.
// offset moves the key from the chord root (e.g. +5 = play the scale of the minor key that chord is the V of)
const HELPER = {
  major: { label: 'Major chord (e.g. C)', options: [
    { scale: 'major', why: 'The safe, happy choice.' },
    { scale: 'majorPent', why: 'Easier and sweeter: no notes that clash.' },
    { scale: 'mixolydian', why: 'For a bluesy or rock feel.' },
    { scale: 'lydian', why: 'For a dreamy, floating feel.' } ] },
  minor: { label: 'Minor chord (e.g. Am)', options: [
    { scale: 'minorPent', why: 'The go-to rock and blues choice.' },
    { scale: 'minor', why: 'Sad or epic; fits most minor-key songs.' },
    { scale: 'dorian', why: 'Cooler and funkier, for minor grooves.' },
    { scale: 'phrygian', why: 'Dark and heavy, for metal.' } ] },
  dom7: { label: 'Dominant 7 chord (e.g. G7)', options: [
    { scale: 'mixolydian', why: 'Matches every note of the chord.' },
    { scale: 'majorPent', why: 'Sweet and simple.' },
    { scale: 'blues', why: 'Bluesy tension against the chord.' },
    { scale: 'minorPent', why: 'Classic blues-rock sound.' } ] },
  maj7: { label: 'Major 7 chord (e.g. Cmaj7)', options: [
    { scale: 'major', why: 'Smooth and settled.' },
    { scale: 'lydian', why: 'Lush and modern.' } ] },
  min7: { label: 'Minor 7 chord (e.g. Am7)', options: [
    { scale: 'dorian', why: 'The usual jazz and funk choice.' },
    { scale: 'minorPent', why: 'Simple and strong.' },
    { scale: 'minor', why: 'Darker; fits minor-key songs.' } ] },
  m7b5: { label: 'Half-diminished (e.g. Bm7b5)', options: [
    { scale: 'locrian', why: 'Fits the chord exactly.' } ] },
  blues: { label: '12-bar blues (e.g. in A)', options: [
    { scale: 'minorPent', why: 'One scale over the whole progression.' },
    { scale: 'blues', why: 'Add the blue note for extra grit.' },
    { scale: 'majorPent', why: 'Sweeter, more "country blues".' },
    { scale: 'mixolydian', why: 'Advanced: change to each chord\'s Mixolydian.' } ] },
  minorV: { label: 'Major V chord in a minor key (e.g. E7 in A minor)', options: [
    { scale: 'harmonicMinor', offset: 5, why: 'Play the harmonic minor of the key (A harmonic minor over E7).' } ] }
};

// ================= State and helpers =================
const $ = (id) => document.getElementById(id);
const STORE = 'scales-'; // keeps this app's saved settings separate from the other apps
const settings = Object.assign(
  { key: '9', scale: 'minorPent', labels: 'notes', chordType: 'minor', chordRoot: '9', tab: 'scales' },
  JSON.parse(localStorage.getItem(STORE + 'settings') || '{}')
);
function saveSettings() { localStorage.setItem(STORE + 'settings', JSON.stringify(settings)); }
const mod12 = (n) => ((n % 12) + 12) % 12;

// Spell each note properly: each degree uses the next letter name (so F major has Bb, not A#).
// Double sharps/flats are swapped for the simpler name to keep things readable.
function spell(keyIndex, scale) {
  const keyName = KEYS[keyIndex];
  const rootLetter = keyName[0];
  const li = LETTERS.indexOf(rootLetter);
  return scale.degrees.map((deg, i) => {
    const num = parseInt(deg.replace(/[b#]/g, ''), 10);
    const letter = LETTERS[(li + num - 1) % 7];
    const pitch = mod12(keyIndex + scale.semis[i]);
    const diff = mod12(pitch - LETTER_PITCH[letter] + 6) - 6; // -6..5
    if (diff === 0) return letter;
    if (diff === 1) return letter + '#';
    if (diff === -1) return letter + 'b';
    return keyName.includes('b') ? FLAT_NAMES[pitch] : SHARP_NAMES[pitch];
  });
}

function stepPattern(scale) {
  const s = scale.semis.concat(12);
  return s.slice(1).map((v, i) => ({ 1: 'H', 2: 'W', 3: 'W+H' }[v - s[i]] || '?'));
}

// ================= Audio =================
let ctx = null;
const bufferCache = new Map();
let active = [];
let droneTimer = null;

// iOS only allows audio to start after a tap, so the context is created lazily
function audio() {
  if (!ctx) {
    if (navigator.audioSession) navigator.audioSession.type = 'playback';
    ctx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
const midiToFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Karplus-Strong: a burst of noise fed round a short delay loop sounds like a plucked string
function stringBuffer(midi) {
  if (bufferCache.has(midi)) return bufferCache.get(midi);
  const c = audio();
  const sr = c.sampleRate;
  const length = Math.floor(sr * 2.5);
  const buffer = c.createBuffer(1, length, sr);
  const out = buffer.getChannelData(0);
  const period = Math.max(2, Math.round(sr / midiToFreq(midi)));
  const ring = new Float32Array(period);
  for (let i = 0; i < period; i++) ring[i] = Math.random() * 2 - 1;
  let idx = 0;
  for (let i = 0; i < length; i++) {
    const next = (idx + 1) % period;
    const v = ring[idx];
    out[i] = v;
    ring[idx] = 0.498 * (v + ring[next]);
    idx = next;
  }
  bufferCache.set(midi, buffer);
  return buffer;
}

function pluck(midi, when, dur = 2.4, level = 0.35) {
  const c = audio();
  const src = c.createBufferSource();
  src.buffer = stringBuffer(midi);
  const gain = c.createGain();
  gain.gain.setValueAtTime(level, when);
  gain.gain.setValueAtTime(level, when + dur);
  gain.gain.linearRampToValueAtTime(0.0001, when + dur + 0.08);
  src.connect(gain);
  gain.connect(c.destination);
  src.start(when);
  src.stop(when + dur + 0.1);
  active.push(src);
  src.onended = () => { active = active.filter(s => s !== src); };
}

function stopAll() {
  active.forEach(s => { try { s.stop(); } catch (e) {} });
  active = [];
}

// A low root note that repeats, so you can hear the mood of each note against it
function setDrone(on) {
  clearInterval(droneTimer);
  droneTimer = null;
  $('drone').classList.toggle('on', on);
  $('drone').textContent = on ? '◼ Stop drone' : '🔁 Root drone';
  if (!on) return;
  const hit = () => pluck(40 + mod12(Number(settings.key) - 4), audio().currentTime + 0.02, 2.2, 0.3);
  hit();
  droneTimer = setInterval(hit, 2000);
}

// Lowest comfortable root: between low E (40) and D#3 (51)
const rootMidi = () => 40 + mod12(Number(settings.key) - 4);

// The chord the scale is built on: the degrees numbered 1, 3, 5 and 7 (prefers a plain 5 if there are two)
function chordTones(scale) {
  const out = [];
  ['1', '3', '5', '7'].forEach(n => {
    const matches = scale.degrees.map((d, i) => ({ d, i })).filter(x => x.d.replace(/[b#]/g, '') === n);
    if (!matches.length) return;
    const best = matches.find(x => x.d === n) || matches[0];
    out.push(scale.semis[best.i]);
  });
  return out;
}

function playScale(withChord) {
  stopAll();
  const scale = SCALES[settings.scale];
  const root = rootMidi();
  const c = audio();
  let t = c.currentTime + 0.05;
  if (withChord) {
    chordTones(scale).forEach((n, i) => pluck(root + n, t + i * 0.04, 1.6));
    t += 2;
  }
  const up = scale.semis.concat(12).map(n => root + n);
  const notes = up.concat(up.slice(0, -1).reverse());
  notes.forEach((n, i) => pluck(n, t + i * 0.32, 0.3));
}

// ================= Fretboard =================
let cells = [];

function buildFretboard() {
  const fb = $('fretboard');
  fb.innerHTML = '';
  fb.style.gridTemplateColumns = `22px repeat(${FRETS + 1}, minmax(32px, 1fr))`;
  fb.style.minWidth = `${22 + (FRETS + 1) * 35}px`;
  const addLabel = (text, extra = '') => {
    const d = document.createElement('div');
    d.className = 'fb-label ' + extra;
    d.textContent = text;
    fb.appendChild(d);
  };
  addLabel('');
  for (let f = 0; f <= FRETS; f++) addLabel(String(f), [3, 5, 7, 9, 12, 15].includes(f) ? 'marker' : '');
  OPEN_STRINGS.forEach((open, s) => {
    addLabel(STRING_LABELS[s]);
    cells.push([]);
    for (let f = 0; f <= FRETS; f++) {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'fret' + (f === 0 ? ' open' : '');
      b.addEventListener('click', () => {
        pluck(open + f, audio().currentTime + 0.01, 1.2);
        b.classList.add('hit');
        setTimeout(() => b.classList.remove('hit'), 200);
      });
      fb.appendChild(b);
      cells[s].push(b);
    }
  });
}

function drawFretboard(scale, names) {
  const key = Number(settings.key);
  const byPitch = {};
  scale.semis.forEach((semi, i) => { byPitch[mod12(key + semi)] = i; });
  OPEN_STRINGS.forEach((open, s) => {
    for (let f = 0; f <= FRETS; f++) {
      const b = cells[s][f];
      const i = byPitch[mod12(open + f)];
      b.classList.remove('dot', 'root', 'char');
      if (i === undefined) {
        b.textContent = '';
        b.setAttribute('aria-label', `String ${s + 1}, fret ${f}, not in scale`);
        continue;
      }
      const deg = scale.degrees[i];
      b.textContent = settings.labels === 'notes' ? names[i] : deg;
      b.classList.add('dot');
      if (i === 0) b.classList.add('root');
      else if (deg === scale.char) b.classList.add('char');
      b.setAttribute('aria-label', `String ${s + 1}, fret ${f}, ${names[i]}, degree ${deg}`);
    }
  });
}

// ================= Scale page =================
function render() {
  const scale = SCALES[settings.scale];
  const keyIndex = Number(settings.key);
  const names = spell(keyIndex, scale);
  const keyName = KEYS[keyIndex];

  $('title').textContent = `${keyName} ${scale.name}`;
  $('mood').textContent = scale.mood;

  // Notes and degree chips: degrees that differ from major are marked, the character note is highlighted
  const chips = $('chips');
  chips.innerHTML = '';
  scale.degrees.forEach((deg, i) => {
    const d = document.createElement('div');
    d.className = 'chip' + (i === 0 ? ' root' : deg === scale.char ? ' char' : /[b#]/.test(deg) ? ' changed' : '');
    d.innerHTML = `<span class="chip-note">${names[i]}</span><span class="chip-deg">${deg}</span>`;
    chips.appendChild(d);
  });

  $('steps').textContent = 'Steps: ' + stepPattern(scale).join(' – ') + '   (W = 2 frets, H = 1 fret)';

  const changed = scale.degrees.filter(d => /[b#]/.test(d));
  let compare;
  if (scale.degrees.length < 7) {
    const missing = ['1', '2', '3', '4', '5', '6', '7'].filter(n => !scale.degrees.some(d => d.replace(/[b#]/g, '') === n));
    compare = `${scale.degrees.length} notes. Compared with major: ${changed.length ? 'changes ' + changed.join(', ') + ' (light blue); ' : ''}leaves out ${missing.join(' and ')}.`;
  } else {
    compare = changed.length ? `Major scale with ${changed.join(', ')} (light blue).` : 'This is the reference scale.';
  }
  $('compare').textContent = compare;

  if (scale.parent !== null && scale.parent !== 0) {
    const parentKey = mod12(keyIndex + scale.parent);
    const parentName = spell(parentKey, SCALES.major)[0];
    $('parent').textContent = `Same notes as ${parentName} major, but centred on ${keyName}. Play ${parentName} major shapes while making ${keyName} feel like home.`;
    $('parent').hidden = false;
  } else {
    $('parent').hidden = true;
  }

  $('use-over').textContent = scale.useOver;
  $('styles').textContent = scale.styles;
  $('tip').textContent = scale.tip;
  $('char-note').textContent = `Character note: ${scale.char === '1' ? 'root' : scale.char} (${names[scale.degrees.indexOf(scale.char)]})`;

  drawFretboard(scale, names);
}

// ================= "Which scale?" page =================
function renderHelper() {
  const h = HELPER[settings.chordType];
  const root = Number(settings.chordRoot);
  const list = $('helper-list');
  list.innerHTML = '';
  h.options.forEach(opt => {
    const keyIndex = mod12(root + (opt.offset || 0));
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'suggestion';
    b.innerHTML = `<strong>${KEYS[keyIndex]} ${SCALES[opt.scale].name}</strong><span>${opt.why}</span>`;
    b.addEventListener('click', () => {
      settings.key = String(keyIndex);
      settings.scale = opt.scale;
      $('key').value = settings.key;
      $('scale').value = settings.scale;
      saveSettings();
      setTab('scales');
      window.scrollTo(0, 0);
    });
    list.appendChild(b);
  });
}

// ================= Tabs and settings =================
function setTab(tab) {
  settings.tab = tab;
  saveSettings();
  stopAll();
  document.querySelectorAll('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === tab));
  document.querySelectorAll('[data-for]').forEach(el => { el.hidden = el.dataset.for !== tab; });
  if (tab === 'scales') render(); else { setDrone(false); renderHelper(); }
}

function fillSelect(id, entries) {
  $(id).innerHTML = entries.map(([v, t]) => `<option value="${v}">${t}</option>`).join('');
}

function bind(id, key, onChange) {
  const el = $(id);
  el.value = settings[key];
  el.addEventListener('change', () => {
    settings[key] = el.value;
    saveSettings();
    onChange();
  });
}

// ================= Start up =================
const keyOptions = KEYS.map((k, i) => [i, k]);
fillSelect('key', keyOptions);
fillSelect('chord-root', keyOptions);
fillSelect('scale', Object.entries(SCALES).map(([id, s]) => [id, s.name]));
fillSelect('chord-type', Object.entries(HELPER).map(([id, h]) => [id, h.label]));

buildFretboard();
bind('key', 'key', () => { render(); if (droneTimer) setDrone(true); });
bind('scale', 'scale', render);
bind('labels', 'labels', render);
bind('chord-type', 'chordType', renderHelper);
bind('chord-root', 'chordRoot', renderHelper);

document.querySelectorAll('.tab').forEach(t => t.addEventListener('click', () => setTab(t.dataset.tab)));
$('play').addEventListener('click', () => playScale(false));
$('play-chord').addEventListener('click', () => playScale(true));
$('drone').addEventListener('click', () => setDrone(!droneTimer));

setTab(settings.tab);

if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
