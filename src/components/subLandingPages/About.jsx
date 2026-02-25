import { useState, useEffect, useRef } from "react";
import "./About.css";
import LandingHero from "./LandingHero";
import { LandingHeader } from "./LandingHeader";
import Footer from "../../consulting-section/components/Footer";

// ─── Scroll animation hook ───────────────────────────────────────
function useInView(threshold = 0.12) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(
      ([e]) => { if (e.isIntersecting) { setInView(true); obs.disconnect(); } },
      { threshold }
    );
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [threshold]);
  return [ref, inView];
}

// ─── Animated counter hook ───────────────────────────────────────
function useCounter(target, active) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    if (!active) return;
    let cur = 0;
    const step = target / (1800 / 16);
    const t = setInterval(() => {
      cur += step;
      if (cur >= target) { setCount(target); clearInterval(t); }
      else setCount(Math.floor(cur));
    }, 16);
    return () => clearInterval(t);
  }, [active, target]);
  return count;
}

function SectionTag({ eyebrow, title }) {
  return (
    <div className="dna-tag">
      <span className="dna-eyebrow">{eyebrow}</span>
      <h2 className="dna-section-title">{title}</h2>
    </div>
  );
}

function StatBox({ value, suffix = "+", label, active }) {
  const count = useCounter(value, active);
  return (
    <div className="dna-stat">
      <span className="dna-stat-num">{count}{suffix}</span>
      <span className="dna-stat-label">{label}</span>
    </div>
  );
}

// ─── NAVBAR ──────────────────────────────────────────────────────
const navLinks = ["Home", "About", "Programs", "Members", "Magazine", "Contact"];

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);
  return (
    <header className={`dna-nav-wrap ${scrolled ? "scrolled" : ""}`}>
      <div className="dna-nav-inner">
        <a href="/" className="dna-logo">
          <span className="dna-logo-dna">DNA</span>
          <span className="dna-logo-dot">.</span>
          <span className="dna-logo-mba">MBA</span>
        </a>
        <button className={`dna-hamburger ${open ? "open" : ""}`} onClick={() => setOpen(!open)} aria-label="menu">
          <span /><span /><span />
        </button>
        <nav className={`dna-nav-links ${open ? "show" : ""}`}>
          {navLinks.map((l) => (
            <a key={l} href="#" className={`dna-nav-link ${l === "About" ? "active" : ""}`}>{l}</a>
          ))}
          <a href="#" className="dna-nav-cta">Join DNA</a>
        </nav>
      </div>
    </header>
  );
}

// ─── HERO BANNER ─────────────────────────────────────────────────
function HeroBanner() {
  return (
    <section className="dna-hero">
      <div className="dna-hero-bg">
        <img src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=1600&q=90" alt="" className="dna-hero-bgimg" />
        <div className="dna-hero-overlay" />
        <div className="dna-hero-pattern" />
      </div>
      <div className="dna-container">
        <div className="dna-hero-content">
          <div className="dna-hero-badge"><i className="fa-solid fa-dna" /> Healthcare Leadership Ecosystem</div>
          <h1 className="dna-hero-h1">About <span className="dna-accent">DNA.MBA</span></h1>
          <p className="dna-hero-sub">
            Doctors Network Alliance — Uniting medical professionals, institutions, and industry partners
            within a trusted, benchmark-driven collaborative framework.
          </p>
          <div className="dna-breadcrumb">
            <span>Home</span><i className="fa-solid fa-chevron-right" /><span className="dna-bc-active">About</span>
          </div>
        </div>
      </div>
      <div className="dna-hero-curve" />
    </section>
  );
}

