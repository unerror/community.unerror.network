export const ADMIN_USERS = [
  { handle: 'soldermom',    server: 'unerror.dev',     role: 'mod',    status: 'ok',     joined: '2024-03-14', posts: 1842, rep: 5230, last: '4m',  warns: 0, two_fa: true,  tags: ['mod','top-1%'] },
  { handle: 'eli',          server: 'unerror.dev',     role: 'admin',  status: 'ok',     joined: '2024-02-01', posts: 412,  rep: 2890, last: '12m', warns: 0, two_fa: true,  tags: ['founder'] },
  { handle: 'kettle',       server: 'unerror.dev',     role: 'member', status: 'ok',     joined: '2024-01-20', posts: 412,  rep: 1180, last: '11m', warns: 0, two_fa: true,  tags: [] },
  { handle: 'astra',        server: 'buildhouse.chat', role: 'member', status: 'ok',     joined: '2024-04-09', posts: 88,   rep: 320,  last: '54m', warns: 0, two_fa: false, tags: ['federated'] },
  { handle: 'marg',         server: 'unerror.dev',     role: 'member', status: 'ok',     joined: '2024-05-22', posts: 304,  rep: 1180, last: '2m',  warns: 0, two_fa: true,  tags: [] },
  { handle: 'raft.king',    server: 'pcb.party',       role: 'member', status: 'warned', joined: '2025-01-04', posts: 88,   rep: 940,  last: '1h',  warns: 1, two_fa: true,  tags: ['federated'] },
  { handle: 'pixelfarmer',  server: 'synapse.coop',    role: 'member', status: 'ok',     joined: '2025-02-19', posts: 71,   rep: 380,  last: '1h',  warns: 0, two_fa: false, tags: ['federated'] },
  { handle: 'k.le',         server: 'unerror.dev',     role: 'member', status: 'ok',     joined: '2024-06-30', posts: 412,  rep: 2103, last: '12m', warns: 0, two_fa: true,  tags: ['top-1%'] },
  { handle: 'crash_t',      server: 'unerror.dev',     role: 'member', status: 'shadow', joined: '2025-09-12', posts: 14,   rep: 12,   last: '3d',  warns: 2, two_fa: false, tags: ['flagged'] },
  { handle: 'free-bsd-grl', server: 'unerror.dev',     role: 'member', status: 'ok',     joined: '2024-11-04', posts: 244,  rep: 880,  last: '8h',  warns: 0, two_fa: true,  tags: [] },
  { handle: 'derp_co',      server: 'spam.net',        role: 'member', status: 'banned', joined: '2026-04-30', posts: 3,    rep: -42,  last: '14d', warns: 3, two_fa: false, tags: ['bot?'] },
  { handle: 'lurker99',     server: 'unerror.dev',     role: 'member', status: 'ok',     joined: '2024-09-20', posts: 0,    rep: 4,    last: '21d', warns: 0, two_fa: false, tags: ['quiet'] },
  { handle: 'sigsegv',      server: 'pcb.party',       role: 'member', status: 'ok',     joined: '2025-08-01', posts: 56,   rep: 120,  last: '2h',  warns: 0, two_fa: true,  tags: ['federated'] },
  { handle: 'noise.mkr',    server: 'unerror.dev',     role: 'member', status: 'warned', joined: '2025-12-15', posts: 22,   rep: 18,   last: '6h',  warns: 1, two_fa: false, tags: [] },
];

