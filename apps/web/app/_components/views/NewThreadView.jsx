'use client';

import { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import I from '../Icon';
import Avatar from '../Avatar';
import Badge from '../Badge';
import Btn from '../Btn';
import SpacesSidebar from '../SpacesSidebar';

const BOARDS_FLAT = [
  { id: 'hardware', space: 'Build Lab',   name: 'Hardware tinkering',     desc: 'Soldering irons, FETs, scopes.' },
  { id: 'compilers',space: 'Build Lab',   name: 'Compilers & languages',  desc: 'Type systems, parsers, weekend Lisps.' },
  { id: 'distsys',  space: 'Build Lab',   name: 'Distributed systems',    desc: 'Consensus, queues, byzantines.' },
  { id: 'show',     space: 'Show & Tell', name: 'Show HN-style',          desc: 'You built a thing. Brag.' },
  { id: 'demo',     space: 'Show & Tell', name: 'Demoscene',              desc: 'Sub-4k intros, shaders.' },
  { id: 'stuck',    space: 'Help Desk',   name: 'Stuck?',                 desc: 'Bring an error log.' },
  { id: 'career',   space: 'Help Desk',   name: 'Career & life',          desc: 'Burnout, ergonomics, sleep.' },
  { id: 'meta',     space: 'Meta',        name: 'About this place',       desc: 'Suggestions, mod actions.' },
];

const THREAD_KINDS = [
  { id: 'discussion', label: 'Discussion', icon: 'threads', desc: 'Open-ended.' },
  { id: 'question',   label: 'Question',   icon: 'shield',  desc: 'Wants an accepted answer.' },
  { id: 'show',       label: 'Show',       icon: 'spark',   desc: 'You built something.' },
  { id: 'help',       label: 'Help',       icon: 'bell',    desc: 'Bring an error.' },
];

const VISIBILITY = [
  { id: 'federated', label: 'Federated',     icon: 'federate', desc: 'Visible across homeservers.' },
  { id: 'local',     label: 'unerror.dev',   icon: 'home',     desc: 'Local homeserver only.' },
  { id: 'group',     label: 'Group only',    icon: 'users',    desc: 'Members of one group.' },
  { id: 'private',   label: 'Private link',  icon: 'lock',     desc: 'Anyone with the link.' },
];

export default function NewThreadView() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [boardId, setBoardId] = useState('hardware');
  const [kind, setKind] = useState('discussion');
  const [vis, setVis] = useState('federated');
  const [tags, setTags] = useState(['stm32', 'spi']);
  const [tagInput, setTagInput] = useState('');
  const [encrypted, setEncrypted] = useState(true);
  const [notify, setNotify] = useState(true);
  const [pinAuthor, setPinAuthor] = useState(false);
  const [preview, setPreview] = useState(false);
  const [boardPick, setBoardPick] = useState(false);

  const board = BOARDS_FLAT.find(b => b.id === boardId);
  const titleLen = title.length;
  const bodyLen = body.length;
  const wordCount = body.trim() ? body.trim().split(/\s+/).length : 0;

  const insertMd = (before, after = '') => {
    const placeholder = before === '```\n' ? 'code here' : 'text';
    setBody(b => `${b}${b && !b.endsWith('\n') ? '\n' : ''}${before}${placeholder}${after}`);
  };

  const addTag = () => {
    const v = tagInput.trim().toLowerCase().replace(/[^a-z0-9-]/g, '');
    if (v && !tags.includes(v) && tags.length < 6) setTags([...tags, v]);
    setTagInput('');
  };

  return (
    <div style={{ display: 'grid', gridTemplateColumns: '232px minmax(0, 1fr)', height: '100%', minHeight: 0 }}>
      <SpacesSidebar />
      <div style={{ display: 'flex', flexDirection: 'column', minHeight: 0, overflow: 'hidden' }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 10,
          padding: '10px var(--pad-3)', borderBottom: '1px solid var(--rule)',
          background: 'var(--bg-paper)', flex: 'none', minWidth: 0,
          whiteSpace: 'nowrap', overflow: 'hidden',
        }}>
          <div style={{
            display: 'flex', alignItems: 'center', gap: 6,
            fontSize: 12, color: 'var(--ink-3)', minWidth: 0, overflow: 'hidden',
          }} className="mono">
            <button onClick={() => router.push('/')} style={{
              background: 0, border: 0, color: 'inherit', cursor: 'default',
              padding: 0, whiteSpace: 'nowrap',
            }}>boards</button>
            <I name="chev" size={10} />
            <span style={{ whiteSpace: 'nowrap' }}>{board.space.toLowerCase().replace(/ /g, '_')}</span>
            <I name="chev" size={10} />
            <span style={{ color: 'var(--ink-2)', whiteSpace: 'nowrap' }}>{board.id}</span>
            <I name="chev" size={10} />
            <span style={{ color: 'var(--accent-ink)', whiteSpace: 'nowrap' }}>new thread</span>
          </div>
          <span style={{ flex: 1 }} />
          <span style={{
            fontSize: 11, color: 'var(--ink-3)',
            display: 'inline-flex', alignItems: 'center', gap: 5,
            whiteSpace: 'nowrap', flex: 'none',
          }} className="mono">
            <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e' }} />
            saved · just now
          </span>
          <Btn variant="ghost" size="sm" onClick={() => setPreview(!preview)}
            icon={<I name={preview ? 'code' : 'eye'} size={12} />}>
            {preview ? 'Edit' : 'Preview'}
          </Btn>
          <Btn variant="outline" size="sm" icon={<I name="paper" size={12} />}>Draft</Btn>
          <Btn variant="primary" size="sm" icon={<I name="send" size={12} />}
            onClick={() => router.push('/thread')}>Post</Btn>
        </div>

        <div style={{
          flex: 1, minHeight: 0, overflow: 'auto', display: 'grid',
          gridTemplateColumns: 'minmax(0, 1fr) 280px',
        }}>
          <div style={{ padding: '28px 32px 80px', maxWidth: 820, width: '100%', margin: '0 auto', minWidth: 0 }}>
            {!preview ? (
              <>
                <div style={{ position: 'relative', marginBottom: 16 }}>
                  <button onClick={() => setBoardPick(!boardPick)} style={{
                    display: 'inline-flex', alignItems: 'center', gap: 7,
                    padding: '6px 12px', whiteSpace: 'nowrap',
                    background: 'var(--bg-paper)',
                    border: '1px solid var(--rule-strong)',
                    borderRadius: 'var(--r-pill)',
                    fontSize: 12.5, fontWeight: 500, color: 'var(--ink)',
                    cursor: 'default', maxWidth: '100%', overflow: 'hidden',
                  }}>
                    <I name="folder" size={11} style={{ color: 'var(--ink-3)', flex: 'none' }} />
                    <span style={{ color: 'var(--ink-3)', flex: 'none' }}>{board.space}</span>
                    <I name="chev" size={9} style={{ color: 'var(--ink-4)', flex: 'none' }} />
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis' }}>{board.name}</span>
                    <I name="chev_d" size={10} style={{ color: 'var(--ink-3)', marginLeft: 2, flex: 'none' }} />
                  </button>
                  {boardPick && (
                    <BoardPickerPopover
                      activeId={boardId}
                      onPick={(id) => { setBoardId(id); setBoardPick(false); }}
                      onClose={() => setBoardPick(false)}
                    />
                  )}
                </div>

                <textarea
                  value={title}
                  onChange={(e) => setTitle(e.target.value.replace(/\n/g, ''))}
                  placeholder="A title that would make you click it"
                  rows={2}
                  className="display"
                  style={{
                    width: '100%', border: 0, outline: 0, background: 'transparent',
                    resize: 'none', padding: 0, color: 'var(--ink)',
                    fontFamily: 'var(--font-display)', fontWeight: 600,
                    fontSize: 'clamp(24px, 4.2vw, 38px)', lineHeight: 1.12, letterSpacing: '-.025em',
                    marginBottom: 14, wordBreak: 'normal', overflowWrap: 'break-word',
                  }}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 22 }}>
                  {tags.map(tg => (
                    <span key={tg} style={{
                      display: 'inline-flex', alignItems: 'center', gap: 4,
                      padding: '2px 4px 2px 9px', fontSize: 11.5,
                      background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
                      borderRadius: 'var(--r-pill)', fontFamily: 'var(--font-mono)',
                      color: 'var(--ink-2)',
                    }}>
                      #{tg}
                      <button onClick={() => setTags(tags.filter(t => t !== tg))} style={{
                        width: 16, height: 16, padding: 0, borderRadius: '50%',
                        background: 'transparent', border: 0, color: 'var(--ink-3)',
                        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                        cursor: 'default', fontSize: 12,
                      }}>×</button>
                    </span>
                  ))}
                  {tags.length < 6 && (
                    <input
                      value={tagInput}
                      onChange={(e) => setTagInput(e.target.value)}
                      onKeyDown={(e) => {
                        if ((e.key === 'Enter' || e.key === ',' || e.key === ' ') && tagInput.trim()) {
                          e.preventDefault(); addTag();
                        } else if (e.key === 'Backspace' && !tagInput && tags.length) {
                          setTags(tags.slice(0, -1));
                        }
                      }}
                      placeholder={tags.length ? 'add tag…' : '+ tag (e.g. stm32, spi)'}
                      style={{
                        flex: 1, minWidth: 100, height: 24, padding: '0 6px',
                        border: 0, outline: 0, background: 'transparent',
                        fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink)',
                      }}
                    />
                  )}
                  <span style={{ marginLeft: 'auto', fontSize: 10.5, color: 'var(--ink-4)' }} className="mono">
                    {tags.length}/6 tags
                  </span>
                </div>

                <div style={{
                  position: 'sticky', top: 0, zIndex: 5,
                  display: 'flex', alignItems: 'center', gap: 2,
                  padding: 4, marginBottom: 10,
                  background: 'var(--bg-paper)',
                  border: '1px solid var(--rule)', borderRadius: 'var(--r-md)',
                  boxShadow: 'var(--bevel-out)',
                }}>
                  <TBtn label="B" tip="Bold" mono onClick={() => insertMd('**', '**')} style={{ fontWeight: 700 }} />
                  <TBtn label="i" tip="Italic" mono onClick={() => insertMd('_', '_')} style={{ fontStyle: 'italic' }} />
                  <TBtn label="S" tip="Strike" mono onClick={() => insertMd('~~', '~~')} style={{ textDecoration: 'line-through' }} />
                  <TSep />
                  <TBtn icon="paper" tip="Heading"   onClick={() => insertMd('\n## ')} />
                  <TBtn icon="quote" tip="Quote"     onClick={() => insertMd('\n> ')} />
                  <TBtn icon="threads" tip="List"    onClick={() => insertMd('\n- ')} />
                  <TSep />
                  <TBtn icon="code" tip="Inline code" onClick={() => insertMd('`', '`')} />
                  <TBtn label="</>" mono tip="Code block" onClick={() => insertMd('\n```\n', '\n```\n')} />
                  <TSep />
                  <TBtn icon="image"   tip="Image / attach" onClick={() => insertMd('\n![alt](', ')')} />
                  <TBtn icon="paper"   tip="Link"           onClick={() => insertMd('[', '](https://)')} />
                  <TBtn icon="hash"    tip="Mention room"   onClick={() => insertMd('#')} />
                  <TBtn label="@" mono tip="Mention user"   onClick={() => insertMd('@')} />
                  <span style={{ flex: 1 }} />
                  <span className="nt-toolbar-hint" style={{
                    padding: '0 8px', fontSize: 10.5, color: 'var(--ink-3)', whiteSpace: 'nowrap',
                  }}>
                    markdown · ⌘B/I · ⌘K link
                  </span>
                </div>

                <textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  placeholder={`Open with the punchline. Then the context.\n\n- What did you try?\n- What did you expect?\n- What happened?\n\nPaste logs in \`\`\`code fences\`\`\` and attach screenshots. Be specific about hardware/versions.`}
                  style={{
                    width: '100%', minHeight: 420, padding: '4px 0 60px',
                    border: 0, outline: 0, background: 'transparent', resize: 'none',
                    fontFamily: 'var(--font-ui)', fontSize: 15.5, lineHeight: 1.65,
                    color: 'var(--ink)',
                  }}
                />

                <div style={{
                  marginTop: 4, padding: '14px 16px',
                  background: 'var(--bg-paper)',
                  border: '1px dashed var(--rule-strong)', borderRadius: 'var(--r-md)',
                  display: 'flex', alignItems: 'center', gap: 10,
                  fontSize: 12.5, color: 'var(--ink-3)',
                }}>
                  <I name="image" size={14} />
                  <span>Drop images, code files, or scope screenshots here.</span>
                  <span style={{ flex: 1 }} />
                  <Btn variant="ghost" size="sm">Browse</Btn>
                </div>
              </>
            ) : (
              <ThreadPreview title={title || 'Untitled thread'} body={body} tags={tags} kind={kind} board={board} />
            )}
          </div>

          <aside style={{
            borderLeft: '1px solid var(--rule)',
            background: 'var(--bg-paper)',
            padding: 'var(--pad-3) var(--pad-3) 60px',
            display: 'flex', flexDirection: 'column', gap: 18, minWidth: 0,
          }}>
            <Sect label="Posting as">
              <div style={{
                display: 'flex', alignItems: 'center', gap: 10, padding: 10,
                background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
                borderRadius: 'var(--r-md)',
              }}>
                <Avatar name="@you" size={32} />
                <div style={{ minWidth: 0, flex: 1 }}>
                  <div style={{ fontSize: 13, fontWeight: 600 }}>you</div>
                  <div className="mono" style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>@you:unerror.dev</div>
                </div>
                <Btn variant="ghost" size="sm" icon={<I name="chev_d" size={11} />} />
              </div>
            </Sect>

            <Sect label="Type" hint="Affects how replies work.">
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 4 }}>
                {THREAD_KINDS.map(k => (
                  <button key={k.id} onClick={() => setKind(k.id)} style={{
                    display: 'flex', flexDirection: 'column', alignItems: 'flex-start',
                    gap: 2, padding: '8px 10px',
                    background: kind === k.id ? 'var(--accent-soft)' : 'var(--bg-sunken)',
                    border: `1px solid ${kind === k.id ? 'var(--accent)' : 'var(--rule)'}`,
                    borderRadius: 'var(--r-sm)', cursor: 'default',
                    color: kind === k.id ? 'var(--accent-ink)' : 'var(--ink)',
                    textAlign: 'left',
                  }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, fontSize: 12, fontWeight: 600 }}>
                      <I name={k.icon} size={11} />
                      {k.label}
                    </span>
                    <span style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{k.desc}</span>
                  </button>
                ))}
              </div>
            </Sect>

            <Sect label="Visibility" hint={`!${board.id}:unerror.dev`}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                {VISIBILITY.map(v => (
                  <button key={v.id} onClick={() => setVis(v.id)} style={{
                    display: 'flex', alignItems: 'center', gap: 9,
                    padding: '7px 10px', textAlign: 'left',
                    background: vis === v.id ? 'var(--accent-soft)' : 'transparent',
                    color: vis === v.id ? 'var(--accent-ink)' : 'var(--ink)',
                    border: 0, borderRadius: 'var(--r-sm)', cursor: 'default',
                  }}>
                    <I name={v.icon} size={12} />
                    <span style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 12.5, fontWeight: 500 }}>{v.label}</div>
                      <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{v.desc}</div>
                    </span>
                    <span style={{
                      width: 14, height: 14, borderRadius: '50%',
                      border: `1.5px solid ${vis === v.id ? 'var(--accent)' : 'var(--rule-strong)'}`,
                      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
                      flex: 'none',
                    }}>
                      {vis === v.id && <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)' }} />}
                    </span>
                  </button>
                ))}
              </div>
            </Sect>

            <Sect label="Options">
              <Toggle on={encrypted} setOn={setEncrypted} icon="lock"
                label="End-to-end encrypted" sub="Body & attachments. Recipients only." />
              <Toggle on={notify} setOn={setNotify} icon="bell"
                label="Notify followers" sub="82 people · DM'd new thread" />
              <Toggle on={pinAuthor} setOn={setPinAuthor} icon="pin"
                label="Pin to my profile" sub="Show on your wall." />
            </Sect>

            <Sect label="Stats">
              <div style={{
                display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 1,
                background: 'var(--rule)', border: '1px solid var(--rule)',
                borderRadius: 'var(--r-sm)', overflow: 'hidden', fontFamily: 'var(--font-mono)',
              }}>
                {[
                  ['title', titleLen, '120 max'],
                  ['body',  bodyLen,  'chars'],
                  ['words', wordCount, 'in body'],
                  ['~read', Math.max(1, Math.round(wordCount / 220)), 'min read'],
                ].map(([k, v, sub]) => (
                  <div key={k} style={{ padding: '8px 10px', background: 'var(--bg-sunken)' }}>
                    <div style={{ fontSize: 16, fontWeight: 600, color: 'var(--ink)' }}>{v}</div>
                    <div style={{ fontSize: 10, color: 'var(--ink-3)', display: 'flex', justifyContent: 'space-between' }}>
                      <span>{k}</span><span>{sub}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Sect>

            <div style={{
              marginTop: 'auto', padding: 12,
              border: '1px dashed var(--rule-strong)', borderRadius: 'var(--r-md)',
              fontSize: 11.5, color: 'var(--ink-2)', lineHeight: 1.55,
            }}>
              <div className="mono" style={{ fontSize: 10, color: 'var(--ink-3)', marginBottom: 4 }}>{'// posting tip'}</div>
              Good titles describe the bug, not the feelings. &quot;STM32 SPI ghost-clock when /CS toggles&quot; beats &quot;help pls&quot;.
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

function Sect({ label, hint, children }) {
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 8, marginBottom: 8 }}>
        <div style={{
          fontSize: 10, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase',
          color: 'var(--ink-3)',
        }}>{label}</div>
        {hint && <div style={{ fontSize: 10, color: 'var(--ink-4)', fontFamily: 'var(--font-mono)' }}>{hint}</div>}
      </div>
      {children}
    </div>
  );
}

