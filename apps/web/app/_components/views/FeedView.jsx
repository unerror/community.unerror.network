'use client';

import { useState } from 'react';
import Link from 'next/link';
import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import UserHandle from '../UserHandle';
import SpacesSidebar from '../SpacesSidebar';
import { GROUPS } from '@/app/_lib/data';
import GroupCover from './GroupCover';

const FILTERS = [
  { id: 'all',     label: 'For you',  icon: 'spark' },
  { id: 'threads', label: 'Threads',  icon: 'paper' },
  { id: 'rooms',   label: 'Rooms',    icon: 'hash' },
  { id: 'posts',   label: 'Posts',    icon: 'pin' },
  { id: 'groups',  label: 'Groups',   icon: 'users' },
];

export default function FeedView() {
  const [filter, setFilter] = useState('all');
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px minmax(0, 1fr) 280px', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />
      <div style={{ overflow: 'auto', padding: 'var(--pad-4) var(--pad-4) 80px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 12 }}>
          <h1 className="display" style={{ margin: 0, fontSize: 28, fontWeight: 600, letterSpacing: '-.022em' }}>Your feed</h1>
          <span style={{ fontSize: 12, color: 'var(--ink-3)' }} className="mono">
            chronological · no algorithm · unread first
          </span>
        </div>

        <div style={{
          display: 'flex', gap: 4, marginBottom: 14, padding: 4,
          background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-md)', width: 'fit-content',
        }}>
          {FILTERS.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              padding: '6px 12px', fontSize: 12.5, fontWeight: 500,
              background: filter === f.id ? 'var(--accent-soft)' : 'transparent',
              color: filter === f.id ? 'var(--accent-ink)' : 'var(--ink-2)',
              border: 0, borderRadius: 'var(--r-sm)', cursor: 'default',
            }}>
              <I name={f.icon} size={12} />
              {f.label}
            </button>
          ))}
        </div>

        <div style={{
          padding: 14, background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)', marginBottom: 14,
        }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
            <Avatar name="@you" size={36} />
            <div style={{ flex: 1, minWidth: 0 }}>
              <div contentEditable suppressContentEditableWarning style={{
                minHeight: 22, fontSize: 14, color: 'var(--ink)', outline: 'none', lineHeight: 1.5,
              }}>
                <span style={{ color: 'var(--ink-3)' }}>Post to your wall, share what you&apos;re shipping…</span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                <Btn variant="ghost" size="sm" icon={<I name="image" size={12} />}>Image</Btn>
                <Btn variant="ghost" size="sm" icon={<I name="code" size={12} />}>Code</Btn>
                <Btn variant="ghost" size="sm" icon={<I name="paper" size={12} />}>Long post</Btn>
                <span style={{ flex: 1 }} />
                <select style={{
                  fontFamily: 'var(--font-mono)', fontSize: 11.5,
                  height: 26, padding: '0 8px',
                  background: 'var(--bg-sunken)', color: 'var(--ink-2)',
                  border: '1px solid var(--rule)', borderRadius: 'var(--r-sm)',
                }}>
                  <option>everyone (federated)</option>
                  <option>unerror.dev only</option>
                  <option>followers</option>
                  <option>only me</option>
                </select>
                <Btn variant="primary" size="sm" icon={<I name="send" size={12} />}>Post</Btn>
              </div>
            </div>
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <FeedItem kind="post" user="soldermom" age="just now"
            body="Tuesday office hours back on this week — bring your weirdest STM32 misbehavior. We'll be in #help-now at 19:00 UTC." reactions={[{e:'🔧',n:6},{e:'☕',n:3}]} />
          <FeedItem kind="thread" user="astra" age="14m"
            title="DTLS handshake on rustls — anyone hit HelloVerifyRequest cookie weirdness?"
            body="Server stores HMAC(client_random, secret), I was hashing it client-side again. Would write up if there's interest."
            replies={4} reactions={[{e:'🤝',n:7}]} board="distsys" />
          <FeedItem kind="room" user="kettle" age="22m" room="rust-club" group="Rust Club"
            preview={[
              { user: 'astra', text: 'lifetimes for builders again' },
              { user: 'kettle', text: 'take self by value, return Self' },
              { user: 'marg',  text: 'the sacred chain' },
            ]} />
          <FeedItem kind="group-join" user="marg" age="34m" group="Mech Keyboards Anonymous" />
          <FeedItem kind="post" user="pixelfarmer" age="48m"
            body="256-byte boot intro — running on a rotary-dial-shaped ESP32. Code & schematic up. (Yes, you can dial a phone number to play it.)"
            attach="boot256.gif · 88KB"
            reactions={[{e:'🤯',n:42},{e:'💾',n:11}]} />
          <FeedItem kind="thread" user="raft.king" age="1h"
            title="Quorum reads on 3 nodes — the ‘fast path’ that isn’t"
            body="My hot take is that single-key linearizable reads belong in the docs’ unhappy section. Receipts inside."
            replies={22} reactions={[{e:'💀',n:5},{e:'📜',n:8}]} board="distsys" />
          <FeedItem kind="solved" user="soldermom" age="1h" who="astra" what="STM32 SPI ghost-clocking when /CS toggles fast" />
          <FeedItem kind="post" user="k.le" age="2h"
            body="Day 14 of farming. The chickens have opinions about my deployment pipeline. They are not wrong."
            reactions={[{e:'🐔',n:18},{e:'🚜',n:5}]} />
        </div>
      </div>

      <FeedRail />
    </div>
  );
}

