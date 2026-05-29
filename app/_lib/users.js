export const USERS = {
  soldermom:    { display: 'soldermom',    server: 'unerror.dev',     role: 'mod' },
  kettle:       { display: 'kettle',       server: 'unerror.dev' },
  astra:        { display: 'astra',        server: 'buildhouse.chat', external: true },
  marg:         { display: 'marg',         server: 'unerror.dev' },
  'raft.king':  { display: 'raft.king',    server: 'pcb.party',       external: true },
  pixelfarmer:  { display: 'pixelfarmer',  server: 'synapse.coop',    external: true },
  'k.le':       { display: 'k.le',         server: 'unerror.dev' },
  you:          { display: 'you',          server: 'unerror.dev',     self: true },
  '@you':       { display: 'you',          server: 'unerror.dev',     self: true },
  mods:         { display: 'mods',         server: 'unerror.dev',     role: 'system' },
  eli:          { display: 'eli',          server: 'unerror.dev' },
};

export function userMeta(name) {
  const k = String(name || '').replace(/^@/, '');
  return USERS[k] || { display: k, server: 'unerror.dev' };
}
