// Formeln: KaTeX mit Farb-Makros und benannten Formelteilen.
//
//   \k{lam}{\lambda}   markiert einen Formelteil mit dem Schlüssel „lam“
//   \cY{…} \cK{…} \cM{…} \cS{…} \cL{…} \cW{…} \cN{…}   Farben aus MATH (Gelb, Koralle, Mint, Himmel, Lavendel, Kreide, Nebel)
//
// <Tex>       eine Formel; einzelne Teile per Schlüssel ein-/ausblenden, verschieben, markieren
// <TexMorph>  Übergang zwischen zwei Formeln: gleiche Schlüssel wandern an ihren neuen Platz
// <FlyIn>     ein Wert fliegt von einem Punkt im Bild an seinen Platz in einer Formel
import 'katex/dist/katex.min.css';
import katex from 'katex';
import React, {useEffect, useId, useLayoutEffect, useMemo, useRef, useState} from 'react';
import {continueRender, delayRender} from 'remotion';
import {clamp, glide, lerp, prog} from './motion';
import {MATH, TEXT, TYPE} from './tokens';

const hx = (c: string) => c.replace('#', '##'); // „#“ muss in KaTeX-Makros verdoppelt werden
export const MACROS: Record<string, string> = {
  '\\cY': `\\textcolor{${hx(MATH.yellow.base)}}{#1}`,
  '\\cK': `\\textcolor{${hx(MATH.coral.base)}}{#1}`,
  '\\cM': `\\textcolor{${hx(MATH.mint.base)}}{#1}`,
  '\\cS': `\\textcolor{${hx(MATH.sky.base)}}{#1}`,
  '\\cL': `\\textcolor{${hx(MATH.lavender.base)}}{#1}`,
  '\\cW': `\\textcolor{${hx(MATH.chalk.base)}}{#1}`,
  '\\cN': `\\textcolor{${hx(MATH.mist.base)}}{#1}`,
  '\\k': '\\htmlData{k=#1}{#2}',
};

const cache = new Map<string, string>();
export const texHtml = (tex: string, display = false) => {
  const id = `${display ? 'D' : 'I'}${tex}`;
  let h = cache.get(id);
  if (!h) {
    h = katex.renderToString(tex, {
      throwOnError: true,
      strict: false,
      displayMode: display,
      macros: {...MACROS},
      trust: (ctx) => ctx.command === '\\htmlData',
    });
    cache.set(id, h);
  }
  return h;
};

export type Rect = {x: number; y: number; w: number; h: number; cx: number; cy: number; txt: string};
export type Rects = Record<string, Rect>;