export const REPORTS = [
  { id: 'R-4218', kind: 'post',    target: '@derp_co',    snippet: 'Buy followers cheap http://…',       reporter: 'soldermom', age: '8m',   reason: 'spam',         severity: 'high',   board: 'show-tell' },
  { id: 'R-4217', kind: 'thread',  target: '@noise.mkr',  snippet: 'Anyone else think the mods here…',   reporter: 'kettle',    age: '34m',  reason: 'flamebait',    severity: 'medium', board: 'meta' },
  { id: 'R-4216', kind: 'dm',      target: '@crash_t',    snippet: "(encrypted — only reporter’s side visible)", reporter: 'marg', age: '1h', reason: 'harassment',  severity: 'high',   board: 'dm' },
  { id: 'R-4215', kind: 'post',    target: '@raft.king',  snippet: 'Off-topic political take in distsys',reporter: 'astra',     age: '2h',   reason: 'off-topic',    severity: 'low',    board: 'distsys', federated: true },
  { id: 'R-4214', kind: 'profile', target: '@derp_co',    snippet: "Bio: 'crypto signals daily DM me'",   reporter: 'soldermom', age: '3h',   reason: 'spam-profile', severity: 'medium', board: '—' },
  { id: 'R-4213', kind: 'post',    target: '@noise.mkr',  snippet: 'Posting same link 7 times in 5min',  reporter: 'pixelfarmer', age: '4h', reason: 'spam',         severity: 'medium', board: 'help' },
  { id: 'R-4212', kind: 'avatar',  target: '@user_771',   snippet: '(nsfw image — held for review)',      reporter: 'k.le',      age: '6h',   reason: 'nsfw',         severity: 'high',   board: '—' },
  { id: 'R-4211', kind: 'thread',  target: '@sigsegv',    snippet: 'Repost from r/programming verbatim', reporter: 'kettle',    age: '12h',  reason: 'duplicate',    severity: 'low',    board: 'compilers', federated: true },
];

export const ADMIN_BOARDS = [
  { id: 'general',          name: 'General',              space: 'General',     visibility: 'public',  posting: 'members', threads: 412,  posts: 2400,  mods: ['eli','soldermom'],         status: 'active',   icon: 'home' },
  { id: 'hardware',         name: 'Hardware tinkering',   space: 'Build Lab',   visibility: 'public',  posting: 'members', threads: 412,  posts: 2840,  mods: ['soldermom','sigsegv'],     status: 'active',   icon: 'bolt' },
  { id: 'compilers',        name: 'Compilers & languages',space: 'Build Lab',   visibility: 'public',  posting: 'members', threads: 219,  posts: 1672,  mods: ['kettle'],                   status: 'active',   icon: 'code' },
  { id: 'distsys',          name: 'Distributed systems',  space: 'Build Lab',   visibility: 'public',  posting: 'members', threads: 88,   posts: 941,   mods: ['raft.king'],                status: 'active',   icon: 'federate' },
  { id: 'show-tell',        name: 'Show & Tell',          space: 'Show & Tell', visibility: 'public',  posting: 'members', threads: 304,  posts: 1180,  mods: ['marg','pixelfarmer'],      status: 'active',   icon: 'spark' },
  { id: 'demoscene',        name: 'Demoscene',            space: 'Show & Tell', visibility: 'public',  posting: 'members', threads: 71,   posts: 380,   mods: ['pixelfarmer'],              status: 'active',   icon: 'spark' },
  { id: 'stuck',            name: 'Stuck?',               space: 'Help Desk',   visibility: 'public',  posting: 'members', threads: 1881, posts: 9420,  mods: ['soldermom','astra'],       status: 'active',   icon: 'shield' },
  { id: 'career',           name: 'Career & life',        space: 'Help Desk',   visibility: 'public',  posting: 'members', threads: 412,  posts: 2103,  mods: ['k.le'],                     status: 'active',   icon: 'users' },
  { id: 'meta',             name: 'Meta',                 space: 'Meta',        visibility: 'public',  posting: 'members', threads: 88,   posts: 312,   mods: ['eli'],                      status: 'active',   icon: 'settings' },
  { id: 'mod-internal',     name: 'Mod internal',         space: 'Meta',        visibility: 'private', posting: 'mods',    threads: 142,  posts: 1820,  mods: ['eli','soldermom'],         status: 'private',  icon: 'lock' },
  { id: 'crypto-2025',      name: 'Crypto trading 2025',  space: 'Archived',    visibility: 'public',  posting: 'locked',  threads: 22,   posts: 41,    mods: ['eli'],                      status: 'archived', icon: 'folder' },
];

