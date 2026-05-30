const PALETTES = {
  kbd:    { a: '#fbbf24', b: '#92400e', glyph: '⌨' },
  rust:   { a: '#f97316', b: '#7c2d12', glyph: 'rs' },
  pcb:    { a: '#10b981', b: '#064e3b', glyph: '◉' },
  moon:   { a: '#818cf8', b: '#1e1b4b', glyph: '☾' },
  farm:   { a: '#84cc16', b: '#365314', glyph: '⌬' },
  noprod: { a: '#ef4444', b: '#7f1d1d', glyph: '!' },
};

export default function GroupCover({ kind }) {
  const p = PALETTES[kind] || PALETTES.kbd;
  return (
    <div style={{
      width: '100%', height: '100%',
      background: `linear-gradient(135deg, ${p.a}, ${p.b})`,
      position: 'relative', overflow: 'hidden',
      display: 'flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: 'var(--font-mono)', fontWeight: 700,
      color: 'rgba(255,255,255,0.85)', fontSize: 36,
      letterSpacing: '-.04em',
    }}>
      <span style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'radial-gradient(circle at 20% 80%, rgba(255,255,255,.18), transparent 40%)',
      }} />
      {p.glyph}
    </div>
  );
}
