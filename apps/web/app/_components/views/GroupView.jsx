'use client';

import { useState } from 'react';
import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import UserHandle from '../UserHandle';
import SpacesSidebar from '../SpacesSidebar';
import { GROUPS } from '@/app/_lib/data';
import GroupCover from './GroupCover';
import { FeedItem } from './FeedView';

export default function GroupView() {
  const [activeId, setActiveId] = useState('rust-club');
  const active = GROUPS.find(g => g.id === activeId) || GROUPS[0];

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px 1fr', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />
      <div style={{ overflow: 'auto', padding: 'var(--pad-4) var(--pad-4) 80px' }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 12, marginBottom: 14 }}>
          <h1 className="display" style={{ margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: '-.022em' }}>Groups</h1>
          <span style={{ fontSize: 12, color: 'var(--ink-3)' }} className="mono">
            6 groups · 4 federated · matrix rooms tagged <span style={{ color: 'var(--ink)' }}>m.space.child</span>
          </span>
          <span style={{ flex: 1 }} />
          <Btn variant="outline" size="sm" icon={<I name="plus" size={12} />}>Create group</Btn>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 12, marginBottom: 26,
        }}>
          {GROUPS.map(g => (
            <button key={g.id} onClick={() => setActiveId(g.id)} style={{
              textAlign: 'left', padding: 0, background: 'var(--bg-paper)',
              border: `1px solid ${g.id === activeId ? 'var(--accent)' : 'var(--rule)'}`,
              borderRadius: 'var(--r-md)', boxShadow: 'var(--bevel-out)',
              overflow: 'hidden', cursor: 'default', color: 'var(--ink)',
              display: 'flex', flexDirection: 'column',
            }}>
              <div style={{ height: 72, position: 'relative' }}>
                <GroupCover kind={g.cover} />
                <span style={{ position: 'absolute', top: 8, right: 8, display: 'flex', gap: 4 }}>
                  {!g.public && <Badge tone="default"><I name="lock" size={9} /> private</Badge>}
                  {g.federated && <Badge tone="default"><I name="federate" size={9} /> federated</Badge>}
                </span>
              </div>
              <div style={{ padding: '10px 12px 12px' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <h3 style={{
                    margin: 0, fontSize: 14, fontWeight: 600, letterSpacing: '-.01em',
                    flex: 1, minWidth: 0,
                    overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                  }}>{g.name}</h3>
                  {g.joined && <Badge tone="accent" mono={false} style={{ fontSize: 9 }}>joined</Badge>}
                </div>
                <div style={{ fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.4, minHeight: 32 }}>{g.topic}</div>
                <div style={{
                  display: 'flex', alignItems: 'center', gap: 10, marginTop: 8,
                  fontSize: 11, color: 'var(--ink-3)',
                }} className="mono">
                  <span><I name="users" size={10} /> {g.members.toLocaleString()}</span>
                  <span>
                    <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', display: 'inline-block', marginRight: 4 }} />
                    {g.online} online
                  </span>
                  <span style={{ marginLeft: 'auto' }}>!{g.id}:{g.federated ? 'pcb.party' : 'unerror.dev'}</span>
                </div>
              </div>
            </button>
          ))}
        </div>

        <GroupDetail g={active} />
      </div>
    </div>
  );
}

