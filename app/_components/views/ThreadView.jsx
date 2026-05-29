'use client';

import Link from 'next/link';
import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import SpacesSidebar from '../SpacesSidebar';
import { POSTS } from '@/app/_lib/data';

export default function ThreadView() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px 1fr', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />
      <div style={{ overflow: 'auto', padding: 'var(--pad-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--ink-3)', marginBottom: 12 }} className="mono">
          <Link href="/" style={{ color: 'inherit', textDecoration: 'none' }}>build_lab</Link>
          <I name="chev" size={10} />
          <span>hardware-tinkering</span>
          <I name="chev" size={10} />
          <span style={{ color: 'var(--ink-2)' }}>thread #4218</span>
          <span style={{ marginLeft: 'auto' }}>!unerror:hardware:unerror.dev</span>
        </div>

        <div style={{ marginBottom: 18 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <Badge tone="accent">solved</Badge>
            <Badge tone="ghost">stm32</Badge>
            <Badge tone="ghost">spi</Badge>
            <Badge tone="ghost">errata</Badge>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--ink-3)' }} className="mono">
              <I name="eye" size={11} /> 318 viewers · 24 replies · started 2h ago
            </span>
          </div>
          <h1 className="display" style={{
            margin: 0, fontSize: 30, fontWeight: 600, letterSpacing: '-.022em', lineHeight: 1.15,
          }}>
            STM32 SPI ghost-clocking when /CS toggles fast — first byte garbled
          </h1>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          {POSTS.map((p, i) => <Post key={i} p={p} index={i} />)}
        </div>

        <div style={{
          marginTop: 22, padding: 'var(--pad-3)',
          background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 10 }}>
            <Avatar name="@you" size={28} />
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-2)' }}>@you</span>
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
              <Btn variant="ghost" size="sm" icon={<I name="quote" size={12} />}>Quote</Btn>
              <Btn variant="ghost" size="sm" icon={<I name="code" size={12} />}>Code</Btn>
              <Btn variant="ghost" size="sm" icon={<I name="image" size={12} />}>Image</Btn>
              <Btn variant="ghost" size="sm" icon={<I name="smile" size={12} />}>Emoji</Btn>
            </span>
          </div>
          <div contentEditable suppressContentEditableWarning style={{
            minHeight: 80, padding: 12,
            background: 'var(--bg-sunken)',
            border: '1px solid var(--rule)',
            borderRadius: 'var(--r-md)',
            fontSize: 13.5, lineHeight: 1.55, outline: 'none',
          }}>
            <span style={{ color: 'var(--ink-3)' }}>Write a reply… markdown + ``code`` welcome.</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', marginTop: 10, gap: 8 }}>
            <span style={{ fontSize: 11, color: 'var(--ink-3)' }} className="mono">
              <I name="lock" size={10} /> e2ee · posting as @you on unerror.dev
            </span>
            <span style={{ flex: 1 }} />
            <Btn variant="ghost" size="sm">Preview</Btn>
            <Btn variant="primary" size="sm" icon={<I name="send" size={12} />}>Reply</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

