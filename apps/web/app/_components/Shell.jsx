'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import I from './Icon';
import Avatar from './Avatar';
import Btn from './Btn';
import UnerrorMark from './UnerrorMark';
import ThemeMenu from './ThemeMenu';

const NAV = [
  { href: '/feed',    label: 'Feed',    icon: 'bolt' },
  { href: '/',        label: 'Boards',  icon: 'threads' },
  { href: '/groups',  label: 'Groups',  icon: 'users' },
  { href: '/new',     label: 'Compose', icon: 'plus' },
  { href: '/thread',  label: 'Thread',  icon: 'paper' },
  { href: '/room',    label: 'Rooms',   icon: 'hash' },
  { href: '/profile', label: 'Profile', icon: 'users' },
  { href: '/login',   label: 'Login',   icon: 'key' },
];

export default function Shell({ children }) {
  const pathname = usePathname();
  const isActive = (href) => href === '/' ? pathname === '/' : pathname.startsWith(href);

  if (pathname && pathname.startsWith('/admin')) {
    return <div style={{ height: '100%', background: 'var(--bg-deep)' }}>{children}</div>;
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: 'var(--bg-deep)' }}>
      <div style={{
        display: 'flex', alignItems: 'center', gap: 'var(--pad-3)',
        padding: '0 var(--pad-3)', height: 44,
        background: 'var(--bg-paper)',
        borderBottom: '1px solid var(--rule)',
        flex: 'none',
      }}>
        <Link href="/" style={{ display: 'inline-flex', textDecoration: 'none', color: 'inherit' }}>
          <UnerrorMark size={22} />
        </Link>
        <span style={{ width: 1, height: 18, background: 'var(--rule)' }} />
        <nav style={{ display: 'flex', gap: 2 }}>
          {NAV.map(n => (
            <Link key={n.href} href={n.href}
              style={{
                display: 'inline-flex', alignItems: 'center', gap: 6,
                padding: '6px 10px', fontSize: 12.5, fontWeight: 500,
                background: isActive(n.href) ? 'var(--bg-sunken)' : 'transparent',
                color: isActive(n.href) ? 'var(--ink)' : 'var(--ink-2)',
                border: 0, borderRadius: 'var(--r-sm)',
                cursor: 'default', textDecoration: 'none',
              }}>
              <I name={n.icon} size={13} />
              {n.label}
            </Link>
          ))}
        </nav>
        <div style={{ flex: 1 }} />
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          height: 28, padding: '0 10px',
          background: 'var(--bg-sunken)',
          border: '1px solid var(--rule)',
          borderRadius: 'var(--r-md)',
          color: 'var(--ink-3)',
          fontSize: 12, minWidth: 220,
        }}>
          <I name="search" size={12} />
          <span>Search threads, rooms, users…</span>
          <span className="mono" style={{ marginLeft: 'auto', fontSize: 10, padding: '1px 5px', background: 'var(--bg-paper)', border: '1px solid var(--rule)', borderRadius: 4 }}>⌘K</span>
        </div>
        <ThemeMenu />
        <Btn variant="ghost" size="sm" icon={<I name="bell" size={13} />} title="Notifications" />
        <Btn variant="ghost" size="sm" icon={<I name="mail" size={13} />} title="DMs" />
        <Avatar name="@you" size={26} />
      </div>

      <div style={{
        display: 'flex', alignItems: 'center', gap: 14, padding: '0 var(--pad-3)', height: 26,
        background: 'var(--bg-deep)', borderBottom: '1px solid var(--rule)',
        fontSize: 11, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)',
        flex: 'none',
      }}>
        <span className="substrip-item" style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
          unerror.dev
        </span>
        <span className="substrip-item"><I name="federate" size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />federated · 12 homeservers</span>
        <span className="substrip-item"><I name="lock" size={11} style={{ verticalAlign: '-1px', marginRight: 4 }} />E2EE</span>
        <span style={{ flex: 1 }} />
        <span className="substrip-item">v0.42.1 · matrix-go 1.105</span>
      </div>

      <div style={{ flex: 1, minHeight: 0, overflow: 'hidden' }}>
        {children}
      </div>
    </div>
  );
}
