'use client';

import Link from 'next/link';
import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import SpacesSidebar from '../SpacesSidebar';
import { BOARDS, ANNOUNCEMENTS, ONLINE } from '@/app/_lib/data';

export default function HomeView() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px 1fr 280px', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />
      <div style={{ overflow: 'auto', padding: 'var(--pad-4) var(--pad-4) 80px' }}>
        <HomeHero />
        <Announcements />
        {BOARDS.map((group, i) => <BoardGroup key={i} group={group} />)}
        <div style={{
          marginTop: 32, padding: '14px 16px',
          fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)',
          background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-md)',
        }}>
          {'>'} federated with: <span style={{ color: 'var(--ink-2)' }}>buildhouse.chat · pcb.party · synapse.coop</span> &nbsp;·&nbsp; bridges: irc, xmpp &nbsp;·&nbsp; total members 12,418 (online 412)
        </div>
      </div>
      <RightRail />
    </div>
  );
}

function HomeHero() {
  return (
    <div className="home-hero" style={{
      padding: 'var(--pad-4)', marginBottom: 'var(--pad-4)',
      background: 'var(--bg-paper)',
      border: '1px solid var(--rule)', borderRadius: 'var(--r-lg)',
      boxShadow: 'var(--bevel-out)',
      display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: 24, alignItems: 'end',
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 10 }}>
          <Badge tone="accent">/build_lab</Badge>
          <span style={{ fontSize: 11.5, color: 'var(--ink-3)' }} className="mono">
            est. 2024 · 4,891 members · 7 boards · 412 online
          </span>
        </div>
        <h1 className="display" style={{
          margin: 0, fontSize: 38, fontWeight: 600, letterSpacing: '-.025em', lineHeight: 1.05,
        }}>
          A small, weird forum for people who build things.
        </h1>
        <p style={{ margin: '10px 0 0', fontSize: 14, color: 'var(--ink-2)', maxWidth: 540, lineHeight: 1.55 }}>
          Threads that stay readable. Rooms that stay quiet when you want them to.
          Federated, end-to-end encrypted, made of <span className="mono" style={{ color: 'var(--ink)' }}>matrix</span>.
          No algorithm. No infinite scroll. Bring an error.
        </p>
        <div style={{ display: 'flex', gap: 8, marginTop: 18, flexWrap: 'wrap' }}>
          <Btn as={Link} href="/new" variant="primary" icon={<I name="plus" size={13} />}>New thread</Btn>
          <Btn as={Link} href="/room" variant="outline" icon={<I name="hash" size={13} />}>Drop into a room</Btn>
          <Btn variant="ghost" icon={<I name="book" size={13} />}>Read the rules</Btn>
        </div>
      </div>
      <ASCIIBlock />
    </div>
  );
}

function ASCIIBlock() {
  const lines = [
    '> connected to unerror.dev:443',
    '> 1 new pinned: federation w/ buildhouse.chat',
    '> 412 online · 14 typing · 3 in #help-now',
    '> last error fixed: 11s ago by @astra',
    '> motd: "ship something small today"',
  ];
  return (
    <div className="home-ascii" style={{
      width: 320, padding: 14,
      background: 'var(--bg-sunken)',
      border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
      fontFamily: 'var(--font-mono)', fontSize: 11.5, lineHeight: 1.7,
      color: 'var(--ink-2)',
    }}>
      {lines.map((l, i) => (
        <div key={i} style={{ color: i === 1 ? 'var(--accent-ink)' : i === lines.length - 1 ? 'var(--ink)' : 'var(--ink-2)' }}>
          {l}
        </div>
      ))}
      <div style={{ marginTop: 6, color: 'var(--accent-ink)' }}>
        {'>_'}<span style={{ animation: 'blink 1s step-end infinite' }}>█</span>
      </div>
    </div>
  );
}

function Announcements() {
  return (
    <div style={{ display: 'flex', gap: 8, marginBottom: 20, flexWrap: 'wrap' }}>
      {ANNOUNCEMENTS.map((a, i) => (
        <div key={i} style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '8px 12px',
          background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-md)', fontSize: 13,
        }}>
          <Badge tone={a.tag === 'PINNED' ? 'pin' : 'new'}>
            {a.tag === 'PINNED' ? <I name="pin" size={10} /> : <I name="new" size={10} />}
            {a.tag}
          </Badge>
          <span>{a.title}</span>
          <span style={{ color: 'var(--ink-3)', fontSize: 12 }}>· @{a.by} · {a.age}</span>
        </div>
      ))}
    </div>
  );
}

function BoardGroup({ group }) {
  return (
    <div style={{ marginBottom: 22 }}>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10, padding: '0 4px' }}>
        <h2 className="display" style={{ margin: 0, fontSize: 18, fontWeight: 600, letterSpacing: '-.01em' }}>
          {group.space}
        </h2>
        <span style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
        <span style={{ fontSize: 11, color: 'var(--ink-3)' }} className="mono">{group.boards.length} boards</span>
      </div>
      <div style={{
        background: 'var(--bg-paper)',
        border: '1px solid var(--rule)',
        borderRadius: 'var(--r-lg)',
        boxShadow: 'var(--bevel-out)',
        overflow: 'hidden',
      }}>
        {group.boards.map((b, i) => (
          <BoardRow key={b.id} b={b} last={i === group.boards.length - 1} />
        ))}
      </div>
    </div>
  );
}

