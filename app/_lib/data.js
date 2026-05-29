export const BOARDS = [
  {
    space: 'Build Lab', accent: '#34d058',
    boards: [
      { id: 1, name: 'Hardware tinkering', desc: 'Soldering irons hot, FETs blown, oscilloscopes humming.', threads: 412, posts: 2840, hot: true,
        last: { user: 'soldermom', time: '4m', title: 'STM32 SPI ghost-clocking when…' } },
      { id: 2, name: 'Compilers & languages', desc: 'Type systems, parsers, your weekend Lisp.', threads: 219, posts: 1672,
        last: { user: 'kettle', time: '11m', title: 'Why is my borrow checker mad' } },
      { id: 3, name: 'Distributed systems', desc: 'Consensus, queues, the byzantine generals’ group chat.', threads: 88, posts: 941,
        last: { user: 'raft.king', time: '34m', title: 'Quorum reads on 3 nodes' } },
    ],
  },
  {
    space: 'Show & Tell', accent: '#f59e0b',
    boards: [
      { id: 4, name: 'Show HN-style', desc: 'You built a thing. Brag here.', threads: 304, posts: 1180,
        last: { user: 'marg', time: '2m', title: 'I made a CLI for my plants' }, pinned: true },
      { id: 5, name: 'Demoscene', desc: 'Sub-4k intros, shaders, weird canvases.', threads: 71, posts: 380,
        last: { user: 'pixelfarmer', time: '1h', title: '256b BBS-style boot intro' } },
    ],
  },
  {
    space: 'Help Desk', accent: '#3b82f6',
    boards: [
      { id: 6, name: 'Stuck?', desc: 'Bring an error log. Leave with a fix.', threads: 1881, posts: 9420, hot: true,
        last: { user: 'astra', time: 'just now', title: 'Webpack dev server: ERR_OSSL_EVP_UN…' } },
      { id: 7, name: 'Career & life', desc: 'Resumes, burnout, ergonomics, sleep.', threads: 412, posts: 2103,
        last: { user: 'k.le', time: '12m', title: 'Quit FAANG to farm. AMA.' } },
    ],
  },
];

export const ANNOUNCEMENTS = [
  { tag: 'PINNED', title: 'Welcome to Unerror — read this first', by: 'mods', age: '14d' },
  { tag: 'NEW',    title: 'Federation w/ buildhouse.chat is live', by: 'eli', age: '2d' },
];

export const ONLINE = [
  { name: 'soldermom', status: 'shipping', role: 'mod' },
  { name: 'kettle', status: 'debugging' },
  { name: 'raft.king', status: 'idle' },
  { name: 'marg', status: 'online' },
  { name: 'astra', status: 'typing…' },
  { name: 'pixelfarmer', status: 'online' },
  { name: 'k.le', status: 'online' },
  { name: 'you', status: 'online', self: true },
];

export const POSTS = [
  {
    user: 'soldermom', role: 'mod', joined: 'Mar 2024', posts: 1842, rep: 5230,
    sig: '/* I yell at FETs */', bio: 'electronics · iceland',
    time: '2h ago', op: true,
    body: [
      { type: 'p', text: "Building a tiny SPI logger on STM32H7. Logic analyzer says the clock is fine but the slave reads zeros for the first byte every transaction. Tried adjusting CPHA, no luck." },
      { type: 'code', lang: 'c', text: "// SPI init excerpt\nhspi1.Init.CLKPolarity = SPI_POLARITY_LOW;\nhspi1.Init.CLKPhase    = SPI_PHASE_1EDGE;\nhspi1.Init.NSS         = SPI_NSS_SOFT;\nhspi1.Init.BaudRatePrescaler = SPI_BAUDRATEPRESCALER_8;" },
      { type: 'p', text: "I’ve attached the scope screenshot — there's a phantom edge before /CS goes low. Could that be it?" },
      { type: 'attach', label: 'cs_glitch_001.png · 248KB' },
    ],
    reactions: [{ e: '🔧', n: 4 }, { e: '🤔', n: 2 }, { e: '👀', n: 7 }],
  },
  {
    user: 'kettle', role: 'member', joined: 'Jan 2024', posts: 412, rep: 1180,
    sig: 'compilers > coffee', bio: 'parsing forever', time: '1h ago',
    body: [
      { type: 'p', text: "Classic. The peripheral latches on the first edge after enable; if /CS toggles before the clock idle settles you'll eat a bit." },
      { type: 'p', text: "Try adding a tiny delay (or NSS hardware) and check the H7 errata — there's a known one about NSS pulse management." },
    ],
    reactions: [{ e: '✅', n: 9 }, { e: '🙏', n: 3 }],
  },
  {
    user: 'astra', role: 'member', joined: 'Apr 2024', posts: 88, rep: 320,
    sig: '', bio: '', time: '54m ago',
    body: [
      { type: 'quote', who: 'kettle', text: 'check the H7 errata — there\'s a known one about NSS pulse management.' },
      { type: 'p', text: "Yep — ES0392 §2.13.4. Workaround is enabling NSS Pulse Management or driving NSS by software with a guard delay." },
      { type: 'link', href: 'https://www.st.com/...es0392.pdf', label: 'st.com/.../es0392.pdf' },
    ],
    reactions: [{ e: '🔥', n: 12 }, { e: '📎', n: 2 }],
  },
];

