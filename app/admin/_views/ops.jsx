'use client';

import React from 'react';
import I from '@/app/_components/Icon';
import Avatar from '@/app/_components/Avatar';
import UserHandle from '@/app/_components/UserHandle';
import UnerrorMark from '@/app/_components/UnerrorMark';
import { PageHead, PageBody, Card, CardHead, Pill, Stat, ToggleSwitch, ABtn, Field } from '../_components/primitives';
import { SITE_SETTINGS, PAID_MODS, FINANCE, TOKENS, BACKUPS } from '../_data/fixtures';

function SetIdentity({ v, set }) {
  return (
    <Card>
      <CardHead title="Identity" sub="Branding shown in the header, OG tags, and emails." />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Field label="Site name">
          <input className="ad-input" value={v.name} onChange={(e) => set('name', e.target.value)} />
        </Field>
        <Field label="Homeserver" hint="Cannot be changed without a migration.">
          <input className="ad-input mono" value={v.homeserver} disabled style={{ opacity: .6 }} />
        </Field>
        <Field label="Tagline" full>
          <input className="ad-input" value={v.tagline} onChange={(e) => set('tagline', e.target.value)} />
        </Field>
        <Field label="Matrix bot id">
          <input className="ad-input mono" value={v.matrix_id} onChange={(e) => set('matrix_id', e.target.value)} />
        </Field>
        <Field label="Contact email">
          <input className="ad-input mono" value={v.contact} onChange={(e) => set('contact', e.target.value)} />
        </Field>
      </div>

      <div style={{ marginTop: 22 }}>
        <CardHead title="Logo & favicon" sub="SVG preferred, max 256 KB" />
        <div style={{ display: 'flex', gap: 14 }}>
          {['logo light', 'logo dark', 'favicon', 'og image'].map(k => (
            <div key={k} style={{
              flex: 1, padding: 14, background: 'var(--bg-sunken)',
              border: '1px dashed var(--rule-strong)', borderRadius: 6,
              textAlign: 'center', fontSize: 11.5, color: 'var(--ink-3)',
              fontFamily: 'var(--font-mono)',
            }}>
              <div style={{ width: 36, height: 36, margin: '0 auto 8px',
                background: 'var(--bg-paper)', border: '1px solid var(--rule)',
                borderRadius: 6, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <UnerrorMark size={20} withText={false} />
              </div>
              <div>{k}</div>
              <div style={{ marginTop: 4, color: 'var(--ink-4)' }}>click to upload</div>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}

function SetRegistration({ v, set }) {
  return (
    <Card>
      <CardHead title="Registration" sub="Who can join, and how." />
      <ToggleSwitch label="Open registration"
        sub="Anyone can create an account on unerror.dev. Federated users from other homeservers can always join."
        checked={v.open} onChange={(x) => set('open', x)} />
      <ToggleSwitch label="Invite-only mode"
        sub="Existing members must invite new members. Each member gets 3 invites per month."
        checked={v.invite_only} onChange={(x) => set('invite_only', x)} />
      <ToggleSwitch label="Email required"
        sub="Off by default — matrix accounts don't need email. Recovery still possible via passphrase."
        checked={v.email_required} onChange={(x) => set('email_required', x)} />
      <ToggleSwitch label="CAPTCHA on sign-up"
        sub="Privacy-respecting, self-hosted (mCaptcha). Bypassed for invite-only flow."
        checked={v.captcha} onChange={(x) => set('captcha', x)} />
      <ToggleSwitch label="Homeserver choice at signup"
        sub="Let users pick their homeserver during signup, instead of forcing unerror.dev."
        checked={v.homeserver_choice} onChange={(x) => set('homeserver_choice', x)} />

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
        <Field label="Minimum age">
          <input className="ad-input mono" type="number" value={v.age_min} onChange={(e) => set('age_min', +e.target.value)} />
        </Field>
        <Field label="Member cap" hint={`Currently at ${v.current.toLocaleString()} / ${v.cap.toLocaleString()} · ${Math.round(v.current/v.cap*100)}%`}>
          <input className="ad-input mono" type="number" value={v.cap} onChange={(e) => set('cap', +e.target.value)} />
        </Field>
      </div>
      <div style={{ marginTop: 14, padding: 12, background: 'var(--bg-sunken)',
        borderRadius: 6, fontSize: 12.5, color: 'var(--ink-2)' }}>
        <strong>Cap rationale.</strong> Unerror commits to staying small — we close registration
        before things get unmanageable. Cap can be raised in 1k-member increments after a
        mod vote in /meta.
      </div>
    </Card>
  );
}

function SetPosting({ v, set }) {
  return (
    <Card>
      <CardHead title="Posting" sub="Limits, rate, formatting." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 14 }}>
        <Field label="Max post size (KB)">
          <input className="ad-input mono" type="number" value={v.max_post_kb} onChange={(e) => set('max_post_kb', +e.target.value)} />
        </Field>
        <Field label="Max attachment (MB)">
          <input className="ad-input mono" type="number" value={v.max_attach_mb} onChange={(e) => set('max_attach_mb', +e.target.value)} />
        </Field>
        <Field label="Rate limit (posts / min)" hint="0 = no limit. Trusted users get 2x.">
          <input className="ad-input mono" type="number" value={v.rate_limit_per_min} onChange={(e) => set('rate_limit_per_min', +e.target.value)} />
        </Field>
        <Field label="Edit window (min)" hint="After this, edits show 'edited at'.">
          <input className="ad-input mono" type="number" value={v.edit_window_min} onChange={(e) => set('edit_window_min', +e.target.value)} />
        </Field>
      </div>
      <div style={{ marginTop: 14 }}>
        <ToggleSwitch label="Markdown enabled" sub="Headings, bold, lists, code fences, blockquotes."
          checked={v.allow_markdown} onChange={(x) => set('allow_markdown', x)} />
        <ToggleSwitch label="Raw HTML enabled" sub="Off by default. Risky."
          checked={v.allow_html} onChange={(x) => set('allow_html', x)} />
        <ToggleSwitch label="Anonymous posting" sub="Allow throwaway 'anon' posts. Logged internally."
          checked={v.allow_anon} onChange={(x) => set('allow_anon', x)} />
      </div>
    </Card>
  );
}

function SetRooms({ v, set }) {
  return (
    <Card>
      <CardHead title="Rooms" sub="Defaults applied when a new room is created. Existing rooms keep their settings." />
      <ToggleSwitch label="E2EE by default"
        sub="Every new room starts encrypted. Strongly recommended — turning this off is logged to audit."
        checked={v.e2ee_default} onChange={(x) => set('e2ee_default', x)} />
      <ToggleSwitch label="Allow federation"
        sub="If off, new rooms are unerror.dev-only. Existing federated rooms are unaffected."
        checked={v.federation} onChange={(x) => set('federation', x)} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
        <Field label="Default history retention">
          <select className="ad-input mono" value={v.history_default} onChange={(e) => set('history_default', e.target.value)}>
            <option value="off">off · ephemeral</option>
            <option value="7d">7 days</option>
            <option value="30d">30 days</option>
            <option value="180d">180 days</option>
            <option value="forever">forever</option>
          </select>
        </Field>
        <Field label="Max rooms per user" hint="Prevents room-creation spam.">
          <input className="ad-input mono" type="number" value={v.max_per_user} onChange={(e) => set('max_per_user', +e.target.value)} />
        </Field>
      </div>
    </Card>
  );
}

function SetPrivacy({ v, set }) {
  return (
    <Card>
      <CardHead title="Privacy" sub="What we expose, what we keep." />
      <ToggleSwitch label="Public search engine indexing"
        sub="Allow Google/Bing/etc to index threads. Profiles never indexed."
        checked={v.public_search} onChange={(x) => set('public_search', x)} />
      <ToggleSwitch label="Data export available to members"
        sub="Every member can download a full export of their posts, DMs, and account in markdown + JSON."
        checked={v.data_export} onChange={(x) => set('data_export', x)} />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14, marginTop: 14 }}>
        <Field label="Profile visibility default">
          <select className="ad-input mono" value={v.public_profile} onChange={(e) => set('public_profile', e.target.value)}>
            <option value="off">off · members only</option>
            <option value="opt-in">opt-in (default)</option>
            <option value="opt-out">opt-out</option>
            <option value="on">on · always public</option>
          </select>
        </Field>
        <Field label="Audit log retention (days)" hint="System logs (not audit) follow same value. Min 30.">
          <input className="ad-input mono" type="number" value={v.retention_logs_days} onChange={(e) => set('retention_logs_days', +e.target.value)} />
        </Field>
      </div>
    </Card>
  );
}

function SetAppearance() {
  const themes = [
    { id: 'modern', name: 'Modern', fg: '#1a1714', bg: '#faf8f3', accent: '#34d058' },
    { id: 'dark',   name: 'Dark',   fg: '#e6e1d6', bg: '#14181d', accent: '#4ade80' },
    { id: 'retro',  name: 'Retro',  fg: '#000000', bg: '#c0c0c0', accent: '#000080' },
    { id: 'crt',    name: 'CRT',    fg: '#66ffaa', bg: '#0a1610', accent: '#b6ff5c' },
  ];
  return (
    <Card>
      <CardHead title="Appearance" sub="Which themes members can choose. Default is what new users see first." />
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12, marginBottom: 18 }}>
        {themes.map((th, i) => (
          <div key={th.id} style={{
            padding: 12, border: i === 0 ? '2px solid var(--ink)' : '1px solid var(--rule)',
            borderRadius: 8, background: 'var(--bg-paper)',
          }}>
            <div style={{ height: 80, marginBottom: 8, background: th.bg, color: th.fg,
              borderRadius: 4, padding: 10, fontFamily: 'var(--font-mono)', fontSize: 11,
              border: '1px solid var(--rule)', display: 'flex', flexDirection: 'column' }}>
              <div>$ unerror</div>
              <div style={{ color: th.accent, marginTop: 'auto' }}>{'>_'} ready</div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <span style={{ width: 12, height: 12, borderRadius: '50%', background: th.accent }} />
              <span style={{ fontSize: 13, fontWeight: 600 }}>{th.name}</span>
              <span style={{ flex: 1 }} />
              {i === 0
                ? <Pill tone="accent">default</Pill>
                : <ABtn variant="ghost" size="xs">make default</ABtn>}
            </div>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <ToggleSwitch label="Let members switch themes" sub="If off, the default is locked for everyone." checked={true} />
        <ToggleSwitch label="Allow custom CSS for individual profiles" sub="Limited to a sandboxed scope. Off by default." checked={false} />
      </div>
    </Card>
  );
}

export function SettingsView() {
  const [tab, setTab] = React.useState('identity');
  const [s, setS] = React.useState(SITE_SETTINGS);
  const set = (group, key, val) => setS({ ...s, [group]: { ...s[group], [key]: val } });
  return (
    <>
      <PageHead title="Site settings"
        sub="Identity · registration · posting · rooms · privacy. Saved changes are versioned."
        actions={[
          <ABtn key="r" variant="soft" size="sm" icon={<I name="reply" size={11} />}>Revert</ABtn>,
          <ABtn key="s" variant="primary" size="sm" icon={<I name="check" size={11} />}>Save changes</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'identity',     label: 'Identity' },
          { id: 'registration', label: 'Registration' },
          { id: 'posting',      label: 'Posting' },
          { id: 'rooms',        label: 'Rooms' },
          { id: 'privacy',      label: 'Privacy' },
          { id: 'appearance',   label: 'Appearance' },
        ]}
      />
      <PageBody>
        {tab === 'identity'     && <SetIdentity v={s.identity} set={(k,v) => set('identity', k, v)} />}
        {tab === 'registration' && <SetRegistration v={s.registration} set={(k,v) => set('registration', k, v)} />}
        {tab === 'posting'      && <SetPosting v={s.posting} set={(k,v) => set('posting', k, v)} />}
        {tab === 'rooms'        && <SetRooms v={s.rooms} set={(k,v) => set('rooms', k, v)} />}
        {tab === 'privacy'      && <SetPrivacy v={s.privacy} set={(k,v) => set('privacy', k, v)} />}
        {tab === 'appearance'   && <SetAppearance />}
      </PageBody>
    </>
  );
}

function BillingOverview() {
  const totalRev = FINANCE.patrons.monthly_isk + FINANCE.homeserver_fee.monthly_isk;
  const surplus = totalRev - FINANCE.expenses_mo;
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Stat label="Monthly revenue" value={`ISK ${(totalRev/1000).toFixed(0)}k`} sub={`${FINANCE.patrons.count} patrons · ${FINANCE.homeserver_fee.count} hs fees`} delta="+8% mom" deltaTone="ok" />
        <Stat label="Monthly expenses" value={`ISK ${(FINANCE.expenses_mo/1000).toFixed(0)}k`} sub="hosting + mods + ops + legal" />
        <Stat label="Net / month" value={`ISK ${(surplus/1000).toFixed(0)}k`} sub={surplus > 0 ? 'surplus → reserve' : 'drawing reserve'} accent={surplus > 0} />
        <Stat label="Surplus YTD" value={`ISK ${(FINANCE.surplus_ytd/1000).toFixed(0)}k`} sub="held by co-op" />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        <Card>
          <CardHead title="Where money comes from · monthly" />
          {[
            ['Patron supporters · ISK 3,000/mo each', FINANCE.patrons.monthly_isk, '#34d058'],
            ['Homeserver hosting fees · 38 orgs', FINANCE.homeserver_fee.monthly_isk, '#2563eb'],
            ['Bridge service licensing', 80000, '#ca8a04'],
            ['Merch / hardware (variable)', 60000, '#8c8472'],
          ].map(([label, amount, color]) => {
            const max = FINANCE.patrons.monthly_isk;
            return (
              <div key={label} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, marginBottom: 4 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                  <span style={{ flex: 1 }}>{label}</span>
                  <span className="mono">ISK {amount.toLocaleString()}</span>
                </div>
                <div style={{ height: 4, background: 'var(--bg-sunken)', borderRadius: 999, overflow: 'hidden' }}>
                  <div style={{ width: `${(amount/max)*100}%`, height: '100%', background: color }} />
                </div>
              </div>
            );
          })}
        </Card>

        <Card>
          <CardHead title="Where money goes · monthly" />
          {[
            ['Mod payouts · 5 paid mods', FINANCE.mod_payout_mo, '#c2410c'],
            ['Hosting · Hetzner + Backblaze', FINANCE.hosting_mo, '#2563eb'],
            ['Ops · 1 part-time SRE', FINANCE.ops_mo, '#5a5448'],
            ['Legal + accounting', FINANCE.legal_mo, '#8c8472'],
          ].map(([label, amount, color]) => {
            const max = FINANCE.mod_payout_mo;
            return (
              <div key={label} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12.5, marginBottom: 4 }}>
                  <span style={{ width: 10, height: 10, borderRadius: '50%', background: color }} />
                  <span style={{ flex: 1 }}>{label}</span>
                  <span className="mono">ISK {amount.toLocaleString()}</span>
                </div>
                <div style={{ height: 4, background: 'var(--bg-sunken)', borderRadius: 999, overflow: 'hidden' }}>
                  <div style={{ width: `${(amount/max)*100}%`, height: '100%', background: color }} />
                </div>
              </div>
            );
          })}
        </Card>
      </div>
    </>
  );
}

