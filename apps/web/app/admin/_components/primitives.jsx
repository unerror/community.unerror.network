'use client';

import I from '@/app/_components/Icon';

export function PageHead({ title, sub, actions, tabs, tab, setTab }) {
  return (
    <div style={{ padding: '18px 22px 0' }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', gap: 14, flexWrap: 'wrap' }}>
        <div style={{ flex: 1, minWidth: 0 }}>
          <h1 className="display" style={{ margin: 0, fontSize: 24, fontWeight: 600, letterSpacing: '-.022em' }}>{title}</h1>
          {sub && <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 4 }}>{sub}</div>}
        </div>
        {actions && <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>{actions}</div>}
      </div>
      {tabs && (
        <div style={{ display: 'flex', gap: 0, marginTop: 14, borderBottom: '1px solid var(--rule)' }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab && setTab(t.id)} style={{
              padding: '9px 14px', fontSize: 12.5, fontWeight: 500,
              background: 'transparent', border: 0,
              color: t.id === tab ? 'var(--ink)' : 'var(--ink-3)',
              borderBottom: t.id === tab ? '2px solid var(--ink)' : '2px solid transparent',
              marginBottom: -1, cursor: 'default',
              display: 'inline-flex', alignItems: 'center', gap: 6,
            }}>
              {t.label}
              {t.count !== undefined && (
                <span className="mono" style={{ fontSize: 10, padding: '1px 6px', borderRadius: 999,
                  background: 'var(--bg-sunken)', color: 'var(--ink-3)' }}>{t.count}</span>
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PageBody({ children, style: s }) {
  return <div style={{ padding: '18px 22px 40px', ...s }}>{children}</div>;
}

export function Card({ children, style: s, padded = true, sunken = false }) {
  return (
    <div style={{
      background: sunken ? 'var(--bg-sunken)' : 'var(--bg-paper)',
      border: '1px solid var(--rule)',
      borderRadius: 8,
      padding: padded ? 16 : 0,
      ...s,
    }}>{children}</div>
  );
}

export function CardHead({ title, right, sub }) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10, marginBottom: 12 }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div className="mono" style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '.06em',
          textTransform: 'uppercase', color: 'var(--ink-3)' }}>{title}</div>
        {sub && <div style={{ fontSize: 11.5, color: 'var(--ink-3)', marginTop: 2 }}>{sub}</div>}
      </div>
      {right}
    </div>
  );
}

const PILL_TONES = {
  default: { bg: 'var(--bg-sunken)',  fg: 'var(--ink-2)',  bd: 'transparent' },
  ok:      { bg: 'color-mix(in oklab, #22c55e 14%, var(--bg-paper))', fg: '#15803d', bd: 'transparent' },
  info:    { bg: 'color-mix(in oklab, var(--new) 14%, var(--bg-paper))', fg: 'var(--new)', bd: 'transparent' },
  warn:    { bg: 'var(--warn-soft, color-mix(in oklab, #ca8a04 18%, var(--bg-paper)))',  fg: 'var(--warn, #ca8a04)',   bd: 'transparent' },
  danger:  { bg: 'var(--danger-soft, color-mix(in oklab, var(--danger) 16%, var(--bg-paper)))', fg: 'var(--danger)', bd: 'transparent' },
  accent:  { bg: 'var(--accent-soft)',fg: 'var(--accent-ink)', bd: 'transparent' },
  ghost:   { bg: 'transparent',       fg: 'var(--ink-3)',  bd: 'var(--rule)' },
};

export function Pill({ tone = 'default', children, dot = false, mono = true }) {
  const c = PILL_TONES[tone] || PILL_TONES.default;
  return (
    <span className={mono ? 'mono' : ''} style={{
      display: 'inline-flex', alignItems: 'center', gap: 4,
      padding: '2px 7px', fontSize: 10.5, fontWeight: 500,
      background: c.bg, color: c.fg,
      border: c.bd === 'transparent' ? 0 : `1px solid ${c.bd}`,
      borderRadius: 999, lineHeight: 1.6,
    }}>
      {dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: c.fg }} />}
      {children}
    </span>
  );
}

export function Sparkline({ data, height = 32, width = 120, stroke = 'var(--ink)', fill = 'none' }) {
  if (!data || data.length === 0) return null;
  const min = Math.min(...data), max = Math.max(...data);
  const range = max - min || 1;
  const step = width / (data.length - 1);
  const pts = data.map((v, i) => `${(i * step).toFixed(1)},${(height - ((v - min) / range) * (height - 4) - 2).toFixed(1)}`).join(' ');
  return (
    <svg width={width} height={height} style={{ display: 'block', overflow: 'visible' }}>
      <polyline points={pts} fill={fill === 'none' ? 'none' : fill} stroke={stroke} strokeWidth="1.6"
        strokeLinejoin="round" strokeLinecap="round" />
      <circle cx={width} cy={height - ((data[data.length-1] - min) / range) * (height - 4) - 2}
        r="2.5" fill={stroke} />
    </svg>
  );
}