export const CHAT = [
  { type: 'sys', text: 'You joined #help-now · 8 members · E2EE' },
  { type: 'msg', user: 'astra', time: '13:42', text: "anyone awake who's done DTLS in rust" },
  { type: 'msg', user: 'kettle', time: '13:42', text: "kinda. what level — handshake or record?" },
  { type: 'msg', user: 'astra', time: '13:43', text: "handshake. cookie exchange specifically." },
  { type: 'msg', user: 'soldermom', time: '13:43', text: "rustls has it now btw, openquantumsafe fork still uses tokio-rustls", reactions: [{ e: '👍', n: 2 }] },
  { type: 'msg', user: 'kettle', time: '13:44', text: "if you’re hitting HelloVerifyRequest, the cookie has to round-trip *literally* — server stores HMAC(client_random, secret), client echoes it untouched." },
  { type: 'sys', text: '@marg joined' },
  { type: 'msg', user: 'astra', time: '13:46', text: "ohhhh I’m hashing the client_random AGAIN client-side. that’s the bug.", reactions: [{ e: '🎉', n: 4 }, { e: '🤝', n: 2 }] },
  { type: 'msg', user: 'astra', time: '13:46', text: "thanks both, ily 🫡" },
  { type: 'sep', text: 'today, 14:01' },
  { type: 'msg', user: 'marg', time: '14:01', text: "tiny progress: my plant CLI now nags me by SMS when the soil is dry", code: true,
    codeText: "$ plant water --auto\n[ok] tomato_01: dry → watering 200ml\n[ok] basil_03: dry → watering 80ml\n[skip] mint_07: ok" },
  { type: 'msg', user: 'pixelfarmer', time: '14:02', text: "amazing. PR for terminal output? would steal the colors" },
  { type: 'msg', user: 'marg', time: '14:02', text: "yes — pushed to github.com/marg/plant-cli", reactions: [{ e: '🌱', n: 7 }, { e: '⭐', n: 3 }] },
  { type: 'typing', users: ['astra', 'kettle'] },
];

export const GROUPS = [
  { id: 'mech-keys',   name: 'Mech Keyboards Anonymous', topic: 'Switches, keycaps, group buys, layout religion.', members: 412, online: 28, public: true,  joined: true,  cover: 'kbd' },
  { id: 'rust-club',   name: 'Rust Club',                topic: 'Lifetimes are friends. We meet weekly.',          members: 1024, online: 64, public: true,  joined: true,  cover: 'rust' },
  { id: 'pcb-party',   name: 'PCB Party (federated)',    topic: 'KiCad, fab houses, design-rule disputes.',        members: 318, online: 11, public: true,  joined: false, federated: true, cover: 'pcb' },
  { id: 'late-shift',  name: 'Late Shift',               topic: 'Bring tea. Share what you’re building tonight.', members: 92,  online: 9,  public: false, joined: true,  cover: 'moon' },
  { id: 'farm-friends',name: 'Farm Friends',             topic: 'Quit-tech-to-grow-food gang. Crops, chickens, code.', members: 64, online: 4, public: true, joined: false, cover: 'farm' },
  { id: 'noprod',      name: 'no-production',            topic: 'For when staging is on fire. Invite only.',         members: 14,  online: 3,  public: false, joined: false, cover: 'noprod' },
];
