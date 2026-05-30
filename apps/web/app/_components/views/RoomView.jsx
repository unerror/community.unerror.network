'use client';

import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import UserHandle from '../UserHandle';
import SpacesSidebar from '../SpacesSidebar';
import { CHAT, ONLINE } from '@/app/_lib/data';

export default function RoomView() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px 1fr 240px', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />

      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, background: 'var(--bg-paper)' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px var(--pad-3)', borderBottom: '1px solid var(--rule)',
          background: 'var(--bg-paper)',
        }}>
          <I name="hash" size={16} style={{ color: 'var(--ink-3)' }} />
          <h2 className="display" style={{ margin: 0, fontSize: 17, fontWeight: 600, letterSpacing: '-.01em' }}>
            help-now
          </h2>
          <Badge tone="ghost"><I name="lock" size={9} /> e2ee</Badge>
          <Badge tone="ghost"><I name="federate" size={9} /> federated</Badge>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>!helpnow:unerror.dev</span>
          <span style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
            <Btn variant="ghost" size="sm" icon={<I name="search" size={12} />} title="Search" />
            <Btn variant="ghost" size="sm" icon={<I name="pin" size={12} />} title="Pinned" />
            <Btn variant="ghost" size="sm" icon={<I name="users" size={12} />} title="Members" />
            <Btn variant="ghost" size="sm">⋯</Btn>
          </span>
        </div>
        <div style={{
          padding: '6px var(--pad-3)', fontSize: 11.5, color: 'var(--ink-3)',
          borderBottom: '1px solid var(--rule)', fontFamily: 'var(--font-mono)',
        }}>
          topic: real-time help, no politics. drag your error in. small pasties → use ```code```.
        </div>

        <div style={{ flex: 1, overflow: 'auto', padding: '12px var(--pad-3)' }}>
          {CHAT.map((m, i) => <ChatLine key={i} m={m} />)}
        </div>

        <div style={{ padding: 'var(--pad-2) var(--pad-3) var(--pad-3)', borderTop: '1px solid var(--rule)' }}>
          <div style={{
            display: 'flex', alignItems: 'flex-end', gap: 8, padding: 8,
            background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
            borderRadius: 'var(--r-md)', boxShadow: 'var(--bevel-in)',
          }}>
            <Btn variant="ghost" size="sm" icon={<I name="plus" size={13} />} />
            <div contentEditable suppressContentEditableWarning style={{
              flex: 1, minHeight: 22, maxHeight: 120, padding: '4px 4px',
              fontSize: 13.5, lineHeight: 1.5, outline: 'none',
            }}>
              <span style={{ color: 'var(--ink-3)' }}>message #help-now…</span>
            </div>
            <Btn variant="ghost" size="sm" icon={<I name="code" size={13} />} />
            <Btn variant="ghost" size="sm" icon={<I name="image" size={13} />} />
            <Btn variant="ghost" size="sm" icon={<I name="smile" size={13} />} />
            <Btn variant="primary" size="sm" icon={<I name="send" size={12} />}>Send</Btn>
          </div>
          <div style={{
            display: 'flex', alignItems: 'center', justifyContent: 'space-between',
            marginTop: 6, fontSize: 10.5, color: 'var(--ink-3)',
          }} className="mono">
            <span>**bold** · _italic_ · ```code``` · /shrug · drop files anywhere</span>
            <span>↩ send · ⇧↩ newline · ↑ edit last</span>
          </div>
        </div>
      </div>

      <aside style={{
        borderLeft: '1px solid var(--rule)', background: 'var(--bg-paper)',
        padding: 'var(--pad-3)', overflow: 'auto',
      }}>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)', marginBottom: 8,
        }}>Members · 8</div>
        {[
          { g: 'Mods · 1',   users: [ONLINE[0]] },
          { g: 'Online · 6', users: ONLINE.slice(1, 7) },
          { g: 'You',        users: [ONLINE[7]] },
        ].map(grp => (
          <div key={grp.g} style={{ marginBottom: 12 }}>
            <div style={{
              fontSize: 10.5, color: 'var(--ink-4)', textTransform: 'uppercase',
              letterSpacing: '.06em', margin: '0 0 4px 4px',
            }} className="mono">{grp.g}</div>
            {grp.users.map(u => (
              <div key={u.name} style={{
                display: 'flex', alignItems: 'center', gap: 8,
                padding: '4px 6px', borderRadius: 'var(--r-sm)', minWidth: 0,
              }}>
                <span style={{ position: 'relative', flex: 'none' }}>
                  <Avatar name={u.name} size={22} />
                  <span style={{
                    position: 'absolute', right: -1, bottom: -1,
                    width: 7, height: 7, borderRadius: '50%',
                    background: u.status === 'idle' ? '#eab308' : '#22c55e',
                    boxShadow: '0 0 0 2px var(--bg-paper)',
                  }} />
                </span>
                <span className="mono" style={{
                  fontSize: 12, fontWeight: u.role === 'mod' ? 600 : 400, minWidth: 0,
                  overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                }}>
                  @{u.name}
                </span>
                {u.role === 'mod' && <Badge tone="accent" mono={false} style={{ flex: 'none', fontSize: 9, padding: '0 5px' }}>mod</Badge>}
              </div>
            ))}
          </div>
        ))}

        <div style={{
          marginTop: 16, padding: 10,
          background: 'var(--bg-sunken)', borderRadius: 'var(--r-md)',
          fontSize: 11, color: 'var(--ink-2)', lineHeight: 1.5,
        }}>
          <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>room info</div>
          created by @soldermom · 14d ago<br />
          retention: 30 days<br />
          history: encrypted, replayable
        </div>
      </aside>
    </div>
  );
}