function Toggle({ on, setOn, icon, label, sub }) {
  return (
    <button onClick={() => setOn(!on)} style={{
      display: 'flex', alignItems: 'center', gap: 10,
      padding: '6px 4px', background: 'transparent', border: 0,
      cursor: 'default', textAlign: 'left', color: 'var(--ink)', width: '100%',
    }}>
      <I name={icon} size={13} style={{ color: 'var(--ink-2)' }} />
      <span style={{ flex: 1, minWidth: 0 }}>
        <div style={{ fontSize: 12.5, fontWeight: 500 }}>{label}</div>
        <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{sub}</div>
      </span>
      <span style={{
        width: 30, height: 18, borderRadius: 999,
        background: on ? 'var(--accent)' : 'var(--bg-sunken)',
        border: `1px solid ${on ? 'var(--accent)' : 'var(--rule-strong)'}`,
        position: 'relative', flex: 'none', transition: 'all 120ms',
      }}>
        <span style={{
          position: 'absolute', top: 1, left: on ? 13 : 1,
          width: 14, height: 14, borderRadius: '50%',
          background: on ? 'var(--accent-on)' : 'var(--bg-paper)',
          boxShadow: '0 1px 2px rgba(0,0,0,0.15)',
          transition: 'left 120ms',
        }} />
      </span>
    </button>
  );
}

