// Schneidet die Aufnahme an gemessenen Pausen: `gap` verlängert nur echte Satzpausen, kein Wort wird zerteilt.
export type Section = [number, number, string];
type Clip = {from: number; to: number; at: number; a0: number; a1: number};
const MIN_PAUSE = 0.38;

export const buildClips = (S: Section[], CUT: number[], END: number, WORDS: [string, number][][], gap: Record<number, number>) => {
  if (CUT.length !== S.length - 1 || WORDS.length !== S.length) throw new Error('Schnitte passen nicht zu den Abschnitten');
  const clips: Clip[] = [];
  let cur = 0;
  S.forEach(([from, to], i) => {
    const natural = i === 0 ? 0 : from - S[i - 1][1];
    const want = gap[i - 1];
    if (i > 0 && want !== undefined && (natural < MIN_PAUSE || !/[.?!]$/.test(S[i - 1][2]))) throw new Error(`Stille nach Abschnitt ${i - 1} liegt nicht in einer Satzpause (${natural.toFixed(2)} s)`);
    if (i > 0 && !(CUT[i - 1] >= S[i - 1][1] && CUT[i - 1] <= from)) throw new Error(`Schnitt ${i - 1} liegt nicht in der Pause`);
    const at = i === 0 ? 0 : cur + Math.max(natural, want ?? natural);
    clips.push({from, to, at, a0: i === 0 ? 0 : CUT[i - 1], a1: i === S.length - 1 ? END : CUT[i]});
    cur = at + (to - from);
  });
  // Clips ohne eingefügte Stille dazwischen laufen als ein Tonstück
  const pieces: {start: number; a0: number; a1: number}[] = [];
  clips.forEach((c) => {
    const start = c.at - (c.from - c.a0);
    const last = pieces[pieces.length - 1];
    if (last && Math.abs(last.start + (last.a1 - last.a0) - start) < 1e-6) last.a1 = c.a1;
    else pieces.push({start, a0: c.a0, a1: c.a1});
  });
  if (Math.abs(pieces.reduce((s, p) => s + (p.a1 - p.a0), 0) - END) > 1e-6) throw new Error('Stimmstücke nicht lückenlos');
  const A = (i: number) => clips[i].at;
  const E = (i: number) => clips[i].at + (clips[i].to - clips[i].from);
  // Wortanfang im Video: Abschnitt, Wort, wievieltes Vorkommen
  const W = (i: number, word: string, nth = 0) => {
    const hits = WORDS[i].filter(([w]) => w === word);
    if (!hits[nth]) throw new Error(`Wort „${word}“ (${nth}) fehlt in Abschnitt ${i}: ${WORDS[i].map((w) => w[0]).join(' ')}`);
    return clips[i].at + Math.max(0, hits[nth][1] - clips[i].from);
  };
  const total = Math.round((E(S.length - 1) + 1.0) * 10) / 10;
  return {clips, pieces, A, E, W, total};
};
