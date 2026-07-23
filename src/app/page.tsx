import Link from 'next/link';
import { services } from '@/lib/services';

const S = {
  // Layout
  wrap: { maxWidth: '1100px', margin: '0 auto', padding: '0 2rem' } as React.CSSProperties,
  section: { padding: '6rem 0' } as React.CSSProperties,
  sectionAlt: { padding: '6rem 0', background: 'rgba(255,255,255,0.01)', borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' } as React.CSSProperties,

  // Text
  eyebrow: { fontSize: '0.72rem', fontWeight: 700, color: '#00D4FF', textTransform: 'uppercase' as const, letterSpacing: '2px', display: 'block', marginBottom: '0.8rem' },
  h1: { fontSize: 'clamp(2.8rem,6vw,5rem)', fontWeight: 700, lineHeight: 1.05, letterSpacing: '-2px', marginBottom: '1.5rem', fontFamily: 'var(--font-space,system-ui)' } as React.CSSProperties,
  h2: { fontSize: 'clamp(1.9rem,3.5vw,2.8rem)', fontWeight: 700, lineHeight: 1.12, letterSpacing: '-1.2px', marginBottom: '0.85rem', fontFamily: 'var(--font-space,system-ui)' } as React.CSSProperties,
  h3: { fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.6rem', fontFamily: 'var(--font-space,system-ui)' } as React.CSSProperties,
  h4: { fontSize: '0.95rem', fontWeight: 600, marginBottom: '0.4rem', fontFamily: 'var(--font-space,system-ui)' } as React.CSSProperties,
  p: { fontSize: '0.9rem', color: '#8892A4', lineHeight: 1.72 } as React.CSSProperties,
  gradText: { background: 'linear-gradient(135deg,#00D4FF 0%,#A855F7 50%,#7B2FFF 100%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' } as React.CSSProperties,
};

export default function Home() {
  return (
    <>
      <style>{`
        .hero-section { min-height:100vh;display:flex;align-items:center;justify-content:center;text-align:center;padding:8rem 2rem 5rem;position:relative;overflow:hidden; }
        .hero-orb1 { position:absolute;width:600px;height:600px;border-radius:50%;background:radial-gradient(circle,rgba(0,212,255,0.06),transparent 70%);top:-100px;left:-180px;pointer-events:none; }
        .hero-orb2 { position:absolute;width:480px;height:480px;border-radius:50%;background:radial-gradient(circle,rgba(123,47,255,0.07),transparent 70%);bottom:-80px;right:-140px;pointer-events:none; }
        .hero-badge { display:inline-flex;align-items:center;gap:0.5rem;padding:0.38rem 1rem;border-radius:100px;font-size:0.72rem;font-weight:700;color:#00D4FF;background:rgba(0,212,255,0.07);border:1px solid rgba(0,212,255,0.2);text-transform:uppercase;letter-spacing:1px;margin-bottom:1.8rem; }
        .badge-dot { width:6px;height:6px;border-radius:50%;background:#00D4FF;animation:bpulse 1.8s infinite;display:inline-block; }
        @keyframes bpulse{0%,100%{opacity:1;transform:scale(1)}50%{opacity:0.2;transform:scale(0.55)}}
        .stats-bar { display:flex;justify-content:center;flex-wrap:wrap;margin-top:4.5rem;padding-top:3.5rem;border-top:1px solid rgba(255,255,255,0.07); }
        .stat-item { text-align:center;padding:0 2.5rem;border-right:1px solid rgba(255,255,255,0.07); }
        .stat-item:last-child { border-right:none; }
        .stat-num { font-size:2.4rem;font-weight:700;background:linear-gradient(135deg,#00D4FF,#7B2FFF);-webkit-background-clip:text;-webkit-text-fill-color:transparent;line-height:1;margin-bottom:0.25rem;display:block;font-family:var(--font-space,system-ui); }
        .stat-lbl { font-size:0.72rem;color:#4A5568;text-transform:uppercase;letter-spacing:0.8px;font-weight:600;display:block; }
        .btn-primary { display:inline-flex;align-items:center;gap:0.4rem;padding:0.9rem 2rem;border-radius:8px;font-size:0.92rem;font-weight:700;cursor:pointer;text-decoration:none;transition:transform 0.25s,box-shadow 0.25s;border:none;font-family:inherit;background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000; }
        .btn-primary:hover { transform:translateY(-3px);box-shadow:0 12px 40px rgba(0,212,255,0.28); }
        .btn-outline { display:inline-flex;align-items:center;gap:0.4rem;padding:0.9rem 2rem;border-radius:8px;font-size:0.92rem;font-weight:500;cursor:pointer;text-decoration:none;transition:transform 0.25s,border-color 0.25s,background 0.25s;font-family:inherit;background:transparent;color:#D8E0EE;border:1px solid rgba(255,255,255,0.14); }
        .btn-outline:hover { transform:translateY(-3px);border-color:#00D4FF;background:rgba(0,212,255,0.04); }
        .btn-row { display:flex;gap:1rem;justify-content:center;flex-wrap:wrap; }
        .svc-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1.4rem;margin-top:3.5rem; }
        .svc-card { background:rgba(255,255,255,0.03);border:1px solid rgba(0,212,255,0.11);border-radius:20px;padding:2rem;display:flex;flex-direction:column;gap:1rem;text-decoration:none;color:#fff;position:relative;overflow:hidden;transition:transform 0.3s,border-color 0.3s,box-shadow 0.3s; }
        .svc-card:hover { transform:translateY(-8px);border-color:rgba(0,212,255,0.3);box-shadow:0 24px 60px rgba(0,212,255,0.07); }
        .svc-card::before { content:'';position:absolute;top:0;left:50%;transform:translateX(-50%);width:60%;height:1px;background:linear-gradient(90deg,transparent,#00D4FF,transparent);opacity:0;transition:opacity 0.3s; }
        .svc-card:hover::before { opacity:1; }
        .svc-icon { font-size:2rem; }
        .svc-title { font-size:1.05rem;font-weight:600;color:#fff;font-family:var(--font-space,system-ui); }
        .svc-desc { font-size:0.85rem;color:#8892A4;line-height:1.65;flex:1; }
        .svc-more { font-size:0.8rem;color:#55627A;font-weight:500;margin-top:auto;transition:color 0.2s; }
        .svc-card:hover .svc-more { color:#00D4FF; }
        .proc-grid { display:grid;grid-template-columns:repeat(4,1fr);border:1px solid rgba(255,255,255,0.07);border-radius:20px;overflow:hidden;margin-top:3.5rem; }
        .proc-step { padding:2rem 1.75rem;border-right:1px solid rgba(255,255,255,0.07);transition:background 0.3s; }
        .proc-step:last-child { border-right:none; }
        .proc-step:hover { background:rgba(0,212,255,0.02); }
        .proc-num { font-size:0.7rem;font-weight:700;color:#00D4FF;letter-spacing:2px;text-transform:uppercase;margin-bottom:1rem;display:block; }
        .proc-icon { font-size:1.6rem;margin-bottom:0.9rem;display:block; }
        .proc-title { font-size:0.97rem;font-weight:600;color:#fff;margin-bottom:0.45rem;font-family:var(--font-space,system-ui); }
        .proc-desc { font-size:0.82rem;color:#8892A4;line-height:1.65; }
        .why-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1.2rem;margin-top:3.5rem; }
        .why-card { background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.06);border-radius:14px;padding:1.75rem;transition:border-color 0.3s,transform 0.3s; }
        .why-card:hover { border-color:rgba(123,47,255,0.25);transform:translateY(-4px); }
        .why-icon { font-size:1.4rem;margin-bottom:0.85rem;display:block; }
        .why-title { font-size:0.93rem;font-weight:600;color:#fff;margin-bottom:0.4rem;font-family:var(--font-space,system-ui); }
        .why-desc { font-size:0.82rem;color:#8892A4;line-height:1.62; }
        .pricing-grid { display:grid;grid-template-columns:repeat(3,1fr);gap:1.5rem;align-items:start;margin-top:3.5rem; }
        .plan { background:rgba(255,255,255,0.03);border:1px solid rgba(255,255,255,0.07);border-radius:20px;padding:2.2rem;display:flex;flex-direction:column;transition:transform 0.3s,box-shadow 0.3s;position:relative; }
        .plan:hover { transform:translateY(-6px); }
        .plan.popular { background:linear-gradient(135deg,rgba(0,212,255,0.05),rgba(123,47,255,0.07));border-color:rgba(0,212,255,0.25);transform:scale(1.03); }
        .plan.popular:hover { transform:scale(1.03) translateY(-6px);box-shadow:0 24px 60px rgba(0,212,255,0.12); }
        .popular-badge { position:absolute;top:-13px;left:50%;transform:translateX(-50%);background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000;font-size:0.7rem;font-weight:700;padding:0.28rem 1rem;border-radius:100px;white-space:nowrap; }
        .plan-name { font-size:0.72rem;font-weight:700;text-transform:uppercase;letter-spacing:1.5px;color:#8892A4;margin-bottom:0.6rem;display:block; }
        .plan-price { font-size:3rem;font-weight:700;color:#fff;letter-spacing:-2px;line-height:1;font-family:var(--font-space,system-ui); }
        .plan-period { font-size:0.9rem;color:#8892A4; }
        .plan-desc { font-size:0.85rem;color:#8892A4;line-height:1.65;margin:1rem 0;padding-bottom:1rem;border-bottom:1px solid rgba(255,255,255,0.06); }
        .plan-features { list-style:none;display:flex;flex-direction:column;gap:0.65rem;flex:1;margin-bottom:1.5rem; }
        .plan-feat { display:flex;align-items:flex-start;gap:0.6rem;font-size:0.85rem;color:#D8E0EE; }
        .plan-no { color:#4A5568; }
        .feat-check { width:16px;height:16px;border-radius:50%;background:rgba(0,212,255,0.12);color:#00D4FF;font-size:0.65rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px; }
        .feat-cross { width:16px;height:16px;border-radius:50%;background:rgba(255,255,255,0.04);color:#4A5568;font-size:0.65rem;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-top:2px; }
        .plan-btn { display:block;text-align:center;padding:0.88rem;border-radius:8px;font-weight:700;font-size:0.9rem;text-decoration:none;transition:transform 0.25s,box-shadow 0.25s; }
        .plan-btn.grad { background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000; }
        .plan-btn.grad:hover { transform:translateY(-2px);box-shadow:0 10px 35px rgba(0,212,255,0.28); }
        .plan-btn.out { border:1px solid rgba(255,255,255,0.15);color:#fff; }
        .plan-btn.out:hover { border-color:#00D4FF;background:rgba(0,212,255,0.05);transform:translateY(-2px); }
        .plan-note { font-size:0.75rem;text-align:center;color:#4A5568;margin-top:0.75rem; }
        .contact-grid { display:grid;grid-template-columns:1fr 1fr;gap:5rem;align-items:start; }
        .contact-method { display:flex;align-items:center;gap:1rem;padding:1rem 1.2rem;background:rgba(255,255,255,0.025);border:1px solid rgba(255,255,255,0.07);border-radius:14px;margin-bottom:0.75rem;text-decoration:none;transition:border-color 0.3s,background 0.3s; }
        .contact-method:hover { border-color:rgba(0,212,255,0.25);background:rgba(0,212,255,0.04); }
        .cm-icon { width:40px;height:40px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:1.1rem;flex-shrink:0; }
        .cm-label { font-size:0.7rem;color:#8892A4;text-transform:uppercase;letter-spacing:0.5px;font-weight:700;display:block;margin-bottom:0.1rem; }
        .cm-val { font-size:0.92rem;color:#fff;font-weight:500;display:block; }
        .form-group { display:flex;flex-direction:column;gap:0.45rem;margin-bottom:0.9rem; }
        .form-row { display:grid;grid-template-columns:1fr 1fr;gap:1rem; }
        .form-label { font-size:0.73rem;color:#8892A4;font-weight:700;text-transform:uppercase;letter-spacing:0.5px; }
        .form-input { background:rgba(255,255,255,0.04);border:1px solid rgba(255,255,255,0.1);border-radius:8px;padding:0.8rem 1rem;color:#fff;font-size:0.9rem;font-family:inherit;outline:none;width:100%;transition:border-color 0.2s,background 0.2s; }
        .form-input:focus { border-color:#00D4FF;background:rgba(0,212,255,0.04); }
        .form-input::placeholder { color:#4A5568; }
        .form-select option { background:#0D1626;color:#fff; }
        .form-btn { background:linear-gradient(135deg,#00D4FF,#7B2FFF);color:#000;font-weight:700;font-size:0.92rem;padding:0.9rem;border-radius:8px;border:none;cursor:pointer;font-family:inherit;width:100%;transition:transform 0.25s,box-shadow 0.25s;margin-top:0.5rem; }
        .form-btn:hover { transform:translateY(-2px);box-shadow:0 10px 36px rgba(0,212,255,0.25); }
        .pricing-note { margin-top:2rem;padding:1.25rem 1.5rem;background:rgba(255,255,255,0.02);border:1px solid rgba(255,255,255,0.06);border-radius:12px;text-align:center;font-size:0.88rem;color:#8892A4; }
        .pricing-note a { color:#00D4FF;text-decoration:none;font-weight:600; }
        @media(max-width:960px){
          .svc-grid { grid-template-columns:1fr 1fr; }
          .proc-grid { grid-template-columns:1fr 1fr; }
          .why-grid { grid-template-columns:1fr 1fr; }
          .pricing-grid { grid-template-columns:1fr; }
          .plan.popular { transform:scale(1); }
          .contact-grid { grid-template-columns:1fr;gap:3rem; }
        }
        @media(max-width:600px){
          .svc-grid { grid-template-columns:1fr; }
          .proc-grid { grid-template-columns:1fr; }
          .why-grid { grid-template-columns:1fr; }
          .form-row { grid-template-columns:1fr; }
          .stats-bar { flex-direction:column;align-items:center; }
          .stat-item { border-right:none;border-bottom:1px solid rgba(255,255,255,0.07);padding:1.2rem 2rem;width:100%;text-align:center; }
          .stat-item:last-child { border-bottom:none; }
          .btn-row { flex-direction:column;align-items:center; }
        }
      `}</style>

      {/* HERO */}
      <section className="hero-section">
        <div className="hero-orb1" /><div className="hero-orb2" />
        <div style={{ position: 'relative', zIndex: 2, maxWidth: '900px', margin: '0 auto' }}>
          <div className="hero-badge"><span className="badge-dot" />Global Digital Agency</div>
          <h1 style={S.h1}>
            Your Business Deserves<br />
            <span style={S.gradText}>A Digital Edge.</span>
          </h1>
          <p style={{ ...S.p, fontSize: '1.08rem', maxWidth: '560px', margin: '0 auto 2.6rem' }}>
            Most businesses lose customers every day — no website, no automation, no digital presence.
            SwiftSys fixes that with websites, AI chatbots, SaaS platforms, and dashboards that generate real results.
          </p>
          <div className="btn-row">
            <Link href="#contact" className="btn-primary">Start Your Project →</Link>
            <Link href="#services" className="btn-outline">Explore Services ↓</Link>
          </div>
          <div className="stats-bar">
            {[
              { num: '50+', lbl: 'Projects Delivered' },
              { num: '30+', lbl: 'Happy Clients' },
              { num: '98%', lbl: 'Client Satisfaction' },
              { num: '24/7', lbl: 'Support Available' },
            ].map(s => (
              <div key={s.lbl} className="stat-item">
                <span className="stat-num">{s.num}</span>
                <span className="stat-lbl">{s.lbl}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" style={S.section}>
        <div style={S.wrap}>
          <span style={S.eyebrow}>What We Build</span>
          <h2 style={S.h2}>14 Services.<br />One Trusted Team.</h2>
          <p style={{ ...S.p, maxWidth: '520px' }}>From your first website to a full AI-powered SaaS platform — SwiftSys builds every layer of your digital presence, end to end.</p>
          <div className="svc-grid">
            {services.map(s => (
              <Link key={s.slug} href={`/services/${s.slug}`} className="svc-card">
                <span className="svc-icon">{s.icon}</span>
                <div className="svc-title">{s.title}</div>
                <div className="svc-desc">{s.shortDesc}</div>
                <div className="svc-more">Learn more →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section id="process" style={S.sectionAlt}>
        <div style={S.wrap}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={S.eyebrow}>How We Work</span>
            <h2 style={S.h2}>How We Deliver</h2>
            <p style={{ ...S.p, maxWidth: '440px', margin: '0 auto' }}>Transparent process, fixed pricing, zero surprises — delivered on time, every time.</p>
          </div>
          <div className="proc-grid">
            {[
              { num: '01', icon: '🎯', title: 'Discovery Call', desc: 'Free 30-minute call — we learn your business, goals, and what success looks like.' },
              { num: '02', icon: '📋', title: 'Proposal & Plan', desc: 'Detailed scope, timeline, and fixed-price quote within 48 hours. No vague estimates.' },
              { num: '03', icon: '⚙️', title: 'Design & Build', desc: 'Agile sprints with weekly live demos — you see real progress every week.' },
              { num: '04', icon: '🚀', title: 'Launch & Support', desc: 'Production deployment, documentation, training, and monthly support plans.' },
            ].map(p => (
              <div key={p.num} className="proc-step">
                <span className="proc-num">{p.num}</span>
                <span className="proc-icon">{p.icon}</span>
                <div className="proc-title">{p.title}</div>
                <p className="proc-desc">{p.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY US */}
      <section id="why" style={S.section}>
        <div style={S.wrap}>
          <span style={{ ...S.eyebrow, color: '#A78BFA' }}>Why SwiftSys</span>
          <h2 style={S.h2}>Why Businesses Choose SwiftSys</h2>
          <p style={{ ...S.p, maxWidth: '500px' }}>There are hundreds of agencies. Here is why our clients stick with us — and refer us to others.</p>
          <div className="why-grid">
            {[
              { icon: '⚡', title: 'Fast, Predictable Delivery', desc: 'Most projects go live in 2–4 weeks. Proven frameworks, tight sprints, no delays.' },
              { icon: '🔒', title: 'Enterprise-Grade Security', desc: 'JWT, encryption, rate limiting, and OWASP-compliant code — built in from day one.' },
              { icon: '🌍', title: 'Built for Your Market', desc: 'Stripe, PayPal, Wise, multi-language, regional compliance — we build for your actual market.' },
              { icon: '📱', title: 'Mobile-First, Always', desc: '60%+ of global web traffic is mobile. Every product is designed mobile-first.' },
              { icon: '🔁', title: "We Don't Disappear", desc: 'Monthly support plans, bug fixes, feature additions, and direct WhatsApp line to our team.' },
              { icon: '📈', title: 'Built to Scale', desc: 'Proper indexing, caching, queue-based processing — handles 100 or 100,000 users.' },
            ].map(w => (
              <div key={w.title} className="why-card">
                <span className="why-icon">{w.icon}</span>
                <div className="why-title">{w.title}</div>
                <p className="why-desc">{w.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={S.sectionAlt}>
        <div style={S.wrap}>
          <div style={{ textAlign: 'center', marginBottom: '1rem' }}>
            <span style={S.eyebrow}>Transparent Pricing</span>
            <h2 style={S.h2}>Simple Plans. No Hidden Fees.</h2>
            <p style={{ ...S.p, maxWidth: '480px', margin: '0 auto' }}>Every plan includes full source code ownership, deployment, and 30 days of free support after launch.</p>
          </div>
          <div className="pricing-grid">
            {[
              {
                name: 'Starter', price: '50', period: '/mo', popular: false,
                desc: 'For small businesses that need a professional online presence fast.',
                yes: ['Custom 5-page website', 'Mobile-first responsive design', 'SEO setup & Google indexing', 'Contact form with email alerts', 'Google Maps integration', '2 rounds of revisions', 'Delivered in 2 weeks', 'Email support'],
                no: ['WhatsApp AI chatbot', 'Business dashboard', 'SaaS / AI agents'],
                btn: 'out', cta: 'Get Started', note: '$25/mo after for hosting & support'
              },
              {
                name: 'Growth', price: '80', period: '/mo', popular: true,
                desc: 'For businesses that want to automate, capture leads, and track performance.',
                yes: ['Everything in Starter', 'Advanced website (unlimited pages)', 'E-commerce / booking system', 'WhatsApp AI chatbot', 'Lead capture & CRM integration', 'Business analytics dashboard', '5 rounds of revisions', 'Delivered in 3 weeks', 'WhatsApp + Email support'],
                no: ['Custom SaaS platform', 'Document Intelligence'],
                btn: 'grad', cta: 'Get Started', note: '$40/mo after for hosting & support'
              },
              {
                name: 'Enterprise', price: 'Custom', period: '', popular: false,
                desc: 'For companies that need complete digital transformation.',
                yes: ['Everything in Growth', 'Custom SaaS platform (multi-tenant)', 'AI agents & workflow automation', 'Document Intelligence system', 'Custom KPI dashboards', 'White-label option', 'Unlimited revisions', 'Custom timeline', 'Dedicated account manager', 'Priority 24/7 support', 'SLA guarantee'],
                no: [],
                btn: 'out', cta: 'Talk to Us', note: 'Pricing based on project scope'
              },
            ].map(p => (
              <div key={p.name} className={`plan${p.popular ? ' popular' : ''}`}>
                {p.popular && <div className="popular-badge">MOST POPULAR</div>}
                <span className="plan-name">{p.name}</span>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', marginBottom: '4px' }}>
                  {p.price !== 'Custom' && <span style={{ fontSize: '1.3rem', fontWeight: 600, color: '#fff' }}>$</span>}
                  <span className="plan-price">{p.price}</span>
                  <span className="plan-period">{p.period}</span>
                </div>
                <p className="plan-desc">{p.desc}</p>
                <ul className="plan-features">
                  {p.yes.map(f => (
                    <li key={f} className="plan-feat">
                      <span className="feat-check">✓</span>{f}
                    </li>
                  ))}
                  {p.no.map(f => (
                    <li key={f} className="plan-feat plan-no">
                      <span className="feat-cross">✕</span>{f}
                    </li>
                  ))}
                </ul>
                <Link href="#contact" className={`plan-btn ${p.btn}`}>{p.cta} →</Link>
                <p className="plan-note">{p.note}</p>
              </div>
            ))}
          </div>
          <div className="pricing-note">
            Not sure which plan is right for you?{' '}
            Book a free 30-minute consultation.{' '}
            <Link href="#contact">Let us talk →</Link>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" style={S.section}>
        <div style={S.wrap}>
          <div className="contact-grid">
            <div>
              <span style={S.eyebrow}>Get in Touch</span>
              <h2 style={S.h2}>Let us Build Your<br />Digital Future.</h2>
              <p style={{ ...S.p, marginBottom: '2rem' }}>
                Tell us what you need — a simple website or a full AI-powered SaaS platform.
                We will respond with honest advice within 24 hours. No sales pitch, no pressure.
              </p>
              {[
                { icon: '💬', label: 'WhatsApp', val: '+92-334-7646598', href: 'https://wa.me/923347646598', bg: 'rgba(37,211,102,0.12)' },
                { icon: '✉️', label: 'Email Us', val: 'swiftsys.ai@gmail.com', href: 'mailto:swiftsys.ai@gmail.com', bg: 'rgba(0,212,255,0.10)' },
                { icon: '🕐', label: 'Response Time', val: 'Within 24 hours', href: null, bg: 'rgba(123,47,255,0.12)' },
              ].map(c => (
                <a key={c.label} href={c.href || '#'} className="contact-method" style={{ cursor: c.href ? 'pointer' : 'default' }}>
                  <div className="cm-icon" style={{ background: c.bg }}>{c.icon}</div>
                  <div>
                    <span className="cm-label">{c.label}</span>
                    <span className="cm-val">{c.val}</span>
                  </div>
                </a>
              ))}
            </div>
            <form action="https://formspree.io/f/mrenekeq" method="POST">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Your Name *</label>
                  <input name="name" type="text" required placeholder="John Smith" className="form-input" />
                </div>
                <div className="form-group">
                  <label className="form-label">Phone</label>
                  <input name="phone" type="tel" placeholder="+1 555 000 0000" className="form-input" />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">Email Address *</label>
                <input name="email" type="email" required placeholder="you@company.com" className="form-input" />
              </div>
              <div className="form-group">
                <label className="form-label">Service Needed</label>
                <select name="service" className="form-input form-select">
                  <option value="">Select a service...</option>
                  {services.map(s => <option key={s.slug} value={s.title}>{s.title}</option>)}
                  <option value="Multiple Services">Multiple Services</option>
                  <option value="Not Sure Yet">Not Sure Yet</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Project Details</label>
                <textarea name="message" rows={4} placeholder="Describe your project, budget, timeline..." className="form-input" style={{ resize: 'vertical' }} />
              </div>
              <input type="hidden" name="_subject" value="New SwiftSys inquiry" />
              <button type="submit" className="form-btn">Send Message →</button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}