function BoardRow({ b, last }) {
  return (
    <Link href="/thread" style={{ display: 'block', color: 'inherit', textDecoration: 'none' }}>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '38px 1fr 80px 80px 1fr',
          alignItems: 'center', gap: 14,
          padding: '14px var(--pad-3)',
          borderBottom: last ? 0 : '1px solid var(--rule)',
          cursor: 'default',
        }}
        onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-sunken)'}
        onMouseLeave={(e) => e.currentTarget.style.background = ''}
      >
        <div style={{
          width: 32, height: 32, display: 'flex', alignItems: 'center', justifyContent: 'center',
          background: b.hot ? 'var(--accent-soft)' : 'var(--bg-sunken)',
          color: b.hot ? 'var(--accent-ink)' : 'var(--ink-2)',
          borderRadius: 'var(--r-sm)',
        }}>
          <I name={b.hot ? 'fire' : 'folder'} size={14} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <h3 style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-.01em' }}>{b.name}</h3>
            {b.pinned && <Badge tone="pin"><I name="pin" size={9} /> pinned</Badge>}
          </div>
          <div style={{ fontSize: 12.5, color: 'var(--ink-3)', marginTop: 2 }}>{b.desc}</div>
        </div>
        <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-2)', textAlign: 'right' }}>
          {b.threads}<span style={{ color: 'var(--ink-4)' }}> threads</span>
        </div>
        <div className="mono" style={{ fontSize: 11.5, color: 'var(--ink-2)', textAlign: 'right' }}>
          {b.posts.toLocaleString()}<span style={{ color: 'var(--ink-4)' }}> posts</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, minWidth: 0 }}>
          <Avatar name={b.last.user} size={26} />
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
              {b.last.title}
            </div>
            <div style={{ fontSize: 11, color: 'var(--ink-3)' }} className="mono">
              @{b.last.user} · {b.last.time}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}

function RightRail() {
  return (
    <aside style={{
      borderLeft: '1px solid var(--rule)',
      background: 'var(--bg-paper)',
      padding: 'var(--pad-3)',
      overflow: 'auto',
      display: 'flex', flexDirection: 'column', gap: 18,
    }}>
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 8 }}>
          <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-3)' }}>Online · 8</div>
          <span className="mono" style={{ fontSize: 10, color: 'var(--ink-4)' }}>now</span>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {ONLINE.map(u => (
            <OnlineRow key={u.name} u={u} />
          ))}
        </div>
      </div>

      <div>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: 'var(--ink-3)', marginBottom: 8 }}>Hot now</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { t: 'STM32 SPI ghost-clocking when ↩', r: 24, by: 'soldermom' },
            { t: 'I made a CLI for my houseplants', r: 41, by: 'marg' },
            { t: 'Quit FAANG to farm. AMA.', r: 88, by: 'k.le' },
          ].map((x, i) => (
            <Link key={i} href="/thread" style={{
              padding: 10, background: 'var(--bg-sunken)',
              borderRadius: 'var(--r-md)', cursor: 'default',
              color: 'inherit', textDecoration: 'none', display: 'block',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <I name="fire" size={11} style={{ color: 'var(--pin)' }} />
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>@{x.by}</span>
                <span style={{ marginLeft: 'auto', fontSize: 10.5, color: 'var(--ink-3)' }} className="mono">{x.r} replies</span>
              </div>
              <div style={{ fontSize: 12.5, lineHeight: 1.4 }}>{x.t}</div>
            </Link>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 'auto', padding: 12,
        border: '1px dashed var(--rule-strong)', borderRadius: 'var(--r-md)',
        fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.5,
      }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>{'// motd'}</div>
        ship something small today, even if it&apos;s just a commit message.
      </div>
    </aside>
  );
}

function OnlineRow({ u }) {
  const node = (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 8,
      padding: '4px 6px', borderRadius: 'var(--r-sm)',
      fontSize: 12.5, cursor: 'default',
      color: 'inherit', textDecoration: 'none',
    }}>
      <span style={{ position: 'relative', flex: 'none' }}>
        <Avatar name={u.name} size={22} />
        <span style={{
          position: 'absolute', right: -1, bottom: -1,
          width: 8, height: 8, borderRadius: '50%',
          background: u.status === 'idle' ? '#eab308' : '#22c55e',
          boxShadow: '0 0 0 2px var(--bg-paper)',
        }} />
      </span>
      <span className="mono" style={{ fontWeight: u.self ? 600 : 400, color: u.self ? 'var(--accent-ink)' : 'var(--ink)' }}>
        @{u.name}
      </span>
      <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)', fontStyle: u.status === 'typing…' ? 'italic' : 'normal' }}>
        {u.status}
      </span>
    </div>
  );
  return u.self ? <Link href="/profile" style={{ color: 'inherit', textDecoration: 'none' }}>{node}</Link> : node;
}
