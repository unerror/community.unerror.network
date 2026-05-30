'use client';

import Link from 'next/link';
import I from '@/app/_components/Icon';
import Avatar from '@/app/_components/Avatar';
import UnerrorMark from '@/app/_components/UnerrorMark';
import { AvatarVariantContext } from '@/app/_lib/avatarContext';

export const NAV_GROUPS = [
  { id: 'overview', label: 'Overview', items: [
    { id: 'dashboard',     label: 'Dashboard',      icon: 'home' },
    { id: 'audit',         label: 'Audit log',      icon: 'eye' },
  ]},
  { id: 'people', label: 'People', items: [
    { id: 'users',         label: 'Users',          icon: 'users',  count: '12,418' },
    { id: 'roles',         label: 'Roles & perms',  icon: 'shield' },
    { id: 'bans',          label: 'Bans & warnings',icon: 'lock',   count: 5 },
  ]},
  { id: 'content', label: 'Content', items: [
    { id: 'boards',        label: 'Boards',         icon: 'folder', count: 11 },
    { id: 'threads',       label: 'Threads',        icon: 'threads' },
    { id: 'rooms',         label: 'Rooms',          icon: 'hash',   count: 24 },
    { id: 'groups',        label: 'Groups',         icon: 'users',  count: 6 },
    { id: 'announcements', label: 'Announcements',  icon: 'pin' },
  ]},
  { id: 'safety', label: 'Trust & safety', items: [
    { id: 'modqueue',      label: 'Mod queue',      icon: 'fire',   count: 8, urgent: true },
    { id: 'rules',         label: 'Rules & CoC',    icon: 'book' },
  ]},
  { id: 'federation', label: 'Federation', items: [
    { id: 'federation',    label: 'Servers · bridges · blocklist', icon: 'federate', count: 12 },
  ]},
  { id: 'ops', label: 'Operations', items: [
    { id: 'settings',      label: 'Site settings',  icon: 'settings' },
    { id: 'billing',       label: 'Billing & co-op',icon: 'star' },
    { id: 'api',           label: 'API tokens',     icon: 'key' },
    { id: 'backups',       label: 'Backups',        icon: 'paper' },
  ]},
];

