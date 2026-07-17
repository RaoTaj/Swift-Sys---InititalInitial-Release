import Link from 'next/link';
import { services } from '@/lib/services';

export default function Footer() {
  const col1 = services.slice(0, 7);
  const col2 = services.slice(7);

  return (
    <>
      <style>{`
        .ss-footer { border-top:1px solid rgba(255,255,255,0.07);padding:4rem 0 2.5rem;position:relative;z-index:1; }
        .ss-footer-wrap { max-width:1100px;margin:0 auto;padding:0 2rem; }
        .ss-footer-grid { display:grid;grid-template-columns:2fr 1fr 1fr 1.2fr;gap:3rem;margin-bottom:3.5rem; }
        .ss-footer-logo { font-size:1.5rem;font-weight:700;letter-spacing:-0.5px;display:inline-flex;align-items:center;margin-bottom:1rem;text-decoration:none; }
        .ss-fl-w { color:#fff; }
        .ss-fl-g { background:linear-gradient(135deg,#00D4FF,#7B2FFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent; }
        .ss-footer-desc { font-size:0.84rem;color:#8892A4;line-height:1.7;max-width:220px; }
        .ss-footer-contact { display:flex;flex-direction:column;gap:0.6rem;margin-top:1.25rem; }
        .ss-footer-contact a { font-size:0.84rem;color:#8892A4;text-decoration:none;transition:color 0.2s;display:flex;align-items:center;gap:0.5rem; }
        .ss-footer-contact a:hover { color:#00D4FF; }
        .ss-fcol h5 { font-size:0.73rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#4A5568;margin-bottom:1.2rem; }
        .ss-fcol ul { list-style:none;display:flex;flex-direction:column;gap:0.65rem; }
        .ss-fcol a { font-size:0.84rem;color:#8892A4;text-decoration:none;transition:color 0.2s; }
        .ss-fcol a:hover { color:#fff; }
        .ss-footer-bottom { display:flex;align-items:center;justify-content:space-between;padding-top:2rem;border-top:1px solid rgba(255,255,255,0.07);font-size:0.77rem;color:#4A5568;flex-wrap:wrap;gap:1rem; }
        .ss-footer-links { display:flex;gap:1.5rem; }
        .ss-footer-links a { color:#4A5568;text-decoration:none;transition:color 0.2s; }
        .ss-footer-links a:hover { color:#fff; }
        @media(max-width:900px){
          .ss-footer-grid { grid-template-columns:1fr 1fr;gap:2rem; }
        }
        @media(max-width:600px){
          .ss-footer-grid { grid-template-columns:1fr; }
          .ss-footer-bottom { flex-direction:column;text-align:center; }
        }
      `}</style>

      <footer className="ss-footer">
        <div className="ss-footer-wrap">
          <div className="ss-footer-grid">

            {/* Brand */}
            <div>
              <Link href="/" className="ss-footer-logo">
                <span className="ss-fl-w">Swift</span>
                <span className="ss-fl-g">Sys</span>
              </Link>
              <p className="ss-footer-desc">
                Complete digital solutions — websites, AI chatbots, SaaS platforms, dashboards, and more. Built for businesses ready to grow worldwide.
              </p>
              <div className="ss-footer-contact">
                <a href="https://wa.me/923347646598" target="_blank" rel="noopener">
                  💬 +92-334-7646598
                </a>
                <a href="mailto:swiftsys@gmail.com">
                  ✉️ swiftsys@gmail.com
                </a>
                <span style={{ fontSize: '0.84rem', color: '#8892A4', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  📍 Pakistan 🇵🇰 — Serving clients worldwide
                </span>
              </div>
            </div>

            {/* Services Col 1 */}
            <div className="ss-fcol">
              <h5>Services</h5>
              <ul>
                {col1.map(s => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Col 2 */}
            <div className="ss-fcol">
              <h5>More Services</h5>
              <ul>
                {col2.map(s => (
                  <li key={s.slug}>
                    <Link href={`/services/${s.slug}`}>{s.title}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Company */}
            <div className="ss-fcol">
              <h5>Company</h5>
              <ul>
                <li><Link href="/#process">Our Process</Link></li>
                <li><Link href="/#why">Why SwiftSys</Link></li>
                <li><Link href="/#pricing">Pricing</Link></li>
                <li><Link href="/#contact">Get a Quote</Link></li>
                <li><a href="mailto:swiftsys@gmail.com">Contact Us</a></li>
              </ul>
            </div>

          </div>

          {/* Bottom */}
          <div className="ss-footer-bottom">
            <span>© 2025 SwiftSys. All rights reserved. Serving clients worldwide.</span>
            <div className="ss-footer-links">
              <Link href="#">Privacy Policy</Link>
              <Link href="#">Terms of Service</Link>
            </div>
            <span>Made with ❤️ in Pakistan</span>
          </div>
        </div>
      </footer>
    </>
  );
}