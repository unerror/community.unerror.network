'use client';

import { useEffect, useRef, useState } from 'react';
import { useTheme } from './ThemeProvider';
import I from './Icon';

const FIELDS = [
  { key: 'theme',   label: 'Mode',     options: [['modern','Modern'],['dark','Dark'],['retro','Retro'],['crt','CRT']] },
  { key: 'borders', label: 'Borders',  options: [['flat','Flat'],['soft','Soft'],['skeu','Skeu']] },
  { key: 'density', label: 'Density',  options: [['cozy','Cozy'],['compact','Compact']] },
  { key: 'avatar',  label: 'Avatars',  options: [['round','Round'],['block','Block'],['pixel','Pixel']] },
  { key: 'typo',    label: 'Family',   options: [['sans','Sans'],['serif','Serif'],['mono','Mono']] },
];

export default function ThemeMenu() {
  const { theme, updateTheme } = useTheme();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const onDoc = (e) => { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); };
    document.addEventListener('mousedown', onDoc);
    return () => document.removeEventListener('mousedown', onDoc);
  }, [open]);

  if (!theme) return null;

  return (
    <div ref={rootRef} style={{ position: 'relative' }}>
      <button onClick={() => setOpen(o => !o)} title="Theme"
        style={{
          display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
          gap: 6, height: 26, padding: '0 10px', fontSize: 12,
          background: open ? 'var(--bg-sunken)' : 'transparent',
          color: 'var(--ink-2)', border: 0, borderRadius: 'var(--r-md)',
          cursor: 'default',
        }}>
        <I name="settings" size={12} />
        <span className="mono" style={{ fontSize: 11 }}>{theme.theme}</span>
      </button>
      {open && (
        <div style={{
          position: 'absolute', right: 0, top: '110%', zIndex: 50,
          width: 260, padding: 12,
          background: 'var(--bg-paper)',
          border: '1px solid var(--rule-strong)', borderRadius: 'var(--r-md)',
          boxShadow: '0 12px 40px rgba(0,0,0,0.18), var(--bevel-out)',
          display: 'flex', flexDirection: 'column', gap: 10,
        }}>
          {FIELDS.map(f => (
            <div key={f.key}>
              <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase',
                color: 'var(--ink-3)', marginBottom: 4 }}>{f.label}</div>
              <div style={{ display: 'flex', gap: 2, padding: 2,
                background: 'var(--bg-sunken)', borderRadius: 'var(--r-sm)' }}>
                {f.options.map(([v, l]) => (
                  <button key={v} onClick={() => updateTheme({ [f.key]: v })}
                    style={{
                      flex: 1, height: 22, fontSize: 11, fontWeight: 500,
                      background: theme[f.key] === v ? 'var(--bg-paper)' : 'transparent',
                      boxShadow: theme[f.key] === v ? '0 1px 2px rgba(0,0,0,0.1)' : 'none',
                      color: theme[f.key] === v ? 'var(--ink)' : 'var(--ink-2)',
                      border: 0, borderRadius: 'var(--r-sm)',
                      cursor: 'default',
                    }}>
                    {l}
                  </button>
                ))}
              </div>
            </div>
          ))}
          <div>
            <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '.06em', textTransform: 'uppercase',
              color: 'var(--ink-3)', marginBottom: 4 }}>Accent</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <input type="color" value={theme.accent} onChange={(e) => updateTheme({ accent: e.target.value })}
                style={{ width: 56, height: 24, padding: 0, border: '1px solid var(--rule-strong)', borderRadius: 'var(--r-sm)', background: 'transparent' }} />
              <span className="mono" style={{ fontSize: 11, color: 'var(--ink-3)' }}>{theme.accent}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