export function MiniBars({ data, height = 32, width = 120, color = 'var(--ink)' }) {
  if (!data || data.length === 0) return null;
  const max = Math.max(...data) || 1;
  const bw = width / data.length;
  return (
    <svg width={width} height={height} style={{ display: 'block' }}>
      {data.map((v, i) => {
        const h = (v / max) * (height - 2);
        return <rect key={i} x={i * bw + 0.5} y={height - h} width={Math.max(bw - 2, 1)} height={h} fill={color} rx="1" />;
      })}
    </svg>
  );
}

export function Stat({ label, value, sub, delta, deltaTone = 'default', spark, sparkKind = 'line', accent }) {
  return (
    <div style={{
      padding: 14,
      background: 'var(--bg-paper)',
      border: '1px solid var(--rule)',
      borderRadius: 8,
    }}>
      <div className="mono" style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '.08em',
        textTransform: 'uppercase', color: 'var(--ink-3)' }}>{label}</div>
      <div className="display" style={{
        fontSize: 26, fontWeight: 600, letterSpacing: '-.022em', marginTop: 4,
        color: accent ? 'var(--accent-ink)' : 'var(--ink)',
      }}>{value}</div>
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', gap: 8, marginTop: 6 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          {delta && <Pill tone={deltaTone} dot>{delta}</Pill>}
          {sub && <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{sub}</div>}
        </div>
        {spark && (
          sparkKind === 'bars'
            ? <MiniBars data={spark} width={120} height={34} />
            : <Sparkline data={spark} width={120} height={34} />
        )}
      </div>
    </div>
  );
}

export function ToggleSwitch({ checked, onChange, label, sub }) {
  return (
    <label style={{ display: 'flex', alignItems: 'flex-start', gap: 12, cursor: 'default',
      padding: '10px 0', borderBottom: '1px solid var(--rule)' }}>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 13, fontWeight: 500 }}>{label}</div>
        {sub && <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.5 }}>{sub}</div>}
      </div>
      <button type="button" onClick={() => onChange && onChange(!checked)} style={{
        width: 34, height: 20, padding: 2, border: 0, borderRadius: 999,
        background: checked ? 'var(--ink)' : 'var(--bg-sunken)',
        boxShadow: 'inset 0 0 0 1px var(--rule-strong)',
        cursor: 'default', flex: 'none',
      }}>
        <span style={{
          display: 'block', width: 16, height: 16, borderRadius: '50%',
          background: checked ? 'var(--accent)' : 'var(--ink-4)',
          transform: checked ? 'translateX(14px)' : 'translateX(0)',
          transition: 'transform 120ms ease',
        }} />
      </button>
    </label>
  );
}

const BTN_SIZES = { xs: { h: 22, px: 8, f: 11 }, sm: { h: 28, px: 10, f: 12 }, md: { h: 32, px: 12, f: 13 } };
const BTN_VARIANTS = {
  primary: { bg: 'var(--ink)', fg: 'var(--bg-paper)', bd: 'transparent' },
  soft:    { bg: 'var(--bg-paper)', fg: 'var(--ink)', bd: 'var(--rule-strong)' },
  ghost:   { bg: 'transparent', fg: 'var(--ink-2)', bd: 'transparent' },
  danger:  { bg: 'var(--danger-soft, color-mix(in oklab, var(--danger) 16%, var(--bg-paper)))', fg: 'var(--danger)', bd: 'transparent' },
  accent:  { bg: 'var(--accent)', fg: 'var(--accent-on)', bd: 'transparent' },
};

export function ABtn({ children, variant = 'soft', size = 'sm', icon, onClick, danger, style: s, title, type = 'button' }) {
  const sz = BTN_SIZES[size] || BTN_SIZES.sm;
  const v = danger ? BTN_VARIANTS.danger : (BTN_VARIANTS[variant] || BTN_VARIANTS.soft);
  return (
    <button type={type} onClick={onClick} title={title} style={{
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: 5,
      whiteSpace: 'nowrap', height: sz.h, padding: `0 ${sz.px}px`, fontSize: sz.f,
      background: v.bg, color: v.fg,
      border: v.bd === 'transparent' ? 0 : `1px solid ${v.bd}`,
      borderRadius: 5, fontWeight: 500, cursor: 'default',
      ...s,
    }}>
      {icon}{children}
    </button>
  );
}

export function Field({ label, hint, children, full = false }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6, gridColumn: full ? '1 / -1' : 'auto' }}>
      <label className="mono" style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '.06em',
        textTransform: 'uppercase', color: 'var(--ink-3)' }}>{label}</label>
      {children}
      {hint && <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.5 }}>{hint}</div>}
    </div>
  );
}

export function EmptyState({ icon = 'paper', title, sub }) {
  return (
    <div style={{
      padding: '40px 20px', textAlign: 'center',
      border: '1px dashed var(--rule-strong)', borderRadius: 8,
      background: 'var(--bg-paper)', color: 'var(--ink-3)',
    }}>
      <I name={icon} size={20} style={{ color: 'var(--ink-3)' }} />
      <div style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 8, fontWeight: 500 }}>{title}</div>
      {sub && <div style={{ fontSize: 12.5, marginTop: 4 }}>{sub}</div>}
    </div>
  );
}
