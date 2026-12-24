// Gemeinsame Zeitachse der In-App-Vektorraum-Videos: Cues hängen an Wörtern der Sprachaufnahme.
// alignment: Zeichen mit Start-/Endzeit (tools/eleven.mjs). Denkpausen (gaps) werden als Stille nach einer Textstelle eingefügt.
export type Alignment = {characters: string[]; character_start_times_seconds: number[]; character_end_times_seconds: number[]; estimated?: boolean; cuts?: Record<string, number>};

export const makeVoiceTimeline = (AL: Alignment, intro: number, gaps: [string, number, number?][], name: string) => {
  const TEXT = AL.characters.join('');
  const S0 = AL.character_start_times_seconds;
  const E0 = AL.character_end_times_seconds;
  const find = (phrase: string, occ = 0) => {
    let i = -1;
    for (let k = 0; k <= occ; k++) {
      i = TEXT.indexOf(phrase, i + 1);
      if (i < 0) throw new Error(`${name} Timeline: „${phrase}“ (${occ}) nicht im Sprechtext`);
    }
    return i;
  };
  const ws = (p: string, occ = 0) => S0[find(p, occ)];
  const we = (p: string, occ = 0) => E0[find(p, occ) + [...p].length - 1];
  const voiceEnd = E0[E0.length - 1];
  const cuts = gaps
    .map(([p, g, occ]) => {
      // Ende des letzten gesprochenen Buchstabens (Satzzeichen tragen oft die ganze Pause)
      let k = find(p, occ ?? 0) + [...p].length - 1;
      while (k > 0 && !/[A-Za-zÄÖÜäöüß0-9]/.test(AL.characters[k])) k--;
      const end = E0[k];
      const i = find(p, occ ?? 0) + [...p].length;
      let j = i;
      while (j < AL.characters.length && !/[A-Za-zÄÖÜäöüß0-9]/.test(AL.characters[j])) j++;
      const next = j < S0.length ? S0[j] : end + 0.4; // Beginn des nächsten gesprochenen Wortes
      const mid = (end + next) / 2; // Schnitt mitten in der natürlichen Pause
      const at = AL.cuts?.[p] ?? mid; // gemessene leiseste Stelle, falls die Zeitstempel ungenau sind
      return {at, thr: Math.min(at, mid), gap: g};
    })
    .sort((a, b) => a.at - b.at);
  const V = (s: number) => intro + s + cuts.reduce((sum, c) => (c.thr <= s ? sum + c.gap : sum), 0);
  const clips = (() => {
    const b = [0, ...cuts.map((c) => c.at), voiceEnd + 0.4];
    return b.slice(0, -1).map((from, i) => ({from, to: b[i + 1], at: V(from), i}));
  })();
  return {
    ready: !AL.estimated,
    V,
    W: (p: string, occ = 0) => V(ws(p, occ)), // Videozeit, an der die Stelle beginnt
    WE: (p: string, occ = 0) => V(we(p, occ)), // … endet
    clips,
    voiceEnd: V(voiceEnd),
  };
};
