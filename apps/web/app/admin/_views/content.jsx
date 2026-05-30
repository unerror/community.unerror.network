'use client';

import React from 'react';
import I from '@/app/_components/Icon';
import Avatar from '@/app/_components/Avatar';
import UserHandle from '@/app/_components/UserHandle';
import { PageHead, PageBody, Card, CardHead, Pill, Stat, ToggleSwitch, ABtn, Field } from '../_components/primitives';
import {
  ADMIN_BOARDS, ADMIN_THREADS, ADMIN_ROOMS, ADMIN_GROUPS,
  ANN_ITEMS, FED_SERVERS, FED_BRIDGES, FED_BLOCKLIST,
} from '../_data/fixtures';

export function BoardsAdminView() {
  const [tab, setTab] = React.useState('all');
  const list = ADMIN_BOARDS.filter(b => {
    if (tab === 'private')  return b.visibility === 'private';
    if (tab === 'archived') return b.status === 'archived';
    if (tab === 'active')   return b.status === 'active';
    return true;
  });
  return (
    <>
      <PageHead title="Boards"
        sub="11 boards across 5 spaces · drag to reorder · per-board permissions and mods"
        actions={[
          <ABtn key="s" variant="soft" size="sm" icon={<I name="folder" size={11} />}>Manage spaces</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New board</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'all',      label: 'All',      count: 11 },
          { id: 'active',   label: 'Active',   count: 9 },
          { id: 'private',  label: 'Private',  count: 1 },
          { id: 'archived', label: 'Archived', count: 1 },
        ]}
      />
      <PageBody>
        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th style={{ width: 36 }}></th>
                <th>board</th>
                <th style={{ width: 120 }}>space</th>
                <th style={{ width: 110 }}>visibility</th>
                <th style={{ width: 110 }}>posting</th>
                <th style={{ width: 80, textAlign: 'right' }}>threads</th>
                <th style={{ width: 80, textAlign: 'right' }}>posts</th>
                <th style={{ width: 180 }}>mods</th>
                <th style={{ width: 100 }}>status</th>
                <th style={{ width: 80 }}></th>
              </tr>
            </thead>
            <tbody>
              {list.map(b => (
                <tr key={b.id}>
                  <td>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                      <I name="threads" size={11} style={{ color: 'var(--ink-4)', cursor: 'grab' }} />
                      <span style={{ width: 22, height: 22, borderRadius: 4,
                        background: 'var(--bg-sunken)', display: 'inline-flex',
                        alignItems: 'center', justifyContent: 'center', color: 'var(--ink-2)' }}>
                        <I name={b.icon} size={12} />
                      </span>
                    </span>
                  </td>
                  <td>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{b.name}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>/{b.id}</div>
                  </td>
                  <td className="mono" style={{ color: 'var(--ink-2)', fontSize: 11.5 }}>{b.space}</td>
                  <td>
                    {b.visibility === 'public'
                      ? <Pill tone="default" dot>public</Pill>
                      : <Pill tone="warn" dot>private</Pill>}
                  </td>
                  <td>
                    {b.posting === 'members' && <Pill tone="ok">members</Pill>}
                    {b.posting === 'mods'    && <Pill tone="accent">mods only</Pill>}
                    {b.posting === 'locked'  && <Pill tone="danger">locked</Pill>}
                  </td>
                  <td className="mono" style={{ textAlign: 'right', color: 'var(--ink-2)' }}>{b.threads.toLocaleString()}</td>
                  <td className="mono" style={{ textAlign: 'right', color: 'var(--ink-2)' }}>{b.posts.toLocaleString()}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {b.mods.slice(0, 3).map((m, i) => (
                        <span key={m} style={{ marginLeft: i === 0 ? 0 : -6 }}>
                          <Avatar name={m} size={20} />
                        </span>
                      ))}
                      <span className="mono" style={{ marginLeft: 8, fontSize: 11, color: 'var(--ink-3)' }}>
                        {b.mods.length}
                      </span>
                    </div>
                  </td>
                  <td>
                    {b.status === 'active'   && <Pill tone="ok" dot>active</Pill>}
                    {b.status === 'private'  && <Pill tone="warn">private</Pill>}
                    {b.status === 'archived' && <Pill tone="default">archived</Pill>}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">edit</ABtn>
                    <ABtn variant="ghost" size="xs">⋯</ABtn>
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

export function ThreadsAdminView() {
  const [tab, setTab] = React.useState('recent');
  return (
    <>
      <PageHead title="Threads"
        sub="Search, lock, pin, move, or delete any thread across all boards"
        actions={[
          <ABtn key="i" variant="soft" size="sm" icon={<I name="search" size={11} />}>Advanced search</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'recent',  label: 'Recent' },
          { id: 'pinned',  label: 'Pinned', count: 2 },
          { id: 'flagged', label: 'Flagged', count: 1 },
          { id: 'locked',  label: 'Locked' },
          { id: 'deleted', label: 'Deleted' },
        ]}
      />
      <PageBody>
        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th style={{ width: 60 }}>id</th>
                <th>title</th>
                <th style={{ width: 110 }}>board</th>
                <th style={{ width: 140 }}>author</th>
                <th style={{ width: 60, textAlign: 'right' }}>repl</th>
                <th style={{ width: 70, textAlign: 'right' }}>views</th>
                <th style={{ width: 90 }}>status</th>
                <th style={{ width: 60 }}>age</th>
                <th style={{ width: 200 }}></th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_THREADS.map(t => (
                <tr key={t.id}>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>#{t.id}</td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                      {t.pinned && <I name="pin" size={11} style={{ color: 'var(--pin)' }} />}
                      {t.locked && <I name="lock" size={11} style={{ color: 'var(--ink-3)' }} />}
                      <span style={{ fontSize: 13, overflow: 'hidden', textOverflow: 'ellipsis',
                        whiteSpace: 'nowrap', maxWidth: 380, display: 'inline-block' }}>{t.title}</span>
                    </div>
                  </td>
                  <td className="mono" style={{ fontSize: 11.5, color: 'var(--ink-2)' }}>/{t.board}</td>
                  <td><UserHandle name={t.author} variant="min" size="sm" /></td>
                  <td className="mono" style={{ textAlign: 'right' }}>{t.replies}</td>
                  <td className="mono" style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{t.views.toLocaleString()}</td>
                  <td>
                    {t.status === 'solved'  && <Pill tone="accent" dot>solved</Pill>}
                    {t.status === 'open'    && <Pill tone="default">open</Pill>}
                    {t.status === 'pinned'  && <Pill tone="info">pinned</Pill>}
                    {t.status === 'flagged' && <Pill tone="warn" dot>flagged</Pill>}
                    {t.status === 'spam'    && <Pill tone="danger" dot>spam · removed</Pill>}
                  </td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{t.age}</td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">view</ABtn>
                    <ABtn variant="ghost" size="xs">{t.pinned ? 'unpin' : 'pin'}</ABtn>
                    <ABtn variant="ghost" size="xs">{t.locked ? 'unlock' : 'lock'}</ABtn>
                    <ABtn variant="ghost" size="xs" danger>delete</ABtn>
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

export function RoomsAdminView() {
  return (
    <>
      <PageHead title="Rooms"
        sub="24 live rooms · matrix-compatible · E2EE default · retention configurable"
        actions={[
          <ABtn key="b" variant="soft" size="sm" icon={<I name="users" size={11} />}>Bulk settings</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New room</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
          <Stat label="Total rooms"     value="24"  sub="8 public · 14 private · 2 archived" />
          <Stat label="Messages · 24h"  value="14,210" sub="across all rooms"  delta="+18% wow" deltaTone="info" />
          <Stat label="E2EE coverage"   value="100%" sub="all rooms encrypted" accent />
          <Stat label="Storage"         value="42 GB" sub="of 200 GB · 21%" />
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th>room</th>
                <th style={{ width: 90, textAlign: 'right' }}>members</th>
                <th style={{ width: 80, textAlign: 'right' }}>online</th>
                <th style={{ width: 110 }}>visibility</th>
                <th style={{ width: 110 }}>retention</th>
                <th style={{ width: 90 }}>e2ee</th>
                <th style={{ width: 90 }}>status</th>
                <th style={{ width: 70 }}>mods</th>
                <th style={{ width: 140 }}></th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_ROOMS.map(r => (
                <tr key={r.id}>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <I name="hash" size={12} style={{ color: 'var(--ink-3)' }} />
                      <span className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{r.name}</span>
                      {r.fed && <Pill tone="info">{r.fed}</Pill>}
                    </div>
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>{r.members.toLocaleString()}</td>
                  <td className="mono" style={{ textAlign: 'right', color: r.online > 0 ? 'var(--accent-ink)' : 'var(--ink-3)' }}>
                    {r.online}
                  </td>
                  <td>
                    {r.visibility === 'public'    && <Pill tone="default" dot>public</Pill>}
                    {r.visibility === 'invite'    && <Pill tone="warn" dot>invite-only</Pill>}
                    {r.visibility === 'mods-only' && <Pill tone="danger" dot>mods only</Pill>}
                  </td>
                  <td className="mono" style={{ color: r.retention === 'off' || r.retention === 'archived' ? 'var(--ink-3)' : 'var(--ink-2)', fontSize: 11.5 }}>
                    {r.retention}
                  </td>
                  <td>{r.encrypted ? <Pill tone="ok" dot>e2ee</Pill> : <Pill tone="warn">plaintext</Pill>}</td>
                  <td>
                    {r.status === 'active'    && <Pill tone="ok" dot>active</Pill>}
                    {r.status === 'federated' && <Pill tone="info" dot>federated</Pill>}
                    {r.status === 'archived'  && <Pill tone="default">archived</Pill>}
                  </td>
                  <td className="mono" style={{ color: 'var(--ink-2)' }}>{r.mods}</td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">configure</ABtn>
                    <ABtn variant="ghost" size="xs">⋯</ABtn>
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

export function GroupsAdminView() {
  return (
    <>
      <PageHead title="Groups"
        sub="6 sub-communities · 1 flagged · 1 federated from pcb.party"
        actions={[
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>Create group</ABtn>,
        ]}
      />
      <PageBody>
        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th>name</th>
                <th style={{ width: 100 }}>visibility</th>
                <th style={{ width: 100, textAlign: 'right' }}>members</th>
                <th style={{ width: 80, textAlign: 'right' }}>online</th>
                <th style={{ width: 140 }}>owner</th>
                <th style={{ width: 120 }}>federation</th>
                <th style={{ width: 100 }}>status</th>
                <th style={{ width: 140 }}></th>
              </tr>
            </thead>
            <tbody>
              {ADMIN_GROUPS.map(g => (
                <tr key={g.id}>
                  <td>
                    <div style={{ fontSize: 13, fontWeight: 600 }}>{g.name}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>!{g.id}:{g.fed || 'unerror.dev'}</div>
                  </td>
                  <td>
                    {g.visibility === 'public'  && <Pill tone="default" dot>public</Pill>}
                    {g.visibility === 'private' && <Pill tone="warn" dot>private</Pill>}
                    {g.visibility === 'invite'  && <Pill tone="warn" dot>invite</Pill>}
                  </td>
                  <td className="mono" style={{ textAlign: 'right' }}>{g.members.toLocaleString()}</td>
                  <td className="mono" style={{ textAlign: 'right', color: 'var(--accent-ink)' }}>{g.online}</td>
                  <td><UserHandle name={g.owner} variant="min" size="sm" /></td>
                  <td>
                    {g.fed
                      ? <Pill tone="info"><I name="federate" size={9} /> {g.fed}</Pill>
                      : <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>local</span>}
                  </td>
                  <td>
                    {g.status === 'active'    && <Pill tone="ok" dot>active</Pill>}
                    {g.status === 'flagged'   && <Pill tone="warn" dot>flagged · {g.flags}</Pill>}
                    {g.status === 'federated' && <Pill tone="info" dot>federated</Pill>}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">view</ABtn>
                    <ABtn variant="ghost" size="xs">⋯</ABtn>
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

export function AnnouncementsView() {
  return (
    <>
      <PageHead title="Announcements"
        sub="Pinned posts, banners, scheduled changelogs. Drafts auto-save."
        actions={[
          <ABtn key="b" variant="soft" size="sm" icon={<I name="bell" size={11} />}>Banner styles</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New announcement</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 18 }}>
          {ANN_ITEMS.map(a => (
            <div key={a.id} style={{
              display: 'grid', gridTemplateColumns: '90px 1fr auto', gap: 16,
              alignItems: 'center', padding: '14px 16px',
              background: 'var(--bg-paper)', border: '1px solid var(--rule)',
              borderLeft: a.status === 'live' ? '3px solid var(--accent)' :
                         a.status === 'draft' ? '3px solid var(--warn)' :
                         a.status === 'scheduled' ? '3px solid var(--new)' :
                         '3px solid var(--ink-4)',
              borderRadius: 6,
            }}>
              <div>
                {a.tag === 'PINNED' && <Pill tone="danger">{a.tag}</Pill>}
                {a.tag === 'NEW'    && <Pill tone="info">{a.tag}</Pill>}
                {a.tag === 'DRAFT'  && <Pill tone="warn">{a.tag}</Pill>}
                {a.tag === 'SCHED'  && <Pill tone="info">{a.tag}</Pill>}
                {a.tag === 'OLD'    && <Pill tone="ghost">{a.tag}</Pill>}
              </div>
              <div>
                <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{a.title}</div>
                <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>
                  @{a.author} · {a.published} · {a.views.toLocaleString()} views ·{' '}
                  {a.status === 'live'      && <span style={{ color: 'var(--accent-ink)' }}>live</span>}
                  {a.status === 'draft'     && <span style={{ color: 'var(--warn)' }}>draft</span>}
                  {a.status === 'scheduled' && <span style={{ color: 'var(--new)' }}>scheduled</span>}
                  {a.status === 'archived'  && <span style={{ color: 'var(--ink-3)' }}>archived</span>}
                </div>
              </div>
              <div style={{ display: 'flex', gap: 4 }}>
                <ABtn variant="ghost" size="xs">edit</ABtn>
                <ABtn variant="ghost" size="xs">stats</ABtn>
                <ABtn variant="ghost" size="xs">⋯</ABtn>
              </div>
            </div>
          ))}
        </div>

        <CardHead title="Banner preview" />
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div style={{ padding: '10px 14px', background: 'var(--accent-soft)', color: 'var(--accent-ink)',
            borderRadius: 6, fontSize: 13, display: 'flex', alignItems: 'center', gap: 10 }}>
            <I name="spark" size={12} />
            <span><strong>NEW</strong> · Federation w/ buildhouse.chat is live · @eli · 2d</span>
            <span style={{ flex: 1 }} />
            <span style={{ fontSize: 11, opacity: .8 }}>dismiss × </span>
          </div>
          <div style={{ padding: '10px 14px', background: 'var(--danger-soft)', color: 'var(--danger)',
            borderRadius: 6, fontSize: 13, display: 'flex', alignItems: 'center', gap: 10 }}>
            <I name="pin" size={12} />
            <span><strong>PINNED</strong> · Welcome to Unerror — read this first · @mods · 14d</span>
          </div>
        </div>
      </PageBody>
    </>
  );
}

function FedServers() {
  return (
    <Card padded={false}>
      <table className="adtbl">
        <thead>
          <tr>
            <th>host</th>
            <th style={{ width: 160 }}>software</th>
            <th style={{ width: 90, textAlign: 'right' }}>users</th>
            <th style={{ width: 100 }}>status</th>
            <th style={{ width: 90 }}>latency</th>
            <th style={{ width: 90, textAlign: 'right' }}>shared rooms</th>
            <th style={{ width: 110 }}>since</th>
            <th style={{ width: 140 }}></th>
          </tr>
        </thead>
        <tbody>
          {FED_SERVERS.map(s => (
            <tr key={s.host}>
              <td>
                <div className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{s.host}</div>
                {s.issue && <div className="mono" style={{ fontSize: 10.5, color: 'var(--warn)' }}>⚠ {s.issue}</div>}
              </td>
              <td className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{s.software}</td>
              <td className="mono" style={{ textAlign: 'right' }}>{s.users.toLocaleString()}</td>
              <td>
                {s.status === 'connected'   && <Pill tone="ok" dot>connected</Pill>}
                {s.status === 'degraded'    && <Pill tone="warn" dot>degraded</Pill>}
                {s.status === 'blocked'     && <Pill tone="danger" dot>blocked</Pill>}
                {s.status === 'unreachable' && <Pill tone="danger" dot>down</Pill>}
              </td>
              <td className="mono" style={{ color: s.latency > 200 ? 'var(--warn)' : s.latency > 0 ? 'var(--ink-2)' : 'var(--ink-3)' }}>
                {s.latency ? `${s.latency}ms` : '—'}
              </td>
              <td className="mono" style={{ textAlign: 'right' }}>{s.shared}</td>
              <td className="mono" style={{ color: 'var(--ink-3)' }}>{s.since}</td>
              <td style={{ textAlign: 'right' }}>
                <ABtn variant="ghost" size="xs">test</ABtn>
                <ABtn variant="ghost" size="xs">{s.status === 'blocked' ? 'unblock' : 'configure'}</ABtn>
                <ABtn variant="ghost" size="xs" danger>{s.status === 'blocked' ? 'remove' : 'block'}</ABtn>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function FedBridges() {
  return (
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: 10 }}>
      {FED_BRIDGES.map(b => (
        <div key={b.kind} style={{
          padding: 16, background: 'var(--bg-paper)',
          border: '1px solid var(--rule)', borderRadius: 8,
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
            <span style={{ width: 32, height: 32, borderRadius: 6,
              background: 'var(--bg-sunken)', display: 'inline-flex',
              alignItems: 'center', justifyContent: 'center',
              fontFamily: 'var(--font-mono)', fontWeight: 700, fontSize: 12 }}>
              {b.kind.slice(0, 3).toLowerCase()}
            </span>
            <div style={{ flex: 1, minWidth: 0 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>{b.kind} bridge</div>
              <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{b.target}</div>
            </div>
          </div>
          <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
            {b.status === 'active' && <Pill tone="ok" dot>active</Pill>}
            {b.status === 'paused' && <Pill tone="warn" dot>paused</Pill>}
            {b.status === 'beta'   && <Pill tone="info" dot>beta</Pill>}
            <Pill tone="ghost">{b.rooms} rooms</Pill>
            <span style={{ flex: 1 }} />
            <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{b.since}</span>
          </div>
          <div style={{ display: 'flex', gap: 4, marginTop: 12 }}>
            <ABtn variant="ghost" size="xs">configure</ABtn>
            <ABtn variant="ghost" size="xs">logs →</ABtn>
            <span style={{ flex: 1 }} />
            <ABtn variant="ghost" size="xs" danger>disconnect</ABtn>
          </div>
        </div>
      ))}
    </div>
  );
}

function FedBlocklist() {
  return (
    <Card padded={false}>
      <table className="adtbl">
        <thead>
          <tr>
            <th>host</th>
            <th>reason</th>
            <th style={{ width: 120 }}>since</th>
            <th style={{ width: 130 }}>by</th>
            <th style={{ width: 100 }}></th>
          </tr>
        </thead>
        <tbody>
          {FED_BLOCKLIST.map(b => (
            <tr key={b.host}>
              <td className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{b.host}</td>
              <td style={{ color: 'var(--ink-2)' }}>{b.reason}</td>
              <td className="mono" style={{ color: 'var(--ink-3)' }}>{b.since}</td>
              <td><UserHandle name={b.by} variant="min" size="sm" /></td>
              <td><ABtn variant="ghost" size="xs">unblock</ABtn></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function FedPolicy() {
  const [pol, setPol] = React.useState({
    allow_unknown: false,
    block_tor: false,
    require_e2ee: true,
    media_proxy: true,
    user_search: 'opt-in',
  });
  return (
    <Card>
      <CardHead title="Federation policy"
        sub="How peered servers and their users are treated. Changes are logged to audit." />
      <ToggleSwitch label="Auto-accept new homeservers"
        sub="If off, new servers reaching out must be manually approved by an admin."
        checked={pol.allow_unknown}
        onChange={(v) => setPol({ ...pol, allow_unknown: v })} />
      <ToggleSwitch label="Block known Tor exits"
        sub="Recommended off — many legitimate users self-host through Tor."
        checked={pol.block_tor}
        onChange={(v) => setPol({ ...pol, block_tor: v })} />
      <ToggleSwitch label="Require E2EE for federated rooms"
        sub="Refuse to join unencrypted rooms when the originating server isn't unerror.dev."
        checked={pol.require_e2ee}
        onChange={(v) => setPol({ ...pol, require_e2ee: v })} />
      <ToggleSwitch label="Proxy remote media through us"
        sub="Privacy benefit for users; bandwidth cost for us (~12 GB/day at current load)."
        checked={pol.media_proxy}
        onChange={(v) => setPol({ ...pol, media_proxy: v })} />
      <div style={{ padding: '12px 0', display: 'flex', alignItems: 'center', gap: 12 }}>
        <div style={{ flex: 1, fontSize: 13, fontWeight: 500 }}>
          User search across federated servers
          <div style={{ fontSize: 12, color: 'var(--ink-3)', marginTop: 2, lineHeight: 1.5 }}>
            opt-in — your members appear in remote searches only if they explicitly enable it.
          </div>
        </div>
        <select className="ad-input" value={pol.user_search}
          onChange={(e) => setPol({ ...pol, user_search: e.target.value })}>
          <option value="off">off · never search remote</option>
          <option value="opt-in">opt-in (default)</option>
          <option value="opt-out">opt-out</option>
          <option value="on">on · always search</option>
        </select>
      </div>
    </Card>
  );
}

export function FederationView() {
  const [tab, setTab] = React.useState('servers');
  return (
    <>
      <PageHead title="Federation"
        sub="Matrix-compatible · 12 peered servers · 4 protocol bridges · 4 blocked"
        actions={[
          <ABtn key="r" variant="soft" size="sm" icon={<I name="federate" size={11} />}>Test all peers</ABtn>,
          <ABtn key="p" variant="primary" size="sm" icon={<I name="plus" size={11} />}>{tab === 'servers' ? 'Add peer' : tab === 'bridges' ? 'Add bridge' : 'Block server'}</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'servers',   label: 'Peered servers', count: 10 },
          { id: 'bridges',   label: 'Bridges',        count: 4 },
          { id: 'blocklist', label: 'Blocklist',      count: 4 },
          { id: 'policy',    label: 'Policy' },
        ]}
      />
      <PageBody>
        {tab === 'servers' && <FedServers />}
        {tab === 'bridges' && <FedBridges />}
        {tab === 'blocklist' && <FedBlocklist />}
        {tab === 'policy' && <FedPolicy />}
      </PageBody>
    </>
  );
}
