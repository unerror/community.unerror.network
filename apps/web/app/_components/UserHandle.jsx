import { userMeta } from '@/app/_lib/users';

const SIZES = {
  sm: { name: 11.5, server: 9.5 },
  md: { name: 13,   server: 10 },
  lg: { name: 14.5, server: 11 },
};

export default function UserHandle({ name, variant = 'stack', size = 'md', muted = false }) {
  const u = userMeta(name);
  const s = SIZES[size] || SIZES.md;
  const nameStyle = {
    fontFamily: 'var(--font-mono)', fontSize: s.name, fontWeight: 600,
    color: muted ? 'var(--ink-2)' : (u.self ? 'var(--accent-ink)' : 'var(--ink)'),
    letterSpacing: '-.005em',
  };
  const serverStyle = {
    fontFamily: 'var(--font-mono)', fontSize: s.server,
    color: u.external ? 'color-mix(in oklab, var(--new) 55%, var(--ink-3))' : 'var(--ink-3)',
  };
  if (variant === 'min') {
    return <span style={nameStyle}>@{u.display}</span>;
  }
  if (variant === 'inline') {
    return (
      <span style={{ display: 'inline-flex', alignItems: 'baseline', gap: 4 }}>
        <span style={nameStyle}>@{u.display}</span>
        <span style={{ ...serverStyle, opacity: .85 }}>:{u.server}</span>
        {u.external && <span title="external homeserver" style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--new)', marginLeft: 1, alignSelf: 'center' }} />}
      </span>
    );
  }
  return (
    <span style={{ display: 'inline-flex', flexDirection: 'column', lineHeight: 1.1, minWidth: 0 }}>
      <span style={nameStyle}>@{u.display}</span>
      <span style={{ ...serverStyle, marginTop: 1, display: 'inline-flex', alignItems: 'center', gap: 3 }}>
        :{u.server}
        {u.external && <span title="federated user" style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--new)', display: 'inline-block' }} />}
      </span>
    </span>
  );
}