function FeedRail() {
  return (
    <aside style={{
      borderLeft: '1px solid var(--rule)', background: 'var(--bg-paper)',
      padding: 'var(--pad-3)', overflow: 'auto',
      display: 'flex', flexDirection: 'column', gap: 16,
    }}>
      <div>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', marginBottom: 8,
        }}>Your groups</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
          {GROUPS.filter(g => g.joined).map(g => (
            <Link key={g.id} href="/groups" style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '4px 6px', borderRadius: 'var(--r-sm)', cursor: 'default',
              color: 'inherit', textDecoration: 'none',
            }}>
              <span style={{ width: 22, height: 22, borderRadius: 'var(--r-sm)', overflow: 'hidden', flex: 'none' }}>
                <GroupCover kind={g.cover} />
              </span>
              <span style={{
                flex: 1, minWidth: 0, fontSize: 12.5, fontWeight: 500,
                overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
              }}>{g.name}</span>
              <span className="mono" style={{ fontSize: 10, color: 'var(--ink-4)' }}>{g.online}</span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: 6 }}>
          <Link href="/groups" style={{
            display: 'block', width: '100%', textAlign: 'left', padding: '4px 6px',
            background: 'transparent', border: 0, borderRadius: 'var(--r-sm)',
            color: 'var(--ink-3)', fontSize: 12, cursor: 'default', textDecoration: 'none',
          }}>+ discover groups</Link>
        </div>
      </div>

      <div>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', marginBottom: 8,
        }}>Right now</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {[
            { line: '8 in #help-now · DTLS', icon: 'hash' },
            { line: '14 in #rust-club · lifetimes', icon: 'hash' },
            { line: '@marg posted · plant CLI', icon: 'pin' },
            { line: 'mods pinned: federation w/ buildhouse', icon: 'spark' },
          ].map((x, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 10px', background: 'var(--bg-sunken)', borderRadius: 'var(--r-md)',
              fontSize: 12,
            }}>
              <I name={x.icon} size={11} style={{ color: 'var(--ink-3)' }} />
              <span style={{ minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{x.line}</span>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', marginBottom: 8,
        }}>Federated friends</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          {['astra', 'pixelfarmer', 'raft.king'].map(n => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name={n} size={26} />
              <UserHandle name={n} size="sm" />
              <Btn variant="ghost" size="sm" icon={<I name="plus" size={11} />} style={{ marginLeft: 'auto', height: 22, padding: '0 8px' }}>Follow</Btn>
            </div>
          ))}
        </div>
      </div>

      <div style={{
        marginTop: 'auto', padding: 12,
        border: '1px dashed var(--rule-strong)', borderRadius: 'var(--r-md)',
        fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.55,
      }}>
        <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>{'// federation tip'}</div>
        Same handle on different homeservers? Different person. Watch the tag.
      </div>
    </aside>
  );
}

