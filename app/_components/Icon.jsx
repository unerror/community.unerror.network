const PATHS = {
  hash:    <path d="M6.5 2.5l-1 11M11 2.5l-1 11M2.5 6h11M2 10h11" />,
  lock:    <><rect x="3" y="7" width="10" height="7" rx="1.5"/><path d="M5 7V5a3 3 0 0 1 6 0v2"/></>,
  pin:     <><path d="M9 2l5 5-3 1-1 4-3-3-3 3 1-4 4-3z"/></>,
  new:     <><circle cx="8" cy="8" r="3"/><circle cx="8" cy="8" r="6" opacity=".4"/></>,
  fire:    <path d="M8 14c2.5 0 4-1.7 4-4 0-2-1-3-2-4 0 1.5-.5 2-1 2 0-2-1-4-3-5 .5 3-3 4-3 7 0 2.5 1.5 4 5 4z"/>,
  spark:   <path d="M8 1l1.5 5.5L15 8l-5.5 1.5L8 15l-1.5-5.5L1 8l5.5-1.5z"/>,
  chev:    <path d="M5 4l4 4-4 4"/>,
  chev_d:  <path d="M4 6l4 4 4-4"/>,
  search:  <><circle cx="7" cy="7" r="4.5"/><path d="M10.5 10.5L14 14"/></>,
  bell:    <><path d="M3.5 11h9l-1.2-1.7V7a3.3 3.3 0 0 0-6.6 0v2.3L3.5 11z"/><path d="M6.5 13a1.5 1.5 0 0 0 3 0"/></>,
  mail:    <><rect x="2" y="4" width="12" height="9" rx="1.5"/><path d="M2 5l6 4 6-4"/></>,
  plus:    <path d="M8 3v10M3 8h10"/>,
  quote:   <path d="M3 11V7c0-2 1-3 3-3M9 11V7c0-2 1-3 3-3"/>,
  reply:   <path d="M6 4L2 7l4 3M2 7h7a4 4 0 0 1 4 4v2"/>,
  heart:   <path d="M8 13.5C4 11 2 9 2 6.5A2.5 2.5 0 0 1 6.5 5L8 6.5 9.5 5A2.5 2.5 0 0 1 14 6.5C14 9 12 11 8 13.5z"/>,
  smile:   <><circle cx="8" cy="8" r="6"/><circle cx="6" cy="7" r=".5" fill="currentColor"/><circle cx="10" cy="7" r=".5" fill="currentColor"/><path d="M5.5 9.5C6 11 7 11.5 8 11.5s2-.5 2.5-2"/></>,
  star:    <path d="M8 1.5l2 4.5 5 .5-3.5 3 1 5L8 12l-4.5 2.5 1-5L1 6.5l5-.5z"/>,
  users:   <><circle cx="6" cy="6" r="2.5"/><path d="M2 13c0-2.5 2-4 4-4s4 1.5 4 4"/><circle cx="11.5" cy="6" r="2"/><path d="M9 9.5c.7-.3 1.5-.5 2.5-.5 2 0 3.5 1.5 3.5 3.5"/></>,
  shield:  <path d="M8 1.5l5.5 2v4c0 3.5-2.5 6-5.5 7-3-1-5.5-3.5-5.5-7v-4z"/>,
  code:    <><path d="M5 5l-3 3 3 3M11 5l3 3-3 3M9.5 4l-3 8"/></>,
  send:    <><path d="M2 8l12-5-5 12-2-5z"/></>,
  image:   <><rect x="2" y="3" width="12" height="10" rx="1.5"/><circle cx="6" cy="6.5" r="1"/><path d="M2.5 11l3-3 4 4 1.5-1.5 2.5 2.5"/></>,
  paper:   <><path d="M3 2h7l3 3v9H3z"/><path d="M10 2v3h3"/></>,
  key:     <><circle cx="6" cy="9" r="2.5"/><path d="M8 9l5-3M11 7l1.5 1M12.5 6l1.5 1"/></>,
  federate:<><circle cx="8" cy="8" r="6"/><path d="M2 8h12M8 2c2 2 2 10 0 12M8 2c-2 2-2 10 0 12"/></>,
  threads: <><path d="M3 4h10M3 8h7M3 12h10"/></>,
  bolt:    <path d="M9 1L3 9h4l-1 6 6-8H8z"/>,
  arrow_r: <path d="M3 8h10M9 4l4 4-4 4"/>,
  settings:<><circle cx="8" cy="8" r="2"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M3 13l1.5-1.5M11.5 4.5L13 3"/></>,
  check:   <path d="M3 8l3 3 7-7"/>,
  online:  <circle cx="8" cy="8" r="3" fill="currentColor"/>,
  book:    <path d="M3 3v10a2 2 0 0 1 2-2h8V3H5a2 2 0 0 0-2 2zM3 5h10"/>,
  folder:  <path d="M2 5a1 1 0 0 1 1-1h3l1 1.5h6a1 1 0 0 1 1 1V12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z"/>,
  eye:     <><path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5z"/><circle cx="8" cy="8" r="2"/></>,
  sun:     <><circle cx="8" cy="8" r="3"/><path d="M8 1v2M8 13v2M1 8h2M13 8h2M3 3l1.5 1.5M11.5 11.5L13 13M3 13l1.5-1.5M11.5 4.5L13 3"/></>,
  git:     <><circle cx="4" cy="4" r="2"/><circle cx="4" cy="12" r="2"/><circle cx="12" cy="8" r="2"/><path d="M4 6v4M6 4h2a4 4 0 0 1 4 4"/></>,
  ticker:  <><path d="M2 4h12M2 8h12M2 12h12"/></>,
  home:    <path d="M2 8l6-5 6 5v6H2z M6 14V10h4v4"/>,
  logo:    <><path d="M3 11.5L7 5l3.5 5 1.5-3 2 4.5"/><circle cx="12.5" cy="3.5" r="1" fill="currentColor"/></>,
};

export default function I({ name, size = 14, style }) {
  const p = PATHS[name];
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" fill="none"
      stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round"
      style={{ flex: 'none', display: 'inline-block', verticalAlign: '-2px', ...style }}>
      {p}
    </svg>
  );
}
