// Schriften für Text auf der Canvas-Bühne. Canvas lädt Webfonts nicht von selbst nach; ohne Vorladen erscheint im
// ersten Bild eine Ersatzschrift. Der Hook hält das Rendern an, bis alle Schnitte geladen sind, und liefert dann true,
// damit die Bühne mit den richtigen Schriften neu gezeichnet wird.
import {useEffect, useLayoutEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {FONT} from '../ds/fonts';

export const useCanvasFonts = () => {
  const [handle] = useState(() => delayRender('Canvas-Schriften'));
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const specs = ['500', '600', '700'].flatMap((w) => [`${w} 40px "${FONT.body}"`, `${w} 40px "${FONT.mono}"`]);
    Promise.all(specs.map((f) => document.fonts.load(f))).then(() => setReady(true));
  }, []);
  useLayoutEffect(() => {
    if (ready) continueRender(handle);
  }, [ready, handle]);
  return ready;
};