// ─── ABOUT DNA ───────────────────────────────────────────────────
function AboutDNA() {
  const [ref, inView] = useInView();
  return (
    <section className="dna-about" ref={ref}>
      <div className="dna-container">
        <div className="dna-about-grid">
          <div className={`dna-about-imgs ${inView ? "dna-visible" : ""}`}>
            <div className="dna-img-main">
              <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=700&q=85" alt="Medical collaboration" />
            </div>
            <div className="dna-img-secondary">
              <img src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&q=85" alt="Healthcare leadership" />
            </div>
            <div className="dna-img-accent-badge">
              <i className="fa-solid fa-dna" />
              <span>Future-Ready</span>
              <strong>Healthcare Alliance</strong>
            </div>
          </div>
          <div className={`dna-about-content ${inView ? "dna-visible-right" : ""}`}>
            <SectionTag eyebrow="Who We Are" title="Doctors Network Alliance" />
            <p className="dna-lead">
              DNA.MBA is a <strong>future-ready healthcare leadership ecosystem</strong> that unites medical professionals, institutions, and industry partners within a trusted, benchmark-driven collaborative framework.
            </p>
            <p className="dna-body">
              Built on the principles of excellence, ethical practice, and collective advancement, DNA.MBA enables healthcare leaders to move beyond isolated practice toward integrated collaboration and measurable impact.
            </p>
            <p className="dna-body">
              By bridging expertise with opportunity, the alliance fosters knowledge exchange, professional visibility, and institutional synergy — shaping a more credible, connected, and excellence-driven future for healthcare.
            </p>
            <div className="dna-pillars">
              {[
                { icon: "fa-solid fa-handshake", label: "Trust & Transparency" },
                { icon: "fa-solid fa-star-of-life", label: "Ethical Practice" },
                { icon: "fa-solid fa-chart-line", label: "Measurable Impact" },
                { icon: "fa-solid fa-network-wired", label: "Collective Advancement" },
              ].map((p) => (
                <div key={p.label} className="dna-pillar">
                  <i className={p.icon} /><span>{p.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── HOW IS DNA DIFFERENT ─────────────────────────────────────────
function HowDifferent() {
  const [ref, inView] = useInView(0.2);
  return (
    <section className="dna-diff" ref={ref}>
      <div className="dna-diff-bg" />
      <div className="dna-container">
        <div className={`dna-diff-header ${inView ? "dna-visible" : ""}`}>
          <SectionTag eyebrow="Our Distinction" title="How is DNA Different?" />
          <p className="dna-diff-intro">At DNA, transparency is not a policy — it is our principle.</p>
        </div>
        <div className="dna-diff-grid">
          <div className={`dna-diff-main-card ${inView ? "dna-visible" : ""}`}>
            <div className="dna-diff-icon-wrap"><i className="fa-solid fa-shield-halved" /></div>
            <h3>Complete Clarity &amp; Integrity</h3>
            <p>We operate with complete clarity and integrity in all our engagements. There are no hidden charges, no layered fee structures, and no unexpected costs attached to our events or programs.</p>
            <div className="dna-diff-quote">"True collaboration begins with transparency."</div>
          </div>
          <div className="dna-diff-features">
            {[
              { icon: "fa-solid fa-circle-check", title: "Single Annual Subscription", desc: "One fee grants seamless access to all scheduled programs and initiatives throughout the calendar year — no surprises, no add-ons." },
              { icon: "fa-solid fa-layer-group", title: "No Hidden Layers", desc: "No hidden charges, no layered fee structures, and no unexpected costs attached to our events or programs." },
              { icon: "fa-solid fa-handshake-simple", title: "Long-Term Partnership", desc: "Built on trust, simplicity, and long-term partnership — because real alliances are built to last, not to extract." },
            ].map((f, i) => (
              <div key={f.title} className={`dna-diff-card ${inView ? "dna-visible" : ""}`} style={{ transitionDelay: `${0.1 + i * 0.12}s` }}>
                <div className="dna-diff-card-icon"><i className={f.icon} /></div>
                <div><h4>{f.title}</h4><p>{f.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
        <div className={`dna-stats-strip ${inView ? "dna-visible" : ""}`}>
          <StatBox value={500} label="Members & Growing" active={inView} />
          <div className="dna-stat-divider" />
          <StatBox value={25} label="Partner Institutions" active={inView} />
          <div className="dna-stat-divider" />
          <StatBox value={50} label="Annual Programs" active={inView} />
          <div className="dna-stat-divider" />
          <StatBox value={12} label="States Represented" active={inView} />
        </div>
      </div>
    </section>
  );
}

// ─── FOUNDER'S MESSAGE ────────────────────────────────────────────
function FounderMessage() {
  const [ref, inView] = useInView(0.15);
  return (
    <section className="dna-founder" ref={ref}>
      <div className="dna-container">
        <div className="dna-founder-grid">
          <div className={`dna-founder-content ${inView ? "dna-visible" : ""}`}>
            <SectionTag eyebrow="Founder's Message" title="A Vision for Collective Excellence" />
            <p className="dna-founder-lead">
              "Our vision was born from a simple belief: healthcare advances fastest when knowledge is shared, standards are upheld, and professionals move forward together."
            </p>
            <p className="dna-body">
              Across the medical landscape, extraordinary expertise exists — yet too often in isolation. DNA.MBA was created to bridge that gap. We bring together clinicians, institutions, and industry leaders into a collaborative ecosystem that strengthens professional credibility, elevates ethical practice, and drives meaningful impact in patient care.
            </p>
            <p className="dna-body">
              Through platforms such as <strong>Health Buzz E-Magazine</strong> and the <strong>Hi9 YouTube Channel</strong>, our members gain a voice, visibility, and influence within a trusted network committed to excellence.
            </p>
            <blockquote className="dna-founder-quote">
              "This alliance is not merely a network — it is a commitment to collective progress. Together, we don't just practice healthcare. We elevate it."
            </blockquote>
            <div className="dna-founder-sig">
              <div className="dna-sig-line" />
              <div className="dna-sig-text">
                <strong>Founder, DNA.MBA</strong>
                <span>Doctors Network Alliance · Medical Bridge Alliance</span>
              </div>
            </div>
          </div>
          <div className={`dna-founder-img-col ${inView ? "dna-visible-right" : ""}`}>
            <div className="dna-founder-img-wrap">
              <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=600&q=85" alt="Founder DNA.MBA" />
              <div className="dna-founder-img-overlay">
                <div className="dna-platforms">
                  <span className="dna-platform-tag"><i className="fa-solid fa-newspaper" /> Health Buzz E-Magazine</span>
                  <span className="dna-platform-tag"><i className="fa-brands fa-youtube" /> Hi9 YouTube Channel</span>
                </div>
              </div>
            </div>
            <div className="dna-founder-deco-card">
              <i className="fa-solid fa-quote-left" />
              <p>"Connecting. Contributing. Leading."</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── ECOSYSTEM ────────────────────────────────────────────────────
// function Ecosystem() {
//   const [ref, inView] = useInView(0.15);
//   return (
//     <section className="dna-eco" ref={ref}>
//       <div className="dna-container">
//         <div className={`dna-eco-header ${inView ? "dna-visible" : ""}`}>
//           <SectionTag eyebrow="Our Ecosystem" title="Platforms That Amplify Your Voice" />
//         </div>
//         <div className="dna-eco-grid">
//           {[
//             { icon: "fa-solid fa-newspaper", title: "Health Buzz E-Magazine", desc: "A curated digital publication spotlighting healthcare innovation, member achievements, clinical insights, and industry developments.", color: "#0e6655", img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=500&q=80" },
//             { icon: "fa-brands fa-youtube", title: "Hi9 YouTube Channel", desc: "Video-led thought leadership platform where DNA members share expertise, participate in panel discussions, and reach a wider medical audience.", color: "#991b1b", img: "https://images.unsplash.com/photo-1606761568499-6d2451b23c66?w=500&q=80" },
//             { icon: "fa-solid fa-calendar-check", title: "Annual Programs & Events", desc: "Exclusive CME sessions, leadership summits, and collaborative workshops — all included under the single annual membership subscription.", color: "#1e3a5f", img: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=500&q=80" },
//           ].map((p, i) => (
//             <div key={p.title} className={`dna-eco-card ${inView ? "dna-visible" : ""}`} style={{ transitionDelay: `${i * 0.15}s` }}>
//               <div className="dna-eco-img">
//                 <img src={p.img} alt={p.title} />
//                 <div className="dna-eco-img-overlay" style={{ background: `${p.color}bb` }} />
//                 <div className="dna-eco-icon" style={{ background: p.color }}><i className={p.icon} /></div>
//               </div>
//               <div className="dna-eco-body"><h3>{p.title}</h3><p>{p.desc}</p></div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// }

// ─── TESTIMONIALS ─────────────────────────────────────────────────
const testimonials = [
  { name: "Dr. Priya Rajan", role: "Cardiologist, Apollo Hospitals", img: "https://i.pravatar.cc/150?img=47", text: "DNA.MBA has fundamentally changed how I connect with peers. The transparency in their model and the quality of programs is unlike anything I've experienced in a professional network." },
  { name: "Dr. Arjun Mehta", role: "Orthopaedic Surgeon, AIIMS", img: "https://i.pravatar.cc/150?img=65", text: "What sets DNA apart is their honesty. One fee, no surprises, and genuine value delivered through every interaction. The Health Buzz magazine gave me a platform I never had before." },
  { name: "Dr. Sana Qureshi", role: "Medical Director, Medanta", img: "https://i.pravatar.cc/150?img=56", text: "Joining DNA.MBA was a turning point in my leadership journey. The ecosystem they've built connects clinical excellence with real institutional impact." },
];

function Testimonials() {
  const [active, setActive] = useState(0);
  const prev = () => setActive((a) => (a === 0 ? testimonials.length - 1 : a - 1));
  const next = () => setActive((a) => (a === testimonials.length - 1 ? 0 : a + 1));
  const t = testimonials[active];
  return (
    <section className="dna-testi">
      <div className="dna-testi-bg" />
      <div className="dna-container">
        <div className="dna-testi-header">
          <SectionTag eyebrow="Member Voices" title="What Our Members Say" />
        </div>
        <div className="dna-testi-layout">
          <div className="dna-testi-card">
            <div className="dna-testi-img-col">
              <img src={t.img} alt={t.name} className="dna-testi-img" />
              <div className="dna-testi-name-box"><strong>{t.name}</strong><span>{t.role}</span></div>
            </div>
            <div className="dna-testi-text-col">
              <div className="dna-testi-quote-icon">"</div>
              <p>{t.text}</p>
              <div className="dna-testi-stars">{[...Array(5)].map((_, i) => <i key={i} className="fa-solid fa-star" />)}</div>
            </div>
          </div>
          <div className="dna-testi-controls">
            <button className="dna-ctrl-btn" onClick={prev}><i className="fa-solid fa-chevron-left" /></button>
            <div className="dna-dots">{testimonials.map((_, i) => <span key={i} className={`dna-dot ${i === active ? "active" : ""}`} onClick={() => setActive(i)} />)}</div>
            <button className="dna-ctrl-btn" onClick={next}><i className="fa-solid fa-chevron-right" /></button>
          </div>
        </div>
      </div>
    </section>
  );
}

// ─── JOIN CTA ─────────────────────────────────────────────────────
function JoinCTA() {
  const [ref, inView] = useInView(0.2);
  return (
    <section className="dna-cta" ref={ref}>
      <div className="dna-cta-bg" />
      <div className="dna-container">
        <div className={`dna-cta-content ${inView ? "dna-visible" : ""}`}>
          <i className="fa-solid fa-dna dna-cta-icon" />
          <h2>Be Part of the Alliance</h2>
          <p>Connect, contribute, and lead. Join thousands of healthcare professionals shaping a more credible, connected, and excellence-driven future.</p>
          <div className="dna-cta-btns">
            <a href="#" className="dna-btn-primary">Apply for Membership</a>
            <a href="#" className="dna-btn-outline">Learn More</a>
          </div>
          <p className="dna-cta-note"><i className="fa-solid fa-circle-info" /> Single annual subscription · All programs included · No hidden fees</p>
        </div>
      </div>
    </section>
  );
}



// ─── MAIN ABOUT PAGE COMPONENT ─────────────────────────────────────
function AboutPage() {
  return (
    <div className="features-page">
        <LandingHeader />
      {/* ── Hero ── */}
      <LandingHero pageName={"About Us"}/>

      <AboutDNA />
      <HowDifferent />
      <FounderMessage />
      {/* <Ecosystem /> */}
      <JoinCTA />
      <Footer />
    </div>
  );
}

export default AboutPage;