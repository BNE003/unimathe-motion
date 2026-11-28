import {useEffect, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {loadFont as loadBricolage} from '@remotion/google-fonts/BricolageGrotesque';
import {loadFont as loadInter} from '@remotion/google-fonts/Inter';
import {loadFont as loadMono} from '@remotion/google-fonts/JetBrainsMono';

// Display: Bricolage Grotesque (charakterstark, nah an der Website-Headline)
// Text: Inter · Kicker/Labels: JetBrains Mono · Formeln: KaTeX
export const FONT = {
  display: loadBricolage('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin', 'latin-ext']}).fontFamily,
  body: loadInter('normal', {weights: ['400', '500', '600', '700'], subsets: ['latin', 'latin-ext']}).fontFamily,
  mono: loadMono('normal', {weights: ['400', '500', '600'], subsets: ['latin']}).fontFamily,
};

// KaTeX-Schriften kommen über das CSS und müssen vor dem ersten Frame geladen sein
export const useTexFonts = () => {
  const [handle] = useState(() => delayRender('KaTeX-Schriften'));
  useEffect(() => {
    Promise.all(
      [
        '48px KaTeX_Main',
        'bold 48px KaTeX_Main',
        'italic 48px KaTeX_Math',
        'bold italic 48px KaTeX_Math',
        '48px KaTeX_Size1',
        '48px KaTeX_Size2',
        '48px KaTeX_Size3',
        '48px KaTeX_Size4',
        '48px KaTeX_AMS',
      ].map((f) => document.fonts.load(f)),
    ).then(() => continueRender(handle));
  }, [handle]);
};