function GroupDetail({ g }) {
  const isJoined = g.joined;
  return (
    <div style={{
      background: 'var(--bg-paper)', border: '1px solid var(--rule)',
      borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)', overflow: 'hidden',
    }}>
      <div style={{ height: 130, position: 'relative' }}>
        <GroupCover kind={g.cover} />
      </div>
      <div style={{
        display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto',
        gap: 16, alignItems: 'flex-end', padding: '0 22px', marginTop: -36,
      }}>
        <div style={{
          width: 76, height: 76, borderRadius: 'var(--r-md)', overflow: 'hidden',
          border: '4px solid var(--bg-paper)', boxShadow: 'var(--bevel-out)',
        }}>
          <GroupCover kind={g.cover} />
        </div>
        <div style={{ paddingBottom: 8, minWidth: 0 }}>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
            <h2 className="display" style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>{g.name}</h2>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-3)' }}>!{g.id}:{g.federated ? 'pcb.party' : 'unerror.dev'}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 6, flexWrap: 'wrap' }}>
            {g.public
              ? <Badge tone="ghost"><I name="eye" size={10} /> public</Badge>
              : <Badge tone="pin"><I name="lock" size={10} /> private</Badge>}
            {g.federated && <Badge tone="ghost"><I name="federate" size={10} /> federated</Badge>}
            <Badge tone="ghost"><I name="users" size={10} /> {g.members.toLocaleString()} members</Badge>
            <Badge tone="ghost">
              <span style={{ width: 5, height: 5, borderRadius: '50%', background: '#22c55e', display: 'inline-block', marginRight: 3 }} />
              {g.online} online
            </Badge>
          </div>
        </div>
        <div style={{ paddingBottom: 8, display: 'flex', gap: 6 }}>
          <Btn variant="outline" size="sm" icon={<I name="bell" size={12} />}>Notify</Btn>
          {isJoined
            ? <Btn variant="soft" size="sm" icon={<I name="check" size={12} />}>Joined</Btn>
            : <Btn variant="primary" size="sm" icon={<I name="plus" size={12} />}>Join group</Btn>}
        </div>
      </div>

      <div style={{
        padding: '18px 22px 4px', fontSize: 13.5, color: 'var(--ink-2)',
        lineHeight: 1.55, maxWidth: 760,
      }}>{g.topic}</div>

      <div style={{
        display: 'flex', gap: 2, padding: '12px 22px 0', borderBottom: '1px solid var(--rule)',
      }}>
        {['Activity', 'Threads', 'Live · 1 room', 'Members', 'About'].map((t, i) => (
          <span key={t} style={{
            padding: '8px 12px', fontSize: 12.5, fontWeight: 500,
            color: i === 0 ? 'var(--ink)' : 'var(--ink-3)',
            borderBottom: i === 0 ? '2px solid var(--accent)' : '2px solid transparent',
            marginBottom: -1,
          }}>{t}</span>
        ))}
      </div>

      <div style={{
        padding: '16px 22px 22px', display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) 240px', gap: 22,
      }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <div style={{ padding: 12, background: 'var(--bg-sunken)', borderRadius: 'var(--r-md)', border: '1px solid var(--rule)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <Avatar name="@you" size={28} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--ink-3)' }}>Share something with the group…</span>
              <Btn variant="ghost" size="sm" icon={<I name="image" size={12} />} />
              <Btn variant="ghost" size="sm" icon={<I name="code" size={12} />} />
              <Btn variant="primary" size="sm" icon={<I name="send" size={12} />}>Post</Btn>
            </div>
          </div>

          <FeedItem kind="thread" user="kettle" age="22m"
            title="Shipped a new lifetime-elision lint, RFC linked"
            body="It's been bothering me for years. PR up against rustc-lints. Looking for adversarial cases."
            replies={14} reactions={[{e:'🦀',n:18},{e:'🚀',n:7}]} group={g.name} />
          <FeedItem kind="post" user="marg" age="1h"
            body="Group photo from last meet-up — that's my plant CLI demo on the projector."
            attach="meetup_2026.png" reactions={[{e:'❤️',n:24},{e:'🌱',n:6}]} group={g.name} />
          <FeedItem kind="room" user="soldermom" age="2h" room="lifetimes-helpdesk" group={g.name}
            preview={[
              { user: 'astra', text: '`&self` vs `&mut self` for builder pattern — I always second-guess.' },
              { user: 'kettle', text: 'Builder takes self by value. Drop the &.' },
            ]} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          <div style={{
            padding: 12, background: 'var(--bg-sunken)', borderRadius: 'var(--r-md)',
            fontSize: 12.5, lineHeight: 1.55, color: 'var(--ink-2)',
          }}>
            <div style={{
              fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
              color: 'var(--ink-3)', marginBottom: 6,
            }}>Rules</div>
            <ol style={{ margin: 0, padding: '0 0 0 18px' }}>
              <li>Be kind. Lifetimes are hard.</li>
              <li>Code blocks for code.</li>
              <li>No recruiting w/o a tag.</li>
            </ol>
          </div>
          <div>
            <div style={{
              fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
              color: 'var(--ink-3)', marginBottom: 6,
            }}>New members · 4</div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
              {['marg', 'astra', 'pixelfarmer', 'k.le'].map(n => (
                <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <Avatar name={n} size={22} />
                  <UserHandle name={n} size="sm" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
