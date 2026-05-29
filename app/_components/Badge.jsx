const TONES = {
  default: { bg: 'var(--bg-sunken)', fg: 'var(--ink-2)' },
  accent:  { bg: 'var(--accent-soft)', fg: 'var(--accent-ink)' },
  pin:     { bg: 'color-mix(in oklab, var(--pin) 18%, var(--bg-paper))', fg: 'var(--pin)' },
  new:     { bg: 'color-mix(in oklab, var(--new) 18%, var(--bg-paper))', fg: 'var(--new)' },
  danger:  { bg: 'color-mix(in oklab, var(--danger) 18%, var(--bg-paper))', fg: 'var(--danger)' },
  ghost:   { bg: 'transparent', fg: 'var(--ink-3)' },
};

export default function Badge({ children, tone = 'default', mono = true, style }) {
  const c = TONES[tone] || TONES.default;
  return (
    <span className={mono ? 'mono' : ''} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 7px', fontSize: 11, fontWeight: 500,
      background: c.bg, color: c.fg,
      border: tone === 'ghost' ? '1px solid var(--rule)' : 0,
      borderRadius: 'var(--r-pill)',
      lineHeight: 1.6,
      ...style,
    }}>{children}</span>
  );
}
