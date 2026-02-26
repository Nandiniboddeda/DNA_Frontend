import { useState } from "react";
import "./Testimonials.css";
import { LandingHeader } from "./LandingHeader";
import Footer from "../../consulting-section/components/Footer";

const testimonials = [
  {
    id: 1,
    name: "Dr. Arjun Reddy, MD",
    specialty: "Internal Medicine",
    title: "Consultant Physician",
    quote:
      "Joining DNA.MBA has been one of the most valuable professional decisions in my career. The alliance creates a space where medical professionals collaborate with clarity and integrity. The transparent subscription model reflects the ethical foundation DNA stands for. Through this platform, I have connected with like-minded leaders who are committed not just to practice medicine, but to elevate healthcare standards collectively.",
    avatar: "https://images.pexels.com/photos/5452201/pexels-photo-5452201.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Clinical Leadership",
    number: "01",
  },
  {
    id: 2,
    name: "Dr. Meera Nair, MS",
    specialty: "General Surgery",
    title: "Senior Consultant Surgeon",
    quote:
      "DNA.MBA is more than a network; it is a leadership ecosystem. The opportunity to engage with institutions, industry partners, and fellow clinicians within a benchmark-driven framework is truly empowering. Platforms like Health Buzz E-Magazine have given me professional visibility and meaningful engagement beyond my hospital practice.",
    avatar: "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Surgical Specialist",
    number: "02",
  },
  {
    id: 3,
    name: "Dr. Karthik Sharma, DM",
    specialty: "Cardiology",
    title: "Medical Director",
    quote:
      "What differentiates DNA.MBA is its principle of transparency. The single annual subscription model eliminates uncertainty and allows us to focus entirely on professional growth and collaboration. The alliance fosters ethical leadership and measurable impact—exactly what modern healthcare needs.",
    avatar: "https://images.pexels.com/photos/4225880/pexels-photo-4225880.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Institutional Leader",
    number: "03",
  },
  {
    id: 4,
    name: "Dr. Priyanka Deshmukh, DNB",
    specialty: "Pediatrics",
    title: "Consultant Pediatrician",
    quote:
      "As a young consultant, DNA.MBA has provided me with mentorship, exposure, and access to a credible professional community. The knowledge exchange sessions and digital platforms have enhanced both my confidence and professional visibility. DNA truly bridges expertise with opportunity.",
    avatar: "https://images.pexels.com/photos/5214959/pexels-photo-5214959.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Young Healthcare Leader",
    number: "04",
  },
  {
    id: 5,
    name: "Dr. Vivek Menon, MD",
    specialty: "Community Medicine",
    title: "Professor & Public Health Specialist",
    quote:
      "Healthcare progress requires collaboration rooted in ethics. DNA.MBA brings clinicians, academics, and industry leaders together under a framework of excellence and accountability. It is refreshing to be part of an organization where integrity is not just stated, but practiced.",
    avatar: "https://images.pexels.com/photos/6749778/pexels-photo-6749778.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Academic & Research",
    number: "05",
  },
  {
    id: 6,
    name: "Dr. Anjali Verma, MBA",
    specialty: "Hospital Administration",
    title: "Chief Operations Officer",
    quote:
      "DNA.MBA strengthens institutional synergy by connecting leadership across multiple specialties. The structured programs, transparent engagement model, and long-term partnership approach make it a future-ready alliance for healthcare excellence.",
    avatar: "https://images.pexels.com/photos/5407206/pexels-photo-5407206.jpeg?auto=compress&cs=tinysrgb&w=600",
    tag: "Hospital Administrator",
    number: "06",
  },
];

// Hero / intro section image — doctor in clinical setting
const INTRO_IMG = "https://images.pexels.com/photos/3376790/pexels-photo-3376790.jpeg?auto=compress&cs=tinysrgb&w=800";

function StarRating() {
  return (
    <div className="star-rating">
      {[...Array(5)].map((_, i) => (
        <span key={i} className="star">★</span>
      ))}
    </div>
  );
}

