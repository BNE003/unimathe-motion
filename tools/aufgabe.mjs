// Standbilder und Render für Aufgabenvideos. Bündelt nur das eine Video, mit schlankem public-Ordner und festem Zielordner.
//   node tools/aufgabe.mjs stills <kürzel> <zielordner> <sekunden…>
//   node tools/aufgabe.mjs render <kürzel> <out.mp4>
// Erwartet src/<kürzel>/entry.tsx (registerRoot mit genau einer Composition id „Aufgabe“) und public/voice/<kürzel>-take1-clean.wav.
import {bundle} from '@remotion/bundler';
import {openBrowser, renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const [cmd, k, out, ...secs] = process.argv.slice(2);
const work = path.resolve('.aufgabe', k);
const pub = path.join(work, 'public');
fs.mkdirSync(path.join(pub, 'voice'), {recursive: true});
fs.cpSync('public/sfx', path.join(pub, 'sfx'), {recursive: true});
if (fs.existsSync('public/fonts')) fs.cpSync('public/fonts', path.join(pub, 'fonts'), {recursive: true});
const voice = `voice/${k}-take1-clean.wav`;
if (fs.existsSync('public/' + voice)) fs.cpSync('public/' + voice, path.join(pub, voice));

// Warteschlange über alle Arbeitsordner: höchstens so viele Läufe gleichzeitig, wie es Plätze gibt
const SLOTS = cmd === 'render' ? ['render'] : ['still-a'];
const LOCKS = path.join(os.tmpdir(), 'unimathe-aufgaben-locks');
fs.mkdirSync(LOCKS, {recursive: true});
const alive = (pid) => {
  try {
    process.kill(pid, 0);
    return true;
  } catch {
    return false;
  }
};
let mine = null;
while (!mine) {
  for (const s of SLOTS) {
    const f = path.join(LOCKS, s);
    try {
      fs.writeFileSync(f, String(process.pid), {flag: 'wx'});
      mine = f;
      break;
    } catch {
      const pid = Number(fs.readFileSync(f, 'utf8') || 0);
      if (pid && !alive(pid)) fs.unlinkSync(f);
    }
  }
  if (!mine) await new Promise((r) => setTimeout(r, 1500));
}
process.on('exit', () => {
  if (fs.existsSync(mine)) fs.unlinkSync(mine);
});

try {
  const serveUrl = await bundle({entryPoint: path.resolve('src', k, 'entry.tsx'), publicDir: pub, outDir: path.join(work, 'bundle')});
  const composition = await selectComposition({serveUrl, id: 'Aufgabe'});
  if (cmd === 'stills') {
    fs.mkdirSync(out, {recursive: true});
    const todo = [...secs];
    const puppeteerInstance = await openBrowser('chrome');
    const run = async () => {
      while (todo.length) {
        const s = todo.shift();
        const frame = Math.min(composition.durationInFrames - 1, Math.round(Number(s) * composition.fps));
        await renderStill({serveUrl, composition, puppeteerInstance, frame, output: path.join(out, `t${String(s).replace('.', '_')}.png`), scale: 0.5});
      }
    };
    await Promise.all([run(), run()]);
    await puppeteerInstance.close({silent: true});
  } else {
    let last = -1;
    await renderMedia({
      serveUrl, composition, codec: 'h264', crf: 18, pixelFormat: 'yuv420p', outputLocation: out, concurrency: 5,
      onProgress: ({progress}) => {
        const p = Math.floor(progress * 10);
        if (p !== last) console.log(`${(last = p) * 10}%`);
      },
    });
  }
  console.log('fertig', out);
  process.exit(0);
} catch (e) {
  console.error(e);
  process.exit(1);
}
