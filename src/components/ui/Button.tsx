import Link from 'next/link';

interface ButtonProps {
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'outline';
  children: React.ReactNode;
  style?: React.CSSProperties;
}

export default function Button({ href, onClick, variant = 'primary', children, style }: ButtonProps) {
  const base: React.CSSProperties = {
    display: 'inline-flex', alignItems: 'center', gap: '0.4rem',
    padding: '0.85rem 2rem', borderRadius: '8px',
    fontSize: '0.92rem', fontWeight: 700, cursor: 'pointer',
    textDecoration: 'none', transition: 'transform 0.25s, box-shadow 0.25s, border-color 0.25s',
    border: 'none', fontFamily: 'inherit',
    ...(variant === 'primary' ? {
      background: 'linear-gradient(135deg,#00D4FF,#7B2FFF)', color: '#000',
    } : {
      background: 'transparent', color: '#D8E0EE',
      border: '1px solid rgba(255,255,255,0.14)',
    }),
    ...style,
  };

  if (href) return <Link href={href} style={base}>{children}</Link>;
  return <button onClick={onClick} style={base}>{children}</button>;
}