function TBtn({ icon, label, mono, onClick, tip, style }) {
  return (
    <button onClick={onClick} title={tip} style={{
      width: 28, height: 28, padding: 0, border: 0,
      background: 'transparent', color: 'var(--ink-2)',
      borderRadius: 'var(--r-sm)', cursor: 'default',
      display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
      fontFamily: mono ? 'var(--font-mono)' : 'inherit', fontSize: 12, fontWeight: 500,
      ...style,
    }}
    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--bg-sunken)'}
    onMouseLeave={(e) => e.currentTarget.style.background = 'transparent'}>
      {icon ? <I name={icon} size={13} /> : label}
    </button>
  );
}

function TSep() {
  return <span style={{ width: 1, height: 16, background: 'var(--rule)', margin: '0 4px' }} />;
}

function BoardPickerPopover({ activeId, onPick, onClose }) {
  const [q, setQ] = useState('');
  const ql = q.toLowerCase().trim();
  const filt = BOARDS_FLAT.filter(b =>
    !ql || b.name.toLowerCase().includes(ql) || b.space.toLowerCase().includes(ql) || b.id.includes(ql)
  );
  const grouped = {};
  filt.forEach(b => { (grouped[b.space] ||= []).push(b); });

  return (
    <>
      <div onClick={onClose} style={{ position: 'fixed', inset: 0, zIndex: 8 }} />
      <div style={{
        position: 'absolute', top: '110%', left: 0, zIndex: 9,
        width: 360, padding: 6,
        background: 'var(--bg-paper)',
        border: '1px solid var(--rule-strong)',
        borderRadius: 'var(--r-md)',
        boxShadow: '0 12px 40px rgba(0,0,0,0.18), var(--bevel-out)',
      }}>
        <div style={{
          display: 'flex', alignItems: 'center', gap: 6,
          height: 30, padding: '0 8px',
          background: 'var(--bg-sunken)',
          border: '1px solid var(--rule)', borderRadius: 'var(--r-sm)',
          marginBottom: 6,
        }}>
          <I name="search" size={11} style={{ color: 'var(--ink-3)' }} />
          <input value={q} onChange={(e) => setQ(e.target.value)} autoFocus
            placeholder="find a board…"
            style={{
              flex: 1, border: 0, outline: 0, background: 'transparent',
              fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--ink)',
            }} />
        </div>
        <div style={{ maxHeight: 320, overflowY: 'auto' }}>
          {Object.entries(grouped).map(([space, items]) => (
            <div key={space}>
              <div style={{
                fontSize: 10, fontWeight: 600, letterSpacing: '.08em',
                textTransform: 'uppercase', color: 'var(--ink-3)',
                padding: '8px 10px 4px',
              }}>{space}</div>
              {items.map(b => (
                <button key={b.id} onClick={() => onPick(b.id)} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  width: '100%', padding: '7px 10px', textAlign: 'left',
                  background: b.id === activeId ? 'var(--accent-soft)' : 'transparent',
                  border: 0, borderRadius: 'var(--r-sm)', cursor: 'default',
                  color: b.id === activeId ? 'var(--accent-ink)' : 'var(--ink)',
                }}>
                  <I name="folder" size={12} style={{ color: 'var(--ink-3)' }} />
                  <span style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontSize: 12.5, fontWeight: 500 }}>{b.name}</div>
                    <div style={{ fontSize: 10.5, color: 'var(--ink-3)' }}>{b.desc}</div>
                  </span>
                  {b.id === activeId && <I name="check" size={12} />}
                </button>
              ))}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}

