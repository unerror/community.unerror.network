import I from './Icon';

const SPACES = [
  { id: 'general', name: 'General',     icon: 'home',     count: 4 },
  { id: 'build',   name: 'Build Lab',   icon: 'bolt',     count: 7, dot: true },
  { id: 'show',    name: 'Show & Tell', icon: 'spark',    count: 3 },
  { id: 'help',    name: 'Help Desk',   icon: 'shield',   count: 2 },
  { id: 'meta',    name: 'Meta',        icon: 'settings', count: 1 },
];

const LIVE = [
  { n: 'general',    who: 23 },
  { n: 'help-now',   who: 8, dot: true },
  { n: 'rust-club',  who: 14 },
  { n: 'late-night', who: 5 },
  { n: 'noprod',     who: 2, locked: true },
];

export default function SpacesSidebar({ active = 'build' }) {
  return (
    <aside style={{
      borderRight: '1px solid var(--rule)',
      background: 'var(--bg-paper)',
      padding: 'var(--pad-3)',
      overflow: 'auto',
      display: 'flex', flexDirection: 'column', gap: 14,
    }}>
      <div>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', padding: '0 8px 6px',
        }}>Spaces</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {SPACES.map(s => (
            <button key={s.id} style={{
              display: 'flex', alignItems: 'center', gap: 9,
              padding: '7px 8px', textAlign: 'left',
              background: s.id === active ? 'var(--accent-soft)' : 'transparent',
              color: s.id === active ? 'var(--accent-ink)' : 'var(--ink)',
              border: 0, borderRadius: 'var(--r-sm)', cursor: 'default',
              fontSize: 13, fontWeight: 500,
            }}>
              <I name={s.icon} size={13} />
              <span style={{ flex: 1 }}>{s.name}</span>
              {s.dot && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />}
              <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{s.count}</span>
            </button>
          ))}
        </div>
      </div>

      <div>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', padding: '0 8px 6px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <span>Live Rooms</span>
          <span className="mono" style={{ fontSize: 9.5, color: 'var(--ink-4)' }}>#:server</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
          {LIVE.map(r => (
            <button key={r.n} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '6px 8px', textAlign: 'left',
              background: 'transparent', color: 'var(--ink-2)',
              border: 0, borderRadius: 'var(--r-sm)', cursor: 'default',
              fontSize: 13, fontFamily: 'var(--font-mono)',
            }}>
              <I name={r.locked ? 'lock' : 'hash'} size={11} style={{ color: 'var(--ink-3)' }} />
              <span style={{ flex: 1 }}>{r.n}</span>
              {r.dot && <span style={{ width: 5, height: 5, borderRadius: '50%', background: 'var(--danger)' }} />}
              <span style={{ fontSize: 10, color: 'var(--ink-4)' }}>{r.who}</span>
            </button>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 'auto', padding: 10,
        background: 'var(--bg-sunken)', borderRadius: 'var(--r-md)',
        fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5,
      }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)' }}>$ unerror status</div>
        <div>federated · E2EE · 412 online</div>
        <div style={{ color: 'var(--ink-3)' }}>your homeserver: <span style={{ color: 'var(--ink)' }}>unerror.dev</span></div>
      </div>
    </aside>
  );
}