// Misst alle Formelteile mit Schlüssel relativ zum Anker – unabhängig von Skalierungen der Vorfahren.
const useKeyRects = (anchor: React.RefObject<HTMLDivElement | null>, roots: React.RefObject<HTMLDivElement | null>[], dep: string) => {
  const [rects, setRects] = useState<Rects[] | null>(null);
  useLayoutEffect(() => {
    let alive = true;
    let done = false;
    const handle = delayRender('Formelteile messen');
    const finish = () => {
      if (!done) {
        done = true;
        continueRender(handle);
      }
    };
    document.fonts.ready.then(() => {
      if (!alive) return finish();
      const a = anchor.current!.getBoundingClientRect();
      const s = a.width / 100 || 1;
      const out = roots.map((r) => {
        const m: Rects = {};
        r.current?.querySelectorAll<HTMLElement>('[data-k]').forEach((el) => {
          const b = el.getBoundingClientRect();
          const x = (b.left - a.left) / s;
          const y = (b.top - a.top) / s;
          const w = b.width / s;
          const h = b.height / s;
          m[el.dataset.k!] = {x, y, w, h, cx: x + w / 2, cy: y + h / 2, txt: el.textContent ?? ''};
        });
        return m;
      });
      setRects(out);
      requestAnimationFrame(() => requestAnimationFrame(finish));
    });
    return () => {
      alive = false;
      finish();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [dep]);
  return rects;
};

const scopeOf = (id: string) => `tx${id.replace(/[^a-zA-Z0-9]/g, '')}`;

export type KeyStyle = {opacity?: number; dx?: number; dy?: number; scale?: number; ink?: string; visible?: boolean};

const keyCss = (scope: string, keys: Record<string, KeyStyle | undefined>) =>
  [
    `.${scope} [data-k]{display:inline-block;transform-origin:50% 55%}`,
    ...Object.entries(keys).map(([k, s]) => {
      if (!s) return '';
      const r: string[] = [];
      if (s.opacity !== undefined) r.push(`opacity:${s.opacity}`);
      if (s.dx || s.dy || (s.scale !== undefined && s.scale !== 1))
        r.push(`transform:translate(${s.dx ?? 0}px,${s.dy ?? 0}px) scale(${s.scale ?? 1})`);
      if (s.visible !== undefined) r.push(`visibility:${s.visible ? 'visible' : 'hidden'}`);
      let css = `.${scope} [data-k="${k}"]{${r.join(';')}}`;
      if (s.ink) css += `.${scope} [data-k="${k}"] *{color:${s.ink} !important}`;
      return css;
    }),
  ].join('\n');

type Place = {x: number; y: number; align?: number; valign?: number}; // align/valign: 0 = links/oben, 0.5 = Mitte, 1 = rechts/unten

export type TexProps = Place & {
  tex: string;
  size?: number;
  color?: string;
  display?: boolean;
  opacity?: number;
  keys?: Record<string, KeyStyle | undefined>;
  marks?: Record<string, number>; // gelber Marker hinter einem Formelteil, 0..1
  rings?: Record<string, {p: number; color?: string}>; // dezenter Rahmen um einen Formelteil
  onRects?: (abs: Rects) => void; // absolute Bildschirmpositionen der Teile (ohne transformierte Vorfahren)
  style?: React.CSSProperties;
};

export const Tex: React.FC<TexProps> = ({
  tex,
  x,
  y,
  align = 0,
  valign = 0.5,
  size = TYPE.tex,
  color = TEXT.primary,
  display = false,
  opacity = 1,
  keys = {},
  marks = {},
  rings = {},
  onRects,
  style,
}) => {
  const scope = scopeOf(useId());
  const anchor = useRef<HTMLDivElement>(null);
  const root = useRef<HTMLDivElement>(null);
  const html = useMemo(() => texHtml(tex, display), [tex, display]);
  const rects = useKeyRects(anchor, [root], tex + size)?.[0];
  useEffect(() => {
    if (rects && onRects) {
      const abs: Rects = {};
      for (const [k, r] of Object.entries(rects)) abs[k] = {...r, x: r.x + x, y: r.y + y, cx: r.cx + x, cy: r.cy + y};
      onRects(abs);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rects, x, y]);
  // Text auf dem Marker wird dunkel
  const allKeys: Record<string, KeyStyle | undefined> = {...keys};
  for (const [k, p] of Object.entries(marks)) if (glide(p) > 0.55) allKeys[k] = {...allKeys[k], ink: TEXT.onYellow};
  return (
    <div className={scope} style={{position: 'absolute', left: x, top: y, opacity, ...style}}>
      <div ref={anchor} style={{position: 'absolute', left: 0, top: 0, width: 100, height: 1, visibility: 'hidden'}} />
      <style>{keyCss(scope, allKeys)}</style>
      {rects &&
        Object.entries(marks).map(([k, p]) => {
          const r = rects[k];
          if (!r || p <= 0) return null;
          const padX = size * 0.12;
          const hh = Math.min(r.h, size * 0.92) + size * 0.1; // Strut-Höhe von KaTeX nicht mitmarkieren
          return (
            <div
              key={`m${k}`}
              style={{
                position: 'absolute',
                left: r.x - padX,
                top: r.cy - hh / 2,
                width: r.w + 2 * padX,
                height: hh,
                background: MATH.yellow.base,
                borderRadius: size * 0.1,
                transform: `skewX(-6deg) scaleX(${glide(clamp(p))})`,
                transformOrigin: 'left center',
              }}
            />
          );
        })}
      {rects &&
        Object.entries(rings).map(([k, {p, color: c = MATH.yellow.base}]) => {
          const r = rects[k];
          if (!r || p <= 0) return null;
          const pad = size * 0.14;
          return (
            <div
              key={`r${k}`}
              style={{
                position: 'absolute',
                left: r.x - pad,
                top: r.y - pad * 0.7,
                width: r.w + 2 * pad,
                height: r.h + 1.4 * pad,
                border: `3px solid ${c}`,
                borderRadius: size * 0.16,
                opacity: clamp(p),
                transform: `scale(${lerp(1.15, 1, glide(clamp(p)))})`,
              }}
            />
          );
        })}
      <div
        ref={root}
        style={{
          position: 'absolute',
          left: 0,
          top: 0,
          transform: `translate(${-align * 100}%, ${-valign * 100}%)`,
          fontSize: size,
          lineHeight: 1,
          color,
          whiteSpace: 'nowrap',
        }}
        dangerouslySetInnerHTML={{__html: html}}
      />
    </div>
  );
};

// Formel im Textfluss (z. B. in einer Zeile neben Fließtext)
export const TexInline: React.FC<{tex: string; size?: number; color?: string; style?: React.CSSProperties}> = ({tex, size = TYPE.tex, color, style}) => (
  <span style={{fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap', ...style}} dangerouslySetInnerHTML={{__html: texHtml(tex)}} />
);

// Übergang zwischen zwei Formeln. Teile mit gleichem Schlüssel wandern (FLIP), der Rest blendet über.
export const TexMorph: React.FC<
  Place & {from: string; to: string; p: number; size?: number; color?: string; opacity?: number; style?: React.CSSProperties}
> = ({from, to, p, x, y, align = 0, valign = 0.5, size = TYPE.tex, color = TEXT.primary, opacity = 1, style}) => {
  const scope = scopeOf(useId());
  const anchor = useRef<HTMLDivElement>(null);
  const rFrom = useRef<HTMLDivElement>(null);
  const rTo = useRef<HTMLDivElement>(null);
  const rects = useKeyRects(anchor, [rFrom, rTo], from + '|' + to + size);
  const hFrom = useMemo(() => texHtml(from), [from]);
  const hTo = useMemo(() => texHtml(to), [to]);
  const e = glide(clamp(p));
  const layer = (ref: React.RefObject<HTMLDivElement | null> | null, html: string, cls: string, o: number, extra?: React.CSSProperties) => (
    <div
      ref={ref}
      className={cls}
      style={{
        position: 'absolute',
        left: 0,
        top: 0,
        transform: `translate(${-align * 100}%, ${-valign * 100}%)`,
        fontSize: size,
        lineHeight: 1,
        color,
        whiteSpace: 'nowrap',
        opacity: o,
        ...extra,
      }}
      dangerouslySetInnerHTML={{__html: html}}
    />
  );
  let css = `.${scope} [data-k]{display:inline-block;transform-origin:50% 50%}`;
  const shared: string[] = [];
  if (rects) {
    const [a, b] = rects;
    // nur Teile mit gleichem Inhalt wandern; geänderter Inhalt (A → B) blendet über
    for (const k of Object.keys(b)) if (a[k] && a[k].txt === b[k].txt) shared.push(k);
    // alte Ebene: geteilte Teile ausblenden; neue Ebene: geteilte Teile ausblenden; Wander-Ebene: nur geteilte Teile
    for (const k of shared) {
      css += `.${scope} .old [data-k="${k}"],.${scope} .new [data-k="${k}"]{visibility:hidden}`;
      const fa = a[k];
      const tb = b[k];
      const dx = (fa.cx - tb.cx) * (1 - e);
      const dy = (fa.cy - tb.cy) * (1 - e);
      const s = lerp(fa.h / tb.h, 1, e);
      css += `.${scope} .move [data-k="${k}"]{visibility:visible;transform:translate(${dx}px,${dy}px) scale(${s})}`;
    }
    css += `.${scope} .move{visibility:hidden}`;
  }
  return (
    <div className={scope} style={{position: 'absolute', left: x, top: y, opacity, ...style}}>
      <div ref={anchor} style={{position: 'absolute', left: 0, top: 0, width: 100, height: 1, visibility: 'hidden'}} />
      <style>{css}</style>
      {layer(rFrom, hFrom, 'old', rects ? 1 - prog(p, 0, 0.45) : p < 0.5 ? 1 : 0)}
      {layer(rTo, hTo, 'new', rects ? prog(p, 0.45, 0.55) : p < 0.5 ? 0 : 1)}
      {rects && layer(null, hTo, 'move', 1)}
    </div>
  );
};

// Ein Wert fliegt auf einem Bogen von „from“ (Bildpunkt) an seinen Platz „to“ (z. B. Rect.cx/cy aus onRects).
export const FlyIn: React.FC<{
  tex: string;
  from: [number, number];
  to: [number, number] | null;
  p: number;
  size?: number;
  toSize?: number;
  color?: string;
  arc?: number; // Bogenhöhe in px (negativ = nach oben)
  glow?: string;
}> = ({tex, from, to, p, size = TYPE.texSmall, toSize, color = TEXT.primary, arc = -120, glow}) => {
  if (!to || p <= 0 || p >= 1) return null;
  const e = glide(p);
  const xx = lerp(from[0], to[0], e);
  const yy = lerp(from[1], to[1], e) + arc * Math.sin(Math.PI * e);
  const s = lerp(1, (toSize ?? size) / size, e);
  return (
    <div
      style={{
        position: 'absolute',
        left: xx,
        top: yy,
        transform: `translate(-50%, -50%) scale(${s})`,
        fontSize: size,
        lineHeight: 1,
        color,
        whiteSpace: 'nowrap',
        textShadow: glow ? `0 0 24px ${glow}` : undefined,
      }}
      dangerouslySetInnerHTML={{__html: texHtml(tex)}}
    />
  );
};

// Hilfs-Hook: sammelt Teilpositionen mehrerer Formeln unter einem Namen
export const useAnchors = () => {
  const [all, setAll] = useState<Record<string, Rects>>({});
  const reg = useMemo(() => {
    const fns: Record<string, (r: Rects) => void> = {};
    return (name: string) =>
      (fns[name] ??= (r: Rects) => setAll((prev) => ({...prev, [name]: r})));
  }, []);
  const at = (name: string, key: string): [number, number] | null => {
    const r = all[name]?.[key];
    return r ? [r.cx, r.cy] : null;
  };
  return {reg, at, all};
};