function Post({ p, index }) {
  return (
    <article style={{
      display: 'grid', gridTemplateColumns: '180px minmax(0, 1fr)',
      background: 'var(--bg-paper)',
      border: '1px solid var(--rule)',
      borderRadius: 'var(--r-lg)',
      boxShadow: 'var(--bevel-out)',
      overflow: 'hidden',
    }}>
      <aside style={{
        background: p.op ? 'var(--accent-soft)' : 'var(--bg-sunken)',
        padding: 16,
        borderRight: '1px solid var(--rule)',
        display: 'flex', flexDirection: 'column', gap: 8, alignItems: 'center', textAlign: 'center',
      }}>
        <Avatar name={p.user} size={56} />
        <div>
          <div className="mono" style={{ fontSize: 13, fontWeight: 600, color: p.op ? 'var(--accent-ink)' : 'var(--ink)' }}>
            @{p.user}
          </div>
          <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>
            {p.role === 'mod'
              ? <Badge tone="accent" mono={false}>moderator</Badge>
              : <Badge tone="ghost" mono={false}>{p.role}</Badge>}
          </div>
        </div>
        <div style={{
          width: '100%', display: 'flex', flexDirection: 'column', gap: 3,
          padding: '8px 0', borderTop: '1px dashed var(--rule-strong)', borderBottom: '1px dashed var(--rule-strong)',
          fontSize: 10.5, fontFamily: 'var(--font-mono)', color: 'var(--ink-2)',
        }}>
          <Stat k="rep" v={p.rep.toLocaleString()} />
          <Stat k="posts" v={p.posts.toLocaleString()} />
          <Stat k="joined" v={p.joined} />
        </div>
        {p.sig && (
          <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontStyle: 'italic', fontFamily: 'var(--font-mono)' }}>
            {p.sig}
          </div>
        )}
      </aside>

      <div style={{ display: 'flex', flexDirection: 'column', minWidth: 0 }}>
        <header style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px 16px', borderBottom: '1px solid var(--rule)',
          fontSize: 11.5, color: 'var(--ink-3)',
        }}>
          <span className="mono">#{index + 1}</span>
          <span>·</span>
          <span>{p.time}</span>
          {p.op && <Badge tone="accent" mono={false}>OP</Badge>}
          <span style={{ flex: 1 }} />
          <Btn variant="ghost" size="sm" icon={<I name="quote" size={12} />}>Quote</Btn>
          <Btn variant="ghost" size="sm" icon={<I name="reply" size={12} />}>Reply</Btn>
          <Btn variant="ghost" size="sm" icon={<I name="bell" size={12} />} />
          <Btn variant="ghost" size="sm">⋯</Btn>
        </header>
        <div style={{ padding: '14px 18px 8px', fontSize: 14, lineHeight: 1.65, color: 'var(--ink)' }}>
          {p.body.map((b, i) => <PostBlock key={i} b={b} />)}
        </div>
        {p.reactions && (
          <div style={{ display: 'flex', gap: 6, padding: '6px 16px 14px', flexWrap: 'wrap' }}>
            {p.reactions.map((r, i) => (
              <button key={i} style={{
                display: 'inline-flex', alignItems: 'center', gap: 5,
                padding: '3px 8px', fontSize: 12,
                background: 'var(--bg-sunken)',
                border: '1px solid var(--rule)',
                borderRadius: 'var(--r-pill)',
                cursor: 'default',
              }}>
                <span>{r.e}</span>
                <span className="mono" style={{ color: 'var(--ink-2)' }}>{r.n}</span>
              </button>
            ))}
            <button style={{
              display: 'inline-flex', alignItems: 'center', gap: 4,
              padding: '3px 8px', fontSize: 12,
              background: 'transparent',
              border: '1px dashed var(--rule-strong)',
              color: 'var(--ink-3)',
              borderRadius: 'var(--r-pill)',
              cursor: 'default',
            }}>
              <I name="plus" size={10} /> add
            </button>
          </div>
        )}
      </div>
    </article>
  );
}

function Stat({ k, v }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between' }}>
      <span style={{ color: 'var(--ink-3)' }}>{k}</span>
      <span>{v}</span>
    </div>
  );
}

function PostBlock({ b }) {
  if (b.type === 'p') return <p style={{ margin: '0 0 12px' }}>{b.text}</p>;
  if (b.type === 'code') {
    return (
      <pre style={{
        margin: '0 0 14px', padding: '12px 14px',
        background: 'var(--bg-sunken)',
        border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
        fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.55,
        overflowX: 'auto', color: 'var(--ink)',
      }}>
        <div style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 6 }}>{b.lang}</div>
        <code>{b.text}</code>
      </pre>
    );
  }
  if (b.type === 'quote') {
    return (
      <blockquote style={{
        margin: '0 0 12px', padding: '8px 14px',
        background: 'var(--bg-sunken)',
        borderLeft: '3px solid var(--accent)',
        borderRadius: '0 var(--r-sm) var(--r-sm) 0',
        fontSize: 13, color: 'var(--ink-2)',
      }}>
        <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)', marginBottom: 4 }}>
          @{b.who} wrote:
        </div>
        “{b.text}”
      </blockquote>
    );
  }
  if (b.type === 'attach') {
    return (
      <div style={{
        display: 'inline-flex', alignItems: 'center', gap: 8,
        padding: '6px 10px', margin: '0 0 12px',
        background: 'var(--bg-sunken)',
        border: '1px solid var(--rule)', borderRadius: 'var(--r-sm)',
        fontFamily: 'var(--font-mono)', fontSize: 12,
      }}>
        <I name="image" size={12} />
        <span>{b.label}</span>
      </div>
    );
  }
  if (b.type === 'link') {
    return (
      <a href={b.href} onClick={(e) => e.preventDefault()} style={{
        color: 'var(--accent-ink)', textDecoration: 'underline',
        textUnderlineOffset: 2, fontFamily: 'var(--font-mono)', fontSize: 12.5,
      }}>{b.label}</a>
    );
  }
  return null;
}