export function FeedItem({ kind, user, age, title, body, replies, reactions, board, group, room, preview, attach, who, what }) {
  const KIND_CHIPS = {
    'thread':     { tone: 'accent', icon: 'paper', label: 'thread' },
    'post':       { tone: 'ghost',  icon: 'pin',   label: 'post' },
    'room':       { tone: 'ghost',  icon: 'hash',  label: 'room' },
    'group-join': { tone: 'ghost',  icon: 'users', label: 'group' },
    'solved':     { tone: 'accent', icon: 'check', label: 'solved' },
  };
  const chip = KIND_CHIPS[kind];

  if (kind === 'group-join') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', background: 'var(--bg-paper)',
        border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
        fontSize: 13, color: 'var(--ink-2)',
      }}>
        <I name="users" size={13} style={{ color: 'var(--ink-3)' }} />
        <UserHandle name={user} variant="min" size="md" />
        <span>joined</span>
        <Badge tone="accent" mono={false}>{group}</Badge>
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)' }} className="mono">{age}</span>
      </div>
    );
  }
  if (kind === 'solved') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 10,
        padding: '10px 14px', background: 'var(--bg-paper)',
        border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
        fontSize: 13, color: 'var(--ink-2)',
      }}>
        <I name="check" size={13} style={{ color: 'var(--accent-ink)' }} />
        <UserHandle name={user} variant="min" size="md" />
        <span>marked </span>
        <span style={{ color: 'var(--ink)' }}>“{what}”</span>
        <span>solved by</span>
        <UserHandle name={who} variant="min" size="md" />
        <span style={{ marginLeft: 'auto', fontSize: 11, color: 'var(--ink-3)' }} className="mono">{age}</span>
      </div>
    );
  }

  return (
    <article style={{
      padding: 14, background: 'var(--bg-paper)', border: '1px solid var(--rule)',
      borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto',
        gap: 10, alignItems: 'center', marginBottom: 10,
      }}>
        <Avatar name={user} size={34} />
        <div style={{ minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
            <UserHandle name={user} variant="inline" size="md" />
            <span style={{ color: 'var(--ink-4)' }}>·</span>
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{age}</span>
            {board && <><span style={{ color: 'var(--ink-4)' }}>·</span><Badge tone="ghost">{board}</Badge></>}
            {group && <><span style={{ color: 'var(--ink-4)' }}>·</span><Badge tone="ghost"><I name="users" size={9} /> {group}</Badge></>}
            {room && <><span style={{ color: 'var(--ink-4)' }}>·</span><Badge tone="ghost"><I name="hash" size={9} /> {room}</Badge></>}
          </div>
        </div>
        <Badge tone={chip.tone} mono={false}>
          <I name={chip.icon} size={10} /> {chip.label}
        </Badge>
      </div>

      {title && (
        <h3 className="display" style={{
          margin: '0 0 6px', fontSize: 17, fontWeight: 600,
          letterSpacing: '-.015em', lineHeight: 1.25,
        }}>{title}</h3>
      )}
      {body && (
        <p style={{ margin: 0, fontSize: 14, lineHeight: 1.55, color: 'var(--ink)' }}>{body}</p>
      )}

      {preview && (
        <div style={{
          marginTop: 10, padding: 10,
          background: 'var(--bg-sunken)',
          border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
          fontFamily: 'var(--font-mono)', fontSize: 12, lineHeight: 1.55,
        }}>
          {preview.map((m, i) => (
            <div key={i}>
              <span style={{ color: 'var(--ink-3)' }}>&lt;{m.user}&gt;</span> <span style={{ color: 'var(--ink)' }}>{m.text}</span>
            </div>
          ))}
          <div style={{ marginTop: 4, color: 'var(--accent-ink)' }}>{'>_'} <span style={{ color: 'var(--ink-3)' }}>tap to join the conversation…</span></div>
        </div>
      )}

      {attach && (
        <div style={{
          display: 'inline-flex', alignItems: 'center', gap: 6,
          padding: '5px 9px', marginTop: 10,
          background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-sm)', fontFamily: 'var(--font-mono)', fontSize: 11.5,
        }}>
          <I name="image" size={11} /> {attach}
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 12, flexWrap: 'wrap' }}>
        {reactions && reactions.map((r, i) => (
          <span key={i} style={{
            display: 'inline-flex', alignItems: 'center', gap: 4,
            padding: '2px 7px', fontSize: 12,
            background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
            borderRadius: 'var(--r-pill)',
          }}>
            <span>{r.e}</span><span className="mono" style={{ color: 'var(--ink-2)' }}>{r.n}</span>
          </span>
        ))}
        {typeof replies === 'number' && (
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4, fontSize: 12, color: 'var(--ink-3)' }} className="mono">
            <I name="reply" size={11} /> {replies} replies
          </span>
        )}
        <span style={{ flex: 1 }} />
        <Btn variant="ghost" size="sm" icon={<I name="reply" size={11} />}>Reply</Btn>
        <Btn variant="ghost" size="sm" icon={<I name="smile" size={11} />} />
        <Btn variant="ghost" size="sm" icon={<I name="bell" size={11} />} />
        <Btn variant="ghost" size="sm">⋯</Btn>
      </div>
    </article>
  );
}
