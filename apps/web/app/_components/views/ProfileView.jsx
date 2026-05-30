'use client';

import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import UserHandle from '../UserHandle';

const WALL = [
  { age: '3h', body: "Tuesday office hours: bring your weirdest STM32. We'll be in #help-now at 19:00 UTC. Bring a scope screenshot or a beer.", reactions: [{e:'🔧',n:6},{e:'☕',n:3}], replies: 4 },
  { age: '2d', body: "After 14 months I finally killed the 'first byte garbled' SPI ghost. Wrote a tiny PDF — link in #hardware. Joy.", attach: 'spi_ghost.pdf · 412KB', reactions: [{e:'🎉',n:18},{e:'📎',n:5}], replies: 11 },
  { age: '1w', body: "Reykjavík hardware meetup next month. RSVP via the 'Mech Keys' group. Bring soldering goggles, leave the bad takes.", reactions: [{e:'🇮🇸',n:9},{e:'❤️',n:14}], replies: 6 },
];

export default function ProfileView() {
  return (
    <div style={{ overflow: 'auto', height: '100%', background: 'var(--bg-deep)' }}>
      <div style={{ maxWidth: 980, margin: '0 auto', padding: 'var(--pad-4)' }}>
        <div style={{
          background: 'var(--bg-paper)', border: '1px solid var(--rule)',
          borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)', overflow: 'hidden',
          marginBottom: 18,
        }}>
          <div style={{
            height: 130, position: 'relative',
            background: 'var(--bg-sunken)',
            borderBottom: '1px solid var(--rule)',
            overflow: 'hidden',
          }}>
            <svg width="100%" height="100%" style={{ position: 'absolute', inset: 0, opacity: 0.5 }}>
              <defs>
                <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="var(--rule-strong)" strokeWidth=".5" />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#grid)" />
            </svg>
            <pre style={{
              position: 'absolute', inset: 0, margin: 0,
              fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--ink-3)',
              padding: 14, lineHeight: 1.6, opacity: 0.8, whiteSpace: 'pre',
            }}>
{`┌────────────────────────────────────┐
│ welcome to `}<span style={{ color: 'var(--accent-ink)' }}>@soldermom</span>{`'s little corner │
│ "I yell at FETs"                   │
└────────────────────────────────────┘`}
            </pre>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr) auto',
            alignItems: 'flex-end', gap: 18, padding: '0 22px', marginTop: -44,
          }}>
            <div style={{ padding: 4, background: 'var(--bg-paper)', borderRadius: 'var(--r-md)', boxShadow: 'var(--bevel-out)' }}>
              <Avatar name="soldermom" size={92} />
            </div>
            <div style={{ paddingBottom: 8, minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, flexWrap: 'wrap' }}>
                <h1 className="display" style={{
                  margin: 0, fontSize: 26, fontWeight: 600, letterSpacing: '-.02em',
                  lineHeight: 1.1, whiteSpace: 'nowrap',
                }}>solder mom</h1>
                <span className="mono" style={{ fontSize: 13, color: 'var(--ink-3)', minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis' }}>
                  @soldermom:unerror.dev
                </span>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 8, flexWrap: 'wrap' }}>
                <Badge tone="accent"><I name="shield" size={10} /> moderator</Badge>
                <Badge tone="pin"><I name="fire" size={10} /> top contributor</Badge>
                <Badge tone="ghost"><I name="federate" size={10} /> federated</Badge>
                <Badge tone="ghost"><I name="key" size={10} /> 3 verified devices</Badge>
              </div>
            </div>
            <div style={{ paddingBottom: 8, display: 'flex', gap: 6 }}>
              <Btn variant="outline" size="sm" icon={<I name="mail" size={12} />}>DM</Btn>
              <Btn variant="primary" size="sm" icon={<I name="plus" size={12} />}>Follow</Btn>
            </div>
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: 'repeat(5, 1fr)',
            margin: '20px 22px 0', borderTop: '1px solid var(--rule)',
          }}>
            {[
              ['rep', '5,230', 'top 1%'],
              ['threads', '142', '·'],
              ['posts', '1,842', '·'],
              ['solved', '88', 'fixes'],
              ['joined', 'Mar 2024', '14mo ago'],
            ].map(([k, v, sub], i) => (
              <div key={k} style={{ padding: '12px 14px', borderLeft: i === 0 ? 0 : '1px solid var(--rule)' }}>
                <div className="mono" style={{
                  fontSize: 10.5, color: 'var(--ink-3)',
                  textTransform: 'uppercase', letterSpacing: '.06em',
                }}>{k}</div>
                <div className="display" style={{
                  fontSize: 22, fontWeight: 600, letterSpacing: '-.02em', marginTop: 2,
                }}>{v}</div>
                <div style={{ fontSize: 11, color: 'var(--ink-3)' }}>{sub}</div>
              </div>
            ))}
          </div>

          <div style={{
            display: 'grid', gridTemplateColumns: '1fr 280px', gap: 20, padding: '20px 22px',
          }}>
            <div>
              <div style={{
                fontSize: 10.5, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
                color: 'var(--ink-3)', marginBottom: 6,
              }}>About</div>
              <p style={{ margin: 0, fontSize: 14, lineHeight: 1.6, color: 'var(--ink)' }}>
                Hardware engineer based in Reykjavík. I break STM32s for fun and write firmware that lasts longer
                than the products it ships in. Office hours Tuesdays in <span className="mono" style={{ color: 'var(--accent-ink)' }}>#help-now</span>.
              </p>
              <div style={{ display: 'flex', gap: 14, marginTop: 12, fontSize: 12, color: 'var(--ink-2)' }} className="mono">
                <span><I name="git" size={11} /> github.com/soldermom</span>
                <span><I name="bolt" size={11} /> reykjavík</span>
                <span><I name="federate" size={11} /> unerror.dev</span>
              </div>
            </div>
            <div style={{
              padding: 14, background: 'var(--bg-sunken)',
              border: '1px dashed var(--rule-strong)', borderRadius: 'var(--r-md)',
              fontFamily: 'var(--font-mono)', fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.6,
            }}>
              <div style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 6 }}>{'// signature'}</div>
              <div>/* I yell at FETs */</div>
              <div>--&nbsp;&nbsp;</div>
              <div>soldermom · she/her</div>
              <div>{'<reykjavík, 64°N>'}</div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 18 }}>
          <SectionHead label="Wall" right="self-posts · public to followers" />
          <div style={{
            padding: 12, background: 'var(--bg-paper)',
            border: '1px solid var(--rule)', borderRadius: 'var(--r-md)', marginBottom: 10,
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Avatar name="@you" size={28} />
              <span style={{ flex: 1, fontSize: 13, color: 'var(--ink-3)' }}>Post to your own wall…</span>
              <Btn variant="primary" size="sm" icon={<I name="send" size={11} />}>Post</Btn>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {WALL.map((w, i) => (
              <article key={i} style={{
                padding: 14, background: 'var(--bg-paper)',
                border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
              }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
                  <Avatar name="soldermom" size={26} />
                  <UserHandle name="soldermom" variant="inline" size="sm" />
                  <span style={{ color: 'var(--ink-4)' }}>·</span>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{w.age}</span>
                  <Badge tone="ghost" mono={false} style={{ marginLeft: 'auto' }}><I name="pin" size={9} /> wall post</Badge>
                </div>
                <p style={{ margin: 0, fontSize: 13.5, lineHeight: 1.55 }}>{w.body}</p>
                {w.attach && (
                  <div style={{
                    display: 'inline-flex', alignItems: 'center', gap: 6, marginTop: 8,
                    padding: '4px 8px', background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
                    borderRadius: 'var(--r-sm)', fontFamily: 'var(--font-mono)', fontSize: 11.5,
                  }}>
                    <I name="paper" size={11} /> {w.attach}
                  </div>
                )}
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10 }}>
                  {w.reactions.map((r, j) => (
                    <span key={j} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '2px 6px', fontSize: 11.5,
                      background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
                      borderRadius: 'var(--r-pill)',
                    }}>
                      <span>{r.e}</span><span className="mono" style={{ color: 'var(--ink-2)' }}>{r.n}</span>
                    </span>
                  ))}
                  <span style={{ marginLeft: 8, fontSize: 11.5, color: 'var(--ink-3)' }} className="mono">
                    <I name="reply" size={10} /> {w.replies} replies
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 320px', gap: 18 }}>
          <div>
            <SectionHead label="Recent activity" right="last 30 days" />
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {[
                { kind: 'reply', text: 'Replied in “STM32 SPI ghost-clocking when…”', age: '2h', board: 'hardware' },
                { kind: 'thread', text: 'Started “Cheap thermal cameras for reflow QA?”', age: '1d', board: 'hardware' },
                { kind: 'solved', text: 'Marked “Pi5 USB power negotiation” as solved', age: '3d', board: 'help-desk' },
                { kind: 'reply', text: 'Replied in “Y2K-era CRT shaders, share yours”', age: '5d', board: 'demoscene' },
                { kind: 'thread', text: 'Started “Office hours: Tuesdays 19:00 UTC”', age: '11d', board: 'meta' },
              ].map((a, i) => (
                <div key={i} style={{
                  display: 'grid', gridTemplateColumns: '24px 1fr auto auto', gap: 10, alignItems: 'center',
                  padding: '10px 14px', background: 'var(--bg-paper)',
                  border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
                  fontSize: 13,
                }}>
                  <span style={{
                    width: 24, height: 24, display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--bg-sunken)', borderRadius: 'var(--r-sm)',
                    color: a.kind === 'solved' ? 'var(--accent-ink)' : 'var(--ink-2)',
                  }}>
                    <I name={a.kind === 'solved' ? 'check' : a.kind === 'thread' ? 'spark' : 'reply'} size={12} />
                  </span>
                  <span>{a.text}</span>
                  <Badge tone="ghost">{a.board}</Badge>
                  <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{a.age}</span>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 22 }}>
              <SectionHead label="Contribution graph" right="commits to threads · last 6 mo" />
              <ContribGraph />
            </div>
          </div>

          <div>
            <SectionHead label="Badges" />
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 8 }}>
              {[
                { i: 'fire',   l: 'Hot streak', s: '12wk' },
                { i: 'shield', l: 'Mod',        s: 'since ’24' },
                { i: 'check',  l: 'Solver',     s: '88×' },
                { i: 'star',   l: 'Top 1%',     s: 'rep' },
                { i: 'spark',  l: 'OG',         s: 'first 100' },
                { i: 'key',    l: '3 devices',  s: 'verified' },
              ].map((b, i) => (
                <div key={i} style={{
                  padding: '12px 8px', background: 'var(--bg-paper)',
                  border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
                  textAlign: 'center', boxShadow: 'var(--bevel-out)',
                }}>
                  <div style={{
                    width: 36, height: 36, margin: '0 auto 6px',
                    display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                    background: 'var(--accent-soft)', color: 'var(--accent-ink)',
                    borderRadius: 'var(--r-sm)',
                  }}><I name={b.i} size={16} /></div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{b.l}</div>
                  <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }} className="mono">{b.s}</div>
                </div>
              ))}
            </div>

            <div style={{ marginTop: 18 }}>
              <SectionHead label="Devices" right="e2ee" />
              {[
                { n: 'Framework 13', s: 'this device', v: true },
                { n: 'iPhone 15', s: 'iOS · last 4h', v: true },
                { n: 'Lab desktop', s: 'NixOS · 2d', v: true },
              ].map(d => (
                <div key={d.n} style={{
                  display: 'flex', alignItems: 'center', gap: 10, padding: '8px 12px',
                  background: 'var(--bg-paper)', border: '1px solid var(--rule)',
                  borderRadius: 'var(--r-md)', fontSize: 12.5, marginBottom: 6,
                }}>
                  <I name="key" size={13} style={{ color: 'var(--accent-ink)' }} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 500 }}>{d.n}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{d.s}</div>
                  </div>
                  {d.v && <I name="check" size={12} style={{ color: 'var(--accent-ink)' }} />}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionHead({ label, right }) {
  return (
    <div style={{ display: 'flex', alignItems: 'baseline', gap: 10, marginBottom: 10 }}>
      <h3 className="display" style={{ margin: 0, fontSize: 15, fontWeight: 600, letterSpacing: '-.01em' }}>{label}</h3>
      <span style={{ flex: 1, height: 1, background: 'var(--rule)' }} />
      {right && <span style={{ fontSize: 11, color: 'var(--ink-3)' }} className="mono">{right}</span>}
    </div>
  );
}

function ContribGraph() {
  const weeks = 26;
  const cells = [];
  let s = 7;
  for (let w = 0; w < weeks; w++) {
    for (let d = 0; d < 7; d++) {
      s = (s * 9301 + 49297) % 233280;
      const r = s / 233280;
      let v = 0;
      if (r > 0.55) v = 1;
      if (r > 0.78) v = 2;
      if (r > 0.92) v = 3;
      cells.push(v);
    }
  }
  const colors = [
    'var(--bg-sunken)',
    'color-mix(in oklab, var(--accent) 30%, var(--bg-sunken))',
    'color-mix(in oklab, var(--accent) 60%, var(--bg-sunken))',
    'var(--accent)',
  ];
  return (
    <div style={{
      padding: 14, background: 'var(--bg-paper)',
      border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
    }}>
      <div style={{
        display: 'grid', gridTemplateColumns: `repeat(${weeks}, 1fr)`,
        gridAutoRows: 12, gap: 3,
      }}>
        {Array.from({ length: weeks * 7 }).map((_, i) => {
          const w = i % weeks; const d = Math.floor(i / weeks);
          const v = cells[w * 7 + d];
          return <div key={i} style={{ background: colors[v], borderRadius: 2 }} />;
        })}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 10, fontSize: 10.5, color: 'var(--ink-3)' }} className="mono">
        less {colors.map((c, i) => <span key={i} style={{ width: 10, height: 10, background: c, borderRadius: 2, display: 'inline-block' }} />)} more
        <span style={{ marginLeft: 'auto' }}>1,422 contributions in the last 26 weeks</span>
      </div>
    </div>
  );
}
