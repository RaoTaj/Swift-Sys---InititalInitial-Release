'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { services } from '@/lib/services';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <style>{`
        .ss-nav { position:fixed;top:0;left:0;right:0;z-index:1000;height:68px;display:flex;align-items:center;justify-content:space-between;padding:0 2.5rem;background:rgba(5,11,24,0.85);backdrop-filter:blur(18px);border-bottom:1px solid rgba(255,255,255,0.07);transition:all 0.3s; }
        .ss-nav.scrolled { background:rgba(5,11,24,0.98);border-bottom-color:rgba(0,212,255,0.15); }
        .ss-logo { font-size:1.5rem;font-weight:700;letter-spacing:-0.5px;text-decoration:none;display:flex;align-items:center;gap:2px; }
        .ss-logo-w { color:#fff; }
        .ss-logo-g { background:linear-gradient(135deg,#00D4FF,#7B2FFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent; }
        .ss-logo-dot { display:inline-block;width:7px;height:7px;border-radius:50%;background:#00D4FF;margin-left:3px;animation:blink 2s infinite; }
        @keyframes blink { 0%,100%{opacity:1}50%{opacity:0.15} }
        .ss-nav-links { display:flex;align-items:center;gap:2rem;list-style:none; }
        .ss-nav-links a { color:#8892A4;text-decoration:none;font-size:0.88rem;transition:color 0.2s; }
        .ss-nav-links a:hover { color:#fff; }
        .ss-nav-cta { background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000!important;font-weight:700!important;padding:0.5rem 1.25rem;border-radius:7px;transition:opacity 0.2s,transform 0.2s; }
        .ss-nav-cta:hover { opacity:0.88;transform:translateY(-1px); }
        .ss-svc-btn { background:none;border:none;cursor:pointer;color:#8892A4;font-size:0.88rem;display:flex;align-items:center;gap:4px;padding:0;font-family:inherit; }
        .ss-svc-btn:hover { color:#fff; }
        .ss-dropdown { position:absolute;top:calc(100% + 8px);left:50%;transform:translateX(-50%);width:680px;background:#080F22;border:1px solid rgba(255,255,255,0.08);border-radius:16px;padding:1.5rem;box-shadow:0 20px 60px rgba(0,0,0,0.5);display:grid;grid-template-columns:1fr 1fr;gap:6px; }
        .ss-dropdown-item { display:flex;align-items:center;gap:12px;padding:10px 12px;border-radius:10px;text-decoration:none;transition:background 0.2s;color:#fff; }
        .ss-dropdown-item:hover { background:rgba(255,255,255,0.05); }
        .ss-dropdown-item:hover .ss-di-title { color:#00D4FF; }
        .ss-di-icon { font-size:1.2rem;width:32px;flex-shrink:0; }
        .ss-di-title { font-size:0.85rem;font-weight:500;color:#fff;transition:color 0.2s; }
        .ss-di-desc { font-size:0.72rem;color:#55627A;margin-top:2px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:240px; }
        .ss-dropdown-footer { grid-column:span 2;margin-top:0.75rem;padding-top:0.75rem;border-top:1px solid rgba(255,255,255,0.06);display:flex;justify-content:space-between;align-items:center; }
        .ss-dropdown-footer span { font-size:0.75rem;color:#4A5568; }
        .ss-dropdown-footer a { font-size:0.75rem;color:#00D4FF;text-decoration:none;font-weight:500; }
        .ss-svc-wrap { position:relative; }
        .ss-hamburger { display:none;flex-direction:column;gap:5px;cursor:pointer;background:none;border:none;padding:4px; }
        .ss-hamburger span { width:22px;height:2px;background:#8892A4;border-radius:1px;display:block; }
        .ss-mobile-menu { position:fixed;top:68px;left:0;right:0;background:#080F22;border-bottom:1px solid rgba(255,255,255,0.08);padding:1.5rem;z-index:999;max-height:calc(100vh - 68px);overflow-y:auto; }
        .ss-mob-label { font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#4A5568;margin-bottom:0.75rem; }
        .ss-mob-item { display:flex;align-items:center;gap:8px;padding:0.6rem 0;font-size:0.88rem;color:#8892A4;text-decoration:none;border-bottom:1px solid rgba(255,255,255,0.04); }
        .ss-mob-item:hover { color:#fff; }
        .ss-mob-links { display:flex;flex-direction:column;gap:0.5rem;margin-top:1rem;padding-top:1rem;border-top:1px solid rgba(255,255,255,0.06); }
        .ss-mob-links a { font-size:0.88rem;color:#8892A4;text-decoration:none;padding:0.4rem 0; }
        @media(max-width:900px) { .ss-nav-links { display:none; } .ss-hamburger { display:flex; } }
      `}</style>

      <nav className={`ss-nav${scrolled ? ' scrolled' : ''}`}>
        <Link href="/" className="ss-logo">
          <span className="ss-logo-w">Swift</span>
          <span className="ss-logo-g">Sys</span>
          <span className="ss-logo-dot" />
        </Link>

        <ul className="ss-nav-links">
          <li>
            <div
              className="ss-svc-wrap"
              onMouseEnter={() => setServicesOpen(true)}
              onMouseLeave={() => setServicesOpen(false)}
            >
              <button className="ss-svc-btn">Services ▾</button>
              {servicesOpen && (
                <div className="ss-dropdown">
                  {services.map((s) => (
                    <Link key={s.slug} href={`/services/${s.slug}`} className="ss-dropdown-item" onClick={() => setServicesOpen(false)}>
                      <span className="ss-di-icon">{s.icon}</span>
                      <div>
                        <div className="ss-di-title">{s.title}</div>
                        <div className="ss-di-desc">{s.shortDesc}</div>
                      </div>
                    </Link>
                  ))}
                  <div className="ss-dropdown-footer">
                    <span>14 services — one trusted team</span>
                    <Link href="/#services">View all →</Link>
                  </div>
                </div>
              )}
            </div>
          </li>
          <li><Link href="/#process">Process</Link></li>
          <li><Link href="/#why">Why Us</Link></li>
          <li><Link href="/#pricing">Pricing</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
          <li><Link href="/#contact" className="ss-nav-cta">Get a Quote</Link></li>
        </ul>

        <button className="ss-hamburger" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
          <span /><span /><span />
        </button>
      </nav>

      {menuOpen && (
        <div className="ss-mobile-menu">
          <div className="ss-mob-label">Services</div>
          {services.map((s) => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="ss-mob-item" onClick={() => setMenuOpen(false)}>
              <span>{s.icon}</span>{s.title}
            </Link>
          ))}
          <div className="ss-mob-links">
            <Link href="/#process" onClick={() => setMenuOpen(false)}>Process</Link>
            <Link href="/#why" onClick={() => setMenuOpen(false)}>Why Us</Link>
            <Link href="/#pricing" onClick={() => setMenuOpen(false)}>Pricing</Link>
            <Link href="/#contact" onClick={() => setMenuOpen(false)}>Contact</Link>
            <Link href="/#contact" className="ss-nav-cta" style={{textAlign:'center',padding:'0.75rem',borderRadius:'8px',marginTop:'0.5rem',display:'block'}} onClick={() => setMenuOpen(false)}>
              Get a Quote
            </Link>
          </div>
        </div>
      )}
    </>
  );
}