import { services } from '@/lib/services';
import { notFound } from 'next/navigation';
import Link from 'next/link';

export async function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) return {};
  return {
    title: `${service.title} — SwiftSys`,
    description: service.shortDesc,
  };
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((s) => s.slug === slug);
  if (!service) notFound();

  const isCyan = service.color === 'cyan';
  const accent = isCyan ? '#00D4FF' : '#A78BFA';
  const accentBg = isCyan ? 'rgba(0,212,255,0.08)' : 'rgba(123,47,255,0.09)';
  const accentBorder = isCyan ? 'rgba(0,212,255,0.2)' : 'rgba(123,47,255,0.25)';

  return (
    <>
      <style>{`
        .sp-wrap { max-width:1100px;margin:0 auto;padding:0 2rem; }
        .sp-section { padding:6rem 0; }
        .sp-section-alt { padding:6rem 0;background:rgba(255,255,255,0.01);border-top:1px solid rgba(255,255,255,0.07);border-bottom:1px solid rgba(255,255,255,0.07); }
        .sp-eyebrow { font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:2px;display:block;margin-bottom:0.8rem; }
        .sp-h1 { font-size:clamp(2.2rem,4.5vw,3.8rem);font-weight:700;line-height:1.08;letter-spacing:-1.5px;margin-bottom:1.2rem;font-family:var(--font-space,system-ui); }
        .sp-h2 { font-size:clamp(1.7rem,3vw,2.4rem);font-weight:700;line-height:1.12;letter-spacing:-1px;margin-bottom:0.85rem;font-family:var(--font-space,system-ui); }
        .sp-h3 { font-size:1.05rem;font-weight:600;margin-bottom:0.5rem;font-family:var(--font-space,system-ui);color:#fff; }
        .sp-p { font-size:0.92rem;color:#8892A4;line-height:1.72; }
        .sp-breadcrumb { display:flex;align-items:center;gap:0.5rem;font-size:0.85rem;color:#55627A;margin-bottom:2.5rem;flex-wrap:wrap; }
        .sp-breadcrumb a { color:#55627A;text-decoration:none;transition:color 0.2s; }
        .sp-breadcrumb a:hover { color:#fff; }
        .sp-hero { min-height:75vh;display:flex;align-items:center;padding:8rem 2rem 5rem;position:relative;overflow:hidden; }
        .sp-hero-orb { position:absolute;border-radius:50%;pointer-events:none; }
        .sp-hero-grid { display:grid;grid-template-columns:1fr 1fr;gap:4rem;align-items:center; }
        .sp-stats-grid { display:grid;grid-template-columns:1fr 1fr;gap:1rem; }
        .sp-stat-card { background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:16px;padding:1.75rem;text-align:center; }
        .sp-stat-num { font-size:2.2rem;font-weight:700;line-height:1;margin-bottom:0.3rem;display:block;font-family:var(--font-space,system-ui);background:linear-gradient(135deg,#00D4FF,#7B2FFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent; }
        .sp-stat-lbl { font-size:0.72rem;color:#55627A;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;display:block; }
        .sp-btn-row { display:flex;gap:1rem;flex-wrap:wrap;margin-top:2rem; }
        .sp-btn-primary { display:inline-flex;align-items:center;gap:0.4rem;padding:0.88rem 2rem;border-radius:8px;font-size:0.9rem;font-weight:700;text-decoration:none;background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000;transition:transform 0.25s,box-shadow 0.25s;border:none;font-family:inherit;cursor:pointer; }
        .sp-btn-primary:hover { transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,212,255,0.28); }
        .sp-btn-outline { display:inline-flex;align-items:center;gap:0.4rem;padding:0.88rem 2rem;border-radius:8px;font-size:0.9rem;font-weight:500;text-decoration:none;background:transparent;color:#D8E0EE;border:1px solid rgba(255,255,255,0.14);transition:transform 0.25s,border-color 0.25s,background 0.25s;font-family:inherit;cursor:pointer; }
        .sp-btn-outline:hover { transform:translateY(-3px);border-color:#00D4FF;background:rgba(0,212,255,0.04); }
        .sp-feat-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-top:3rem; }
        .sp-feat-card { background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:14px;padding:1.75rem;transition:border-color 0.3s,transform 0.3s; }
        .sp-feat-card:hover { transform:translateY(-4px); }
        .sp-feat-dot { width:32px;height:32px;border-radius:8px;display:flex;align-items:center;justify-content:center;margin-bottom:1rem; }
        .sp-feat-dot-inner { width:10px;height:10px;border-radius:50%; }
        .sp-proc-grid { display:grid;grid-template-columns:repeat(4,1fr);border:1px solid rgba(255,255,255,0.07);border-radius:20px;overflow:hidden;margin-top:3rem; }
        .sp-proc-step { padding:2rem 1.75rem;border-right:1px solid rgba(255,255,255,0.07);transition:background 0.3s; }
        .sp-proc-step:last-child { border-right:none; }
        .sp-proc-step:hover { background:rgba(0,212,255,0.02); }
        .sp-proc-num { font-size:0.7rem;font-weight:700;letter-spacing:2px;text-transform:uppercase;margin-bottom:1rem;display:block; }
        .sp-proc-title { font-size:0.97rem;font-weight:600;color:#fff;margin-bottom:0.45rem;font-family:var(--font-space,system-ui); }
        .sp-proc-desc { font-size:0.82rem;color:#8892A4;line-height:1.65; }
        .sp-tech-wrap { display:flex;flex-wrap:wrap;gap:0.75rem;margin-top:2rem; }
        .sp-tech-tag { background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:0.4rem 1rem;font-size:0.85rem;color:#D8E0EE;font-family:monospace; }
        .sp-samples-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-top:2rem; }
        .sp-sample-placeholder { background:rgba(255,255,255,0.02);border:1px dashed rgba(255,255,255,0.1);border-radius:16px;aspect-ratio:16/9;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.5rem; }
        .sp-cta-section { padding:6rem 2rem;text-align:center; }
        .sp-cta-h { font-size:clamp(2rem,4vw,3rem);font-weight:700;letter-spacing:-1.5px;margin-bottom:1rem;font-family:var(--font-space,system-ui); }
        .sp-grad { background:linear-gradient(135deg,#00D4FF,#7B2FFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent; }
        .sp-other-grid { display:flex;flex-wrap:wrap;gap:0.75rem; }
        .sp-other-link { display:flex;align-items:center;gap:0.5rem;padding:0.5rem 1rem;background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:10px;font-size:0.85rem;color:#8892A4;text-decoration:none;transition:all 0.2s; }
        .sp-other-link:hover { color:#fff;border-color:rgba(0,212,255,0.2); }
        .sp-server-grid { display:grid;grid-template-columns:1fr 1fr;gap:1.5rem;margin-top:2rem; }
        .sp-server-card { border-radius:20px;padding:2rem; }
        .sp-server-steps { list-style:none;display:flex;flex-direction:column;gap:0.6rem;margin-top:1rem; }
        .sp-server-step { display:flex;align-items:center;gap:0.75rem;font-size:0.85rem;color:#D8E0EE; }
        .sp-step-num { width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:0.7rem;font-weight:700;flex-shrink:0;background:rgba(0,212,255,0.12);color:#00D4FF; }
        .sp-note-box { border-radius:10px;padding:1rem 1.25rem;margin-top:1rem;font-size:0.82rem;color:#8892A4;line-height:1.65; }
        @media(max-width:960px){
          .sp-hero-grid { grid-template-columns:1fr;gap:3rem; }
          .sp-feat-grid { grid-template-columns:1fr 1fr; }
          .sp-proc-grid { grid-template-columns:1fr 1fr; }
          .sp-samples-grid { grid-template-columns:1fr 1fr; }
          .sp-server-grid { grid-template-columns:1fr; }
        }
        @media(max-width:600px){
          .sp-feat-grid { grid-template-columns:1fr; }
          .sp-proc-grid { grid-template-columns:1fr; }
          .sp-samples-grid { grid-template-columns:1fr; }
          .sp-stats-grid { grid-template-columns:1fr 1fr; }
          .sp-btn-row { flex-direction:column; }
          .sp-hero { padding:7rem 1.5rem 4rem; }
        }
      `}</style>

      {/* HERO */}
      <section className="sp-hero">
        <div className="sp-hero-orb" style={{ width: '600px', height: '600px', background: `radial-gradient(circle,${accentBg},transparent 70%)`, top: '-100px', left: '-180px' }} />
        <div className="sp-wrap" style={{ width: '100%', position: 'relative', zIndex: 2 }}>
          <div className="sp-breadcrumb">
            <Link href="/">Home</Link><span>/</span>
            <Link href="/#services">Services</Link><span>/</span>
            <span style={{ color: '#fff' }}>{service.title}</span>
          </div>
          <div className="sp-hero-grid">
            <div>
              <span className="sp-eyebrow" style={{ color: accent }}>{service.title}</span>
              <h1 className="sp-h1" style={{ color: '#fff' }}>{service.hero.title}</h1>
              <p className="sp-p" style={{ fontSize: '1.05rem' }}>{service.hero.subtitle}</p>
              <div className="sp-btn-row">
                <Link href="/#contact" className="sp-btn-primary">Get a Free Quote →</Link>
                <Link href="https://wa.me/923347646598" className="sp-btn-outline">💬 WhatsApp Us</Link>
              </div>
            </div>
            <div className="sp-stats-grid">
              {service.hero.stats.map(s => (
                <div key={s.label} className="sp-stat-card">
                  <span className="sp-stat-num">{s.value}</span>
                  <span className="sp-stat-lbl">{s.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section className="sp-section-alt">
        <div className="sp-wrap">
          <span className="sp-eyebrow" style={{ color: accent }}>What's Included</span>
          <h2 className="sp-h2" style={{ color: '#fff' }}>Everything You Need</h2>
          <div className="sp-feat-grid">
            {service.features.map(f => (
              <div key={f.title} className="sp-feat-card" style={{ borderColor: accentBorder }}>
                <div className="sp-feat-dot" style={{ background: accentBg }}>
                  <div className="sp-feat-dot-inner" style={{ background: accent }} />
                </div>
                <div className="sp-h3">{f.title}</div>
                <p className="sp-p" style={{ fontSize: '0.85rem' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVER OPTIONS — only server-monitoring */}
      {'serverOptions' in service && service.serverOptions && (
        <section className="sp-section">
          <div className="sp-wrap">
            <span className="sp-eyebrow" style={{ color: accent }}>Deployment Options</span>
            <h2 className="sp-h2" style={{ color: '#fff' }}>Your Server or Ours</h2>
            <div className="sp-server-grid">
              <div className="sp-server-card" style={{ background: 'rgba(255,255,255,0.03)', border: `1px solid ${accentBorder}` }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>🖥️</div>
                <div className="sp-h3">{service.serverOptions.clientServer.title}</div>
                <p className="sp-p" style={{ fontSize: '0.85rem', marginBottom: '0.5rem' }}>{service.serverOptions.clientServer.desc}</p>
                <ul className="sp-server-steps">
                  {service.serverOptions.clientServer.steps.map((step, i) => (
                    <li key={i} className="sp-server-step">
                      <span className="sp-step-num">{i + 1}</span>{step}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="sp-server-card" style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(123,47,255,0.2)' }}>
                <div style={{ fontSize: '2rem', marginBottom: '1rem' }}>☁️</div>
                <div className="sp-h3">{service.serverOptions.ourServer.title}</div>
                <p className="sp-p" style={{ fontSize: '0.85rem' }}>{service.serverOptions.ourServer.desc}</p>
                <div className="sp-note-box" style={{ background: 'rgba(123,47,255,0.08)', border: '1px solid rgba(123,47,255,0.15)' }}>
                  ℹ️ {service.serverOptions.ourServer.note}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* PROCESS */}
      <section className="sp-section">
        <div className="sp-wrap">
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span className="sp-eyebrow" style={{ color: accent }}>Our Process</span>
            <h2 className="sp-h2" style={{ color: '#fff' }}>How We Deliver This</h2>
          </div>
          <div className="sp-proc-grid">
            {service.process.map(p => (
              <div key={p.step} className="sp-proc-step">
                <span className="sp-proc-num" style={{ color: accent }}>{p.step}</span>
                <div className="sp-proc-title">{p.title}</div>
                <p className="sp-proc-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="sp-section-alt">
        <div className="sp-wrap">
          <span className="sp-eyebrow" style={{ color: accent }}>Tech Stack</span>
          <h2 className="sp-h2" style={{ color: '#fff' }}>Technologies We Use</h2>
          <div className="sp-tech-wrap">
            {service.techStack.map(t => (
              <span key={t} className="sp-tech-tag">{t}</span>
            ))}
          </div>
        </div>
      </section>

      {/* SAMPLES */}
      <section className="sp-section">
        <div className="sp-wrap">
          <span className="sp-eyebrow" style={{ color: accent }}>Our Work</span>
          <h2 className="sp-h2" style={{ color: '#fff' }}>{service.title} Samples</h2>
          <p className="sp-p">Portfolio samples coming soon. Contact us to see relevant case studies.</p>
          <div className="sp-samples-grid">
            {[1, 2, 3].map(i => (
              <div key={i} className="sp-sample-placeholder">
                <span style={{ fontSize: '2rem' }}>🖼️</span>
                <span style={{ fontSize: '0.78rem', color: '#4A5568' }}>Sample {i} — Coming Soon</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="sp-cta-section" style={{ background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div style={{ maxWidth: '700px', margin: '0 auto' }}>
          <h2 className="sp-cta-h">
            Ready to Get Started<br />
            <span className="sp-grad">with {service.title}?</span>
          </h2>
          <p className="sp-p" style={{ marginBottom: '2rem', fontSize: '1rem' }}>
            Book a free 30-minute discovery call. No commitment, no sales pitch — just honest advice.
          </p>
          <div className="sp-btn-row" style={{ justifyContent: 'center' }}>
            <Link href="/#contact" className="sp-btn-primary">Get a Free Quote →</Link>
            <Link href="https://wa.me/923347646598" className="sp-btn-outline">💬 WhatsApp Us</Link>
          </div>
        </div>
      </section>

      {/* OTHER SERVICES */}
      <section style={{ padding: '3rem 0', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <div className="sp-wrap">
          <h3 style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: '1.25rem', fontFamily: 'var(--font-space,system-ui)' }}>
            Explore Other Services
          </h3>
          <div className="sp-other-grid">
            {services.filter(s => s.slug !== slug).map(s => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="sp-other-link">
                <span>{s.icon}</span>{s.title}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}