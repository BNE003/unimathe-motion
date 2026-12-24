// node tools/en/build.mjs [--tts] <dir…>: Übersetzung (tr/<dir>.txt) auf die deutschen Quellen anwenden, prüfen, optional vertonen
import fs from 'node:fs';
import {execFileSync} from 'node:child_process';
import {items, deSrc, autofix, FILES} from './lib.mjs';
// Kleine Stellen, die nur die englische Fassung braucht (Komma über zwei Teile, längeres Wort)
const PATCH = [
  ['ifr3', 'scene.ts', "['1,', '5']", "['1.', '5']"],
  ['ifr0', 'Video.tsx', "[p0[0], p0[1] - 22], 'finish line'", "[p1[0], p1[1] + 24], 'finish line'"],
  ['iin1', 'scene.ts', "'w ⇒ f'", "'t ⇒ f'"],
  ['igr2', 'scene.ts', "{k: 'oben',", "{k: 'top',"],
  ['igr2', 'scene.ts', "{k: 'links',", "{k: 'left',"],
  ['igr2', 'scene.ts', "{k: 'rechts',", "{k: 'right',"],
  ['iri4', 'scene.ts', "'1331 : 11 = 121'", "'1331 ÷ 11 = 121'"],
  ['iri4', 'scene.ts', '3x+1) : (x+1)', '3x+1) ÷ (x+1)'],
  ['idr1', 'scene.ts', "'(−2 | −8)'", "'(−2, −8)'"],
  ['iir5', 'scene.ts', "'(e | 1)'", "'(e, 1)'"],
  ['idr3', 'scene.ts', "'H', {size: 28", "'max', {size: 28"],
  ['idr3', 'scene.ts', "'T', {size: 28", "'min', {size: 28"],
  ['idr3', 'Video.tsx', String.raw`\cY{H(-1 \mid 2)}, \quad \cY{T(1 \mid -2)}`, String.raw`\cY{\text{max }(-1, 2)}, \quad \cY{\text{min }(1, -2)}`],
];
const args = process.argv.slice(2);
const tts = args.includes('--tts');
let bad = false;
const lit = (s) => (s.includes("'") ? JSON.stringify(s) : `'${s.replace(/\\/g, '\\\\')}'`);
const splice = (src, reps) => { reps.sort((a, b) => b.s - a.s); for (const r of reps) src = src.slice(0, r.s) + r.t + src.slice(r.e); return src; };
for (const d of args.filter((a) => !a.startsWith('--'))) {
  const err = (m) => { bad = true; console.log(`FEHLER ${d}: ${m}`); };
  const [voice0, cueT, uiT = ''] = fs.readFileSync(`tools/en/tr/${d}.txt`, 'utf8').split(/^===\s*$/m);
  const voice = voice0.trim() + '\n';
  const tlSrc = deSrc(`src/${d}/timeline.ts`);
  const {cues} = items(tlSrc, 'timeline.ts');
  const en = cueT.trim().split(/\s*\|\s*|\n+/).map((s) => s.trim()).filter(Boolean);
  if (en.length !== cues.length) { err(`Cues ${en.length} statt ${cues.length}`); console.log(cues.map((c, i) => `${i}: ${c.text} → ${en[i]}`).join('\n')); continue; }
  const pos = (t, p, o = 0) => { let i = -1; for (let k = 0; k <= o; k++) { i = t.indexOf(p, i + 1); if (i < 0) return -1; } return i; };
  const deV = deSrc(`src/${d}/voice.txt`).trim().replace(/\n{2,}/g, '\n\n');
  const seq = [];
  const newOcc = en.map((p, i) => { const m = p.match(/^(.*)#(\d)$/); if (m) { en[i] = m[1]; return +m[2]; } return undefined; });
  cues.forEach((c, i) => {
    const o = newOcc[i] ?? 0;
    const e = pos(voice, en[i], o);
    if (e < 0) return err(`Cue ${i} „${en[i]}“ (${o}) fehlt im Text [${c.text}]`);
    if (!/^\w/.test(en[i]) ) err(`Cue ${i} beginnt nicht mit Buchstabe`);
    if (e > 0 && /[A-Za-z]/.test(voice[e - 1])) err(`Cue ${i} „${en[i]}“ mitten im Wort`);
    if (c.gap) { if (!/[.?!:”"]$/.test(en[i])) err(`Pause ${i} nicht am Satzende: ${en[i]}`); return; }
    const dp = pos(deV, c.text, +(c.occ ?? 0));
    seq.push([dp, e, i]);
  });
  seq.sort((a, b) => a[0] - b[0]);
  seq.forEach((x, k) => { if (k && x[1] < seq[k - 1][1] && x[0] !== seq[k - 1][0]) console.log(`  Reihenfolge ${d}: ${x[2]} „${en[x[2]]}“ liegt vor ${seq[k - 1][2]} „${en[seq[k - 1][2]]}“`); if (k && x[1] === seq[k - 1][1] && x[0] !== seq[k - 1][0]) console.log(`  gleich ${d}: ${x[2]} und ${seq[k-1][2]} „${en[x[2]]}“`); });
  let tl = splice(tlSrc, cues.map((c, i) => ({s: c.s, e: c.e, t: lit(en[i])})));
  // Vorkommen (occ) anpassen
  if (cues.some((c, i) => c.occ || newOcc[i])) {
    const c2 = items(tl, 'timeline.ts').cues;
    const reps = [];
    c2.forEach((c, i) => {
      const want = newOcc[i] ?? 0;
      if (+(c.occ ?? 0) === want) return;
      const m = tl.slice(c.e).match(c.gap ? /^\s*,\s*[^,\]]+,\s*(\d+)/ : /^\s*,\s*(\d+)/);
      if (m) { const s = c.e + m[0].length - m[1].length; reps.push({s, e: s + m[1].length, t: String(want)}); }
      else if (!c.gap) reps.push({s: c.e, e: c.e, t: `, ${want}`});
      else { const m2 = tl.slice(c.e).match(/^\s*,\s*[^,\]]+/); reps.push({s: c.e + m2[0].length, e: c.e + m2[0].length, t: `, ${want}`}); }
    });
    tl = splice(tl, reps);
  }
  tl = tl.replace(/voice\/[\w-]+?-take\d+[\w-]*\.(wav|mp3)/, `voice/${d}-en-take1-clean.wav`);
  if (!tl.includes(`${d}-en-take1-clean`)) err('Stimmdatei nicht ersetzt');
  fs.writeFileSync(`src/${d}/timeline.ts`, tl);
  const map = {};
  for (const l of uiT.trim().split('\n').filter(Boolean)) { const m = l.match(/^([Vsm]\d+)[rt]?=(.*)$/); if (!m) { err('UI-Zeile: ' + l); continue; } map[m[1]] = m[2]; }
  for (const f of FILES) {
    if (!fs.existsSync(`tools/en/de/src/${d}/${f}`)) continue;
    let src = deSrc(`src/${d}/${f}`);
    const it = items(src, f).out;
    const byText = {};
    it.forEach((x, i) => { const v = map[f[0] + i]; if (v !== undefined) byText[x.text] = {v, own: i}; });
    Object.keys(map).filter((k) => k[0] === f[0] && +k.slice(1) >= it.length).forEach((k) => err('unbekannte ID ' + k));
    const reps = [];
    const left = new Set();
    it.forEach((x, i) => {
      const v = map[f[0] + i] ?? byText[x.text]?.v;
      if (v === undefined) { left.add(x.text); return; }
      let t = v;
      if (x.kind === 'jsx') {
        const lead = /^[.,;:!?]/.test(v) ? '' : x.raw.match(/^\s*/)[0], trail = x.raw.match(/\s*$/)[0];
        t = v === '∅' ? '' : lead + (/[{}<>]/.test(v) ? `{${JSON.stringify(v)}}` : v) + trail;
      } else if (x.kind === 'attr') t = /["\\]/.test(v) ? `{${JSON.stringify(v)}}` : `"${v}"`;
      else if (x.kind === 'str') t = lit(v);
      reps.push({s: x.s, e: x.e, t});
    });
    src = autofix(splice(src, reps));
    // Dezimalkomma in unübersetzten Zeichenketten; Schlüssel wie '0,-1,0' bleiben
    let end = -1;
    const fix = [];
    for (const x of items(src, f).out.sort((a, b) => a.s - b.s || b.e - a.e)) {
      if (x.kind === 'raw' || !left.has(x.text) || x.s < end || /^-?\d+(,-?\d+){2,}$/.test(x.text)) continue;
      const r = src.slice(x.s, x.e);
      const n = r.replace(/(?<![\d,])(\d+),(\d+)(?![\d,])/g, '$1.$2');
      if (n !== r) { fix.push({s: x.s, e: x.e, t: n}); end = x.e; }
    }
    src = splice(src, fix);
    if (fix.length) console.log(`  Dezimalpunkt ${d}/${f}: ${fix.map((x) => x.t.slice(0, 60)).join(' ¦ ')}`);
    for (const [pd, pf, von, nach] of PATCH) if (pd === d && pf === f) { if (!src.includes(von)) err('Patch passt nicht: ' + von); src = src.replace(von, nach); }
    fs.writeFileSync(`src/${d}/${f}`, src);
    const l = [...left].filter((t) => !/^[a-z]+$/.test(t) || /^(oder|und|ist|gerade|ungerade|wahr|falsch|nicht|kein|keine|mal|ja|nein|von|nach|mit|aus)$/.test(t));
    if (l.length) console.log(`  unverändert ${d}/${f}: ${l.join(' ¦ ')}`);
  }
  fs.writeFileSync(`src/${d}/voice.txt`, voice);
  const al = `src/${d}/alignment.json`, mp3 = `public/voice/${d}-en-take1.mp3`;
  const want = voice.trim().replace(/\n{2,}/g, '\n\n');
  const cur = fs.existsSync(mp3) ? JSON.parse(fs.readFileSync(al)).characters.join('') : null;
  if (bad) continue;
  if (cur !== want) {
    if (tts) {
      execFileSync('node', ['tools/eleven.mjs', 'speak', `src/${d}/voice.txt`, mp3, al], {stdio: 'pipe', env: {...process.env, ELEVEN_VOICE: 'xKhbyU7E3bC6T89Kn26c', ELEVEN_LANG: 'en'}});
      console.log(`${d} vertont`);
    } else if (!fs.existsSync(mp3)) execFileSync('node', ['tools/eleven.mjs', 'estimate', `src/${d}/voice.txt`, al]);
    else console.log(`${d}: Text geändert, Aufnahme veraltet`);
  }
}
process.exit(bad ? 1 : 0);