function ThreadPreview({ title, body, tags, kind, board }) {
  const blocks = useMemo(() => parseMd(body), [body]);
  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
        <Badge tone="accent" mono={false}>preview</Badge>
        <Badge tone="ghost">{board.name}</Badge>
        <Badge tone="ghost">{kind}</Badge>
        <span style={{ flex: 1 }} />
        <span style={{ fontSize: 11, color: 'var(--ink-3)' }} className="mono">
          this is how the OP will render
        </span>
      </div>
      <h1 className="display" style={{
        margin: '8px 0 12px', fontSize: 34, fontWeight: 600,
        letterSpacing: '-.025em', lineHeight: 1.1,
      }}>{title}</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
        {tags.map(tg => <Badge key={tg} tone="ghost">#{tg}</Badge>)}
      </div>
      <article style={{
        background: 'var(--bg-paper)', border: '1px solid var(--rule)',
        borderRadius: 'var(--r-lg)', boxShadow: 'var(--bevel-out)',
        display: 'grid', gridTemplateColumns: '160px minmax(0, 1fr)', overflow: 'hidden',
      }}>
        <aside style={{
          background: 'var(--accent-soft)', padding: 14,
          borderRight: '1px solid var(--rule)',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, textAlign: 'center',
        }}>
          <Avatar name="@you" size={48} />
          <div className="mono" style={{ fontSize: 12, color: 'var(--accent-ink)', fontWeight: 600 }}>@you</div>
          <Badge tone="accent" mono={false}>OP</Badge>
          <div style={{ fontSize: 10.5, color: 'var(--ink-3)', fontFamily: 'var(--font-mono)' }}>
            posting now<br/>:unerror.dev
          </div>
        </aside>
        <div style={{ padding: '16px 20px', fontSize: 14.5, lineHeight: 1.65, color: 'var(--ink)' }}>
          {blocks.length ? blocks.map((b, i) => <MdBlock key={i} b={b} />) : (
            <p style={{ margin: 0, color: 'var(--ink-3)', fontStyle: 'italic' }}>
              No body yet. Drop back to Edit and write something.
            </p>
          )}
        </div>
      </article>
    </div>
  );
}

function parseMd(src) {
  if (!src) return [];
  const lines = src.split('\n');
  const out = [];
  let i = 0;
  while (i < lines.length) {
    const L = lines[i];
    if (L.startsWith('```')) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) { code.push(lines[i]); i++; }
      i++;
      out.push({ t: 'code', text: code.join('\n') });
      continue;
    }
    if (L.startsWith('## ')) { out.push({ t: 'h2', text: L.slice(3) }); i++; continue; }
    if (L.startsWith('# '))  { out.push({ t: 'h1', text: L.slice(2) }); i++; continue; }
    if (L.startsWith('> '))  { out.push({ t: 'quote', text: L.slice(2) }); i++; continue; }
    if (L.startsWith('- ') || L.startsWith('* ')) {
      const items = [];
      while (i < lines.length && (lines[i].startsWith('- ') || lines[i].startsWith('* '))) {
        items.push(lines[i].slice(2)); i++;
      }
      out.push({ t: 'ul', items });
      continue;
    }
    if (L.trim() === '') { i++; continue; }
    const para = [L];
    i++;
    while (i < lines.length && lines[i].trim() !== '' && !lines[i].startsWith('```') && !lines[i].startsWith('## ') && !lines[i].startsWith('- ') && !lines[i].startsWith('> ')) {
      para.push(lines[i]); i++;
    }
    out.push({ t: 'p', text: para.join(' ') });
  }
  return out;
}