export const ADMIN_THREADS = [
  { id: 4218, title: 'STM32 SPI ghost-clocking when /CS toggles fast', board: 'hardware',  author: 'soldermom', replies: 24, views: 318, status: 'solved',  pinned: false, locked: false, age: '2h' },
  { id: 4217, title: 'Anyone else think the mods here are…',           board: 'meta',      author: 'noise.mkr', replies: 7,  views: 92,  status: 'flagged', pinned: false, locked: false, age: '34m' },
  { id: 4216, title: 'Welcome to Unerror — read this first',           board: 'general',   author: 'mods',      replies: 88, views: 5230,status: 'pinned',  pinned: true,  locked: true,  age: '14d' },
  { id: 4215, title: 'Federation w/ buildhouse.chat is live',          board: 'meta',      author: 'eli',       replies: 32, views: 1840,status: 'pinned',  pinned: true,  locked: false, age: '2d' },
  { id: 4214, title: 'Quorum reads on 3 nodes — the fast path that…',  board: 'distsys',   author: 'raft.king', replies: 22, views: 88,  status: 'open',    pinned: false, locked: false, age: '1h' },
  { id: 4213, title: 'I made a CLI for my plants',                     board: 'show-tell', author: 'marg',      replies: 41, views: 612, status: 'open',    pinned: false, locked: false, age: '2m' },
  { id: 4212, title: 'Buy followers cheap',                            board: 'show-tell', author: 'derp_co',   replies: 0,  views: 14,  status: 'spam',    pinned: false, locked: true,  age: '8m' },
  { id: 4211, title: 'Quit FAANG to farm. AMA.',                       board: 'career',    author: 'k.le',      replies: 88, views: 1200,status: 'open',    pinned: false, locked: false, age: '12m' },
  { id: 4210, title: 'Webpack dev server: ERR_OSSL_EVP_UN…',           board: 'stuck',     author: 'astra',     replies: 4,  views: 32,  status: 'open',    pinned: false, locked: false, age: '11m' },
  { id: 4209, title: '256b BBS-style boot intro',                      board: 'demoscene', author: 'pixelfarmer',replies: 19,views: 240, status: 'open',    pinned: false, locked: false, age: '1h' },
];

export const ADMIN_ROOMS = [
  { id: 'general',     name: '#general',    members: 1240, online: 23, retention: '30d',  encrypted: true,  visibility: 'public',  status: 'active',  mods: 4 },
  { id: 'help-now',    name: '#help-now',   members: 412,  online: 8,  retention: '30d',  encrypted: true,  visibility: 'public',  status: 'active',  mods: 3 },
  { id: 'rust-club',   name: '#rust-club',  members: 318,  online: 14, retention: '180d', encrypted: true,  visibility: 'public',  status: 'active',  mods: 2 },
  { id: 'late-night',  name: '#late-night', members: 92,   online: 5,  retention: '7d',   encrypted: true,  visibility: 'public',  status: 'active',  mods: 1 },
  { id: 'noprod',      name: '#noprod',     members: 14,   online: 2,  retention: 'off',  encrypted: true,  visibility: 'invite',  status: 'active',  mods: 1 },
  { id: 'pcb-party',   name: '#pcb-party',  members: 240,  online: 11, retention: '90d',  encrypted: true,  visibility: 'public',  status: 'federated', mods: 1, fed: 'pcb.party' },
  { id: 'mods',        name: '#mods',       members: 8,    online: 4,  retention: 'forever', encrypted: true, visibility: 'mods-only', status: 'active', mods: 8 },
  { id: 'crypto-2025', name: '#crypto-2025',members: 4,    online: 0,  retention: 'archived',encrypted: true, visibility: 'public', status: 'archived', mods: 0 },
];