function BillingMods() {
  const total = PAID_MODS.reduce((s, m) => s + m.payout_isk, 0);
  const totalHrs = PAID_MODS.reduce((s, m) => s + m.hours_mo, 0);
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
        <Stat label="Paid mods" value={PAID_MODS.length} sub="+ 11 volunteer board mods" />
        <Stat label="Hours this month" value={totalHrs} sub="across all paid mods" />
        <Stat label="Rate" value="ISK 4,200/h" sub="set by co-op vote · 2024-09" />
        <Stat label="Monthly payout" value={`ISK ${(total/1000).toFixed(1)}k`} sub="next: 1st of month" />
      </div>

      <Card padded={false}>
        <table className="adtbl">
          <thead>
            <tr>
              <th>mod</th>
              <th style={{ width: 110, textAlign: 'right' }}>hours / mo</th>
              <th style={{ width: 110, textAlign: 'right' }}>rate · ISK</th>
              <th style={{ width: 130, textAlign: 'right' }}>payout</th>
              <th style={{ width: 110 }}>since</th>
              <th>boards</th>
              <th style={{ width: 100 }}></th>
            </tr>
          </thead>
          <tbody>
            {PAID_MODS.map(m => (
              <tr key={m.handle}>
                <td>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                    <Avatar name={m.handle} size={26} />
                    <UserHandle name={m.handle} variant="stack" size="sm" />
                  </div>
                </td>
                <td className="mono" style={{ textAlign: 'right' }}>{m.hours_mo}</td>
                <td className="mono" style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{m.rate.toLocaleString()}</td>
                <td className="mono" style={{ textAlign: 'right', fontWeight: 600 }}>{m.payout_isk.toLocaleString()}</td>
                <td className="mono" style={{ color: 'var(--ink-3)' }}>{m.since}</td>
                <td>
                  <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                    {m.boards.map(b => <Pill key={b} tone="ghost">/{b}</Pill>)}
                  </div>
                </td>
                <td style={{ textAlign: 'right' }}>
                  <ABtn variant="ghost" size="xs">edit</ABtn>
                  <ABtn variant="ghost" size="xs">history</ABtn>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </>
  );
}

function BillingExpenses() {
  const rows = [
    ['2026-05-15', 'mods',    'Monthly mod payouts (5)',         277200, 'monthly'],
    ['2026-05-01', 'hosting', 'Hetzner — dedicated 4×AX52',      188000, 'monthly'],
    ['2026-05-01', 'hosting', 'Backblaze B2 — 4 TB',              32000, 'monthly'],
    ['2026-05-01', 'ops',     'Part-time SRE · 40h',             310000, 'monthly'],
    ['2026-04-15', 'legal',   'Co-op accounting quarterly',       40000, 'quarterly'],
    ['2026-04-22', 'one-off', 'Reykjavik meetup — venue + drink', 92000, 'one-off'],
    ['2026-04-12', 'one-off', 'Mod retreat travel reimbursement',180000, 'one-off'],
  ];
  return (
    <Card padded={false}>
      <table className="adtbl">
        <thead>
          <tr>
            <th>date</th>
            <th>category</th>
            <th>description</th>
            <th style={{ textAlign: 'right' }}>amount</th>
            <th>recurring</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={i}>
              <td className="mono" style={{ color: 'var(--ink-3)' }}>{row[0]}</td>
              <td><Pill tone="ghost">{row[1]}</Pill></td>
              <td>{row[2]}</td>
              <td className="mono" style={{ textAlign: 'right', fontWeight: 600 }}>ISK {row[3].toLocaleString()}</td>
              <td className="mono" style={{ color: 'var(--ink-3)', fontSize: 11.5 }}>{row[4]}</td>
              <td><ABtn variant="ghost" size="xs">receipt</ABtn></td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}

function BillingPatrons() {
  const names = ['soldermom','eli','kettle','marg','astra','k.le','pixelfarmer','raft.king','sigsegv','+ 38 more'];
  return (
    <>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10, marginBottom: 14 }}>
        <Stat label="Total patrons" value="412" sub="ISK 3,000/mo each" delta="+9 this month" deltaTone="ok" />
        <Stat label="Lifetime supporters" value="38" sub="one-off ISK 50k+ donation" />
        <Stat label="Average tenure" value="14 mo" sub="median 11 mo" />
      </div>
      <Card>
        <CardHead title="Top patrons (with consent)" right={<ABtn variant="ghost" size="xs">manage hall of fame →</ABtn>} />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', gap: 8 }}>
          {names.map(n => (
            <div key={n} style={{ display: 'flex', alignItems: 'center', gap: 8, padding: 8,
              background: 'var(--bg-sunken)', borderRadius: 6 }}>
              <Avatar name={n} size={22} />
              <span className="mono" style={{ fontSize: 12 }}>@{n}</span>
            </div>
          ))}
        </div>
      </Card>
    </>
  );
}

export function BillingView() {
  const [tab, setTab] = React.useState('overview');
  return (
    <>
      <PageHead title="Billing & co-op"
        sub="Unerror is a worker co-operative. All revenue and expenses are public to members."
        actions={[
          <ABtn key="r" variant="soft" size="sm">Q1 2026 report</ABtn>,
          <ABtn key="t" variant="primary" size="sm" icon={<I name="check" size={11} />}>Trigger monthly payout</ABtn>,
        ]}
        tab={tab} setTab={setTab}
        tabs={[
          { id: 'overview', label: 'Overview' },
          { id: 'mods',     label: 'Mod payouts' },
          { id: 'expenses', label: 'Expenses' },
          { id: 'patrons',  label: 'Patrons' },
        ]}
      />
      <PageBody>
        {tab === 'overview' && <BillingOverview />}
        {tab === 'mods'     && <BillingMods />}
        {tab === 'expenses' && <BillingExpenses />}
        {tab === 'patrons'  && <BillingPatrons />}
      </PageBody>
    </>
  );
}

export function APITokensView() {
  const webhooks = [
    ['post.created → ',     'https://bridge.unerror.dev/irc/inbox', 'ok',    '12,402 / 24h'],
    ['user.banned → ',      'https://logs.unerror.dev/banhammer',   'ok',    '4 / 24h'],
    ['federation.degraded → ','https://pager.unerror.dev/hook',     'ok',    '1 / 24h'],
    ['backup.failed → ',    'https://pager.unerror.dev/hook',       'idle',  '0 / 24h'],
  ];
  return (
    <>
      <PageHead title="API tokens & bots"
        sub="Tokens scoped to specific permissions. Rotate often. Leaked tokens auto-revoke."
        actions={[
          <ABtn key="d" variant="soft" size="sm" icon={<I name="paper" size={11} />}>API docs →</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="plus" size={11} />}>New token</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
          <Stat label="Active tokens" value="4"  sub="of 6 total" />
          <Stat label="Requests · 24h" value="84,202" sub="avg 58/min" />
          <Stat label="Stale (90d+)" value="1" sub="consider revoking" />
          <Stat label="Revoked · 30d" value="1" sub="leaked-2025" />
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th>name</th>
                <th>scopes</th>
                <th style={{ width: 130 }}>owner</th>
                <th style={{ width: 110 }}>created</th>
                <th style={{ width: 90 }}>last used</th>
                <th style={{ width: 90 }}>status</th>
                <th style={{ width: 140 }}></th>
              </tr>
            </thead>
            <tbody>
              {TOKENS.map(t => (
                <tr key={t.name}>
                  <td>
                    <div className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{t.name}</div>
                    <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>tok_••••••{t.name.slice(-4)}</div>
                  </td>
                  <td>
                    <div style={{ display: 'flex', gap: 4, flexWrap: 'wrap' }}>
                      {t.scopes.map(s => (
                        <Pill key={s} tone={s === '*' ? 'danger' : 'ghost'}>{s}</Pill>
                      ))}
                    </div>
                  </td>
                  <td><UserHandle name={t.owner} variant="min" size="sm" /></td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{t.created}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{t.last}</td>
                  <td>
                    {t.status === 'active'  && <Pill tone="ok" dot>active</Pill>}
                    {t.status === 'stale'   && <Pill tone="warn" dot>stale</Pill>}
                    {t.status === 'revoked' && <Pill tone="danger" dot>revoked</Pill>}
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">rotate</ABtn>
                    <ABtn variant="ghost" size="xs" danger>revoke</ABtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div style={{ marginTop: 16 }}>
          <CardHead title="Webhooks · 4 active"
            right={<ABtn variant="primary" size="xs" icon={<I name="plus" size={11} />}>Add webhook</ABtn>} />
          <Card padded={false}>
            <table className="adtbl">
              <tbody>
                {webhooks.map(([ev, url, status, vol], i) => (
                  <tr key={i}>
                    <td className="mono" style={{ fontSize: 12 }}>{ev}</td>
                    <td className="mono" style={{ fontSize: 11.5, color: 'var(--ink-3)' }}>{url}</td>
                    <td>{status === 'ok' ? <Pill tone="ok" dot>ok</Pill> : <Pill tone="default" dot>idle</Pill>}</td>
                    <td className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{vol}</td>
                    <td style={{ textAlign: 'right' }}><ABtn variant="ghost" size="xs">test</ABtn></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        </div>
      </PageBody>
    </>
  );
}

export function BackupsView() {
  return (
    <>
      <PageHead title="Backups"
        sub="Daily auto-snapshot at 02:30 UTC · 30d retention · pre-migration snapshots kept forever"
        actions={[
          <ABtn key="r" variant="soft" size="sm" icon={<I name="reply" size={11} />}>Restore drill</ABtn>,
          <ABtn key="n" variant="primary" size="sm" icon={<I name="paper" size={11} />}>Snapshot now</ABtn>,
        ]}
      />
      <PageBody>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10, marginBottom: 16 }}>
          <Stat label="Last successful" value="11h ago" sub="snap-2026-05-16 · 4.2 GB" />
          <Stat label="Days of history" value="46" sub="14 daily + 16 weekly + 2 monthly" />
          <Stat label="Storage used" value="184 GB" sub="of 500 GB · Backblaze B2" />
          <Stat label="Last restore test" value="22d ago" sub="passed · 14 min recovery" />
        </div>

        <Card padded={false}>
          <table className="adtbl">
            <thead>
              <tr>
                <th>snapshot</th>
                <th style={{ width: 140 }}>when</th>
                <th style={{ width: 80, textAlign: 'right' }}>size</th>
                <th style={{ width: 180 }}>kind</th>
                <th style={{ width: 90 }}>status</th>
                <th style={{ width: 110 }}>retain</th>
                <th style={{ width: 180 }}></th>
              </tr>
            </thead>
            <tbody>
              {BACKUPS.map(b => (
                <tr key={b.id}>
                  <td className="mono" style={{ fontSize: 12.5, fontWeight: 600 }}>{b.id}</td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{b.when}</td>
                  <td className="mono" style={{ textAlign: 'right' }}>{b.size}</td>
                  <td className="mono" style={{ color: 'var(--ink-2)', fontSize: 11.5 }}>{b.kind}</td>
                  <td><Pill tone={b.status === 'ok' ? 'ok' : 'warn'} dot>{b.status}</Pill></td>
                  <td className="mono" style={{ color: 'var(--ink-3)' }}>{b.keeps}</td>
                  <td style={{ textAlign: 'right' }}>
                    <ABtn variant="ghost" size="xs">verify</ABtn>
                    <ABtn variant="ghost" size="xs">download</ABtn>
                    <ABtn variant="ghost" size="xs" danger>restore →</ABtn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>

        <div style={{ marginTop: 16 }}>
          <CardHead title="Restore policy" />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 10 }}>
            <Card sunken>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)', marginBottom: 4 }}>RTO target</div>
              <div className="display" style={{ fontSize: 22, fontWeight: 600 }}>30 min</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>recovery time objective · pages first</div>
            </Card>
            <Card sunken>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)', marginBottom: 4 }}>RPO target</div>
              <div className="display" style={{ fontSize: 22, fontWeight: 600 }}>24 h</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>recovery point objective · daily snaps</div>
            </Card>
            <Card sunken>
              <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)', marginBottom: 4 }}>Geographic</div>
              <div className="display" style={{ fontSize: 22, fontWeight: 600 }}>3 sites</div>
              <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>FRA · HEL · BLB · encrypted in-transit + at-rest</div>
            </Card>
          </div>
        </div>

        <div style={{ marginTop: 16, padding: 14, background: 'var(--danger-soft)', color: 'var(--danger)',
          borderRadius: 8, display: 'flex', alignItems: 'center', gap: 14 }}>
          <I name="shield" size={18} />
          <div style={{ flex: 1 }}>
            <strong>Two-admin restore.</strong> A full restore requires sign-off from two admins
            within 24 h. Single-row restores from staging can be done solo.
          </div>
        </div>
      </PageBody>
    </>
  );
}
