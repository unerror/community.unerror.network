'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import I from '../Icon';
import Badge from '../Badge';
import Btn from '../Btn';
import UnerrorMark from '../UnerrorMark';

export default function LoginView() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [handle, setHandle] = useState('');
  const [server, setServer] = useState('unerror.dev');
  const enter = () => router.push('/');

  return (
    <div style={{
      height: '100%', display: 'grid',
      gridTemplateColumns: '1fr 460px',
      background: 'var(--bg-deep)', overflow: 'hidden',
    }}>
      <div style={{
        padding: '48px 60px', display: 'flex', flexDirection: 'column',
        justifyContent: 'space-between', minWidth: 0, gap: 28, overflow: 'auto',
      }}>
        <div><UnerrorMark size={28} /></div>

        <div style={{ maxWidth: 560 }}>
          <Badge tone="accent" style={{ marginBottom: 14 }}>private community · invite only</Badge>
          <h1 className="display" style={{
            margin: 0, fontSize: 'clamp(36px, 5vw, 56px)', fontWeight: 600,
            letterSpacing: '-.03em', lineHeight: 1.02,
          }}>
            A small place<br />
            on the internet,<br />
            for people who<br />
            <span style={{ color: 'var(--accent-ink)' }}>build things</span>.
          </h1>
          <p style={{ margin: '20px 0 0', fontSize: 15, lineHeight: 1.55, color: 'var(--ink-2)', maxWidth: 520 }}>
            Forums you can read again. Rooms that don&apos;t shout at you. Federated, end-to-end encrypted,
            backed by Matrix. No ads, no algorithm, no growth team.
          </p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 14, maxWidth: 720,
        }}>
          <Tenet i="threads" t="Threaded discussions" s="Long-form, quotable, searchable. Not chat with extra steps." />
          <Tenet i="lock" t="E2EE by default" s="Your DMs and private rooms stay between devices, not on a server." />
          <Tenet i="federate" t="Federated" s="Bring your own homeserver. Your handle, your rules, your keys." />
        </div>

        <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', display: 'flex', gap: 14 }}>
          <span>&copy; 2026 unerror collective</span>
          <span>·</span>
          <span>code of conduct</span>
          <span>·</span>
          <span>self-host</span>
          <span>·</span>
          <span>matrix.to/unerror</span>
        </div>
      </div>

      <div style={{
        padding: '40px 40px', background: 'var(--bg-paper)',
        borderLeft: '1px solid var(--rule)',
        display: 'flex', flexDirection: 'column', justifyContent: 'center', overflow: 'auto',
      }}>
        <div style={{
          padding: 'var(--pad-4)', background: 'var(--bg-elevated)',
          border: '1px solid var(--rule)', borderRadius: 'var(--r-lg)',
          boxShadow: 'var(--bevel-out)',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 8,
            padding: '0 0 12px', borderBottom: '1px solid var(--rule)', marginBottom: 18,
          }}>
            <I name="key" size={14} style={{ color: 'var(--accent-ink)' }} />
            <span className="mono" style={{ fontSize: 12, fontWeight: 600 }}>$ unerror login</span>
            <span style={{ marginLeft: 'auto', display: 'flex', gap: 4 }}>
              {[0,1,2].map(s => (
                <span key={s} style={{
                  width: 16, height: 4, borderRadius: 2,
                  background: s <= step ? 'var(--accent)' : 'var(--bg-sunken)',
                }} />
              ))}
            </span>
          </div>

          {step === 0 && (
            <>
              <h2 className="display" style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>Got an invite?</h2>
              <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--ink-2)' }}>
                Drop your invite token. New here? <a href="#" onClick={(e)=>e.preventDefault()} style={{ color: 'var(--accent-ink)' }}>Request one →</a>
              </p>
              <Field label="Invite token" mono placeholder="UNRR-7K3-FED-9XW" />
              <Field label="Pick a handle" mono placeholder="newuser" prefix="@" suffix={`:${server}`}
                value={handle} onChange={setHandle} />
              <Field label="Homeserver" mono value={server} onChange={setServer}
                hint="Hosted by us. Or self-host — you keep the data and your keys." />
              <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
                <Btn variant="primary" size="lg" icon={<I name="arrow_r" size={13} />} onClick={() => setStep(1)}>Continue</Btn>
                <Btn variant="ghost" size="lg" onClick={enter}>I have an account</Btn>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <h2 className="display" style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>Set up your keys</h2>
              <p style={{ margin: '0 0 18px', fontSize: 13.5, color: 'var(--ink-2)' }}>
                E2EE is on by default. Save your recovery phrase somewhere a fire can&apos;t reach.
              </p>
              <div style={{
                padding: 14, background: 'var(--bg-sunken)',
                border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
                fontFamily: 'var(--font-mono)', fontSize: 13, lineHeight: 1.8,
                display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 6,
              }}>
                {['lattice','solder','barn','penny','glow','marrow','signal','quietly','copper','margin','tide','rebuild'].map((w, i) => (
                  <span key={i} style={{ color: 'var(--ink)' }}>
                    <span style={{ color: 'var(--ink-4)' }}>{(i+1).toString().padStart(2,'0')}</span> {w}
                  </span>
                ))}
              </div>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, fontSize: 13, color: 'var(--ink-2)' }}>
                <input type="checkbox" /> I wrote it down. I will not lose it.
              </label>
              <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
                <Btn variant="primary" size="lg" icon={<I name="arrow_r" size={13} />} onClick={() => setStep(2)}>Continue</Btn>
                <Btn variant="ghost" size="lg" onClick={() => setStep(0)}>Back</Btn>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="display" style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>Pick your spaces</h2>
              <p style={{ margin: '0 0 14px', fontSize: 13.5, color: 'var(--ink-2)' }}>
                Auto-join these. You can leave any room any time. We won&apos;t recommend more.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
                {[
                  { n: 'Build Lab', d: 'Hardware, compilers, distsys', on: true },
                  { n: 'Show & Tell', d: 'Demos, sub-4k intros', on: true },
                  { n: 'Help Desk', d: 'Bring an error', on: true },
                  { n: 'Meta', d: 'About this place', on: false },
                ].map(s => <SpaceToggle key={s.n} {...s} />)}
              </div>
              <div style={{ marginTop: 18, display: 'flex', gap: 8 }}>
                <Btn variant="primary" size="lg" icon={<I name="check" size={13} />} onClick={enter}>Enter unerror</Btn>
                <Btn variant="ghost" size="lg" onClick={() => setStep(1)}>Back</Btn>
              </div>
            </>
          )}
        </div>

        <div className="mono" style={{ fontSize: 11, color: 'var(--ink-3)', textAlign: 'center', marginTop: 14 }}>
          <I name="lock" size={10}/> connection encrypted · matrix client v0.42.1
        </div>
      </div>
    </div>
  );
}

