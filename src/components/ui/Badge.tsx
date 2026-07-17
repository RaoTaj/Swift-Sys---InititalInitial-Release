export default function Badge({ children, color = 'cyan' }: { children: React.ReactNode; color?: 'cyan' | 'violet' }) {
  return (
    <span style={{
      display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
      padding: '0.35rem 1rem', borderRadius: '100px',
      fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '1px',
      background: color === 'cyan' ? 'rgba(0,212,255,0.07)' : 'rgba(123,47,255,0.09)',
      border: `1px solid ${color === 'cyan' ? 'rgba(0,212,255,0.2)' : 'rgba(123,47,255,0.25)'}`,
      color: color === 'cyan' ? '#00D4FF' : '#A78BFA',
    }}>
      <span style={{
        width: 6, height: 6, borderRadius: '50%',
        background: color === 'cyan' ? '#00D4FF' : '#A78BFA',
        display: 'inline-block', animation: 'badgePulse 1.8s infinite'
      }} />
      <style>{`@keyframes badgePulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.2;transform:scale(0.6)}}`}</style>
      {children}
    </span>
  );
}