function ChatLine({ m }) {
  if (m.type === 'sys') {
    return (
      <div style={{
        margin: '8px 0', fontSize: 11.5, color: 'var(--ink-3)', textAlign: 'center',
        fontFamily: 'var(--font-mono)',
      }}>— {m.text} —</div>
    );
  }
  if (m.type === 'sep') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, margin: '14px 0' }}>
        <span style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
        <span style={{ fontSize: 10.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>{m.text}</span>
        <span style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
      </div>
    );
  }
  if (m.type === 'typing') {
    return (
      <div style={{
        display: 'flex', alignItems: 'center', gap: 6, padding: '4px 0',
        fontSize: 11.5, color: 'var(--ink-3)', fontStyle: 'italic',
      }} className="mono">
        <span style={{ display: 'inline-flex', gap: 2 }}>
          {[0,1,2].map(i => (
            <span key={i} style={{
              width: 4, height: 4, borderRadius: '50%', background: 'var(--ink-3)',
              animation: `dot 1s ${i * 0.15}s infinite`,
            }} />
          ))}
        </span>
        <span>{m.users.join(', ')} typing…</span>
      </div>
    );
  }
  return (
    <div style={{
      display: 'grid', gridTemplateColumns: '36px 1fr', gap: 10,
      padding: '4px 6px', borderRadius: 'var(--r-sm)',
    }}>
      <Avatar name={m.user} size={32} />
      <div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, flexWrap: 'wrap' }}>
          <UserHandle name={m.user} variant="inline" size="md" />
          <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-4)' }}>{m.time}</span>
        </div>
        <div style={{ fontSize: 13.5, lineHeight: 1.55, marginTop: 2 }}>{m.text}</div>
        {m.code && (
          <pre style={{
            margin: '6px 0 0', padding: '8px 12px',
            background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
            borderRadius: 'var(--r-sm)', fontFamily: 'var(--font-mono)', fontSize: 12,
            lineHeight: 1.55, overflowX: 'auto',
          }}>{m.codeText}</pre>
        )}
        {m.reactions && (
          <div style={{ display: 'flex', gap: 4, marginTop: 4 }}>
            {m.reactions.map((r, i) => (
              <span key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: 4,
                padding: '1px 6px', fontSize: 11,
                background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
                borderRadius: 'var(--r-pill)',
              }}>
                <span>{r.e}</span>
                <span className="mono" style={{ color: 'var(--ink-2)' }}>{r.n}</span>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
