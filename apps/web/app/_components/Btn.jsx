'use client';

import { useState } from 'react';

const SIZES = {
  sm: { h: 26, px: 10, f: 12 },
  md: { h: 32, px: 12, f: 13 },
  lg: { h: 40, px: 16, f: 14 },
};

const VARIANTS = {
  primary: { bg: 'var(--accent)', fg: 'var(--accent-on)', bd: 'transparent', hover: 'color-mix(in oklab, var(--accent) 88%, #000)' },
  solid:   { bg: 'var(--ink)', fg: 'var(--bg-paper)', bd: 'transparent', hover: 'var(--ink-2)' },
  outline: { bg: 'transparent', fg: 'var(--ink)', bd: 'var(--rule-strong)', hover: 'var(--bg-sunken)' },
  ghost:   { bg: 'transparent', fg: 'var(--ink-2)', bd: 'transparent', hover: 'var(--bg-sunken)' },
  soft:    { bg: 'var(--bg-sunken)', fg: 'var(--ink)', bd: 'transparent', hover: 'var(--bg-elevated)' },
};

export default function Btn({
  children, variant = 'ghost', size = 'md',
  icon, onClick, type = 'button', style, title, as,
  ...rest
}) {
  const s = SIZES[size];
  const v = VARIANTS[variant];
  const [hover, setHover] = useState(false);
  const Component = as || 'button';
  const baseProps = Component === 'button' ? { type, onClick, title } : { onClick, title };
  return (
    <Component {...baseProps} {...rest}
      onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
      style={{
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 6,
        whiteSpace: 'nowrap', textDecoration: 'none',
        height: s.h, padding: `0 ${s.px}px`, fontSize: s.f,
        background: hover ? v.hover : v.bg, color: v.fg,
        border: v.bd === 'transparent' ? 0 : `1px solid ${v.bd}`,
        borderRadius: 'var(--r-md)',
        boxShadow: variant === 'primary' || variant === 'solid' ? 'var(--bevel-out)' : 'none',
        fontWeight: 500, letterSpacing: '-.005em',
        cursor: 'default', transition: 'background 120ms ease',
        ...style,
      }}>
      {icon}{children}
    </Component>
  );
}
