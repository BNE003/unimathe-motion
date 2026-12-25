// Stimme für In-App-Videos über die ElevenLabs-API, mit Zeitstempeln je Zeichen.
//
//   node tools/eleven.mjs estimate <text.txt> <alignment.json>
//       schreibt eine geschätzte Ausrichtung (für Vorschauen ohne Stimme), kostet nichts
//   node tools/eleven.mjs cost <text.txt>
//       zeigt Zeichenzahl (≈ Credits) und das verfügbare Kontingent
//   node tools/eleven.mjs speak <text.txt> <out.mp3> <alignment.json>
//       erzeugt die Aufnahme (kostet Credits), speichert die echte Ausrichtung und eine Fassung ohne Atmen (<out>-clean.wav)
//
// Schlüssel: ELEVENLABS_API_KEY aus der Umgebung oder aus der .env der App (ELEVEN_ENV)
// Stimme: Chris (iir30Q1pQmHS1AgZ2mNe), Modell ELEVEN_MODEL (Standard eleven_v4).
// Andere Stimme/Sprache: ELEVEN_VOICE=<id> ELEVEN_LANG=en (Standard: Chris, de)
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {execFileSync} from 'node:child_process';

const VOICE_ID = process.env.ELEVEN_VOICE ?? 'iir30Q1pQmHS1AgZ2mNe';
const MODEL = process.env.ELEVEN_MODEL ?? 'eleven_v4';
const ENV_FILE = process.env.ELEVEN_ENV ?? path.join(os.homedir(), 'Desktop/app/UniMatheApp/.env');

const key = () => {
  if (process.env.ELEVENLABS_API_KEY) return process.env.ELEVENLABS_API_KEY;
  if (fs.existsSync(ENV_FILE)) {
    const m = fs.readFileSync(ENV_FILE, 'utf8').match(/^ELEVENLABS_API_KEY=(.+)$/m);
    if (m) return m[1].trim();
  }
  throw new Error('ELEVENLABS_API_KEY fehlt (Umgebung oder ' + ENV_FILE + ')');
};

const readText = (f) => fs.readFileSync(f, 'utf8').trim().replace(/\n{2,}/g, '\n\n');

// Geschätzte Ausrichtung: gleichmäßiges Sprechtempo, Pausen an Satzzeichen
const estimate = (text) => {
  const RATE = 14.2; // Zeichen pro Sekunde (Chris, ruhig)
  const PAUSE = {'.': 0.42, '?': 0.42, ':': 0.3, ',': 0.16, '\n': 0.25};
  const chars = [...text];
  const s = [];
  const e = [];
  let t = 0.1;
  for (const c of chars) {
    s.push(t);
    t += c === '\n' ? 0 : 1 / RATE;
    e.push(t);
    t += PAUSE[c] ?? 0;
  }
  return {characters: chars, character_start_times_seconds: s, character_end_times_seconds: e, estimated: true};
};

const api = async (path, init = {}, tries = 3) => {
  const r = await fetch('https://api.elevenlabs.io' + path, {
    ...init,
    signal: AbortSignal.timeout(150000),
    headers: {'xi-api-key': key(), 'Content-Type': 'application/json', ...(init.headers ?? {})},
  }).catch((e) => { if (tries > 1) return null; throw e; });
  if (!r || ((r.status === 429 || r.status >= 500) && tries > 1)) { await new Promise((z) => setTimeout(z, 4000)); return api(path, init, tries - 1); }
  if (!r.ok) throw new Error(`${r.status} ${await r.text()}`);
  return r.json();
};

const [cmd, a, b, c] = process.argv.slice(2);
if (cmd === 'estimate') {
  fs.writeFileSync(b, JSON.stringify(estimate(readText(a))));
  console.log('geschätzt', b);
} else if (cmd === 'cost') {
  const text = readText(a);
  console.log('Zeichen', [...text].length);
  const sub = await api('/v1/user/subscription');
  console.log('Kontingent', sub.character_count, '/', sub.character_limit, 'frei', sub.character_limit - sub.character_count);
  const models = await api('/v1/models');
  console.log('Modelle', models.map((m) => m.model_id).join(', '));
} else if (cmd === 'speak') {
  const text = readText(a);
  const res = await api(`/v1/text-to-speech/${VOICE_ID}/with-timestamps?output_format=mp3_44100_128`, {
    method: 'POST',
    body: JSON.stringify({text, model_id: MODEL, language_code: process.env.ELEVEN_LANG ?? 'de'}),
  });
  fs.writeFileSync(b, Buffer.from(res.audio_base64, 'base64'));
  fs.writeFileSync(c, JSON.stringify(res.alignment));
  const al = res.alignment;
  console.log('fertig', b, 'Dauer', al.character_end_times_seconds.at(-1).toFixed(2), 's', 'Zeichen', [...text].length);
  // Atemgeräusche in den Pausen entfernen (Vorgabe des Nutzers): <out>-clean.wav
  const clean = b.replace(/\.mp3$/, '-clean.wav');
  execFileSync('node', ['tools/debreath.mjs', b, c, clean], {stdio: 'inherit'});
} else {
  console.log('node tools/eleven.mjs estimate|cost|speak …');
  process.exit(1);
}