function inlineMd(text) {
  const nodes = [];
  let rest = text;
  const rx = /(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`|\[[^\]]+\]\([^)]+\))/;
  while (rest) {
    const m = rest.match(rx);
    if (!m) { nodes.push(rest); break; }
    if (m.index > 0) nodes.push(rest.slice(0, m.index));
    const tok = m[0];
    if (tok.startsWith('**')) nodes.push(<strong key={nodes.length}>{tok.slice(2, -2)}</strong>);
    else if (tok.startsWith('_')) nodes.push(<em key={nodes.length}>{tok.slice(1, -1)}</em>);
    else if (tok.startsWith('`')) nodes.push(
      <code key={nodes.length} style={{
        fontFamily: 'var(--font-mono)', fontSize: '.9em',
        background: 'var(--bg-sunken)', padding: '1px 5px', borderRadius: 4,
      }}>{tok.slice(1, -1)}</code>
    );
    else if (tok.startsWith('[')) {
      const mm = tok.match(/\[([^\]]+)\]\(([^)]+)\)/);
      nodes.push(<a key={nodes.length} href={mm[2]} onClick={(e) => e.preventDefault()}
        style={{ color: 'var(--accent-ink)', textDecoration: 'underline', textUnderlineOffset: 2 }}>{mm[1]}</a>);
    }
    rest = rest.slice(m.index + tok.length);
  }
  return nodes;
}