export const ADMIN_GROUPS = [
  { id: 'mech-keys',    name: 'Mech Keyboards Anonymous', members: 412,  online: 28, visibility: 'public',  owner: 'soldermom',  flags: 0, fed: null,         status: 'active' },
  { id: 'rust-club',    name: 'Rust Club',                members: 1024, online: 64, visibility: 'public',  owner: 'kettle',     flags: 0, fed: null,         status: 'active' },
  { id: 'pcb-party',    name: 'PCB Party',                members: 318,  online: 11, visibility: 'public',  owner: 'sigsegv',    flags: 0, fed: 'pcb.party',  status: 'federated' },
  { id: 'late-shift',   name: 'Late Shift',               members: 92,   online: 9,  visibility: 'private', owner: 'marg',       flags: 0, fed: null,         status: 'active' },
  { id: 'farm-friends', name: 'Farm Friends',             members: 64,   online: 4,  visibility: 'public',  owner: 'k.le',       flags: 1, fed: null,         status: 'flagged' },
  { id: 'noprod',       name: 'no-production',            members: 14,   online: 3,  visibility: 'invite',  owner: 'eli',        flags: 0, fed: null,         status: 'active' },
];

export const FED_SERVERS = [
  { host: 'buildhouse.chat', software: 'matrix-go 1.105', users: 4210, status: 'connected',   latency: 28,  shared: 8,  since: '2024-08-12' },
  { host: 'pcb.party',       software: 'dendrite 0.13',   users: 1820, status: 'connected',   latency: 41,  shared: 12, since: '2025-02-03' },
  { host: 'synapse.coop',    software: 'synapse 1.99',    users: 980,  status: 'connected',   latency: 67,  shared: 4,  since: '2024-11-22' },
  { host: 'matrix.org',      software: 'synapse 1.99',    users: 92000,status: 'connected',   latency: 110, shared: 22, since: '2024-06-01' },
  { host: 'kde.matrix.org',  software: 'synapse 1.97',    users: 12800,status: 'connected',   latency: 88,  shared: 3,  since: '2024-06-04' },
  { host: 'tilde.zone',      software: 'conduit 0.7',     users: 410,  status: 'degraded',    latency: 612, shared: 2,  since: '2025-04-15', issue: 'high latency' },
  { host: 'oldweb.club',     software: 'unknown',         users: 88,   status: 'connected',   latency: 200, shared: 1,  since: '2025-09-30' },
  { host: 'spam.net',        software: 'synapse 1.42',    users: 1200, status: 'blocked',     latency: 0,   shared: 0,  since: '2025-01-12', issue: 'blocklist' },
  { host: 'crash.fail',      software: 'unknown',         users: 0,    status: 'unreachable', latency: 0,   shared: 0,  since: '2026-03-01', issue: 'no DNS' },
  { host: 'sdf.org',         software: 'synapse 1.95',    users: 4400, status: 'connected',   latency: 142, shared: 1,  since: '2025-07-21' },
];

export const FED_BRIDGES = [
  { kind: 'IRC',    target: 'irc.libera.chat',  status: 'active',   rooms: 14, since: '2024-09-01' },
  { kind: 'XMPP',   target: 'xmpp.unerror.dev', status: 'active',   rooms: 4,  since: '2025-02-12' },
  { kind: 'Bsky',   target: 'bsky.social',      status: 'beta',     rooms: 0,  since: '2026-04-22' },
  { kind: 'Email',  target: 'mailroom.unerror.dev', status: 'paused', rooms: 7, since: '2024-12-01' },
];

export const FED_BLOCKLIST = [
  { host: 'spam.net',       reason: 'mass spam',          since: '2025-01-12', by: 'eli' },
  { host: 'truth.lol',      reason: 'CoC: harassment',     since: '2025-06-09', by: 'soldermom' },
  { host: 'crypto-bro.app', reason: 'mass token grift',    since: '2025-11-04', by: 'eli' },
  { host: 'kiwi.fyi',       reason: 'doxxing brigade',     since: '2024-10-28', by: 'eli' },
];