export default function AdminShell({ children, view, setView, theme, setTheme }) {
  let groupLabel = '';
  let itemLabel = '';
  for (const g of NAV_GROUPS) for (const it of g.items) {
    if (it.id === view) { groupLabel = g.label; itemLabel = it.label; }
  }

  return (
    <AvatarVariantContext.Provider value="block">
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-deep)' }}>
        <header style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '0 14px', height: 48,
          background: 'var(--bg-paper)',
          borderBottom: '1px solid var(--rule)',
          flex: 'none',
        }}>
          <UnerrorMark size={22} />
          <span style={{
            padding: '2px 7px', fontSize: 10.5, fontWeight: 700, letterSpacing: '.12em',
            background: 'var(--ink)', color: 'var(--bg-paper)',
            borderRadius: 3, fontFamily: 'var(--font-mono)',
          }}>ADMIN</span>
          <span style={{ width: 1, height: 20, background: 'var(--rule)' }} />

          <div className="admin-bc" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12,
            color: 'var(--ink-3)', fontFamily: 'var(--font-mono)', whiteSpace: 'nowrap', minWidth: 0 }}>
            <span>admin</span>
            <I name="chev" size={9} />
            <span>{groupLabel.toLowerCase()}</span>
            <I name="chev" size={9} />
            <span style={{ color: 'var(--ink)' }}>{itemLabel.toLowerCase()}</span>
          </div>

          <div style={{ flex: 1 }} />

          <span className="admin-prod" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            padding: '4px 9px', fontSize: 10.5, fontFamily: 'var(--font-mono)',
            background: 'color-mix(in oklab, var(--danger) 14%, var(--bg-paper))',
            color: 'var(--danger)', borderRadius: 999, fontWeight: 600,
            whiteSpace: 'nowrap', flex: 'none',
          }}>
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--danger)', flex: 'none' }} />
            <span className="admin-prod-full">PROD · live · 412 online</span>
            <span className="admin-prod-short">PROD</span>
          </span>

          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            height: 30, padding: '0 10px',
            background: 'var(--bg-sunken)',
            border: '1px solid var(--rule)',
            borderRadius: 6,
            color: 'var(--ink-3)', fontSize: 12, minWidth: 240,
          }}>
            <I name="search" size={12} />
            <span>search users · threads · ids · ip…</span>
            <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, padding: '1px 5px',
              background: 'var(--bg-paper)', border: '1px solid var(--rule)', borderRadius: 4 }}>⌘K</span>
          </div>

          <button onClick={() => setTheme(theme === 'modern' ? 'dark' : 'modern')} style={{
            width: 30, height: 30, padding: 0, border: '1px solid var(--rule)',
            background: 'var(--bg-paper)', color: 'var(--ink-2)',
            borderRadius: 6, cursor: 'default', display: 'inline-flex',
            alignItems: 'center', justifyContent: 'center', flex: 'none',
          }} title="toggle theme">
            <I name={theme === 'modern' ? 'sun' : 'eye'} size={14} />
          </button>

          <Link href="/" style={{
            display: 'inline-flex', alignItems: 'center', gap: 6,
            height: 30, padding: '0 10px', fontSize: 12, fontWeight: 500,
            color: 'var(--ink-2)', textDecoration: 'none',
            border: '1px solid var(--rule)', borderRadius: 6,
            background: 'var(--bg-paper)', whiteSpace: 'nowrap', flex: 'none',
          }}>
            <I name="arrow_r" size={12} style={{ transform: 'rotate(180deg)' }} />
            forum
          </Link>

          <span style={{ width: 1, height: 20, background: 'var(--rule)' }} />

          <div className="admin-user" style={{ display: 'flex', alignItems: 'center', gap: 8, flex: 'none' }}>
            <Avatar name="eli" size={26} />
            <div style={{ lineHeight: 1.1, whiteSpace: 'nowrap' }}>
              <div className="mono" style={{ fontSize: 11.5, fontWeight: 600 }}>@eli</div>
              <div className="mono" style={{ fontSize: 9.5, color: 'var(--ink-3)' }}>admin · unerror.dev</div>
            </div>
          </div>
        </header>

        <div style={{ flex: 1, minHeight: 0, display: 'grid', gridTemplateColumns: '232px 1fr' }}>
          <aside style={{
            background: 'var(--bg-paper)',
            borderRight: '1px solid var(--rule)',
            overflow: 'auto',
            padding: '12px 8px',
            display: 'flex', flexDirection: 'column', gap: 16,
          }}>
            {NAV_GROUPS.map(g => (
              <div key={g.id}>
                <div className="mono" style={{
                  fontSize: 9.5, fontWeight: 600, letterSpacing: '.10em', textTransform: 'uppercase',
                  color: 'var(--ink-4)', padding: '0 10px 6px',
                }}>{g.label}</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                  {g.items.map(it => {
                    const active = view === it.id;
                    return (
                      <button key={it.id} onClick={() => setView(it.id)} style={{
                        display: 'flex', alignItems: 'center', gap: 9,
                        padding: '7px 10px', textAlign: 'left',
                        background: active ? 'var(--ink)' : 'transparent',
                        color: active ? 'var(--bg-paper)' : 'var(--ink)',
                        border: 0, borderRadius: 5, cursor: 'default',
                        fontSize: 12.5, fontWeight: 500,
                      }}>
                        <I name={it.icon} size={13} style={{ flex: 'none',
                          color: active ? 'var(--accent)' : 'var(--ink-3)' }} />
                        <span style={{ flex: 1, minWidth: 0, overflow: 'hidden',
                          textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{it.label}</span>
                        {it.count !== undefined && (
                          <span className="mono" style={{
                            fontSize: 10, padding: '1px 6px', borderRadius: 999,
                            background: it.urgent
                              ? 'var(--danger)'
                              : (active ? 'rgba(255,255,255,.12)' : 'var(--bg-sunken)'),
                            color: it.urgent
                              ? '#fff'
                              : (active ? 'var(--bg-paper)' : 'var(--ink-3)'),
                            fontWeight: 600,
                          }}>{it.count}</span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            <div style={{ marginTop: 'auto', padding: 10,
              background: 'var(--bg-sunken)', borderRadius: 6,
              fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.55,
              fontFamily: 'var(--font-mono)' }}>
              <div style={{ color: 'var(--ink-3)', fontSize: 10 }}>{'// shortcuts'}</div>
              <div>⌘K · search</div>
              <div>⌘. · command palette</div>
              <div>g d · dashboard</div>
              <div>g u · users</div>
            </div>
          </aside>

          <main style={{ overflow: 'auto', background: 'var(--bg-deep)' }}>
            {children}
          </main>
        </div>
      </div>
    </AvatarVariantContext.Provider>
  );
}