function MdBlock({ b }) {
  if (b.t === 'p') return <p style={{ margin: '0 0 12px' }}>{inlineMd(b.text)}</p>;
  if (b.t === 'h1') return <h2 className="display" style={{ margin: '6px 0 10px', fontSize: 22, fontWeight: 600, letterSpacing: '-.02em' }}>{inlineMd(b.text)}</h2>;
  if (b.t === 'h2') return <h3 className="display" style={{ margin: '6px 0 10px', fontSize: 18, fontWeight: 600, letterSpacing: '-.01em' }}>{inlineMd(b.text)}</h3>;
  if (b.t === 'code') return (
    <pre style={{
      margin: '0 0 14px', padding: '12px 14px',
      background: 'var(--bg-sunken)', border: '1px solid var(--rule)',
      borderRadius: 'var(--r-md)', fontFamily: 'var(--font-mono)', fontSize: 12.5,
      lineHeight: 1.55, overflowX: 'auto', color: 'var(--ink)',
    }}><code>{b.text}</code></pre>
  );
  if (b.t === 'quote') return (
    <blockquote style={{
      margin: '0 0 12px', padding: '6px 14px',
      background: 'var(--bg-sunken)', borderLeft: '3px solid var(--accent)',
      borderRadius: '0 var(--r-sm) var(--r-sm) 0', color: 'var(--ink-2)', fontSize: 13.5,
    }}>{inlineMd(b.text)}</blockquote>
  );
  if (b.t === 'ul') return (
    <ul style={{ margin: '0 0 12px', paddingLeft: 22 }}>
      {b.items.map((it, i) => <li key={i} style={{ marginBottom: 4 }}>{inlineMd(it)}</li>)}
    </ul>
  );
  return null;
}