export const AUDIT = [
  { ts: '2026-05-16 14:22:03', actor: 'eli',        action: 'user.role.change',  target: '@kettle', detail: 'member → mod (board: compilers)', ip: '194.13.x.x' },
  { ts: '2026-05-16 14:08:11', actor: 'soldermom',  action: 'post.remove',       target: '#4212',   detail: 'spam — derp_co'                  , ip: '37.144.x.x' },
  { ts: '2026-05-16 13:54:00', actor: 'soldermom',  action: 'user.ban',          target: '@derp_co',detail: 'permanent, reason: spam ring'    , ip: '37.144.x.x' },
  { ts: '2026-05-16 13:41:27', actor: 'eli',        action: 'federation.peer',   target: 'sdf.org', detail: 'peer added'                       , ip: '194.13.x.x' },
  { ts: '2026-05-16 12:30:09', actor: 'system',     action: 'backup.snapshot',   target: 'db',      detail: 'daily 02:30 utc · 4.2 GB · ok'    , ip: '127.0.0.1' },
  { ts: '2026-05-16 11:15:48', actor: 'eli',        action: 'board.create',      target: '/distsys',detail: 'space: build_lab'                 , ip: '194.13.x.x' },
  { ts: '2026-05-16 10:02:14', actor: 'soldermom',  action: 'post.lock',         target: '#4217',   detail: 'flamebait, locked for cooldown'   , ip: '37.144.x.x' },
  { ts: '2026-05-16 09:48:30', actor: 'kettle',     action: 'thread.pin',        target: '#4215',   detail: 'announcement'                     , ip: '88.4.x.x'   },
  { ts: '2026-05-15 22:11:00', actor: 'eli',        action: 'settings.update',   target: 'site.name',detail: 'no change · saved'               , ip: '194.13.x.x' },
  { ts: '2026-05-15 19:30:21', actor: 'eli',        action: 'federation.block',  target: 'crypto-bro.app', detail: 'mass token grift'          , ip: '194.13.x.x' },
  { ts: '2026-05-15 18:00:00', actor: 'system',     action: 'billing.payout',    target: 'mods (5)',detail: 'ISK 1.4M · monthly mod pay'        , ip: '127.0.0.1' },
  { ts: '2026-05-15 16:42:11', actor: 'eli',        action: 'api.token.create',  target: 'bot:bridge-irc',detail: 'scopes: room.read, room.post', ip: '194.13.x.x' },
  { ts: '2026-05-15 14:10:08', actor: 'soldermom',  action: 'user.warn',         target: '@noise.mkr',detail: 'warn 1/3 · low-effort posts'    , ip: '37.144.x.x' },
  { ts: '2026-05-15 11:22:55', actor: 'eli',        action: 'rules.update',      target: 'CoC §3',  detail: '+ paragraph on AI slop in show-tell', ip: '194.13.x.x' },
  { ts: '2026-05-15 09:00:00', actor: 'system',     action: 'cron.federation',   target: 'all peers', detail: '12 ok · 1 degraded · 2 blocked'  , ip: '127.0.0.1' },
];

export const ROLES = [
  { id: 'admin',  name: 'Admin',          members: 2,  color: '#b91c1c', desc: 'Full access. Can grant any role.' },
  { id: 'mod',    name: 'Moderator',      members: 5,  color: '#c2410c', desc: 'Paid moderator. Can act on content in assigned boards.' },
  { id: 'bmod',   name: 'Board mod',      members: 11, color: '#ca8a04', desc: 'Volunteer moderator. Scoped to one board.' },
  { id: 'verif',  name: 'Verified',       members: 88, color: '#2563eb', desc: 'Identity verified. Higher trust limits.' },
  { id: 'member', name: 'Member',         members: 4885, color: '#5a5448', desc: 'Default. Can post, reply, react.' },
  { id: 'guest',  name: 'Guest',          members: 0,   color: '#8c8472', desc: 'Read-only public preview.' },
];