function Field({ label, hint, prefix, suffix, mono, value, onChange, placeholder }) {
  return (
    <div style={{ marginBottom: 12 }}>
      <label style={{
        display: 'block', fontSize: 11, fontWeight: 600,
        textTransform: 'uppercase', letterSpacing: '.06em', color: 'var(--ink-3)', marginBottom: 5,
      }}>{label}</label>
      <div style={{
        display: 'flex', alignItems: 'center',
        height: 38, padding: '0 10px',
        background: 'var(--bg-paper)',
        border: '1px solid var(--rule-strong)', borderRadius: 'var(--r-md)',
        boxShadow: 'var(--bevel-in)',
        fontFamily: mono ? 'var(--font-mono)' : 'inherit', fontSize: 13,
      }}>
        {prefix && <span style={{ color: 'var(--ink-3)' }}>{prefix}</span>}
        <input
          value={value || ''}
          onChange={(e) => onChange && onChange(e.target.value)}
          placeholder={placeholder}
          style={{
            flex: 1, height: '100%', minWidth: 0,
            border: 0, outline: 0, background: 'transparent',
            fontFamily: 'inherit', fontSize: 'inherit', color: 'var(--ink)',
          }}
        />
        {suffix && <span style={{ color: 'var(--ink-3)' }}>{suffix}</span>}
      </div>
      {hint && <div style={{ fontSize: 11, color: 'var(--ink-3)', marginTop: 4 }}>{hint}</div>}
    </div>
  );
}

function SpaceToggle({ n, d, on: initial }) {
  const [on, setOn] = useState(initial);
  return (
    <button onClick={() => setOn(!on)} style={{
      display: 'flex', alignItems: 'center', gap: 12,
      padding: '10px 12px',
      background: on ? 'var(--accent-soft)' : 'var(--bg-sunken)',
      border: `1px solid ${on ? 'var(--accent)' : 'var(--rule)'}`,
      borderRadius: 'var(--r-md)', cursor: 'default', textAlign: 'left',
      color: 'var(--ink)',
    }}>
      <span style={{
        width: 18, height: 18, borderRadius: 4,
        background: on ? 'var(--accent)' : 'var(--bg-paper)',
        border: `1px solid ${on ? 'var(--accent)' : 'var(--rule-strong)'}`,
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--accent-on)',
      }}>
        {on && <I name="check" size={12} />}
      </span>
      <span style={{ flex: 1 }}>
        <div style={{ fontWeight: 500, fontSize: 14 }}>{n}</div>
        <div style={{ fontSize: 12, color: 'var(--ink-3)' }}>{d}</div>
      </span>
      <I name="chev" size={12} style={{ color: 'var(--ink-3)' }} />
    </button>
  );
}

function Tenet({ i, t, s }) {
  return (
    <div style={{
      padding: 14, background: 'var(--bg-paper)',
      border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
    }}>
      <div style={{
        width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
        background: 'var(--accent-soft)', color: 'var(--accent-ink)',
        borderRadius: 'var(--r-sm)', marginBottom: 8,
      }}>
        <I name={i} size={14} />
      </div>
      <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 3 }}>{t}</div>
      <div style={{ fontSize: 12, color: 'var(--ink-3)', lineHeight: 1.5 }}>{s}</div>
    </div>
  );
}
