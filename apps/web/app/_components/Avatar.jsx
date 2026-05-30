'use client';

import { useAvatarVariant } from '@/app/_lib/avatarContext';

function hash(str) {
  let h = 5381;
  for (let i = 0; i < str.length; i++) h = ((h << 5) + h) + str.charCodeAt(i);
  return Math.abs(h);
}

const PALETTES = [
  ['#f59e0b', '#b45309'], ['#10b981', '#065f46'], ['#3b82f6', '#1e40af'],
  ['#ec4899', '#9d174d'], ['#8b5cf6', '#5b21b6'], ['#ef4444', '#7f1d1d'],
  ['#14b8a6', '#115e59'], ['#84cc16', '#3f6212'], ['#06b6d4', '#155e75'],
];

export default function Avatar({ name = '?', size, style, variant: variantProp }) {
  const ctxVariant = useAvatarVariant();
  const v = variantProp || ctxVariant || 'round';

  const sz = size || 'var(--avatar)';
  const initial = (name || '?').replace(/[^A-Za-z0-9]/g, '').slice(0, 2).toUpperCase() || '?';
  const [a, b] = PALETTES[hash(name) % PALETTES.length];

  const base = {
    width: sz, height: sz, flex: 'none',
    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
    fontFamily: 'var(--font-mono)', fontWeight: 600, fontSize: '0.55em',
    color: '#fff', userSelect: 'none', position: 'relative',
    ...style,
  };

  let inner;
  if (v === 'pixel') {
    const seed = hash(name);
    const cells = [];
    for (let y = 0; y < 8; y++) {
      for (let x = 0; x < 4; x++) {
        const on = ((seed >> ((y * 4 + x) % 31)) & 1) === 1 && y > 0 && y < 7;
        cells.push({ x, y, on });
        cells.push({ x: 7 - x, y, on });
      }
    }
    inner = (
      <svg viewBox="0 0 8 8" preserveAspectRatio="none"
        style={{ width: '100%', height: '100%', display: 'block', imageRendering: 'pixelated', borderRadius: 'var(--r-sm)' }}
        shapeRendering="crispEdges">
        <rect width="8" height="8" fill={b} />
        {cells.filter(c => c.on).map((c, i) => (
          <rect key={i} x={c.x} y={c.y} width="1" height="1" fill={a} />
        ))}
      </svg>
    );
  } else if (v === 'block') {
    inner = (
      <span style={{
        position: 'absolute', inset: 0, background: a,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontFamily: 'var(--font-mono)', fontWeight: 700,
        letterSpacing: '-.03em',
        boxShadow: 'inset 0 -3px 0 rgba(0,0,0,0.18)',
        borderRadius: 'var(--r-sm)',
      }}>{initial}</span>
    );
  } else {
    inner = (
      <span style={{
        position: 'absolute', inset: 0,
        background: `radial-gradient(circle at 30% 25%, ${a}, ${b})`,
        borderRadius: '50%',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        color: '#fff', fontWeight: 600, letterSpacing: '-.02em',
      }}>{initial}</span>
    );
  }

  return <span style={base}>{inner}</span>;
}
