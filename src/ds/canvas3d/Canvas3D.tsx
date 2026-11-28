// Bühne für 3D in Canvas 2D: eine Zeichenfläche über der CSS-Bühne, pro Frame komplett neu gezeichnet.
import React, {useLayoutEffect, useRef} from 'react';
import {H, W} from '../tokens';
import {Ctx} from './draw';

export const Canvas3D: React.FC<{t: number; draw: (ctx: Ctx, t: number) => void; style?: React.CSSProperties}> = ({t, draw, style}) => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 1;
    ctx.setLineDash([]);
    draw(ctx, t);
    ctx.globalAlpha = 1;
  }, [t, draw]);
  return <canvas ref={ref} width={W} height={H} style={{position: 'absolute', inset: 0, ...style}} />;
};