export default function TestimonialsPage() {
  const [activeId, setActiveId] = useState(null);

  return (
    <div className="page-wrapper">
      <LandingHeader />
  
      {/* ── HERO ── */}
      <section className="hero">
        <div className="blob blob-a" />
        <div className="blob blob-b" />
        <div className="hero-grid" />
        <div className="hero-content">
          <p className="hero-eyebrow">What Doctors Say</p>
          <h1 className="hero-title">Testimonials</h1>
          <nav className="breadcrumb">
            <a href="/">Home</a>
            <span className="sep">›</span>
            <span className="cur">Testimonials</span>
          </nav>
        </div>
      </section>

      {/* ── INTRO SECTION ── */}
      <section className="intro-section">
        <div className="container">
          <div className="intro-grid">

            <div className="intro-image-col">
              <div className="intro-img-frame">
                <div className="intro-img-accent-bar" />
                <img
                  src={INTRO_IMG}
                  alt="Medical Professional"
                  className="intro-main-img"
                />
                <div className="intro-img-dot-grid" />
                <div className="intro-experience-badge">
                  <span className="exp-number">10+</span>
                  <span className="exp-label">Years of Alliance</span>
                </div>
              </div>
            </div>

            <div className="intro-content">
              <div className="section-number">01</div>
              <p className="section-tag">Testimonials</p>
              <h2 className="intro-heading">Real Stories from Medical Leaders</h2>
              <p className="intro-desc">
                DNA.MBA is a professional alliance uniting the finest minds in
                healthcare. Here's what leading clinicians, surgeons, and
                administrators say about their experience — in their own words.
              </p>
              <blockquote className="intro-quote">
                "A platform where medical excellence meets ethical leadership."
              </blockquote>
              <div className="intro-stats-row">
                <div className="intro-stat">
                  <strong>1200+</strong>
                  <span>Members</span>
                </div>
                <div className="intro-stat-divider" />
                <div className="intro-stat">
                  <strong>48+</strong>
                  <span>Institutions</span>
                </div>
                <div className="intro-stat-divider" />
                <div className="intro-stat">
                  <strong>6</strong>
                  <span>Expert Voices</span>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ── ALL TESTIMONIALS — intro-style layout ── */}
      <section className="testimonials-section">
        <div className="container">

          {/* Section header */}
          <div className="tlist-header">
            <div className="section-number">02</div>
            <p className="section-tag">All Testimonials</p>
            <h2 className="tlist-heading">What Our Members Say</h2>
          </div>

          {/* Each testimonial: alternating image left / image right */}
          <div className="tlist">
            {testimonials.map((t, i) => (
              <div
                key={t.id}
                className={`tlist-item ${i % 2 !== 0 ? "tlist-item--reverse" : ""} ${activeId === t.id ? "tlist-item--active" : ""}`}
                onMouseEnter={() => setActiveId(t.id)}
                onMouseLeave={() => setActiveId(null)}
              >
                {/* Image side */}
                <div className="tlist-img-col">
                  <div className="tlist-img-frame">
                    <div className="tlist-img-bg" />
                    <img
                      src={t.avatar}
                      alt={t.name}
                      className="tlist-img"
                    />
                    <div className="tlist-num-badge">{t.number}</div>
                    <div className="tlist-tag-badge">{t.tag}</div>
                  </div>
                </div>

                {/* Content side */}
                <div className="tlist-content">
                  <StarRating />
                  <p className="tlist-quote">"{t.quote}"</p>
                  <div className="tlist-author">
                    <div className="tlist-author-avatar">
                      <img src={t.avatar} alt={t.name} />
                    </div>
                    <div className="tlist-author-info">
                      <strong>{t.name}</strong>
                      <span className="tlist-specialty">{t.specialty}</span>
                      <span className="tlist-title">{t.title}</span>
                    </div>
                  </div>
                  <div className="tlist-social">
                    <a href="#" aria-label="LinkedIn">in</a>
                    <a href="#" aria-label="Twitter">tw</a>
                    <a href="#" aria-label="Facebook">fb</a>
                    <a href="#" aria-label="Instagram">ig</a>
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>
            <Footer />
    </div>
  );
}