import {deSrc, items, FILES} from './lib.mjs';
for (const d of process.argv.slice(2)) {
  console.log(`\n##### ${d}`);
  console.log(deSrc(`src/${d}/voice.txt`).trim());
  const tl = items(deSrc(`src/${d}/timeline.ts`), 'timeline.ts');
  console.log('--cues: ' + tl.cues.map((c, i) => `${i}${c.gap ? 'G' : ''}${c.c?.endsWith('WE') ? 'E' : ''}${c.occ ? '#' + c.occ : ''}=${c.text}`).join(' | '));
  for (const f of FILES) {
    let src; try { src = deSrc(`src/${d}/${f}`); } catch { continue; }
    const it = items(src, f).out;
    const seen = new Map();
    const L = [];
    it.forEach((x, i) => { if (seen.has(x.text)) { return; } seen.set(x.text, i); L.push(`${f[0]}${i}${x.kind === 'raw' ? 'r' : x.kind === 'tpl' ? 't' : ''}=${x.text}`); });
    if (L.length) console.log('--' + f + '\n' + L.join('\n'));
  }
}