export const PERMS = [
  { id: 'post.create',     label: 'Create posts' },
  { id: 'thread.start',    label: 'Start threads' },
  { id: 'post.remove.any', label: 'Remove any post' },
  { id: 'user.ban',        label: 'Ban users' },
  { id: 'user.warn',       label: 'Warn users' },
  { id: 'board.manage',    label: 'Create/archive boards' },
  { id: 'room.create',     label: 'Create rooms' },
  { id: 'federation.peer', label: 'Add/block servers' },
  { id: 'settings.site',   label: 'Edit site settings' },
  { id: 'billing.view',    label: 'View billing' },
  { id: 'audit.view',      label: 'View audit log' },
];

export const PERM_MATRIX = {
  admin:  ['1','1','1','1','1','1','1','1','1','1','1'],
  mod:    ['1','1','1','1','1','0','1','0','0','0','1'],
  bmod:   ['1','1','s','0','1','0','0','0','0','0','0'],
  verif:  ['1','1','0','0','0','0','1','0','0','0','0'],
  member: ['1','1','0','0','0','0','0','0','0','0','0'],
  guest:  ['0','0','0','0','0','0','0','0','0','0','0'],
};

export const BANS = [
  { target: '@derp_co',  type: 'user', reason: 'spam ring · 12 reports', since: '2026-05-16', until: 'permanent', by: 'soldermom' },
  { target: '194.13.42.0/24', type: 'ip', reason: 'tor exit + spam',     since: '2026-05-10', until: 'permanent', by: 'system'   },
  { target: '@user_771', type: 'user', reason: 'nsfw avatar · 3 reports',since: '2026-05-11', until: '2026-06-11',by: 'eli'      },
  { target: '@spamzbot', type: 'user', reason: 'bot · trigger words',    since: '2026-05-08', until: 'permanent', by: 'system'   },
  { target: 'spam.net',  type: 'server', reason: 'mass spam',            since: '2025-01-12', until: 'permanent', by: 'eli'      },
];

export const ANN_ITEMS = [
  { id: 1, tag: 'PINNED', title: 'Welcome to Unerror — read this first',         author: 'mods', published: '14d ago',  views: 5230, status: 'live' },
  { id: 2, tag: 'NEW',    title: 'Federation w/ buildhouse.chat is live',         author: 'eli',  published: '2d ago',   views: 1840, status: 'live' },
  { id: 3, tag: 'DRAFT',  title: 'Mod office hours moving to 19:00 UTC Tuesdays', author: 'eli',  published: '—',   views: 0,    status: 'draft' },
  { id: 4, tag: 'SCHED',  title: 'Quarterly co-op report',                        author: 'eli',  published: 'in 3d',    views: 0,    status: 'scheduled' },
  { id: 5, tag: 'OLD',    title: 'Site v0.41 changelog',                          author: 'eli',  published: '21d ago',  views: 940,  status: 'archived' },
];

export const TOKENS = [
  { name: 'bridge-irc',        scopes: ['room.read','room.post'],            owner: 'eli',      created: '2024-09-12', last: '4m',  status: 'active' },
  { name: 'bridge-xmpp',       scopes: ['room.read','room.post','user.read'],owner: 'eli',      created: '2025-02-12', last: '2h',  status: 'active' },
  { name: 'analytics-readonly',scopes: ['stats.read'],                       owner: 'soldermom',created: '2025-06-01', last: '34m', status: 'active' },
  { name: 'mobile-app-beta',   scopes: ['*'],                                owner: 'eli',      created: '2026-01-15', last: '12s', status: 'active' },
  { name: 'old-cron',          scopes: ['backup.create'],                    owner: 'eli',      created: '2024-06-04', last: '88d', status: 'stale' },
  { name: 'leaked-2025',       scopes: ['*'],                                owner: 'eli',      created: '2025-08-04', last: '—', status: 'revoked' },
];

