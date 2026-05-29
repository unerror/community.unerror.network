'use client';

import React from 'react';
import I from '@/app/_components/Icon';
import Avatar from '@/app/_components/Avatar';
import UserHandle from '@/app/_components/UserHandle';
import { PageHead, PageBody, Card, CardHead, Pill, Stat, ABtn } from '../_components/primitives';
import { ADMIN_USERS, ROLES, PERMS, PERM_MATRIX, BANS } from '../_data/fixtures';

export function UsersView() {
  const [tab, setTab] = React.useState('all');
  const [selected, setSelected] = React.useState(() => new Set());
  const [query, setQuery] = React.useState('');
  const filtered = ADMIN_USERS.filter(u => {
    if (tab === 'staff') return u.role === 'mod' || u.role === 'admin';
    if (tab === 'flagged') return u.status === 'warned' || u.status === 'shadow' || u.status === 'banned';
    if (tab === 'federated') return u.server !== 'unerror.dev';
    return true;
  }).filter(u => !query || u.handle.toLowerCase().includes(query.toLowerCase()));

  const toggle = (h) => {
    const next = new Set(selected);
    if (next.has(h)) next.delete(h); else next.add(h);
    setSelected(next);
  };
  const toggleAll = () => {
    if (selected.size === filtered.length) setSelected(new Set());
    else setSelected(new Set(filtered.map(u => u.handle)));
  };

  return (
    <>
      <PageHead title="Users" sub="12,418 total · 4,891 active (30d) · 412 online now"
        actions={[
          <ABtn key="i" variant="soft" size="sm" icon={<I name="paper" size={11} />}>Invite</ABtn>,
          <ABtn key="e" variant="soft" size="sm" icon={<I name="paper" size={11} />}>Export</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New user</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'all',       label: 'All',       count: 12418 },
          { id: 'staff',     label: 'Staff',     count: 7 },
          { id: 'flagged',   label: 'Flagged',   count: 3 },
          { id: 'federated', label: 'Federated', count: 4218 },
        ]}
      />
      <PageBody>
        <div style={{ display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center', flexWrap: 'wrap' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '0 10px',
            height: 30, background: 'var(--bg-paper)', border: '1px solid var(--rule-strong)',
            borderRadius: 6, minWidth: 280 }}>
            <I name="search" size={12} style={{ color: 'var(--ink-3)' }} />
            <input value={query} onChange={(e) => setQuery(e.target.value)}
              placeholder="@handle · server · email · ip"
              style={{ border: 0, background: 'transparent', outline: 'none', fontSize: 12.5,
                width: '100%', fontFamily: 'var(--font-mono)' }} />
          </div>
          <select className="ad-input mono" style={{ minWidth: 140 }} defaultValue="any role">
            <option>any role</option><option>admin</option><option>mod</option>
            <option>member</option><option>verified</option>
          </select>
          <select className="ad-input mono" style={{ minWidth: 140 }} defaultValue="any status">
            <option>any status</option><option>ok</option><option>warned</option>
            <option>shadow</option><option>banned</option>
          </select>
          <select className="ad-input mono" style={{ minWidth: 160 }} defaultValue="any server">
            <option>any server</option><option>unerror.dev</option>
            <option>buildhouse.chat</option><option>pcb.party</option>
          </select>
          <span style={{ flex: 1 }} />
          {selected.size > 0 && (
            <>
              <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>
                {selected.size} selected
              </span>
              <ABtn variant="soft" size="sm" icon={<I name="bell" size={11} />}>Message</ABtn>
              <ABtn variant="soft" size="sm" icon={<I name="shield" size={11} />}>Change role</ABtn>
              <ABtn variant="soft" size="sm" danger icon={<I name="lock" size={11} />}>Suspend</ABtn>
            </>
          )}
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th style={{ width: 32 }}>
                  <input type="checkbox" className="ad-check"
                    checked={selected.size === filtered.length && filtered.length > 0}
                    onChange={toggleAll} />
                </th>
                <th>handle</th>
                <th style={{ width: 100 }}>role</th>
                <th style={{ width: 100 }}>status</th>
                <th style={{ width: 80, textAlign: 'right' }}>posts</th>
                <th style={{ width: 80, textAlign: 'right' }}>rep</th>
                <th style={{ width: 80 }}>2fa</th>
                <th style={{ width: 110 }}>joined</th>
                <th style={{ width: 80 }}>last</th>
                <th style={{ width: 110 }}></th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(u => (
                <tr key={u.handle}>
                  <td>
                    <input type="checkbox" className="ad-check"
                      checked={selected.has(u.handle)}
                      onChange={() => toggle(u.handle)} />
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                      <Avatar name={u.handle} size={26} />
                      <UserHandle name={u.handle} variant="stack" size="sm" />
                      {u.tags.map(tg => (
                        <Pill key={tg} tone={tg === 'mod' ? 'accent' : tg === 'founder' ? 'info' : tg === 'flagged' ? 'danger' : tg === 'federated' ? 'info' : 'ghost'}>{tg}</Pill>
                      ))}
                    </div>
                  </td>
                  <td>
                    <Pill tone={u.role === 'admin' ? 'danger' : u.role === 'mod' ? 'accent' : 'default'}>{u.role}</Pill>
                  </td>
                  <td>
                    {u.status === 'ok'     && <Pill tone="ok" dot>active</Pill>}
                    {u.status === 'warned' && <Pill tone="warn" dot>warned · {u.warns}/3</Pill>}
                    {u.status === 'shadow' && <Pill tone="warn" dot>shadow</Pill>}
                    {u.status === 'banned' && <Pill tone="danger" dot>banned</Pill>}
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>{u.posts.toLocaleString()}</td>
                  <td className="mono" style={{ textAlign: 'right', color: u.rep < 0 ? 'var(--danger)' : 'var(--ink)' }}>
                    {u.rep.toLocaleString()}
                  </td>
                  <td>{u.two_fa ? <Pill tone="ok">on</Pill> : <Pill tone="warn">off</Pill>}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{u.joined}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{u.last}</td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">view</ABtn>
                    <ABtn variant="ghost" size="xs">⋯</ABtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
        <div style={{ marginTop: 10, fontSize: 11.5, color: 'var(--ink-3)',
          fontFamily: 'var(--font-mono)', display: 'flex', alignItems: 'center', gap: 14 }}>
          <span>showing {filtered.length} of {ADMIN_USERS.length} · page 1 of 887</span>
          <span style={{ flex: 1 }} />
          <ABtn variant="ghost" size="xs">‹ prev</ABtn>
          <ABtn variant="soft" size="xs">1</ABtn>
          <ABtn variant="ghost" size="xs">2</ABtn>
          <ABtn variant="ghost" size="xs">3</ABtn>
          <ABtn variant="ghost" size="xs">…</ABtn>
          <ABtn variant="ghost" size="xs">887</ABtn>
          <ABtn variant="ghost" size="xs">next ›</ABtn>
        </div>
      </PageBody>
    </>
  );
}

export function RolesView() {
  return (
    <>
      <PageHead title="Roles & permissions"
        sub="6 roles · 11 permissions · scoped permissions (s) are limited to a board or room"
        actions={[
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New custom role</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: 10, marginBottom: 18 }}>
          {ROLES.map(r => (
            <div key={r.id} style={{
              padding: 14, background: 'var(--bg-paper)',
              border: '1px solid var(--rule)', borderLeft: `3px solid ${r.color}`,
              borderRadius: 6,
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{r.name}</span>
                <span style={{ flex: 1 }} />
                <span className="mono" style={{ fontSize: 10, padding: '1px 6px',
                  background: 'var(--bg-sunken)', color: 'var(--ink-3)', borderRadius: 999 }}>
                  {r.members.toLocaleString()}
                </span>
              </div>
              <div style={{ fontSize: 11.5, color: 'var(--ink-3)', lineHeight: 1.5 }}>{r.desc}</div>
              <div style={{ display: 'flex', gap: 4, marginTop: 8 }}>
                <ABtn variant="ghost" size="xs">edit</ABtn>
                <ABtn variant="ghost" size="xs">members →</ABtn>
              </div>
            </div>
          ))}
        </div>

        <CardHead title="Permission matrix" />
        <Card padded={false} style={{ overflow: 'auto' }}>
          <table className="adtbl" style={{ minWidth: 800 }}>
            <thead>
              <tr>
                <th style={{ width: 220 }}>permission</th>
                {ROLES.map(r => (
                  <th key={r.id} style={{ textAlign: 'center' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <span style={{ width: 8, height: 8, borderRadius: '50%', background: r.color }} />
                      {r.id}
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {PERMS.map((p, idx) => (
                <tr key={p.id}>
                  <td>
                    <div style={{ fontSize: 12.5, fontWeight: 500 }}>{p.label}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{p.id}</div>
                  </td>
                  {ROLES.map(r => {
                    const v = PERM_MATRIX[r.id][idx];
                    return (
                      <td key={r.id} style={{ textAlign: 'center' }}>
                        {v === '1' && <I name="check" size={14} style={{ color: '#15803d' }} />}
                        {v === 's' && <span className="mono" style={{ fontSize: 10, padding: '1px 6px',
                          background: 'var(--warn-soft)', color: 'var(--warn)', borderRadius: 999, fontWeight: 600 }}>scoped</span>}
                        {v === '0' && <span style={{ color: 'var(--ink-4)', fontSize: 14 }}>—</span>}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div style={{ marginTop: 14, padding: 14, background: 'var(--bg-paper)',
          border: '1px dashed var(--rule-strong)', borderRadius: 8,
          fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.55,
          display: 'flex', alignItems: 'center', gap: 14 }}>
          <I name="shield" size={16} style={{ color: 'var(--ink-3)' }} />
          <div style={{ flex: 1 }}>
            <strong>Two admins required.</strong> Sensitive actions (delete user account, change site
            owner, restore from backup) require two-admin approval — both must sign within 24h.
          </div>
          <ABtn variant="ghost" size="sm">Configure two-admin rules →</ABtn>
        </div>
      </PageBody>
    </>
  );
}

export function BansView() {
  const [tab, setTab] = React.useState('active');
  return (
    <>
      <PageHead title="Bans & warnings"
        sub="5 active bans · 2 active warnings · 1 IP range banned"
        actions={[
          <ABtn key="i" variant="soft" size="sm">Import blocklist</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New ban</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'active',    label: 'Active',  count: 5 },
          { id: 'expired',   label: 'Expired', count: 22 },
          { id: 'warnings',  label: 'Warnings · active', count: 2 },
          { id: 'appeals',   label: 'Appeals', count: 3 },
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
          <Stat label="Active bans" value="5"  sub="2 ip · 2 user · 1 server" />
          <Stat label="Auto-banned · 7d" value="38" sub="bots + spam ring" />
          <Stat label="Avg time-to-ban" value="3.4m" sub="from first report" />
          <Stat label="Pending appeals" value="3" sub="oldest 2d" />
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th>target</th>
                <th style={{ width: 80 }}>type</th>
                <th>reason</th>
                <th style={{ width: 120 }}>since</th>
                <th style={{ width: 130 }}>until</th>
                <th style={{ width: 130 }}>by</th>
                <th style={{ width: 160 }}></th>
              </tr>
            </thead>
            <tbody>
              {BANS.map(b => (
                <tr key={b.target}>
                  <td className="mono" style={{ fontSize: 12.5, color: 'var(--ink)' }}>{b.target}</td>
                  <td>
                    <Pill tone={b.type === 'user' ? 'default' : b.type === 'ip' ? 'warn' : 'danger'}>
                      {b.type}
                    </Pill>
                  </td>
                  <td style={{ color: 'var(--ink-2)' }}>{b.reason}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{b.since}</td>
                  <td>
                    {b.until === 'permanent'
                      ? <Pill tone="danger">permanent</Pill>
                      : <span className="mono" style={{ color: 'var(--ink-2)' }}>{b.until}</span>}
                  </td>
                  <td>
                    {b.by === 'system'
                      ? <span className="mono" style={{ color: 'var(--ink-3)' }}>system</span>
                      : <UserHandle name={b.by} variant="min" size="sm" />}
                  </td>
                  <td>
                    <ABtn variant="ghost" size="xs">history</ABtn>
                    <ABtn variant="ghost" size="xs">lift →</ABtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </PageBody>
    </>
  );
}
