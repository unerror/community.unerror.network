export default function UnerrorMark({ size = 24, withText = true }) {
  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none">
        <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="var(--ink)" />
        <path d="M5 16 L9 10 L13 14 L19 6" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        <circle cx="19" cy="6" r="1.6" fill="var(--accent)" />
      </svg>
      {withText && (
        <span style={{ fontFamily: 'var(--font-display)', fontSize: size * 0.78, fontWeight: 600, letterSpacing: '-.02em' }}>
          unerror<span style={{ color: 'var(--accent-ink)' }}>.</span>
        </span>
      )}
    </span>
  );
}
