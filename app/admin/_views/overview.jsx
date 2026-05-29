'use client';

import React from 'react';
import I from '@/app/_components/Icon';
import Avatar from '@/app/_components/Avatar';
import UserHandle from '@/app/_components/UserHandle';
import { PageHead, PageBody, Card, CardHead, Pill, Stat, ABtn } from '../_components/primitives';
import { AUDIT, REPORTS, PAID_MODS, ADMIN_BOARDS, FED_SERVERS, SPARK } from '../_data/fixtures';

export function DashboardView({ setView }) {
  return (
    <>
      <PageHead
        title="Dashboard"
        sub="Last 12 hours · auto-refresh 30s · all systems nominal"
        actions={[
          <ABtn key="r" variant="soft" size="sm" icon={<I name="settings" size={11} />}>Configure widgets</ABtn>,
          <ABtn key="e" variant="primary" size="sm" icon={<I name="paper" size={11} />}>Export report</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 10, marginBottom: 14 }}>
          <Stat label="Members"  value="12,418" sub="cap 25,000 · 49.7%" delta="+38 this week" deltaTone="ok"     spark={SPARK.members} />
          <Stat label="Online now" value="412"  sub="across 24 rooms"   delta="+12 vs avg"    deltaTone="info"   spark={SPARK.online} accent />
          <Stat label="Posts · 24h" value="420" sub="6.2 / member"      delta="+9% wow"       deltaTone="ok"     spark={SPARK.posts}  sparkKind="bars" />
          <Stat label="Mod queue" value="8"     sub="3 high · 4 med · 1 low" delta="oldest 8m" deltaTone="warn"  spark={SPARK.reports} sparkKind="bars" />
          <Stat label="Federation"value="12 / 14" sub="2 issues"         delta="degraded · tilde.zone" deltaTone="warn" spark={SPARK.federation} />
          <Stat label="Errors · 24h" value="3"  sub="all auto-recovered" delta="last 4h ago"  deltaTone="default" spark={SPARK.errors} sparkKind="bars" />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) 320px', gap: 14, marginBottom: 14 }}>
          <Card padded={false}>
            <div style={{ padding: '12px 14px', borderBottom: '1px solid var(--rule)', display: 'flex', alignItems: 'center', gap: 10 }}>
              <CardHead title="Recent admin activity" />
              <span style={{ flex: 1 }} />
              <ABtn variant="ghost" size="xs" onClick={() => setView('audit')}>full audit log →</ABtn>
            </div>
            <div>
              {AUDIT.slice(0, 7).map((a, i) => (
                <div key={i} style={{ display: 'grid', gridTemplateColumns: '130px 140px 1fr auto', gap: 12, alignItems: 'center',
                  padding: '8px 14px', borderBottom: i === 6 ? 0 : '1px solid var(--rule)',
                  fontFamily: 'var(--font-mono)', fontSize: 11.5 }}>
                  <span style={{ color: 'var(--ink-3)' }}>{a.ts.slice(11)}</span>
                  <span style={{ color: a.actor === 'system' ? 'var(--ink-3)' : 'var(--ink)' }}>@{a.actor}</span>
                  <span style={{ color: 'var(--ink-2)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    <span style={{ color: 'var(--ink)' }}>{a.action}</span> · {a.target} <span style={{ color: 'var(--ink-3)' }}>· {a.detail}</span>
                  </span>
                  <span style={{ color: 'var(--ink-4)' }}>{a.ip}</span>
                </div>
              ))}
            </div>
          </Card>

          <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
            <Card>
              <CardHead title="On-call mods · right now" />
              {PAID_MODS.slice(0, 4).map((m, i) => (
                <div key={m.handle} style={{ display: 'flex', alignItems: 'center', gap: 10,
                  padding: '6px 0', borderTop: i === 0 ? 0 : '1px solid var(--rule)' }}>
                  <span style={{ position: 'relative', flex: 'none' }}>
                    <Avatar name={m.handle} size={24} />
                    <span style={{ position: 'absolute', right: -1, bottom: -1, width: 7, height: 7,
                      borderRadius: '50%', background: '#22c55e', boxShadow: '0 0 0 2px var(--bg-paper)' }} />
                  </span>
                  <UserHandle name={m.handle} variant="min" size="sm" />
                  <span className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginLeft: 'auto' }}>
                    {m.boards.join(', ')}
                  </span>
                </div>
              ))}
            </Card>

            <Card>
              <CardHead title="Needs attention" />
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                <button onClick={() => setView('modqueue')} style={{
                  textAlign: 'left', padding: '10px 12px', background: 'var(--danger-soft)',
                  color: 'var(--danger)', border: 0, borderRadius: 6, cursor: 'default',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <I name="fire" size={14} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 12.5 }}>3 high-severity reports</div>
                    <div style={{ fontSize: 11.5, opacity: .85 }}>oldest queued 8m ago</div>
                  </div>
                  <I name="chev" size={11} />
                </button>
                <button onClick={() => setView('federation')} style={{
                  textAlign: 'left', padding: '10px 12px',
                  background: 'var(--warn-soft)', color: 'var(--warn)',
                  border: 0, borderRadius: 6, cursor: 'default',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <I name="federate" size={14} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 12.5 }}>tilde.zone latency 612ms</div>
                    <div style={{ fontSize: 11.5, opacity: .85 }}>degraded · 18m</div>
                  </div>
                  <I name="chev" size={11} />
                </button>
                <button onClick={() => setView('backups')} style={{
                  textAlign: 'left', padding: '10px 12px',
                  background: 'var(--bg-sunken)', color: 'var(--ink-2)',
                  border: 0, borderRadius: 6, cursor: 'default',
                  display: 'flex', alignItems: 'center', gap: 10,
                }}>
                  <I name="paper" size={14} />
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 600, fontSize: 12.5 }}>Backup ok · 4.2 GB</div>
                    <div style={{ fontSize: 11.5, opacity: .85 }}>last snap 11h ago</div>
                  </div>
                  <I name="chev" size={11} />
                </button>
              </div>
            </Card>
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
          <Card>
            <CardHead title="Top boards · 24h" right={<ABtn variant="ghost" size="xs" onClick={() => setView('boards')}>all →</ABtn>} />
            {ADMIN_BOARDS.filter(b => b.status === 'active').slice(0, 6).map((b, i) => {
              const max = 2840;
              return (
                <div key={b.id} style={{ padding: '8px 0', borderTop: i === 0 ? 0 : '1px solid var(--rule)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5 }}>
                    <span style={{ flex: 1, minWidth: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      <span className="mono" style={{ color: 'var(--ink-3)', marginRight: 8 }}>/{b.id}</span>
                      {b.name}
                    </span>
                    <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{b.posts.toLocaleString()} posts</span>
                  </div>
                  <div style={{ marginTop: 4, height: 4, background: 'var(--bg-sunken)', borderRadius: 999, overflow: 'hidden' }}>
                    <div style={{ width: `${(b.posts / max) * 100}%`, height: '100%', background: 'var(--ink)' }} />
                  </div>
                </div>
              );
            })}
          </Card>

          <Card>
            <CardHead title="Federation health" right={<ABtn variant="ghost" size="xs" onClick={() => setView('federation')}>configure →</ABtn>} />
            {FED_SERVERS.slice(0, 6).map((s, i) => (
              <div key={s.host} style={{ display: 'grid', gridTemplateColumns: '14px 1fr auto auto', gap: 10, alignItems: 'center',
                padding: '8px 0', borderTop: i === 0 ? 0 : '1px solid var(--rule)' }}>
                <span style={{ width: 8, height: 8, borderRadius: '50%',
                  background: s.status === 'connected' ? '#22c55e' :
                              s.status === 'degraded' ? 'var(--warn)' :
                              s.status === 'blocked' ? 'var(--danger)' : 'var(--ink-4)' }} />
                <span className="mono" style={{ fontSize: 12 }}>{s.host}</span>
                <span className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{s.users.toLocaleString()} u</span>
                <span className="mono" style={{ fontSize: 10.5, color: s.latency > 200 ? 'var(--warn)' : 'var(--ink-3)' }}>
                  {s.latency ? `${s.latency}ms` : '—'}
                </span>
              </div>
            ))}
          </Card>
        </div>
      </PageBody>
    </>
  );
}

export function AuditView() {
  const [filter, setFilter] = React.useState('all');
  const filters = [
    { id: 'all',     label: 'All' },
    { id: 'user',    label: 'User actions' },
    { id: 'content', label: 'Content' },
    { id: 'fed',     label: 'Federation' },
    { id: 'system',  label: 'System' },
  ];
  return (
    <>
      <PageHead title="Audit log" sub="Every admin & system action, immutable. Retained for 2 years."
        actions={[
          <ABtn key="d" variant="soft" size="sm" icon={<I name="paper" size={11} />}>Download CSV</ABtn>,
          <ABtn key="f" variant="soft" size="sm" icon={<I name="search" size={11} />}>Advanced filter</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'flex', gap: 4, padding: 4, background: 'var(--bg-paper)',
          border: '1px solid var(--rule)', borderRadius: 6, width: 'fit-content', marginBottom: 12 }}>
          {filters.map(f => (
            <button key={f.id} onClick={() => setFilter(f.id)} style={{
              padding: '5px 11px', fontSize: 12, fontWeight: 500,
              background: filter === f.id ? 'var(--ink)' : 'transparent',
              color: filter === f.id ? 'var(--bg-paper)' : 'var(--ink-2)',
              border: 0, borderRadius: 4, cursor: 'default',
            }}>{f.label}</button>
          ))}
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th style={{ width: 160 }}>timestamp</th>
                <th style={{ width: 110 }}>actor</th>
                <th style={{ width: 170 }}>action</th>
                <th style={{ width: 130 }}>target</th>
                <th>detail</th>
                <th style={{ width: 120 }}>ip</th>
                <th style={{ width: 60 }}></th>
              </tr>
            </thead>
            <tbody>
              {AUDIT.map((a, i) => (
                <tr key={i}>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{a.ts}</td>
                  <td>
                    {a.actor === 'system'
                      ? <span className="mono" style={{ color: 'var(--ink-3)' }}>system</span>
                      : <UserHandle name={a.actor} variant="min" size="sm" />}
                  </td>
                  <td><span className="mono" style={{ color: a.action.startsWith('user.ban') || a.action.startsWith('federation.block')
                    ? 'var(--danger)' : 'var(--ink)' }}>{a.action}</span></td>
                  <td className="mono" style={{ color: 'var(--ink-2)' }}>{a.target}</td>
                  <td style={{ color: 'var(--ink-2)' }}>{a.detail}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)', fontSize: 11 }}>{a.ip}</td>
                  <td><ABtn variant="ghost" size="xs">⋯</ABtn></td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div style={{ marginTop: 10, fontSize: 11.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>
          showing 15 of 28,142 entries · audit hash chain verified · next snapshot 14m
        </div>
      </PageBody>
    </>
  );
}

function SeverityCard({ label, count, tone, sub }) {
  const toneMap = {
    danger:  { bg: 'var(--danger-soft)',  fg: 'var(--danger)' },
    warn:    { bg: 'var(--warn-soft)',    fg: 'var(--warn)'   },
    default: { bg: 'var(--bg-paper)',     fg: 'var(--ink)'    },
    info:    { bg: 'color-mix(in oklab, var(--new) 12%, var(--bg-paper))', fg: 'var(--new)' },
  };
  const c = toneMap[tone] || toneMap.default;
  return (
    <div style={{ flex: 1, padding: 14, background: c.bg, borderRadius: 8,
      border: tone === 'default' ? '1px solid var(--rule)' : 0 }}>
      <div className="mono" style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '.08em',
        textTransform: 'uppercase', color: c.fg, opacity: .8 }}>{label}</div>
      <div className="display" style={{ fontSize: 26, fontWeight: 600, color: c.fg, marginTop: 2 }}>{count}</div>
      <div style={{ fontSize: 11.5, color: c.fg, opacity: .75, marginTop: 2 }}>{sub}</div>
    </div>
  );
}

function ReportCard({ r }) {
  const sevTone = r.severity === 'high' ? 'danger' : r.severity === 'medium' ? 'warn' : 'default';
  return (
    <article style={{
      display: 'grid', gridTemplateColumns: '4px 1fr', gap: 14,
      background: 'var(--bg-paper)', border: '1px solid var(--rule)', borderRadius: 8,
      overflow: 'hidden',
    }}>
      <div style={{ background: r.severity === 'high' ? 'var(--danger)' :
        r.severity === 'medium' ? 'var(--warn)' : 'var(--ink-4)' }} />
      <div style={{ padding: '12px 14px 12px 0' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', marginBottom: 6 }}>
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{r.id}</span>
          <Pill tone={sevTone} dot>{r.severity}</Pill>
          <Pill tone="ghost">{r.kind}</Pill>
          <Pill tone="ghost">{r.reason}</Pill>
          {r.federated && <Pill tone="info">federated · {r.board}</Pill>}
          <span style={{ flex: 1 }} />
          <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>queued {r.age}</span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: 12.5, marginBottom: 8, flexWrap: 'wrap' }}>
          <span>reported <span className="mono" style={{ color: 'var(--ink)' }}>{r.target}</span></span>
          <span style={{ color: 'var(--ink-3)' }}>·</span>
          <span style={{ color: 'var(--ink-3)' }}>by</span>
          <UserHandle name={r.reporter} variant="min" size="sm" />
          {r.board !== '—' && <>
            <span style={{ color: 'var(--ink-3)' }}>·</span>
            <span className="mono" style={{ color: 'var(--ink-3)' }}>/{r.board}</span>
          </>}
        </div>
        <div style={{
          padding: '8px 12px', background: 'var(--bg-sunken)',
          borderLeft: '3px solid var(--ink-4)', borderRadius: '0 6px 6px 0',
          fontSize: 12.5, lineHeight: 1.5, color: 'var(--ink-2)', fontFamily: 'var(--font-mono)',
          marginBottom: 10,
        }}>“{r.snippet}”</div>
        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          <ABtn variant="soft" size="sm" icon={<I name="eye" size={11} />}>View in context</ABtn>
          <ABtn variant="primary" size="sm" icon={<I name="check" size={11} />}>Approve</ABtn>
          <ABtn variant="soft" size="sm" icon={<I name="reply" size={11} />}>Warn user</ABtn>
          <ABtn variant="soft" size="sm" icon={<I name="quote" size={11} />}>Reply privately</ABtn>
          <ABtn variant="soft" size="sm" danger icon={<I name="lock" size={11} />}>Remove + lock</ABtn>
          <ABtn variant="soft" size="sm" danger icon={<I name="shield" size={11} />}>Ban user</ABtn>
          <span style={{ flex: 1 }} />
          <ABtn variant="ghost" size="sm">⋯</ABtn>
        </div>
      </div>
    </article>
  );
}

export function ModQueueView() {
  const [tab, setTab] = React.useState('open');
  const high = REPORTS.filter(r => r.severity === 'high').length;
  const med = REPORTS.filter(r => r.severity === 'medium').length;
  const low = REPORTS.filter(r => r.severity === 'low').length;
  return (
    <>
      <PageHead
        title="Mod queue"
        sub={`${REPORTS.length} open · oldest 8m ago · 5-min target response for high severity`}
        actions={[
          <ABtn key="m" variant="soft" size="sm" icon={<I name="users" size={11} />}>Assign to me</ABtn>,
          <ABtn key="b" variant="primary" size="sm" icon={<I name="check" size={11} />}>Bulk approve all low</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'open',     label: 'Open',     count: REPORTS.length },
          { id: 'mine',     label: 'Assigned to me', count: 2 },
          { id: 'resolved', label: 'Resolved · 7d', count: 142 },
          { id: 'appeals',  label: 'Appeals',  count: 3 },
        ]}
      />
      <PageBody>
        <div style={{ display: 'flex', gap: 8, marginBottom: 14 }}>
          <SeverityCard label="High" count={high} tone="danger" sub="harassment · doxx · spam ring" />
          <SeverityCard label="Medium" count={med} tone="warn" sub="off-topic · flamebait · low-quality" />
          <SeverityCard label="Low" count={low} tone="default" sub="duplicates · minor CoC" />
          <SeverityCard label="Appeals" count={3} tone="info" sub="3 pending · oldest 2d" />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {REPORTS.map(r => <ReportCard key={r.id} r={r} />)}
        </div>
      </PageBody>
    </>
  );
}

const RULES_MD = `# Code of Conduct

Unerror is a small, weird forum. Be kind, be specific, be useful.

## 1. The Floor

- Don't be cruel. Don't dox. Don't harass.
- Don't post NSFW outside marked spaces.
- Don't recruit, advertise, or promote without a [tag] in the title.

## 2. Posting

- Code blocks for code. Markdown is fine; HTML is not.
- One post, one idea. If it's two, post twice.
- Bring an error. Reproductions beat opinions.

## 3. AI-generated content

- Posts that are clearly AI-generated (boilerplate "Sure! Here's…", invented citations,
  unverified code that wasn't run) will be removed without warning in /show-tell
  and /stuck?. Use AI to help you, don't use AI to fill space.

## 4. Federation

- We accept users from any matrix-compatible homeserver in good standing.
- Same handle on different homeservers = different person. We display servers.
- Servers on the blocklist cannot participate.

## 5. Mods

- Mods are paid (see Billing page) and listed publicly.
- A mod's decision can be appealed to admins within 14 days.
- Mods cannot moderate threads they participate in.
`;

function MarkdownPreview({ src }) {
  const lines = src.split('\n');
  const blocks = [];
  let buf = [];
  const flush = () => { if (buf.length) { blocks.push({ kind: 'p', text: buf.join(' ') }); buf = []; } };
  for (const ln of lines) {
    if (ln.startsWith('# '))      { flush(); blocks.push({ kind: 'h1', text: ln.slice(2) }); }
    else if (ln.startsWith('## ')){ flush(); blocks.push({ kind: 'h2', text: ln.slice(3) }); }
    else if (ln.startsWith('- ')) { flush(); const last = blocks[blocks.length - 1];
      if (last && last.kind === 'ul') last.items.push(ln.slice(2));
      else blocks.push({ kind: 'ul', items: [ln.slice(2)] }); }
    else if (ln.trim() === '')    { flush(); }
    else { buf.push(ln); }
  }
  flush();
  return (
    <>
      {blocks.map((b, i) => {
        if (b.kind === 'h1') return <h1 key={i} className="display" style={{ margin: i === 0 ? '0 0 12px' : '20px 0 12px', fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>{b.text}</h1>;
        if (b.kind === 'h2') return <h2 key={i} className="display" style={{ margin: '18px 0 8px', fontSize: 15, fontWeight: 600 }}>{b.text}</h2>;
        if (b.kind === 'ul') return <ul key={i} style={{ margin: '0 0 12px', paddingLeft: 22, color: 'var(--ink-2)' }}>{b.items.map((it, j) => <li key={j} style={{ marginBottom: 4 }}>{it}</li>)}</ul>;
        return <p key={i} style={{ margin: '0 0 12px', color: 'var(--ink-2)' }}>{b.text}</p>;
      })}
    </>
  );
}

export function RulesView() {
  const [tab, setTab] = React.useState('coc');
  const [md, setMd] = React.useState(RULES_MD);
  return (
    <>
      <PageHead title="Rules & Code of Conduct"
        sub="Edit in markdown. Saved versions are immutable; previous versions remain linkable."
        actions={[
          <ABtn key="h" variant="soft" size="sm">Version history · 14</ABtn>,
          <ABtn key="s" variant="primary" size="sm" icon={<I name="check" size={11} />}>Save & publish</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'coc',   label: 'Code of conduct' },
          { id: 'board', label: 'Per-board rules' },
          { id: 'appeals', label: 'Appeals process' },
          { id: 'priv',  label: 'Privacy notice' },
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, alignItems: 'stretch', minHeight: 500 }}>
          <Card padded={false}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--rule)',
              display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: 'var(--ink-3)' }}>
              <I name="code" size={12} />
              <span className="mono">markdown · {md.split('\n').length} lines · auto-save 10s</span>
              <span style={{ flex: 1 }} />
              <Pill tone="ok" dot>saved</Pill>
            </div>
            <textarea
              value={md}
              onChange={(e) => setMd(e.target.value)}
              style={{
                width: '100%', minHeight: 460, padding: 16,
                background: 'transparent', border: 0, outline: 'none', resize: 'none',
                fontFamily: 'var(--font-mono)', fontSize: 12.5, lineHeight: 1.65,
                color: 'var(--ink)',
              }}
            />
          </Card>
          <Card padded={false}>
            <div style={{ padding: '10px 14px', borderBottom: '1px solid var(--rule)',
              display: 'flex', alignItems: 'center', gap: 8, fontSize: 11.5, color: 'var(--ink-3)' }}>
              <I name="eye" size={12} />
              <span className="mono">live preview · what users see at /coc</span>
            </div>
            <div style={{ padding: 22, fontSize: 13.5, lineHeight: 1.65 }}>
              <MarkdownPreview src={md} />
            </div>
          </Card>
        </div>

        <div style={{ marginTop: 14, padding: 14, background: 'var(--bg-paper)',
          border: '1px solid var(--rule)', borderRadius: 8,
          display: 'flex', alignItems: 'center', gap: 14 }}>
          <I name="bell" size={16} style={{ color: 'var(--warn)' }} />
          <div style={{ flex: 1, fontSize: 12.5, color: 'var(--ink-2)' }}>
            Changes to the Code of Conduct trigger an in-app banner for all members for 7 days,
            and a pinned post in /meta. Members must acknowledge to post.
          </div>
          <ABtn variant="ghost" size="sm">Preview banner</ABtn>
        </div>
      </PageBody>
    </>
  );
}