export const SITE_SETTINGS = {
  identity: {
    name: 'Unerror',
    tagline: 'A small, weird forum for people who build things.',
    homeserver: 'unerror.dev',
    matrix_id: '@unerror:unerror.dev',
    contact: 'hi@unerror.dev',
  },
  registration: {
    open: true, invite_only: false, email_required: false,
    age_min: 16, captcha: true, homeserver_choice: true,
    cap: 25000, current: 12418,
  },
  posting: {
    max_post_kb: 64, max_attach_mb: 50, rate_limit_per_min: 6,
    edit_window_min: 15, allow_markdown: true, allow_html: false, allow_anon: false,
  },
  rooms: {
    e2ee_default: true, history_default: '30d', max_per_user: 10, federation: true,
  },
  privacy: {
    public_search: true, public_profile: 'opt-in', data_export: true, retention_logs_days: 90,
  },
};

export const PAID_MODS = [
  { handle: 'soldermom', hours_mo: 22, rate: 4200, payout_isk: 92400, since: '2024-04-01', boards: ['hardware','stuck'] },
  { handle: 'kettle',    hours_mo: 14, rate: 4200, payout_isk: 58800, since: '2024-06-12', boards: ['compilers'] },
  { handle: 'marg',      hours_mo: 12, rate: 4200, payout_isk: 50400, since: '2024-08-22', boards: ['show-tell'] },
  { handle: 'k.le',      hours_mo: 10, rate: 4200, payout_isk: 42000, since: '2024-11-04', boards: ['career'] },
  { handle: 'sigsegv',   hours_mo: 8,  rate: 4200, payout_isk: 33600, since: '2025-05-19', boards: ['hardware'] },
];

export const FINANCE = {
  patrons:        { count: 412,   monthly_isk: 1240000 },
  homeserver_fee: { count: 38,    monthly_isk: 420000 },
  expenses_mo:    1820000,
  mod_payout_mo:  277200,
  ops_mo:         310000,
  hosting_mo:     220000,
  legal_mo:       40000,
  surplus_ytd:    980000,
};

export const BACKUPS = [
  { id: 'snap-2026-05-16',     when: 'today 02:30',   size: '4.2 GB', kind: 'auto · daily',  status: 'ok',     keeps: '30d' },
  { id: 'snap-2026-05-15',     when: 'yesterday',     size: '4.2 GB', kind: 'auto · daily',  status: 'ok',     keeps: '30d' },
  { id: 'snap-2026-05-14',     when: '2 days ago',    size: '4.2 GB', kind: 'auto · daily',  status: 'ok',     keeps: '30d' },
  { id: 'snap-2026-05-10',     when: '6 days ago',    size: '4.1 GB', kind: 'auto · daily',  status: 'ok',     keeps: '30d' },
  { id: 'pre-migration-0.42',  when: '14 days ago',   size: '4.0 GB', kind: 'manual · pre-migration', status:'ok', keeps: 'forever' },
  { id: 'snap-2026-04-30',     when: '16 days ago',   size: '3.9 GB', kind: 'auto · monthly',status: 'ok',     keeps: '1y' },
  { id: 'snap-2026-03-31',     when: '46 days ago',   size: '3.7 GB', kind: 'auto · monthly',status: 'ok',     keeps: '1y' },
];

export const SPARK = {
  members:  [12100, 12150, 12180, 12190, 12230, 12260, 12300, 12340, 12360, 12390, 12410, 12418],
  posts:    [180, 220, 260, 240, 310, 280, 340, 320, 360, 400, 380, 420],
  reports:  [2, 1, 3, 4, 2, 5, 8, 6, 3, 4, 2, 8],
  online:   [298, 312, 340, 360, 380, 412, 388, 360, 392, 410, 405, 412],
  federation:[12,12,12,12,11,12,12,12,12,12,12,12],
  errors:   [0,0,0,1,0,0,0,2,0,0,0,0],
};
